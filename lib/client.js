import {T,HI,PR,DAYSET,REF,X} from './text';
import {wordRisk} from './safety';

let auth=null,paint=()=>{};
// called by app/sanctuary.js when someone signs in or out
export function setAuth(a){auth=a;paint()}

export function start(){
let turns=[];
const $=i=>document.getElementById(i),root=document.documentElement;
const PLATE={p:{src:'/plate-p.jpg',f:[[0.5049, 0.2736, 0.0875], [0.2821, 0.3713, 0.0798], [0.6969, 0.3258, 0.0792]],a:.5625},l:{src:'/plate-l.jpg',f:[[0.7576, 0.4258, 0.1461], [0.6159, 0.5873, 0.1335], [0.8669, 0.5159, 0.1342]],a:1.6}};
// ---- candlelight: photo plate + live flame
const cv=$('stage'),gl=cv.getContext('webgl',{antialias:false,alpha:false}),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let near=0,light=still?1:0,busy=0,wantBusy=0,U={},tex={},ready=false,last=0,clock=0;
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;uniform vec2 res,isz,ioff;uniform float t,li,bu,fe;uniform vec3 f0,f1,f2;uniform sampler2D tx;
float h(float n){return fract(sin(n)*43758.5453);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 flame(vec2 px,vec3 f,float s,float soft){
 float H=f.z*isz.y*(1.+.05*(n1(t*2.3+s)-.5)+.09*(n1(t*5.1+s)-.5)*(.4+bu)+.14*bu)*smoothstep(0.,.6,li);
 vec2 p=(px-(ioff+f.xy*isz));p.y=-p.y;p/=max(H,1.);
 float y=p.y;float sw=(n1(t*1.1+s*3.)-.5)*.13+(n1(t*3.7+s)-.5)*.05;p.x-=sw*y*y;
 float yy=clamp((y+.05)/1.05,0.,1.);
 float w=.178*pow(yy,.42)*pow(1.-yy,.72)*1.72;
 float d=abs(p.x)/max(w,.001);
 float e=mix(.42,.8,soft);
 float body=(1.-smoothstep(1.-e,1.+e*.35,d))*smoothstep(0.,.06,yy)*(1.-smoothstep(.9,1.,yy));
 float core=(1.-smoothstep(.1,1.05,d))*smoothstep(.12,.42,yy)*(1.-smoothstep(.62,1.,yy)*.55);
 vec3 c=mix(vec3(1.,.43,.10),vec3(1.,.80,.42),core)*body*mix(.55,1.35,smoothstep(.05,.4,yy));
 c+=vec3(1.,.93,.74)*core*1.15;
 c+=vec3(.10,.22,.85)*body*smoothstep(.45,1.,d)*(1.-smoothstep(.02,.26,yy))*.8;
 c*=step(.001,yy)*step(yy,.985);
 vec2 q=p-vec2(0.,.45);float r=length(q*vec2(1.,.8));
 c+=vec3(1.,.50,.17)*(.26*exp(-r*2.6)+.055*exp(-r*.75))*(1.+.5*bu)*smoothstep(0.,1.,li);
 return c;}
void main(){vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);vec2 uv=(px-ioff)/isz;
 vec3 c=texture2D(tx,clamp(uv,0.,1.)).rgb;c*=smoothstep(0.,fe,uv.x)*smoothstep(1.,1.-fe,uv.x)*(1.-smoothstep(.96,1.,uv.y))*step(0.,uv.y);
 c=pow(c,vec3(2.2))*vec3(1.05,.97,.86);
 float r=length((uv-f0.xy)*vec2(isz.x/isz.y,1.));
 float fl=1.+(n1(t*2.3)-.5)*.10+(n1(t*6.1+4.)-.5)*.07+.22*bu;fl=mix(fl,1.,smoothstep(.0,1.2,r)*.4);
 float a=smoothstep(0.,1.,li);c*=mix(.004,1.,a*a)*fl;
 c+=flame(px,f0,1.,0.)+flame(px,f1,7.,.5)*.85+flame(px,f2,13.,.5)*.85;
 c*=1.-smoothstep(res.x>res.y?.95:.8,1.,px.y/res.y);c=1.-exp(-c*1.25);c=pow(c,vec3(1./2.2));c+=(h2(px+fract(t)*61.)-.5)*.022;gl_FragColor=vec4(c,1.);}`;
if(gl){const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},P=gl.createProgram();
gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
for(const k of['res','isz','ioff','t','li','bu','fe','f0','f1','f2'])U[k]=gl.getUniformLocation(P,k)}
function draw(W,H,card){const wide=!card&&(innerWidth>=860||innerWidth>=innerHeight),k=wide?'l':'p',p=PLATE[k];if(!tex[k])return;
let w,h,x,y;if(card){w=W*1.02;h=w/p.a;x=-W*.01;y=-h*.1}else if(wide){w=Math.max(W,H*p.a);h=w/p.a;x=(W-w)*.72;y=(H-h)*.6;}else{w=H*p.a*(1-.34*near);h=w/p.a;x=(W-w)/2;y=-h*.075*(1-near)+H*.0*near}
gl.viewport(0,0,W,H);gl.bindTexture(gl.TEXTURE_2D,tex[k]);gl.uniform2f(U.res,W,H);gl.uniform2f(U.isz,w,h);gl.uniform2f(U.ioff,x,y);gl.uniform1f(U.t,still?3:clock);gl.uniform1f(U.li,card?1:light);gl.uniform1f(U.bu,card?0:busy);gl.uniform1f(U.fe,card||wide||w<=W?(w<W?.34:.12):.05);
p.f.forEach((f,i)=>gl.uniform3f(U['f'+i],...f));gl.drawArrays(gl.TRIANGLES,0,3)}
function size(){const d=Math.min(devicePixelRatio||1,1.6);cv.width=Math.round(cv.clientWidth*d);cv.height=Math.round(cv.clientHeight*d);if(still&&ready)draw(cv.width,cv.height)}
function frame(n){requestAnimationFrame(frame);if(n-last<30||scrollY>innerHeight)return;const dt=Math.min((n-last)/1000,.1);last=n;clock+=dt;light=Math.min(1,light+dt/2.6);busy+=(wantBusy-busy)*Math.min(1,dt*2.2);near+=((document.body.classList.contains('praying')?1:0)-near)*Math.min(1,dt*3.2);draw(cv.width,cv.height)}
if(gl){const ro=new ResizeObserver(size);ro.observe(cv);let c=0;for(const k in PLATE){const im=new Image();im.onload=()=>{const x=tex[k]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);
for(const[q,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,q,v);
if(++c===2){ready=true;size();if(!still)requestAnimationFrame(frame)}};im.src=PLATE[k].src}}
// ---- app
let hk=0;if(!still)setInterval(()=>{if(view!=='v1'||document.hidden)return;$('hi').className='o';setTimeout(()=>{hk=(hk+1)%4;$('hi').textContent=HI[hk];$('hi').lang=['ht','en','fr','es'][hk];$('hi').className=''},900)},4600);
// words arrive one at a time, like a voice
function say(el,txt,from){el.textContent='';let n=0;for(const w of txt.split(' ')){const s=document.createElement('span');s.className='w';s.style.animationDelay=(from+n++*.085)+'s';s.textContent=w;el.append(s,' ')}return from+n*.085}
function prayer(t,from){const p=$('pray');p.className=t?'cap'+(t.length>150?' long':''):'';say(p,t,from)}
let req=0,L='en',mood=-1,cur=null,J=[],tm,view='v1';
function go(v){view=v;for(const i of['v1','v2','v3','v4','v5','v6','v7'])$(i).hidden=i!==v;$('nav').hidden=v==='v1';if(v!=='v5'||step<0)document.body.classList.remove('praying');tabs();today();gate();if(scrollY>40)scrollTo({top:0,behavior:'smooth'})}
function moods(){$('moods').innerHTML=T[L].m.map((m,i)=>`<button data-i="${i}" aria-pressed="${i===mood}">${m[0]}</button>`).join('');gate()}
function gate(){$('send').disabled=!!wantBusy||(mood<0&&!$('msg').value.trim())}
function journal(){$('list').replaceChildren(...J.map((p,i)=>{const w=el('div','e'),b=el('button','',T[L].del);b.dataset.d=i;w.append(el('span','',p),b);return w}))}
function quiet(){req++;try{speechSynthesis.cancel()}catch(e){}clearTimeout(tm);wantBusy=0}
function lang(l){L=l;root.lang=l;const t=T[l];document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);$('msg').placeholder=t.ph;$('lang').textContent=t.n.split(' ')[0];quiet();moods();journal();store();paint()}
$('langs').innerHTML=Object.keys(T).map(k=>`<button data-l="${k}" lang="${k}">${T[k].n}</button>`).join('');
$('langs').onclick=e=>{if(e.target.dataset.l){lang(e.target.dataset.l);try{localStorage.setItem('konsey-seen','1')}catch(e){}go('v2')}};
$('lang').onclick=()=>{quiet();go('v1')};
$('moods').onclick=e=>{const i=e.target.dataset.i;if(i===undefined)return;mood=mood===+i?-1:+i;moods()};
$('msg').oninput=gate;
$('again').onclick=$('back').onclick=()=>{if(at){tab(at);return}quiet();turns=[];mood=-1;$('msg').value='';moods();go('v2')};
$('send').onclick=async()=>{const message=$('msg').value.trim(),m=mood,id=++req,l=L;at=0;if(wordRisk(message)){show({kind:'crisis'},m);return}wantBusy=1;gate();
let d;const slow=new Promise(r=>setTimeout(r,1600));
try{const c=new AbortController(),k=setTimeout(()=>c.abort(),45000);
const r=await fetch('/api/sanktye',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({message,mood:m,lang:l,history:turns}),signal:c.signal});clearTimeout(k);
d=r.status===429?{kind:'busy'}:r.ok?await r.json():{kind:'error'}}catch(e){d={kind:'error'}}
await slow;if(id!==req)return;if(d.kind==='reply')turns=[...turns,{who:'person',text:message||T[l].m[m][0]},{who:'sanktye',text:d.reply}].slice(-8);show(d,m)};
function show(d,m){quiet();gate();const t=T[L],k=d.kind,talk=k==='reply'||k==='error';$('again').textContent=t.again;$('more').textContent=t.more;$('more').hidden=k!=='reply';$('pic').hidden=$('share').hidden=true;$('note').textContent=k==='reply'&&d.abuse?t.safe:'';
const fall=m>=0?t.m[m][2]:t.any[1];cur=k==='reply'?[d.reply,d.prayer]:k==='error'?['',fall]:null;
const e=say($('rep'),k==='reply'?d.reply:k==='crisis'?t.care:k==='busy'?t.busy:t.err,0);prayer(talk?cur[1]:'',e+.5);$('sig').hidden=k!=='reply';$('h3').hidden=k==='crisis';
document.querySelectorAll('.x').forEach(b=>b.hidden=!talk);go('v3')}
$('hear').onclick=()=>{try{const v=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith(L));if(!v){$('note').textContent=T[L].nov;return}
speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(cur.join(' '));u.voice=v;u.lang=v.lang;u.rate=.85;speechSynthesis.speak(u)}catch(e){$('note').textContent=T[L].nov}};
$('hm').onclick=()=>{$('h3').hidden=false;quiet();cur=['',T[L].hail];$('rep').textContent='';prayer(cur[1],0);$('sig').hidden=true;$('hm').hidden=true;$('pic').hidden=$('share').hidden=true;$('note').textContent='';scrollTo({top:0,behavior:'smooth'})};
$('keep').onclick=()=>{if(!J.includes(cur[1]))J.unshift(cur[1]);journal();store();$('note').textContent=T[L].kept};
$('list').onclick=e=>{const d=e.target.dataset.d;if(d!==undefined){J.splice(+d,1);journal();store()}};
$('make').onclick=()=>{const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');x.fillStyle='#050403';x.fillRect(0,0,1080,1350);
if(gl&&ready){const w=cv.width,h=cv.height;cv.width=1080;cv.height=1650;draw(1080,1650,true);x.drawImage(cv,0,0);cv.width=w;cv.height=h;draw(w,h)}
const g=x.createLinearGradient(0,850,0,990);g.addColorStop(0,'rgba(5,4,3,0)');g.addColorStop(1,'rgba(5,4,3,.97)');x.fillStyle=g;x.fillRect(0,760,1080,590);
x.fillStyle='#f3e9da';x.textAlign='center';const big=cur[1].length<150,xl=cur[1].length>330,lh=big?76:xl?39:50;x.font=(big?62:xl?31:42)+'px "Quintessential",Georgia,serif';let ln='',ls=[];cur[1].split(' ').forEach(w=>{if(x.measureText(ln+w).width>860){ls.push(ln);ln=''}ln+=w+' '});ls.push(ln);
const y=1110-(ls.length-1)*lh/2;ls.forEach((l,i)=>x.fillText(l.trim(),540,y+i*lh));x.fillStyle='#c0b19d';x.font='34px "Quintessential",Georgia,serif';x.fillText('Konsey Espirityèl',540,1312);
$('pic').src=c.toDataURL('image/jpeg',.92);$('pic').alt=cur[1];$('pic').hidden=false;$('share').textContent=T[L].share;$('share').hidden=false;$('pic').scrollIntoView({behavior:'smooth',block:'nearest'})};
// ---- reasons to come back: rosary, nine-day candles, prayer book, daily verse
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d},key=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
let S={C:[],r:null,n:0},at=0;
function load(){try{const s=JSON.parse(localStorage.getItem('konsey1')||'null');if(s){S=Object.assign(S,s.S);J=s.J||[];return s.L}}catch(e){}}
function store(){try{localStorage.setItem('konsey1',JSON.stringify({S,J,L}))}catch(e){}}
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
// rosary: every step of the five decades
const ST=[['sign'],['creed'],['of',0,0],['hm',0,1],['hm',0,2],['hm',0,3],['gb',0,4]];
for(let m=1;m<6;m++){ST.push(['of',m,0]);for(let b=1;b<11;b++)ST.push(['hm',m,b]);ST.push(['gb',m,11])}ST.push(['sr'],['sign']);
let step=-1,set=DAYSET[day().getDay()];
function rosHome(){step=-1;const x=X[L],same=S.r&&S.r.d===key(day());document.body.classList.remove('praying');$('r1').hidden=false;$('r2').hidden=true;
$('rt').textContent=x.ros;$('rs').replaceChildren(...x.sets.map((s,i)=>{const b=el('button','',s);b.setAttribute('aria-pressed',i===set);b.onclick=()=>{set=i;rosHome()};return b}));
$('rl').replaceChildren(...x.ms[set].map(m=>el('li','',m)));$('rgo').textContent=x.beg;$('rres').textContent=x.res;$('rres').hidden=!same;$('rn').textContent=S.n?x.cnt(S.n):''}
function rosStep(i){const x=X[L];if(i<0)return rosHome();
if(i>=ST.length){S.n++;S.r=null;store();rosHome();$('rt').textContent=x.done;$('rn').textContent=x.cnt(S.n)+'. '+x.tom+' '+x.sets[DAYSET[day(1).getDay()]]+'.';scrollTo({top:0});return}
step=i;S.r={d:key(day()),i,set};store();document.body.classList.add('praying');$('r1').hidden=true;$('r2').hidden=false;
const[k,m,b]=ST[i],p=PR[L][k],prev=$('rp').dataset.k;
$('rm').textContent=m?x.of5(m):'';const h=m?x.ms[set][m-1]:p[0];if($('rh').textContent!==h)$('rh').textContent=h;
const[bk,rf]=m?REF[set][m-1].split(' '):[];$('rr').textContent=m?x.bk[bk]+' '+rf:'';
if(prev!==k+L){$('rp').dataset.k=k+L;$('rp').className='big'+(p[1].length>420?' xl':'');$('rp').textContent=p[1]}
const N=m===undefined?0:m?12:5;$('beads').replaceChildren(...Array.from({length:N},(_,j)=>{const e=el('i',(j===0?'B ':'')+(j===N-1?'E ':'')+(j<b?'on':j===b?'now':''));e.style.setProperty('--y',(m?-Math.pow((j-5.5)/5.5,2)*13:-Math.pow((j-2)/2,2)*6)+'px');return e}));
$('beads').setAttribute('aria-label',k==='hm'?b+' / '+(m?10:3):p[0]);$('rnx').textContent=x.nx;$('rpv').textContent=x.pv;
try{navigator.vibrate&&navigator.vibrate(k==='hm'?12:30)}catch(e){}}
$('rgo').onclick=()=>rosStep(0);$('rres').onclick=()=>{set=S.r.set;rosStep(S.r.i)};$('rnx').onclick=()=>{const a=ST[step],b=ST[step+1];rosStep(step+1);if(!b||a[0]!==b[0])scrollTo({top:0})};$('rpv').onclick=()=>rosStep(step-1);
addEventListener('keydown',e=>{if(view!=='v5'||step<0)return;if(e.key==='ArrowRight')rosStep(step+1);if(e.key==='ArrowLeft')rosStep(step-1)});
// nine-day candles
function candles(){const x=X[L],td=key(day());$('ct').textContent=x.ch;$('cn').placeholder=x.cn;$('cn').setAttribute('aria-label',x.cn);$('cb').textContent=x.cb;$('cf').textContent=x.cf;
$('cl').replaceChildren(...S.C.map((c,i)=>{const w=el('div','c'),did=c.d.includes(td),full=c.d.length>=9;w.append(el('h2','',c.n));const l=el('div','nine');for(let j=0;j<9;j++)l.append(el('i',j<c.d.length?'on':''));w.append(l,el('p','fine',full?x.cx:did?x.cd(c.d.length)+'. '+x.ct:x.cd(c.d.length+1)));
const a=el('div','acts');if(!full){const b=el('button','lit',x.cp);b.onclick=()=>{if(!c.d.includes(td)){c.d.push(td);store()}wantBusy=1;setTimeout(()=>wantBusy=0,2600);read(c.n,x.cpr(c.n))};a.append(b)}
const r=el('button','',x.rm);r.onclick=()=>{S.C.splice(i,1);store();candles()};a.append(r);w.append(a);return w}));today()}
$('cform').onsubmit=e=>{e.preventDefault();const n=$('cn').value.trim();if(!n){$('cn').focus();return}S.C.unshift({n,d:[]});$('cn').value='';store();wantBusy=1;setTimeout(()=>wantBusy=0,2600);candles()};
// prayer book
function read(title,text){quiet2();$('share').hidden=true;cur=['',text];$('rep').textContent=title;prayer(text,.2);$('sig').hidden=$('more').hidden=true;$('pic').hidden=true;$('note').textContent='';$('h3').hidden=true;document.querySelectorAll('.x').forEach(b=>b.hidden=false);$('hm').hidden=true;$('again').textContent=X[L].pv;go('v3')}
function quiet2(){req++;try{speechSynthesis.cancel()}catch(e){}clearTimeout(tm)}
function book(){const x=X[L];$('pt').textContent=x.pt;const it=['ph','of','hm','gb','sr'].map(k=>{const b=el('button','',PR[L][k][0]);b.onclick=()=>read(...PR[L][k]);return b});
if(J.length){const b=el('button','',x.jl);b.onclick=()=>{$('back').textContent=x.pv;go('v4')};it.push(b)}$('pl').replaceChildren(...it)}
// daily verse and what is waiting today
function today(){const x=X[L],v=x.vs[(day().getDay()+6)%7],c=S.C.find(c=>c.d.length<9&&!c.d.includes(key(day())));$('vq').textContent=v[0];$('vr').textContent=v[1]+x.own;
$('tr').textContent=x.ros+': '+x.sets[DAYSET[day().getDay()]];$('tc').textContent=c?c.n+', '+x.cd(c.d.length+1).toLowerCase():x.ch}
$('tr').onclick=()=>tab(1);$('tc').onclick=()=>tab(2);
function tab(i){at=i;quiet();if(i===1){set=DAYSET[day().getDay()];rosHome()}if(i===2)candles();if(i===3)book();go(['v2','v5','v6','v7'][i])}
function tabs(){$('tabs').replaceChildren(...X[L].tabs.map((t,i)=>{const b=el('button','',t);b.onclick=()=>tab(i);const on=at===i;if(on)b.setAttribute('aria-current','page');return b}));$('tabs').hidden=view==='v1'}

try{speechSynthesis.getVoices()}catch(e){}
$('share').onclick=async()=>{const b=await(await fetch($('pic').src)).blob(),f=new File([b],'konsey-espirityel.jpg',{type:'image/jpeg'});
if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){}return}
const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
$('more').onclick=()=>{quiet();mood=-1;$('msg').value='';moods();go('v2');$('msg').focus({preventScroll:true})};
paint=()=>{$('sign').hidden=!auth;if(auth)$('sign').textContent=auth.signedIn?T[L].out:T[L].sign};
$('sign').onclick=()=>auth&&(auth.signedIn?auth.out():auth.open());
const saved=load();let seen=false;try{seen=!!localStorage.getItem('konsey-seen')}catch(e){}
lang(T[saved]?saved:'en');go(saved&&seen?'v2':'v1');
}
