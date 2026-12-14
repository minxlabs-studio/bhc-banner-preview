// v110 Hệ thống phân phối: dùng chung cho A-ripple, B-delta, C-map
const deg=Math.PI/180;
const C0='#0F8A44',C1='#54A147',C2='#91C749',INK='#146B34',SUB='#6E6F72';
function copy(o){o=o||{};const d=document.createElement('div');d.className='lc';d.style.top=(o.top||300)+'px';
d.innerHTML=`<img src="logo-green.png" alt=""><div class="eb">${o.eb||'Hệ thống phân phối BHC'}</div><h1>${o.h||'Vươn xa kết nối.<br>Đến gần mỗi ngày.'}</h1><p>${o.p||'Từ kho đến điểm bán, qua đối tác,<br>đến tay người tiêu dùng.'}</p>`;document.body.appendChild(d);return d}
// icon nét 48x48
const IC={
kho:'<path d="M5 21 L24 9 L43 21 V41 H5Z"/><path d="M13 41 V26 H35 V41 M13 31.5 H35 M13 36.5 H35"/>',
ban:'<path d="M5 18 L9 7 H39 L43 18 Z M5 18 q4.75 6 9.5 0 q4.75 6 9.5 0 q4.75 6 9.5 0 q4.75 6 9.5 0"/><path d="M8 22 V42 H40 V22 M20 42 V30 H28 V42"/>',
xe:'<path d="M3 13 H28 V34 H3Z M28 19 H37 L44 27 V34 H28"/><circle cx="12" cy="36" r="4.2"/><circle cx="36" cy="36" r="4.2"/>',
sieuthi:'<path d="M4 8 H10 L15 31 H38 L43 14 H12"/><circle cx="17" cy="39" r="3"/><circle cx="35" cy="39" r="3"/><path d="M20 22 H36"/>',
online:'<rect x="13" y="4" width="22" height="40" rx="4"/><path d="M21 38 H27"/><path d="M18 17 H30 L28.5 27 H19.5Z M21 17 q3-6 6 0"/>',
npp:'<path d="M4 42 V16 L16 9 V16 L28 9 V16 L40 9 V42 Z"/><path d="M10 42 V32 H18 V42 M24 24 H34 M24 31 H34"/>',
horeca:'<path d="M8 6 V20 a5 5 0 0 0 10 0 V6 M13 6 V42"/><path d="M34 42 V6 c-6 4 -7 12 -7 18 H34"/>',
daily:'<path d="M6 24 L14 16 H22 L26 20 M42 24 L34 16 H28 L19 25 a3 3 0 0 0 4 4 L28 25 L36 33 M14 30 L19 35 M18 27 L24 33 M6 24 L14 32"/>',
nguoi:'<circle cx="24" cy="14" r="7"/><path d="M10 42 c0-9 6-15 14-15 s14 6 14 15"/>',
nha:'<path d="M5 22 L24 7 L43 22"/><path d="M10 18 V42 H38 V18"/><path d="M24 26 c-4-5-11 0-5 6 l5 5 l5-5 c6-6-1-11-5-6Z"/>',
globe:'<circle cx="24" cy="24" r="17"/><path d="M7 24 H41 M24 7 c-9 10 -9 24 0 34 M24 7 c9 10 9 24 0 34"/>'};
function icon(p,ic,x,y,size,color,sw){const g=el('g',{transform:`translate(${x-size/2} ${y-size/2}) scale(${size/48})`,fill:'none',stroke:color||INK,'stroke-width':sw||2.4,'stroke-linecap':'round','stroke-linejoin':'round'},p);g.innerHTML=IC[ic];return g}
function defs(s){s.insertAdjacentHTML('beforeend',`<defs>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C0}"/><stop offset=".5" stop-color="${C1}"/><stop offset="1" stop-color="${C2}"/></linearGradient>
<linearGradient id="gu" gradientUnits="userSpaceOnUse" x1="700" y1="0" x2="1900" y2="0"><stop offset="0" stop-color="${C0}"/><stop offset=".5" stop-color="${C1}"/><stop offset="1" stop-color="${C2}"/></linearGradient>
<radialGradient id="halo"><stop offset=".45" stop-color="${C2}" stop-opacity="0"/><stop offset=".7" stop-color="${C2}" stop-opacity=".2"/><stop offset="1" stop-color="${C2}" stop-opacity="0"/></radialGradient>
<radialGradient id="soft"><stop offset="0" stop-color="${C2}" stop-opacity=".28"/><stop offset="1" stop-color="${C2}" stop-opacity="0"/></radialGradient>
<filter id="sh" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#146B34" flood-opacity=".18"/></filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>`)}
// nút tròn trắng có viền gradient + icon
function node(p,x,y,r,ic,o){o=o||{};el('circle',{cx:x,cy:y,r:r,fill:'#fff',filter:'url(#sh)'},p);el('circle',{cx:x,cy:y,r:r,fill:'none',stroke:o.stroke||'url(#g)','stroke-width':o.sw||2.2},p);if(ic)icon(p,ic,x,y,r*1.15,o.color||INK,o.isw||2.6)}
// nhãn HTML
function tag(x,y,html,align,cls){const d=document.createElement('div');d.className='tg '+(cls||'');d.style.cssText=`left:${x}px;top:${y}px;`+(align=='c'?'transform:translateX(-50%);text-align:center':align=='r'?'transform:translateX(-100%);text-align:right':'');d.innerHTML=html;document.body.appendChild(d);return d}
const TIERS=[
 {n:'01',t:'Kho vận',v:'Kho BHC',u:'nơi mọi đơn hàng xuất phát'},
 {n:'02',t:'Điểm bán',v:'>63.000',u:'điểm bán B2C'},
 {n:'03',t:'Đối tác',v:'>680',u:'đối tác · >2.000 KH B2B'},
 {n:'04',t:'Người tiêu dùng',v:'88',u:'quốc gia xuất khẩu'}];
