# v109b · Slide 5S ảnh thật: Shutterstock 2296085913 (CandyRetriever, giấy phép Standard gói Unlimited) + packshot thật BHC.
# Chỉnh không dùng AI: thay chai rượu bằng hộp Cocoxim 1L (ghép lớp, giữ tay/áo người phía trước), thêm hộp Mom Cooks, nới nền trái bằng màu mép ảnh làm mờ.
# Chạy từ gốc repo: python3 assets/family-lab-v109/src/real-photo.py assets/family-lab-v109/chien-luoc-5s-anh-that.jpg 1380 716
import sys
from PIL import Image, ImageFilter, ImageDraw
M='assets/uat-sync-v79/media/'
orig=Image.open('assets/story/product-overview-stock-real-v1.jpg').convert('RGB')
st=orig.copy()
# 1) replace the wine bottle (behind the man's arm) with a Cocoxim 1L carton, then restore foreground arm + shirt
p=Image.open(M+'cf5308e03b1f96.webp').convert('RGBA'); h=345; w=int(p.width*h/p.height); p=p.resize((w,h),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.1))
cx,bottom=1645,1212
sh=Image.new('L',(w+60,50)); ImageDraw.Draw(sh).ellipse((10,18,w+50,38),fill=150); sh=sh.filter(ImageFilter.GaussianBlur(9))
st.paste(Image.new('RGB',sh.size,(45,32,18)),(cx-w//2-30,bottom-32),sh)
st.paste(p,(cx-w//2,bottom-h),p)
ox,oy=1550,850
poly=[(0,0),(90,0),(110,95),(150,108),(185,118),(215,60),(240,0),(250,0),(250,400),(140,400),(145,260),(150,190),(150,165),(100,145),(60,140),(0,130)]
fg=Image.new('L',st.size); ImageDraw.Draw(fg).polygon([(x+ox,y+oy) for x,y in poly],fill=255); fg=fg.filter(ImageFilter.GaussianBlur(1.2))
st.paste(orig,(0,0),fg)
st.crop((1450,780,1850,1300)).save('/tmp/fam/zz.jpg')
# 2) banner canvas
s=0.68; W,H=1920,853; X=420
im=st.resize((int(st.width*s),int(st.height*s)),Image.LANCZOS); Y=H-im.height
c=Image.new('RGB',(W,H))
col=im.crop((0,0,6,im.height)).resize((1,im.height)).filter(ImageFilter.GaussianBlur(50)).resize((X+80,im.height))
c.paste(col,(0,Y)); c.paste(im,(X,Y))
m=Image.new('L',(200,H)); d=ImageDraw.Draw(m)
for x in range(200): d.line([(x,0),(x,H)],fill=int(255*max(0,1-abs(x-100)/100)))
seam=c.crop((X-100,0,X+100,H)).filter(ImageFilter.GaussianBlur(24)); c.paste(seam,(X-100,0),m)
# 3) Mom Cooks box standing on the table in front of the pan (nothing in front of it)
def put(f,cx,bottom,h):
    p=Image.open(M+f).convert('RGBA'); w=int(p.width*h/p.height); p=p.resize((w,h),Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.5))
    sh=Image.new('L',(w+60,50)); ImageDraw.Draw(sh).ellipse((15,18,w+45,36),fill=140); sh=sh.filter(ImageFilter.GaussianBlur(8))
    c.paste(Image.new('RGB',sh.size,(40,28,15)),(cx-w//2-30,bottom-30),sh)
    c.paste(p,(cx-w//2,bottom-h),p)
put('2fc109147dc6e9.webp',int(sys.argv[2]) if len(sys.argv)>2 else 1352,int(sys.argv[3]) if len(sys.argv)>3 else 660,150)
c.save(sys.argv[1],quality=90)
