#!/bin/bash
# render.sh name.html out.png [scale]  -> headless Chrome, cropped to 1920x1080 (x scale)
S=${3:-1}
google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=$S --window-size=1920,1240 --virtual-time-budget=3000 --screenshot="$2" "file://$PWD/$1" 2>/dev/null
python3 -c "import sys;from PIL import Image;s=float(sys.argv[2]);im=Image.open(sys.argv[1]);im.crop((0,0,int(1920*s),int(1080*s))).save(sys.argv[1])" "$2" "$S"
