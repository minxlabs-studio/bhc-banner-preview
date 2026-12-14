#!/bin/bash
# render.sh name.html out.png
google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1920,1080 --virtual-time-budget=3000 --screenshot="$2" "file://$PWD/$1" 2>/dev/null
