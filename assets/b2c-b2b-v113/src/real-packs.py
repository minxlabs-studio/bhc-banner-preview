"""Dán lại nhãn bao bì THẬT (PNG gốc) lên bao bì trong ảnh AI, khớp phối cảnh bằng SIFT.
python3 real-packs.py <ảnh AI> <ảnh ra> <pack.png:x,y,w,h> ...   (vẽ theo thứ tự, vật phía trước để sau)"""
import sys,cv2,numpy as np
from PIL import Image
# Gói SIFT không bắt được: 4 điểm nguồn (gói cao 900px) -> 4 điểm trên ảnh, và vùng nhãn được dán
MANUAL={'2fc109147dc6e9':([(213,2),(705,55),(705,858),(213,897)],[(1288,987.5),(1406.5,988.5),(1406,1196),(1288,1192.5)],[(218,9),(700,62),(700,852),(218,889)]),
'ea5943c56622fb':([(104,250),(266,250),(303,845),(76,845)],[(1204,984),(1256.7,984),(1271.7,1176.5),(1196.7,1176.5)],[(60,225),(310,225),(345,500),(322,862),(50,862),(30,500)])}
im=np.array(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32)
for a in sys.argv[3:]:
    f,b=a.rsplit(':',1);x,y,w,h=map(int,b.split(','))
    p=Image.open(f).convert('RGBA');p=p.crop(p.getchannel('A').getbbox());s=900/max(p.size)
    p=np.array(p.resize((round(p.width*s),round(p.height*s)),Image.LANCZOS))
    al=p[...,3:].astype(np.float32)/255;rgb=p[...,:3]*al+255*(1-al)
    man=next((v for q,v in MANUAL.items() if q in f and '--' not in b),None)
    k=4 if h<350 else 3
    roi=cv2.resize(im[y:y+h,x:x+w].astype(np.uint8),None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC)
    if man is None:
        sf=cv2.SIFT_create(6000,contrastThreshold=.02)
        g=lambda q:cv2.createCLAHE(2).apply(cv2.cvtColor(q.astype(np.uint8),cv2.COLOR_RGB2GRAY))
        k1,d1=sf.detectAndCompute(g(rgb),None);k2,d2=sf.detectAndCompute(g(roi),None)
        m=[q for q,r in cv2.BFMatcher().knnMatch(d1,d2,k=2) if q.distance<.8*r.distance]
        A=np.float32([k1[q.queryIdx].pt for q in m]);B=np.float32([k2[q.trainIdx].pt for q in m])
        H,mask=cv2.findHomography(A,B,cv2.RANSAC,8)
        print(f,'match',len(m),'inlier',int(mask.sum()))
        M=np.array([[1/k,0,x],[0,1/k,y],[0,0,1]])@H
    else:
        M=cv2.getPerspectiveTransform(np.float32(man[0]),np.float32(man[1]))
        g=np.zeros(al.shape[:2],np.float32);cv2.fillPoly(g,[np.int32(man[2])],1.);al=al*cv2.GaussianBlur(g,(0,0),3)[...,None]
    c=np.float32([[[0,0]],[[p.shape[1],0]],[[p.shape[1],p.shape[0]]],[[0,p.shape[0]]]])
    print(cv2.perspectiveTransform(c,M).round().reshape(-1,2).tolist())
    sz=(im.shape[1],im.shape[0])
    W=cv2.warpPerspective(rgb.astype(np.float32),M,sz,flags=cv2.INTER_AREA,borderValue=(255,)*3)
    K=cv2.warpPerspective(al,M,sz,flags=cv2.INTER_AREA)
    K=cv2.erode(K,np.ones((5,5)));K=cv2.GaussianBlur(K,(0,0),1.2)[...,None]
    bl=lambda q:cv2.GaussianBlur((q*K),(0,0),45)/(cv2.GaussianBlur(K,(0,0),45)[...,None]+1e-3)
    r=np.clip(bl(im).mean(2,keepdims=True)/(bl(W).mean(2,keepdims=True)+1),.7,1.15)
    im=im*(1-K)+np.clip(W*r,0,255)*K
Image.fromarray(im.clip(0,255).astype(np.uint8)).save(sys.argv[2])
