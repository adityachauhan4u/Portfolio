/* Animated 3D tech stack — standalone enhancement; no packages or API keys. */
(() => {
  'use strict';
  const technologies = [
    {name:'Java', mark:'J', color:'#f09857', group:'Programming'},
    {name:'JavaScript', mark:'JS', color:'#f7df1e', group:'Frontend'},
    {name:'HTML5', mark:'HTML', color:'#f36a42', group:'Frontend'},
    {name:'CSS3', mark:'CSS', color:'#5da8ff', group:'Frontend'},
    {name:'C', mark:'C', color:'#a9b9e7', group:'Programming'},
    {name:'Node.js', mark:'NODE', color:'#77d685', group:'Learning'},
    {name:'Express', mark:'EX', color:'#b8c6d8', group:'Learning'},
    {name:'MongoDB', mark:'DB', color:'#52d28c', group:'Learning'}
  ];
  const css = `
#tech-stack-3d{--ts-mint:#65e6b1;position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 50% 30%,#23877314,transparent 60%),var(--card,#141b1e);border:1px solid var(--line,#283237);border-radius:20px;color:var(--text,#f2f6f5);padding:24px}
#tech-stack-3d::before{position:absolute;inset:0;content:"";pointer-events:none;background-image:linear-gradient(#65e6b107 1px,transparent 1px),linear-gradient(90deg,#65e6b107 1px,transparent 1px);background-size:26px 26px;mask-image:radial-gradient(ellipse,#000 10%,transparent 74%);z-index:-1}
#tech-stack-3d .ts-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}
#tech-stack-3d .ts-kicker{font:700 10px monospace;letter-spacing:1.8px;color:var(--accent,#65e6b1)}
#tech-stack-3d h2{font-size:clamp(24px,4vw,33px);letter-spacing:-1.2px;margin:10px 0 3px}
#tech-stack-3d .ts-head p{margin:5px 0 0;color:var(--muted,#9ba9bb);font-size:13px}
#tech-stack-3d .ts-control{background:var(--bg,#0b1013);color:var(--text,#f1f5f9);border:1px solid var(--line,#283237);border-radius:10px;padding:10px 13px;font:700 11px monospace;cursor:pointer;white-space:nowrap}
#tech-stack-3d .ts-control:hover,#tech-stack-3d .ts-control:focus-visible{border-color:var(--accent,#65e6b1);outline:1px solid var(--accent,#65e6b1)}
#tech-stack-3d .ts-scene{position:relative;isolation:isolate;min-height:310px;width:100%;max-width:650px;margin:0 auto;overflow:hidden}
#tech-stack-3d .ts-orbits{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none}
#tech-stack-3d .ts-orbits span{position:absolute;width:78%;height:56%;border:1px solid #65e6b12a;border-radius:50%;transform:rotate(-19deg);box-shadow:0 0 25px #65e6b107}
#tech-stack-3d .ts-orbits span:nth-child(2){transform:rotate(19deg);border-style:dashed}
#tech-stack-3d .ts-orbits span:nth-child(3){width:54%;height:79%;transform:rotate(58deg);border-color:#78a8ff23}
#tech-stack-3d .ts-core{z-index:50;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:112px;aspect-ratio:1;border:1px solid #65e6b15a;border-radius:32px;display:grid;place-content:center;justify-items:center;gap:7px;background:radial-gradient(circle at 28% 20%,#2b7669,#124337 52%,#091b1d 100%);box-shadow:0 0 44px #65e6b124,inset 0 1px 2px #b6ffdf54;color:#defff0}
#tech-stack-3d .ts-core strong{font:800 33px/1 monospace;letter-spacing:-3px}
#tech-stack-3d .ts-core span{font:10px monospace;color:#a3ded0;letter-spacing:2px}
#tech-stack-3d .ts-node{position:absolute;top:50%;left:50%;display:grid;place-items:center;gap:5px;min-width:82px;padding:10px 9px;border:1px solid color-mix(in srgb,var(--tech),transparent 55%);border-radius:14px;background:linear-gradient(135deg,color-mix(in srgb,var(--tech),#10191e 15%),#141e25 100%);box-shadow:0 8px 18px #0005;backface-visibility:hidden;will-change:transform;pointer-events:none;color:#f5fafb;transform-origin:center}
#tech-stack-3d .ts-node{background:linear-gradient(135deg,#24313a,#121b22);background:linear-gradient(135deg,color-mix(in srgb,var(--tech) 16%,#111a21),#141e25)}
#tech-stack-3d .ts-node b{font:800 20px/1 monospace;color:var(--tech);letter-spacing:-1px;text-shadow:0 0 15px color-mix(in srgb,var(--tech),transparent 65%)}
#tech-stack-3d .ts-node b.ts-long{font-size:14px;letter-spacing:-.5px}
#tech-stack-3d .ts-node small{font-size:9px;white-space:nowrap;color:#e6edf0}
#tech-stack-3d .ts-list{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin-top:4px}
#tech-stack-3d .ts-chip{display:flex;align-items:center;gap:8px;min-width:0;padding:9px 8px;border:1px solid var(--line,#283237);background:var(--bg,#0b1013);border-radius:10px}
#tech-stack-3d .ts-chip i{display:block;width:7px;height:7px;flex-shrink:0;background:var(--tech);border-radius:50%;box-shadow:0 0 9px color-mix(in srgb,var(--tech),transparent 55%)}
#tech-stack-3d .ts-chip b{display:block;font-size:11px;overflow-wrap:anywhere}
#tech-stack-3d .ts-chip small{display:block;color:var(--muted,#9ba9bb);font-size:9px;margin-top:3px}
#tech-stack-3d .ts-foot{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:15px;color:var(--muted,#9ba9bb);font:10px monospace}
#tech-stack-3d .ts-count{color:var(--accent,#65e6b1)}
#tech-stack-3d .ts-skills{border:0;background:none;color:var(--accent,#65e6b1);padding:4px;cursor:pointer;font:700 11px monospace}
@media(max-width:600px){#tech-stack-3d{padding:18px}#tech-stack-3d .ts-list{grid-template-columns:repeat(2,minmax(0,1fr))}#tech-stack-3d .ts-scene{min-height:275px}#tech-stack-3d .ts-core{width:88px;border-radius:26px}#tech-stack-3d .ts-core strong{font-size:26px}#tech-stack-3d .ts-core span{font-size:8px}#tech-stack-3d .ts-node{min-width:65px;padding:8px 6px;border-radius:11px}#tech-stack-3d .ts-node b{font-size:17px}#tech-stack-3d .ts-node b.ts-long{font-size:11px}#tech-stack-3d .ts-node small{font-size:8px}}
`;
  function init() {
    const grid = document.querySelector('main .grid') || document.querySelector('main');
    if (!grid || document.getElementById('tech-stack-3d')) return;
    const oldStack = grid.querySelector('.stack-card');
    const skillsTrigger = oldStack || grid.querySelector('[data-panel="skills"]');
    const card = document.createElement('section');
    card.id = 'tech-stack-3d';
    card.className = 'card wide';
    card.setAttribute('aria-labelledby','ts-title');
    card.innerHTML = `
      <div class="ts-head">
        <div><div class="ts-kicker">TECHNOLOGIES / 3D ORBIT</div><h2 id="ts-title">My Tech Stack</h2><p>Tools I use and technologies I'm learning.</p></div>
        <button type="button" class="ts-control" aria-pressed="false">Ⅱ Pause orbit</button>
      </div>
      <div class="ts-scene" aria-hidden="true">
        <div class="ts-orbits"><span></span><span></span><span></span></div>
        <div class="ts-core"><strong>&lt;/&gt;</strong><span>DEVELOPER</span></div>
      </div>
      <div class="ts-list" role="list" aria-label="Technologies and learning status"></div>
      <div class="ts-foot"><span class="ts-count">08 TECHNOLOGIES · ALWAYS LEARNING</span></div>`;
    const style = document.createElement('style');
    style.textContent = css;
    document.head.append(style);
    const target = oldStack || Array.from(grid.children).find(el=>el.matches('[data-panel="github"],.github,#pu-dsa,.pu-wrapper,.contact'));
    grid.insertBefore(card,target || null);
    if (oldStack) oldStack.style.display='none'; // replaces only the old visual tile, keeps its original click handler
    const scene = card.querySelector('.ts-scene');
    const list = card.querySelector('.ts-list');
    const nodes = technologies.map(t => {
      const node = document.createElement('div');
      node.className='ts-node'; node.style.setProperty('--tech',t.color);
      const mark=document.createElement('b');mark.textContent=t.mark;if(t.mark.length>2)mark.className='ts-long';
      const small=document.createElement('small');small.textContent=t.name;
      node.append(mark,small);scene.append(node);
      const chip=document.createElement('div');chip.className='ts-chip';chip.setAttribute('role','listitem');chip.style.setProperty('--tech',t.color);
      const dot=document.createElement('i');dot.setAttribute('aria-hidden','true');
      const info=document.createElement('div');const name=document.createElement('b');name.textContent=t.name;const group=document.createElement('small');group.textContent=t.group;info.append(name,group);chip.append(dot,info);list.append(chip);
      return node;
    });
    if(skillsTrigger){
      const details=document.createElement('button');details.type='button';details.className='ts-skills';details.textContent='VIEW SKILLS ↗';details.addEventListener('click',()=>skillsTrigger.click());card.querySelector('.ts-foot').append(details);
    }
    // Orthographic projection of two tilted orbits in three-dimensional space.
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const control = card.querySelector('.ts-control');
    let paused=reduced.matches, visible=true, frame=0, last=0, phase=.48;
    function paint(){
      const w=scene.clientWidth,h=scene.clientHeight;
      if(!w||!h)return;
      const rx=Math.max(48,w*.5-(w<380?35:63)),ry=Math.max(36,h*.34);
      const radius=Math.min(rx,240);
      nodes.forEach((node,i)=>{
        const plane=i%2===0?1:-1;
        const a=phase+Math.PI*2*i/nodes.length;
        const x0=Math.cos(a)*radius;
        const y0=Math.sin(a)*ry;
        const phi=plane*.32;
        const x=x0*Math.cos(phi)-y0*Math.sin(phi);
        const y=x0*Math.sin(phi)+y0*Math.cos(phi);
        const z=Math.sin(a)*.5+.5;
        const scale=.72+z*.3;
        node.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) translate(-50%,-50%) scale('+scale.toFixed(3)+')';
        node.style.opacity=String(.66+.34*z);
        node.style.zIndex=String(10+Math.round(z*85));
      });
    }
    function loop(time){
      frame=0;
      if(paused||!visible||document.hidden){last=0;return;}
      if(last)phase=(phase+Math.min(50,time-last)*.00027)%(Math.PI*2);
      last=time;paint();frame=requestAnimationFrame(loop);
    }
    function schedule(){
      if(!paused&&visible&&!document.hidden&&!frame)frame=requestAnimationFrame(loop);
      else if((paused||!visible||document.hidden)&&frame){cancelAnimationFrame(frame);frame=0;last=0;}
    }
    function update(){
      control.textContent=paused?'▶ Play orbit':'Ⅱ Pause orbit';
      control.setAttribute('aria-pressed',String(paused));
      schedule();
    }
    control.addEventListener('click',()=>{paused=!paused;update();});
    const preferenceChanged=e=>{paused=e.matches;update();};
    if(reduced.addEventListener)reduced.addEventListener('change',preferenceChanged);
    if('ResizeObserver' in window)new ResizeObserver(paint).observe(scene);else window.addEventListener('resize',paint);
    if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule();},{rootMargin:'80px'}).observe(scene);
    document.addEventListener('visibilitychange',schedule);
    paint();update();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
