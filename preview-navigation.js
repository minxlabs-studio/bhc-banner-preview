
(()=> {
document.querySelectorAll('a[data-bs-toggle="tab"]').forEach(a=>a.addEventListener('click',e=>{
 e.preventDefault();const target=document.querySelector(a.dataset.bsTarget);if(!target)return;
 a.closest('[role="tablist"]').querySelectorAll('a').forEach(t=>{t.classList.remove('active');t.setAttribute('aria-selected','false')});
 a.classList.add('active');a.setAttribute('aria-selected','true');
 target.parentElement.querySelectorAll('.tab-pane').forEach(p=>p.classList.remove('show','active'));target.classList.add('show','active');
}));
const overlay=document.getElementById('bhc-intro'),video=document.getElementById('bhc-intro-video');
if(overlay&&video&&!document.getElementById('main-slider')){
 const hide=()=>{overlay.hidden=true;video.pause();document.body.classList.remove('bhc-intro-playing')};
 const show=()=>{overlay.hidden=false;video.currentTime=0;video.play().catch(hide);setTimeout(hide,20000)};
 video.addEventListener('ended',hide);document.querySelector('.bhc-intro-skip')?.addEventListener('click',hide);document.querySelector('.bhc-replay-intro')?.addEventListener('click',show);
}
})();
