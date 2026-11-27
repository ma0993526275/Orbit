(function(){
var hd=document.getElementById('hd'),bg=document.getElementById('bg'),mn=document.getElementById('menu');
function sc(){hd.classList.toggle('s',scrollY>40)}sc();addEventListener('scroll',sc,{passive:true});
bg.onclick=function(){var o=mn.classList.toggle('o');bg.setAttribute('aria-expanded',o)};
mn.querySelectorAll('a').forEach(function(a){a.onclick=function(){mn.classList.remove('o');bg.setAttribute('aria-expanded','false')}});
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
document.querySelectorAll('.fade').forEach(function(el,i){io.observe(el)});
document.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px')})});
var cur=document.getElementById('cur');
if(matchMedia('(pointer:fine)').matches){addEventListener('pointermove',function(e){cur.style.opacity=1;cur.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'},{passive:true})}
var cv=document.getElementById('orb'),ctx=cv.getContext('2d'),S,t=0,run=true,P=[],rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function rs(){var d=Math.min(devicePixelRatio||1,2);S=cv.clientWidth;cv.width=cv.height=S*d;ctx.setTransform(d,0,0,d,0,0)}
rs();addEventListener('resize',rs);
for(var i=0;i<70;i++)P.push({a:Math.random()*6.28,r:.3+Math.random()*.7,z:Math.random(),s:.0004+Math.random()*.0012});
function ring(c,rx,ry,rot,w,al){ctx.save();ctx.translate(c,c);ctx.rotate(rot);ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,6.2832);
var g=ctx.createLinearGradient(-rx,-ry,rx,ry);g.addColorStop(0,'rgba(255,255,255,'+al+')');g.addColorStop(.5,'rgba(120,130,140,'+al*.3+')');g.addColorStop(1,'rgba(0,229,204,'+al*.8+')');
ctx.strokeStyle=g;ctx.lineWidth=w;ctx.stroke();ctx.restore()}
function draw(){
var c=S/2,u=S/2;ctx.clearRect(0,0,S,S);
var gl=ctx.createRadialGradient(c,c,0,c,c,u);gl.addColorStop(0,'rgba(0,229,204,.22)');gl.addColorStop(.5,'rgba(0,229,204,.05)');gl.addColorStop(1,'rgba(0,229,204,0)');ctx.fillStyle=gl;ctx.fillRect(0,0,S,S);
ring(c,u*.92,u*.3,-.32+Math.sin(t*.0003)*.03,1.2,.5);
ring(c,u*.72,u*.72,0,.8,.18);
ring(c,u*.8,u*.22,.5+Math.cos(t*.0004)*.03,1,.35);
ring(c,u*.55,u*.55,0,1.4,.3);
// core
var cg=ctx.createRadialGradient(c-u*.06,c-u*.07,u*.01,c,c,u*.2);cg.addColorStop(0,'#2a3038');cg.addColorStop(.7,'#0b0d10');cg.addColorStop(1,'#050505');
ctx.fillStyle=cg;ctx.beginPath();ctx.arc(c,c,u*.2,0,6.2832);ctx.fill();
ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1.2;ctx.stroke();
var pc=ctx.createRadialGradient(c,c,0,c,c,u*.1);pc.addColorStop(0,'rgba(0,229,204,.95)');pc.addColorStop(1,'rgba(0,229,204,0)');ctx.fillStyle=pc;ctx.beginPath();ctx.arc(c,c,u*.1*(1+Math.sin(t*.002)*.08),0,6.2832);ctx.fill();
// orbiting sphere on tilted ellipse
var a=t*.0006,rot=-.32,rx=u*.92,ry=u*.3,x=Math.cos(a)*rx,y=Math.sin(a)*ry,
px=x*Math.cos(rot)-y*Math.sin(rot),py=x*Math.sin(rot)+y*Math.cos(rot),sz=u*(.075+Math.sin(a)*.015);
var sg=ctx.createRadialGradient(c+px,c+py,0,c+px,c+py,sz*4);sg.addColorStop(0,'rgba(0,229,204,.55)');sg.addColorStop(1,'rgba(0,229,204,0)');ctx.fillStyle=sg;ctx.beginPath();ctx.arc(c+px,c+py,sz*4,0,6.2832);ctx.fill();
var bs=ctx.createRadialGradient(c+px-sz*.3,c+py-sz*.3,sz*.1,c+px,c+py,sz);bs.addColorStop(0,'#c8fff8');bs.addColorStop(.4,'#00E5CC');bs.addColorStop(1,'#007f72');ctx.fillStyle=bs;ctx.beginPath();ctx.arc(c+px,c+py,sz,0,6.2832);ctx.fill();
// particles
P.forEach(function(p){p.a+=p.s;var r=p.r*u*.98,x=c+Math.cos(p.a)*r,y=c+Math.sin(p.a)*r*.8;ctx.fillStyle='rgba(0,229,204,'+(.15+p.z*.5)+')';ctx.beginPath();ctx.arc(x,y,.6+p.z*1.5,0,6.2832);ctx.fill()});
}
function loop(n){t=n;if(run&&!rm)draw();requestAnimationFrame(loop)}
draw();
new IntersectionObserver(function(e){run=e[0].isIntersecting}).observe(cv);
if(!rm)requestAnimationFrame(loop);
})();
