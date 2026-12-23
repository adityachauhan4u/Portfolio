// Edit these details to personalize your portfolio.
const profile={name:'Aditya Chauhan',photo:'profile.jpeg',github:'https://github.com/adityachauhan4u',linkedin:'https://www.linkedin.com/in/adityachauhan4u',instagram:'https://www.instagram.com/adityachauhan4u/',phone:'+917007432285',email:'adityachauhan8127@gmail.com',college:'KCC Institute of Technology and Management',skills:['HTML','CSS','JavaScript','Java','C','Node.js (learning)','Express (learning)','MongoDB (learning)'],certificates:[{"title":"Delta (Full Stack Web Development)","issuer":"Apna College","url":"certificates/apna-college-delta.pdf"},{"title":"Oracle Fusion Cloud Applications ERP Process Essentials Certified - Rel 1","issuer":"Oracle University","date":"December 14, 2026","url":"certificates/oracle-fusion-cloud-erp.pdf"}]};
const $=s=>document.querySelector(s);const panel=$('#panel'), content=$('#panel-content');
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,label)=>url?'<a href="'+safe(url)+'" target="_blank" rel="noopener">'+label+' ↗</a>':'<p>Profile link not added yet. Edit profile in script.js.</p>';
const detail=(title,body)=>'<div class="detail"><h3>'+title+'</h3>'+body+'</div>';
const pages={
about:()=>'<div class="about-cover"><img class="about-photo" src="profile.jpeg" alt="'+safe(profile.name)+'"><div><span class="tag">GET TO KNOW ME</span><h2>'+safe(profile.name)+'</h2><p>Computer Science Student · Aspiring Software Developer</p></div></div>'+detail('My story','<p>I am pursuing B.Tech in Computer Science and Engineering at KCC Institute of Technology and Management, affiliated with AKTU. I am passionate about building useful web applications and developing strong problem-solving skills.</p><p>I am currently learning Java, data structures and algorithms, and full-stack web development. My goal is to grow into a skilled software engineer and contribute to meaningful technology projects.</p>')+detail('Education','<p>B.Tech — Computer Science & Engineering<br>'+safe(profile.college)+'<br>Greater Noida, India · AKTU</p>')+detail('What I am learning','<div class="chips">'+profile.skills.map(s=>'<span>'+safe(s)+'</span>').join('')+'</div>')+detail('My project','<p>Study Planner / Student Task Management System — a college project for organizing study plans and student tasks.</p>')+detail('Connect with me','<div class="about-social">'+link(profile.github,'GitHub')+link(profile.linkedin,'LinkedIn')+link(profile.instagram,'Instagram')+'<a href="mailto:'+safe(profile.email)+'">Email ↗</a></div>'),

skills:()=>'<div class="chips">'+profile.skills.map(s=>'<span>'+safe(s)+'</span>').join('')+'</div>',
expertise:()=>detail('Web development','<p>Building responsive websites and learning full-stack development.</p>')+detail('Java & DSA','<p>Practicing programming and problem solving.</p>')+detail('Computer science','<p>Building core CS knowledge through B.Tech coursework.</p>'),
education:()=>detail('B.Tech – Computer Science & Engineering','<p>'+safe(profile.college)+'<br>AKTU · Greater Noida</p>'),
projects:()=>detail('Study Planner / Student Task Management','<p>A college mini-project focused on organizing study plans, assignments and student tasks.</p><div class="chips"><span>HTML</span><span>CSS</span><span>JavaScript</span></div>'),
certificates:()=>profile.certificates.length?profile.certificates.map(c=>detail(safe(c.title),'<p>'+safe(c.issuer)+(c.date?' · '+safe(c.date):'')+'</p>'+link(c.url,'View certificate (PDF)'))).join(''):'<p>No certificates added yet. Add your verified certificates in script.js.</p>',
github:()=>detail('GitHub',link(profile.github,'View GitHub profile'))+detail('Full contribution graph',link(profile.github+'#year-list','Open GitHub activity'))+detail('Recent public activity','<p id="gh-modal-status">'+safe(ghState.message)+'</p>'+ghState.events.slice(0,12).map(e=>'<p>'+safe(e.type.replace(/Event$/,''))+' · '+safe(e.repo.name)+' · '+safe(new Date(e.created_at).toLocaleDateString())+'</p>').join('')),
linkedin:()=>detail('LinkedIn',link(profile.linkedin,'View LinkedIn profile')),
contact:()=>detail('Get in touch',profile.email?'<a href="mailto:'+safe(profile.email)+'">'+safe(profile.email)+'</a>':'<p>Email not added yet. Update profile.email in script.js.</p>')+detail('Social profiles',link(profile.github,'GitHub')+' '+link(profile.linkedin,'LinkedIn')+' '+link(profile.instagram,'Instagram')+' '+link('https://wa.me/917007432285','WhatsApp')+' <a href="tel:+917007432285">Call: +91 70074 32285</a>'),
ask:()=>'<p>Choose a question for a quick answer from my portfolio.</p><div class="ask-buttons"><button data-answer="skills">What skills?</button><button data-answer="projects">What projects?</button><button data-answer="education">Where do you study?</button></div><div class="answer" id="answer">Select a question above.</div>'
};
document.querySelectorAll('[data-panel]').forEach(b=>b.addEventListener('click',()=>{let key=b.dataset.panel;$('#panel-title').textContent=key;content.innerHTML=pages[key]();panel.showModal()}));
$('#close').onclick=()=>panel.close();panel.addEventListener('click',e=>{if(e.target===panel)panel.close();let key=e.target.dataset.answer;if(key)$('#answer').innerHTML=pages[key]()});
$('#theme').onclick=()=>{let light=document.body.classList.toggle('light');$('#theme').textContent=light?'☾':'☀';localStorage.setItem('theme',light?'light':'dark')};
if(localStorage.getItem('theme')==='light'){document.body.classList.add('light');$('#theme').textContent='☾'}
// Cinematic particle opening. Text is formed from the profile name.
(function cinematicIntro(){
 const intro=$('#intro'), canvas=$('#intro-canvas'), ctx=canvas.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let W,H,D,particles=[],frame=0,ended=false,start=performance.now();
 const duration=4300;
 function finish(){
  if(ended)return;ended=true;cancelAnimationFrame(frame);window.removeEventListener('resize',resize);
  intro.classList.add('done');document.body.classList.remove('opening');
  setTimeout(()=>{intro.hidden=true},650);
 }
 $('#skip').onclick=finish;intro.addEventListener('click',finish);
 if(reduced||!ctx){finish();return}
 document.body.classList.add('opening');
 function resize(){
  W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,2);
  canvas.width=W*D;canvas.height=H*D;ctx.setTransform(D,0,0,D,0,0);
  const mask=document.createElement('canvas');mask.width=W;mask.height=H;const m=mask.getContext('2d');
  const title=profile.name.toUpperCase();
  let size=Math.min(W*.092,68);m.font='900 '+size+'px Arial';
  while(m.measureText(title).width>W*.87){size--;m.font='900 '+size+'px Arial'}
  m.fillStyle='#fff';m.textAlign='center';m.textBaseline='middle';m.fillText(title,W/2,H*.48);
  const pixels=m.getImageData(0,0,W,H).data, targets=[];
  const step=W<600?2:3;
  for(let y=0;y<H;y+=step)for(let x=0;x<W;x+=step)if(pixels[(y*W+x)*4+3]>120)targets.push([x,y]);
  const count=Math.min(2100,Math.max(1000,targets.length));
  particles=Array.from({length:count},(_,i)=>{
   const target=targets[i%targets.length]||[W/2,H*.48], angle=Math.random()*Math.PI*2;
   return {tx:target[0],ty:target[1],sx:W/2+Math.cos(angle)*(W*.4+Math.random()*W*.6),sy:H*.48+Math.sin(angle)*(H*.32+Math.random()*H*.5),angle,seed:Math.random()*6.28,size:.65+Math.random()*1.15,delay:Math.random()*.22,hue:164+Math.random()*35};
  });
 }
 function draw(now){
  if(ended)return;
  const t=(now-start)/duration,clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>x*x*(3-2*x);
  ctx.clearRect(0,0,W,H);
  const glow=ctx.createRadialGradient(W/2,H*.48,0,W/2,H*.48,W*.62);
  glow.addColorStop(0,'rgba(0,85,107,'+(.13*Math.sin(Math.PI*clamp(t)))+')');glow.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
  for(const p of particles){
   const q=smooth(clamp((t-.08-p.delay)/.57)),fade=clamp(t*9)*clamp((1.03-t)*12);
   const swirl=(1-q)*Math.sin(t*13+p.seed)*38;
   const jitter=(1-q)*6+Math.max(0,.88-t)*1.4;
   const x=p.sx+(p.tx-p.sx)*q+Math.cos(p.angle)*swirl+Math.sin(t*40+p.seed)*jitter;
   const y=p.sy+(p.ty-p.sy)*q+Math.sin(p.angle)*swirl+Math.cos(t*35+p.seed)*jitter;
   const trail=(1-q)*(.25+.5*Math.sin(p.seed)**2);
   ctx.strokeStyle='hsla('+p.hue+',90%,60%,'+(fade*trail*.48)+')';ctx.lineWidth=.6;
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(p.sx-p.tx)*trail*.13,y+(p.sy-p.ty)*trail*.13);ctx.stroke();
   ctx.fillStyle='hsla('+p.hue+',92%,'+(62+Math.sin(p.seed+t*19)*15)+'%,'+(fade*(.45+q*.5))+')';
   ctx.fillRect(x,y,p.size,p.size);
  }
  if(t>.77){ctx.textAlign='center';ctx.font='600 10px monospace';ctx.fillStyle='rgba(160,245,228,'+Math.sin(Math.PI*clamp((t-.77)/.23))*.8+')';ctx.fillText('D E V E L O P E R  /  P O R T F O L I O',W/2,H*.48+48)}
  if(t>=1)finish();else frame=requestAnimationFrame(draw);
 }
 resize();window.addEventListener('resize',resize);frame=requestAnimationFrame(draw);
})();
function tick(){$('#clock').textContent=new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour12:true})+' IST'}tick();setInterval(tick,1000);$('#year').textContent=new Date().getFullYear();
$('#name').innerHTML=profile.name.split(' ').map(safe).join('<br>')+'<span>.</span>';if(profile.photo){let img=new Image();img.src=profile.photo;img.alt=profile.name;$('#portrait').replaceChildren(img)}


