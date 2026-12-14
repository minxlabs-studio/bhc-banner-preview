#!/bin/bash
# render.sh page.html?query out.jpg W H  -> headless Chrome screenshot cropped to WxH
google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files --window-size=$3,$(( $4 + 300 )) --virtual-time-budget=3000 --screenshot=/tmp/_r.png "file://$PWD/$1" 2>/dev/null
python3 -c "import sys;from PIL import Image;im=Image.open('/tmp/_r.png').convert('RGB');im.crop((0,0,int(sys.argv[2]),int(sys.argv[3]))).save(sys.argv[1],quality=90)" "$2" $3 $4
