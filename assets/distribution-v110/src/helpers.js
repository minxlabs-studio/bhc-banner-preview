const NS='http://www.w3.org/2000/svg';
function el(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}
function rng(seed){return()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646}}
function spark(w,h,n,seed,color,fill){const r=rng(seed);let v=.5,pts=[];for(let i=0;i<n;i++){v+= (r()-.45)*.22;v=Math.max(.12,Math.min(.92,v));pts.push([i*w/(n-1),h-v*h])}
 const d='M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');
 const last=pts[pts.length-1];
 return `<svg width="${w}" height="${h}" style="position:static;display:block" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="sg${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity="${fill||.22}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs><path d="${d} L${w} ${h} L0 ${h}Z" fill="url(#sg${seed})"/><path d="${d}" fill="none" stroke="${color}" stroke-width="1.5"/><circle cx="${last[0]}" cy="${last[1]}" r="3" fill="${color}"/></svg>`}
function bars(w,h,n,seed,color,hi){const r=rng(seed);let s='';const bw=w/n;for(let i=0;i<n;i++){const bh=(.25+r()*.75)*h;s+=`<rect x="${(i*bw).toFixed(1)}" y="${(h-bh).toFixed(1)}" width="${(bw*.45).toFixed(1)}" height="${bh.toFixed(1)}" fill="${i>=n-(hi||3)?color:'rgba(255,255,255,.22)'}"/>`}
 return `<svg width="${w}" height="${h}" style="position:static;display:block">${s}</svg>`}
function qrsvg(size,fg,bg){const m=DATA.qr,n=m.length,q=size/(n+2);let s=`<rect width="${size}" height="${size}" fill="${bg||'none'}"/>`;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m[y][x])s+=`<rect x="${((x+1)*q).toFixed(2)}" y="${((y+1)*q).toFixed(2)}" width="${(q+.05).toFixed(2)}" height="${(q+.05).toFixed(2)}" fill="${fg}"/>`;
 return `<svg width="${size}" height="${size}" style="position:static;display:block" shape-rendering="crispEdges">${s}</svg>`}
function panel(x,y,w,o){const d=document.createElement('div');d.className='pn';d.style.cssText=`left:${x}px;top:${y}px;width:${w}px`;
 d.innerHTML=`<i class="c1"></i><i class="c2"></i><div class="hd"><span><b>${o.n}</b>&nbsp;&nbsp;${o.code}</span><span class="st">${o.st||'ONLINE'}</span></div><h3>${o.t}</h3><div class="rw"><div><strong>${o.v}</strong>${o.u}</div>${o.viz}</div>`;document.body.appendChild(d);return d}