// Local photo customization. Photo stays in this browser, not on a server.
function renderPortrait(src){const img=new Image();img.alt=profile.name;img.src=src;$('#portrait').classList.add('has-photo');$('#portrait').replaceChildren(img)}
try{const saved=localStorage.getItem('portfolio-photo-v2');if(saved)renderPortrait(saved);else if(profile.photo)renderPortrait(profile.photo)}catch{}
$('#photo-file').addEventListener('change',e=>{
 const file=e.target.files[0];if(!file||!file.type.startsWith('image/'))return;
 const url=URL.createObjectURL(file),img=new Image();
 img.onload=()=>{const c=document.createElement('canvas'),scale=Math.min(1,900/Math.max(img.width,img.height));c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);c.getContext('2d').drawImage(img,0,0,c.width,c.height);const data=c.toDataURL('image/jpeg',.85);renderPortrait(data);try{localStorage.setItem('portfolio-photo-v2',data)}catch{}URL.revokeObjectURL(url)};
 img.onerror=()=>URL.revokeObjectURL(url);img.src=url;
});
function locationTime(){$('#location-clock').textContent=new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour12:true})}locationTime();setInterval(locationTime,1000);
$('#locate').onclick=()=>{
 const result=$('#location-result');if(!navigator.geolocation){result.textContent='Location is not supported by this browser.';return}
 result.textContent='Requesting your permission…';
 navigator.geolocation.getCurrentPosition(({coords})=>{const lat=coords.latitude.toFixed(4),lon=coords.longitude.toFixed(4);result.textContent='Your current coordinates: '+lat+', '+lon;$('#map-link').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(lat+','+lon)},()=>{result.textContent='Location unavailable. Allow permission and use HTTPS or localhost.'},{timeout:10000,maximumAge:0});
};

