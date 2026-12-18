'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const tabs = all('[role=tab]');
const shot = $('.shot img');
const modal = $('dialog');
const view = $('.view');
const photo = $('.view img');
const zoomButton = $('#zoom');
function choose(tab) {
  for (const t of tabs) {
    t.setAttribute('aria-selected', String(t === tab));
    t.tabIndex = t === tab ? 0 : -1;
  }
  $('#preview').setAttribute('aria-labelledby',tab.id);
  shot.src = tab.dataset.src;
  shot.alt = tab.dataset.title;
  $('figcaption').textContent = tab.dataset.caption;
  if (!motion.matches && shot.animate) {
    shot.animate([{opacity: .45, transform: 'scale(.994)'},{opacity: 1, transform: 'scale(1)'}], {duration: 290,easing: 'ease-out'});
  }
}
tabs.forEach((tab,i) => {
  tab.onclick = () => choose(tab);
  tab.onkeydown = e => {
    const n = {ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:tabs.length-1}[e.key];
    if (n == null) return;
    e.preventDefault();
    const next = tabs[(n+tabs.length)%tabs.length];
    choose(next);
    next.focus();
  };
});
function zoom(on,x=.5,y=.5) {
  view.classList.toggle('enlarged',on);
  zoomButton.textContent = on ? '适应窗口' : '放大';
  zoomButton.setAttribute('aria-pressed',String(on));
  view.scrollLeft = on ? x*photo.offsetWidth - view.clientWidth/2 : 0;
  view.scrollTop = on ? y*photo.offsetHeight - view.clientHeight/2 : 0;
}
$('.shot').onclick = () => {
  photo.src = shot.src;
  photo.alt = shot.alt;
  $('#imageTitle').textContent = shot.alt;
  modal.showModal();
  zoom(false);
};
$('#close').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
photo.onclick = e => {
  const box = photo.getBoundingClientRect();
  zoom(!view.classList.contains('enlarged'),(e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height);
};
zoomButton.onclick = () => zoom(!view.classList.contains('enlarged'));
if (matchMedia('(pointer:fine)').matches && !motion.matches) {
  for (const el of all('.small,.pill')) {
    el.onpointermove = e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--x', e.clientX-r.left+'px');
      el.style.setProperty('--y', e.clientY-r.top+'px');
    };
  }
}
// The lines on either side of the title are decorative, not measured data.
const canvas = $('#wave'), ctx = canvas.getContext('2d');
let w, h, frame, last = -10000, visible = true;
function draw(ms) {
  ctx.clearRect(0,0,w,h);
  const time = ms/7300;
  for (let side=0; side<2; side++) {
    ctx.save();
    if (side) {ctx.translate(w,0);ctx.scale(-1,1);}
    const length = w*.32;
    const lines = w<740 ? 10 : 19;
    for (let i=0; i<lines; i++) {
      const mix = i/(lines-1);
      ctx.beginPath();
      for (let x=0; x<=length; x+=2) {
        const k=x/length, z=k*5.3+1.6*mix+side*2.1+time;
        const y=h*(.47+(.11+.09*Math.sin(k*5.1+side+1))*Math.sin(z+Math.sin(k*8-time)*.61)
                  +.051*Math.sin(k*11+mix*3.7-time*1.3+side*4)+.11*(mix-.45));
        if(!x) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      const accent = i === Math.floor(lines/2);
      ctx.strokeStyle = accent ? 'rgba(212,175,55,.68)' : 'rgba(218,220,226,'+(.045+Math.sin(mix*Math.PI)*.13)+')';
      ctx.lineWidth = accent ? 1.3 : .72;
      ctx.stroke();
    }
    ctx.restore();
  }
}
function size() {
  const scale=Math.min(devicePixelRatio || 1,2);
  w=canvas.clientWidth; h=canvas.clientHeight;
  canvas.width=w*scale; canvas.height=h*scale;
  ctx.setTransform(scale,0,0,scale,0,0);
  draw(motion.matches ? 0 : performance.now());
}
function loop(t) {
  if (!visible || motion.matches || document.hidden) return;
  if (t-last>50) {draw(t);last=t;}
  frame=requestAnimationFrame(loop);
}
function play() {
  cancelAnimationFrame(frame);
  if (motion.matches) draw(0);
  else frame=requestAnimationFrame(loop);
}
if (ctx) {
  size();
  addEventListener('resize',size);
  document.addEventListener('visibilitychange',play);
  motion.addEventListener('change',play);
  new IntersectionObserver(([entry]) => {visible=entry.isIntersecting;play();}).observe(canvas);
}
