"""Thay hộp AI trên tay nhân viên lab bằng PNG gốc Sữa Dừa Cocoxim Nguyên Chất, rồi cắt banner-dich-vu.jpg.
python3 lab-real-carton.py   (chạy trong thư mục src)"""
import cv2,numpy as np
from PIL import Image
im=np.array(Image.open('goc-lab-mo-rong.png').convert('RGB')).astype(np.float32);H,W=im.shape[:2]
# găng tay xanh dương nằm trước hộp
hsv=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_RGB2HSV)
g=cv2.inRange(hsv,(93,110,40),(120,255,255))
box=np.zeros((H,W),np.uint8);box[270:470,690:850]=255;g&=box
g=cv2.morphologyEx(g,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
n,l,s,_=cv2.connectedComponentsWithStats(g)
for i in range(1,n):
    if s[i,4]<60:g[l==i]=0
glove=cv2.GaussianBlur(g.astype(np.float32)/255,(0,0),.8)[...,None]
# xóa hộp cũ: vân gỗ dọc nên lấy cột phía trên bù xuống
old=np.zeros((H,W),np.uint8);cv2.fillPoly(old,[np.int32([(752,316),(768,292),(778,292),(785,282),(810,292),(808,300),(834,324),(800,378),(752,378)])],255)
om=cv2.GaussianBlur(old.astype(np.float32)/255,(0,0),1)[...,None]
om=om*(1-glove)
im=im*(1-om)+np.roll(im,110,0)*om
# đáy hộp cũ còn thừa dưới hộp mới: vá bằng vải áo blouse quanh đó
b=np.zeros((H,W),np.uint8);cv2.fillPoly(b,[np.int32([(700,404),(764,430),(757,447),(735,446),(722,436),(718,428)])],255)
b&=~cv2.dilate(g,np.ones((3,3),np.uint8));b[:,:][cv2.dilate(g,np.ones((3,3),np.uint8))>0]=0
coat=np.median(im[450:458,715:735].reshape(-1,3),0);yy=np.arange(H)[:,None,None]
bm=cv2.GaussianBlur(b.astype(np.float32)/255,(0,0),1.2)[...,None]*(1-glove)
im=im*(1-bm)+(coat+np.random.default_rng(1).normal(0,2,(H,W,1)))*bm
# hộp thật
p=Image.open('../../uat-sync-v79/media/95df59a7e10167.webp').convert('RGBA');p=p.crop(p.getchannel('A').getbbox())
p=np.array(p).astype(np.float32);k=p.shape[0]/900
al=p[...,3:]/255;rgb=p[...,:3]
src=np.float32([(15,112),(362,112),(350,895),(25,895)])*k
dst=np.float32([(770,296),(829,325),(760,435),(700,408)])
S=4;M=np.diag([S,S,1.])@cv2.getPerspectiveTransform(src,dst)
x0,y0,w,h=680,260,180,210;M=np.array([[1,0,-x0*S],[0,1,-y0*S],[0,0,1.]])@M
f=lambda q:cv2.resize(cv2.warpPerspective(q,M,(w*S,h*S),flags=cv2.INTER_LINEAR),(w,h),interpolation=cv2.INTER_AREA)
A=f(al);C=f(rgb*al)/np.maximum(A,1e-3)[...,None];A=A[...,None]
yy,xx=np.mgrid[0:h,0:w].astype(np.float32);t=((xx+x0-765)*.9+(yy+y0-365)*.44)/32
C=C*(1.03-.09*np.clip(t,-1,1))[...,None]
gl=glove[y0:y0+h,x0:x0+w]
sh=1-.35*cv2.GaussianBlur(gl,(0,0),4)[...,None]   # bóng tiếp xúc của ngón tay
C=np.clip(C*sh,0,255)
A=A*(1-gl);r=im[y0:y0+h,x0:x0+w];im[y0:y0+h,x0:x0+w]=r*(1-A)+C*A
out=im.clip(0,255).astype(np.uint8)
Image.fromarray(out[82:512,0:2200]).save('../banner-dich-vu.jpg',quality=90)
Image.fromarray(out[240:480,660:900]).resize((1200,1200),Image.BICUBIC).save('/tmp/w/chk.png')