// Public GitHub API: no token or private information required.
const ghState={events:[],message:'Loading public activity…'};
const ghUser='adityachauhan4u';
function renderDays(events,available){
 const grid=$('#heatmap');grid.replaceChildren();
 const counts={};events.forEach(e=>{let day=e.created_at.slice(0,10);counts[day]=(counts[day]||0)+1});
 const today=new Date();
 for(let i=29;i>=0;i--){const day=new Date(today);day.setUTCDate(day.getUTCDate()-i);const date=day.toISOString().slice(0,10),n=counts[date]||0,cell=document.createElement('span');cell.className='heat';cell.dataset.level=available?Math.min(n,4):0;cell.title=date+': '+(available?n+' public events':'unavailable');grid.append(cell)}
}
async function githubFetch(path){
 const response=await fetch('https://api.github.com/users/'+ghUser+path,{headers:{Accept:'application/vnd.github+json'}});
 if(!response.ok)throw new Error('GitHub API '+response.status);
 return response.json();
}
async function loadGitHub(){
 renderDays([],false);$('#github-note').textContent='Loading GitHub public data…';
 const [user,activity]=await Promise.allSettled([githubFetch(''),(async()=>{let all=[];for(let page=1;page<=3;page++){const batch=await githubFetch('/events/public?per_page=100&page='+page);all.push(...batch);if(batch.length<100)break}return all})()]);
 if(user.status==='fulfilled'){$('#gh-repos').textContent=user.value.public_repos;$('#gh-followers').textContent=user.value.followers}
 if(activity.status==='fulfilled'){
 const cutoff=Date.now()-30*86400000;ghState.events=activity.value.filter(e=>Date.parse(e.created_at)>=cutoff);$('#gh-events').textContent=ghState.events.length;renderDays(ghState.events,true);
 ghState.message=ghState.events.length?'Showing recent public events.':'No recent public events returned by GitHub.';
 }else{ghState.message='GitHub activity could not load. Check internet or API limits; open the profile to see contributions.'}
 $('#github-note').textContent='@'+ghUser+' · '+ghState.message;
 const modalStatus=$('#gh-modal-status');if(modalStatus){content.innerHTML=pages.github()}
}
loadGitHub();

