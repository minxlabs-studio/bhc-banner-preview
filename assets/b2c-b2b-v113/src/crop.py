"""Dọn mép bao bì AI còn thừa, cắt về khung thẻ 1440x1286 và banner trang con. Chạy: python3 crop.py <thư mục ảnh nguồn> <thư mục ra>"""
import cv2,sys,numpy as np
i,o=sys.argv[1:3]
def clean(im,bs):
    m=np.zeros(im.shape[:2],np.uint8)
    for x0,y0,x1,y1 in bs:m[y0:y1,x0:x1]=255
    return cv2.inpaint(im,m,5,cv2.INPAINT_TELEA)
sv=lambda n,a:cv2.imwrite(f'{o}/{n}.jpg',a,[1,88])
c=clean(cv2.imread(i+'/c2r.png'),[(1851,1125,1872,1200)])
b=clean(cv2.imread(i+'/b1r.png'),[(1848,1085,1857,1250),(1678,1115,1686,1235)])
r=lambda a,x,y,w:cv2.resize(a[y:y+round(w*1286/1440),x:x+w],(1440,1286),interpolation=cv2.INTER_AREA)
sv('b2c-nguoi-tieu-dung',r(c,60,0,2078));sv('b2b-doanh-nghiep',r(b,690,420,1600))
for n,f,x,y in(('banner-thuong-mai-hang-hoa','port',360,240),):  # banner-dich-vu: xem lab-real-carton.py
    a=cv2.imread(f'{i}/{f}.png');sv(n,a[y:y+430,x:x+2200])
