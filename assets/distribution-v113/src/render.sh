#!/bin/bash
# ./render.sh D-kenh.html ../D-kenh.jpg
google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files --window-size=1920,1240 --virtual-time-budget=3000 --screenshot=/tmp/r.png "file://$PWD/$1" 2>/dev/null
python3 -c "import sys;from PIL import Image;Image.open('/tmp/r.png').convert('RGB').crop((0,0,1920,1080)).save(sys.argv[1],quality=92,subsampling=0)" "$2"
