/* Portfolio upgrade — configure your public LeetCode username below. */
(() => {
  'use strict';
  const LEETCODE_USERNAME = ''; // Example: 'your_leetcode_username'
  const API = 'https://alfa-leetcode-api.onrender.com';
  function init() {
    const grid = document.querySelector('main .grid');
    if (!grid || document.getElementById('pu-dsa')) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'pu-wrapper wide';
    wrapper.innerHTML = `
      <section id="pu-dsa" class="card pu-card" aria-labelledby="pu-dsa-title">
        <div class="pu-top"><span class="tag">06 / PROBLEM SOLVING</span><span class="pu-pill">JAVA · DSA</span></div>
        <h2 id="pu-dsa-title">LeetCode tracker</h2>
        <p>Building stronger problem-solving skills, one question at a time.</p>
        <div class="pu-total"><div><strong id="pu-total">—</strong><span>Problems solved</span></div><div><strong id="pu-streak">—</strong><span>Day streak</span></div></div>
        <div class="pu-stats">
          <div><span>Easy</span><strong id="pu-easy">—</strong><i class="pu-bar pu-easy"></i></div>
          <div><span>Medium</span><strong id="pu-medium">—</strong><i class="pu-bar pu-medium"></i></div>
          <div><span>Hard</span><strong id="pu-hard">—</strong><i class="pu-bar pu-hard"></i></div>
        </div>
        <div id="pu-heat" class="pu-heat" aria-label="Last 28 days of submission activity"></div>
        <p id="pu-dsa-status" role="status">Add your LeetCode username to connect your public profile.</p>
        <div class="pu-actions"><a id="pu-lc-link" href="https://leetcode.com/" target="_blank" rel="noopener">LeetCode ↗</a><button type="button" id="pu-refresh">Refresh stats</button></div>
      </section>
      <section id="pu-journey" class="card pu-card" aria-labelledby="pu-journey-title">
        <div class="pu-top"><span class="tag">07 / MY JOURNEY</span><span class="pu-pill">IN PROGRESS</span></div>
        <h2 id="pu-journey-title">Developer journey</h2>
        <ol class="pu-timeline">
          <li><span>FOUNDATION</span><h3>B.Tech Computer Science</h3><p>KCC Institute of Technology and Management · AKTU</p></li>
          <li><span>PROJECTS</span><h3>Study Planner & personal portfolio</h3><p>Building practical web projects and learning deployment.</p></li>
          <li><span>NOW</span><h3>Java, DSA & full-stack development</h3><p>Strengthening problem-solving and backend fundamentals.</p></li>
          <li><span>NEXT GOAL</span><h3>Software engineering internship</h3><p>Preparing for coding interviews and real-world development.</p></li>
        </ol>
      </section>
      <section id="pu-terminal" class="card pu-card" aria-labelledby="pu-term-title">
        <div class="pu-top"><span class="tag">08 / INTERACTIVE</span><span class="pu-pill">● ONLINE</span></div>
        <h2 id="pu-term-title">Developer terminal</h2>
        <div class="pu-terminal"><div class="pu-terminal-head"><span class="pu-dots">● ● ●</span><span>aditya@portfolio:~</span></div>
        <div id="pu-output" class="pu-output" role="log" aria-live="polite"><div>Welcome to Aditya's portfolio.</div><div>Type help to get started.</div></div>
        <form id="pu-form"><label for="pu-input">❯</label><input id="pu-input" autocomplete="off" spellcheck="false" placeholder="help" maxlength="120" aria-label="Terminal command"><button type="submit" aria-label="Run command">↵</button></form></div>
        <div class="pu-chips"><button type="button" data-pu-command="help">help</button><button type="button" data-pu-command="skills">skills</button><button type="button" data-pu-command="projects">projects</button><button type="button" data-pu-command="clear">clear</button></div>
      </section>`;
    grid.insertBefore(wrapper, grid.querySelector('.contact') || null);

    const launcher = document.createElement('button');
    launcher.type = 'button'; launcher.className = 'pu-launch';
    launcher.innerHTML = '⌕ <span>Quick search</span> <kbd>Ctrl K</kbd>';
    launcher.setAttribute('aria-label','Open command palette');
    const header = document.querySelector('main header .header-right') || document.querySelector('main header');
    if (header) header.prepend(launcher); else wrapper.prepend(launcher);

    const palette = document.createElement('dialog');
    palette.id = 'pu-palette';
    palette.setAttribute('aria-labelledby','pu-palette-title');
    palette.innerHTML = `<div class="pu-palette-head"><h2 id="pu-palette-title">Quick navigation</h2><button id="pu-close" type="button" aria-label="Close search">×</button></div><input id="pu-search" type="search" placeholder="Search sections…" autocomplete="off" aria-label="Search portfolio sections"><div id="pu-results"></div><p class="pu-hint">↑ ↓ to navigate · Enter to open · Esc to close</p>`;
    document.body.append(palette);
    const $ = id => document.getElementById(id);
    const navigate = selector => {
      const el = document.querySelector(selector);
      if (!el) return false;
      el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
      if (el.matches('button,a,[data-panel]')) el.click();
      else {el.tabIndex=-1;el.focus({preventScroll:true});}
      return true;
    };
    const commands = [
      ['About me','[data-panel="about"]','Profile introduction'],
      ['Skills & tech stack','[data-panel="skills"]','Tools and languages'],
      ['Projects','[data-panel="projects"]','Featured work'],
      ['Education','[data-panel="education"]','B.Tech · AKTU'],
      ['GitHub activity','[data-panel="github"]','Public repositories'],
      ['LeetCode tracker','#pu-dsa','DSA practice'],
      ['Developer journey','#pu-journey','Learning milestones'],
      ['Interactive terminal','#pu-terminal','Try a command'],
      ['Contact','.contact','Social links'],
      ['Ask AI / Assistant','[data-panel="assistant"]','Portfolio assistant']
    ].filter(([,selector])=>document.querySelector(selector));
    let matched=[], selected=0;
    function renderResults() {
      const term=$('pu-search').value.toLowerCase().trim();
      matched=commands.filter(c=>(c[0]+' '+c[2]).toLowerCase().includes(term));
      selected=0;
      $('pu-results').replaceChildren();
      matched.forEach(([name,selector,desc],i)=>{
        const b=document.createElement('button'); b.type='button'; b.className='pu-result';
        const label=document.createElement('span'); label.textContent=name;
        const small=document.createElement('small'); small.textContent=desc;
        b.append(label,small); b.addEventListener('click',()=>choose(i)); $('pu-results').append(b);
      });
      if(!matched.length) $('pu-results').textContent='No matching section.';
      markSelected();
    }
    function markSelected() {
      [...$('pu-results').children].forEach((b,i)=>b.classList.toggle('pu-selected',i===selected));
      $('pu-results').children[selected]?.scrollIntoView({block:'nearest'});
    }
    function choose(i) { if(!matched[i])return; palette.close(); navigate(matched[i][1]); }
    function openPalette() {
      if (palette.open) {palette.close();return;}
      $('pu-search').value=''; palette.showModal(); renderResults(); $('pu-search').focus();
    }
    launcher.addEventListener('click',openPalette);
    $('pu-close').addEventListener('click',()=>palette.close());
    $('pu-search').addEventListener('input',renderResults);
    palette.addEventListener('click', e=>{if(e.target===palette)palette.close();});
    document.addEventListener('keydown',e=>{
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!document.querySelector('dialog[open]:not(#pu-palette)'))openPalette();}
      else if(palette.open&&matched.length){
        if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();selected=(selected+(e.key==='ArrowDown'?1:-1)+matched.length)%matched.length;markSelected();}
        else if(e.key==='Enter'&&document.activeElement===$('pu-search')){e.preventDefault();choose(selected);}
      }
    });

    const replies={
      help:'Commands: about, skills, projects, education, github, dsa, journey, contact, resume, clear',
      about:'Aditya Chauhan — B.Tech CSE student and aspiring software developer.',
      skills:'HTML, CSS, JavaScript, Java, C. Learning Node.js, Express, MongoDB and DSA.',
      projects:'Study Planner / Student Task Management System and personal portfolio.',
      education:'KCC Institute of Technology and Management, AKTU — B.Tech CSE.',
      github:'github.com/adityachauhan4u',
      dsa:'Currently practicing Java and data structures. See the LeetCode tracker above.',
      journey:'From CSE fundamentals to web projects and software engineering internship preparation.',
      contact:'Find GitHub, LinkedIn and email in the Contact section.',
      resume:'Open the resume icon in the Contact section.'
    };
    function print(line, kind) {const div=document.createElement('div');div.className=kind||'';div.textContent=line;$('pu-output').append(div);$('pu-output').scrollTop=$('pu-output').scrollHeight;}
    function run(raw) {
      const command=raw.trim().toLowerCase();
      if(!command)return;
      if(command==='clear'){$('pu-output').replaceChildren();return;}
      print('❯ '+raw,'pu-command'); print(Object.hasOwn(replies,command)?replies[command]:'Unknown command. Type help.');
    }
    $('pu-form').addEventListener('submit',e=>{e.preventDefault();run($('pu-input').value);$('pu-input').value='';$('pu-input').focus();});
    wrapper.querySelectorAll('[data-pu-command]').forEach(b=>b.addEventListener('click',()=>run(b.dataset.puCommand)));

    const validNum = value => typeof value==='number'&&Number.isFinite(value)&&value>=0;
    const dateKey = date => Math.floor(Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate())/1000);
    function heat(calendar) {
      $('pu-heat').replaceChildren();
      for(let i=27;i>=0;i--){
        const day=new Date(Date.now()-i*86400000), cell=document.createElement('span');
        const n=calendar ? Number(calendar[dateKey(day)]||0):null;
        cell.dataset.level=n===null?0:Math.min(4,n);
        cell.title=day.toISOString().slice(0,10)+': '+(n===null?'Unavailable':n+' submissions');
        $('pu-heat').append(cell);
      }
    }
    function showStats(solved, cal) {
      const fields={total:'solvedProblem',easy:'easySolved',medium:'mediumSolved',hard:'hardSolved'};
      let found=false;
      for(const [id,key] of Object.entries(fields)){
        const n=solved?.[key]; $('pu-'+id).textContent=validNum(n)?n:'—';found ||=validNum(n);
      }
      const calendarRaw=cal?.submissionCalendar ?? cal?.matchedUser?.userCalendar?.submissionCalendar;
      let calendar=null;try{const value=typeof calendarRaw==='string'?JSON.parse(calendarRaw):calendarRaw;if(value&&typeof value==='object'&&!Array.isArray(value))calendar=value;}catch{}
      const streak=cal?.streak??cal?.matchedUser?.userCalendar?.streak;
      $('pu-streak').textContent=validNum(streak)?streak:'—';
      heat(calendar);
      $('pu-dsa-status').textContent=found?'Public stats · Submission activity'+(calendar?'':' unavailable')+' · May be delayed.':'Stats unavailable. Check your public username or open LeetCode.';
      return found;
    }
    async function get(path) {
      const res=await fetch(API+'/'+encodeURIComponent(LEETCODE_USERNAME)+'/'+path,{signal:AbortSignal.timeout(20000)});
      if(!res.ok)throw new Error('HTTP '+res.status);return res.json();
    }
    let busy=false;
    async function refresh(force=false){
      if(busy)return;
      heat(null);
      if(!/^[A-Za-z0-9_-]{1,100}$/.test(LEETCODE_USERNAME)){
        $('pu-refresh').disabled=true;
        return;
      }
      $('pu-lc-link').href='https://leetcode.com/u/'+encodeURIComponent(LEETCODE_USERNAME)+'/';
      const cacheKey='portfolio-leetcode-v1:'+LEETCODE_USERNAME;
      try{const cached=JSON.parse(sessionStorage.getItem(cacheKey));if(!force&&cached&&Date.now()-cached.time<600000){showStats(cached.solved,cached.cal);return;}}catch{}
      busy=true;$('pu-refresh').disabled=true;$('pu-dsa-status').textContent='Loading public LeetCode stats…';
      try{
        const [a,b]=await Promise.allSettled([get('solved'),get('calendar')]);
        const solved=a.status==='fulfilled'?a.value:null,cal=b.status==='fulfilled'?b.value:null;
        if(showStats(solved,cal)){try{sessionStorage.setItem(cacheKey,JSON.stringify({time:Date.now(),solved,cal}));}catch{}}
      }finally{busy=false;$('pu-refresh').disabled=false;}
    }
    $('pu-refresh').addEventListener('click',()=>refresh(true));
    refresh();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
const LEETCODE_USERNAME = 'adityachauhan4u';