$('#skill-count').textContent=String(profile.skills.length).padStart(2,'0');$('#cert-count').textContent=String(profile.certificates.length).padStart(2,'0');
// AI Portfolio Assistant

document.addEventListener("DOMContentLoaded", () => {

    const chatbox = document.getElementById("ai-chatbox");
    const toggle = document.getElementById("ai-toggle");
    const close = document.getElementById("ai-close");
    const form = document.getElementById("ai-form");
    const input = document.getElementById("ai-input");
    const messages = document.getElementById("ai-messages");

    let busy = false;

    toggle.addEventListener("click", () => {
        chatbox.hidden = !chatbox.hidden;
    });

    close.addEventListener("click", () => {
        chatbox.hidden = true;
    });

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        const question = input.value.trim();

        if (!question || busy) return;

        busy = true;

        const userMessage = document.createElement("div");

        userMessage.className = "ai-user";
        userMessage.textContent = question;

        messages.appendChild(userMessage);

        input.value = "";

        const botMessage = document.createElement("div");

        botMessage.className = "ai-bot";
        botMessage.textContent = "AI is thinking...";

        messages.appendChild(botMessage);
        messages.scrollTop = messages.scrollHeight;

        try {

            const response = await fetch("/api/chat", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    message: question
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error);
            }

            botMessage.textContent = data.reply;

        } catch (error) {

            botMessage.textContent =
                "AI unavailable. Please check server and API key.";

            console.error(error);

        } finally {

            busy = false;
            messages.scrollTop = messages.scrollHeight;

        }
    });

});