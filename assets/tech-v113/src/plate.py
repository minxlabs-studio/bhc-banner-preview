"""Tạo nền sạch: bỏ hộp bánh ở cụm Traceability của banner v73 (bản đã không có chữ),
và tách bóng/viền sáng khỏi ảnh túi đường. Chạy: python3 plate.py (từ thư mục src)."""
import cv2, numpy as np
A='../../'
im=cv2.imread(A+'homepage-v73/technology-1920x1080.jpg').astype(np.float32)
X0,Y0=740,570
def pts(l): return np.array([[X0+x/3,Y0+y/3] for x,y in l],np.int32)
mask=np.zeros(im.shape[:2],np.uint8)
# hộp + phản chiếu dưới sàn (toạ độ trên ảnh crop phóng 3x)
cv2.fillPoly(mask,[pts([(572,500),(600,470),(690,425),(790,388),(1235,452),(1262,520),(1262,650),(1180,722),(1090,766),(985,812),(900,848),(860,872),(690,872),(640,856),(572,834)])],1)
x0,x1,y0,y1=900,1200,680,880
m=mask[y0:y1,x0:x1].astype(bool); a=im[y0:y1,x0:x1].copy()
# phản chiếu còn sót của hộp: mọi điểm ngả nâu/xám trong vùng sàn quanh hộp
zone=np.zeros_like(mask); cv2.fillPoly(zone,[pts([(572,690),(1235,440),(1330,560),(1330,660),(1040,860),(860,890),(690,890),(572,860)])],1)
z=cv2.GaussianBlur(zone.astype(np.float32),(0,0),2)
g=im[...,1]
for c,k in((2,.74),(0,.74)): im[...,c]=im[...,c]*(1-z)+np.minimum(im[...,c],g*k)*z
# phần chậu cây sát hộp không được làm nguồn màu (sẽ nằm sau túi đường)
bad=np.zeros_like(m); bad[:int(570+590/3)-y0,:int(740+640/3)-x0]=True
valid=~m&~bad
a[m]=a[valid].mean(0)
for _ in range(6000):
    num=sum(np.roll(a,s,ax) for s,ax in((1,0),(-1,0),(1,1),(-1,1)))
    b=num/4
    a[m]=b[m]
rng=np.random.default_rng(1); n=cv2.GaussianBlur(rng.normal(0,1,m.shape).astype(np.float32),(0,0),.8)*2
a[m]+=n[m][:,None]
soft=cv2.GaussianBlur(m.astype(np.float32),(0,0),1.2)[...,None]; soft=np.maximum(soft,m[...,None])
im[y0:y1,x0:x1]=im[y0:y1,x0:x1]*(1-soft)+a*soft
cv2.imwrite('img/nen-khong-hop.png',np.clip(im,0,255).astype(np.uint8))
p=cv2.imread(A+'portfolio-motion/bien-hoa-pure.png',-1)
al=p[...,3]; k=(al>235).astype(np.uint8)
n,l,s,_=cv2.connectedComponentsWithStats(k); k=(l==1+s[1:,4].argmax()).astype(np.uint8)
k=cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
g=np.minimum(al,cv2.GaussianBlur(k*255,(0,0),.7)); g[:45]=al[:45]  # giữ mép hàn phía trên (hơi trong)
p[...,3]=g; cv2.imwrite('img/tui-duong.png',p)
