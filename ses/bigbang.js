// SES · Genesis: a wordless performance in seven acts. Day 1..6, then Shabbat: you are the point, you write.
(function(){
 // the one link opens Adam, the man and the woman; the main page stays reachable with ?home or ?manifest
 if(!/manifest|home|lang/.test(location.search)){location.replace('/ses/adam.html');return}
 const ov=document.createElement('div');ov.id='sesG';
 ov.style.cssText='position:fixed;inset:0;z-index:99999;background:#000;touch-action:none;user-select:none;-webkit-user-select:none';
 const cv=document.createElement('canvas');cv.style.cssText='width:100%;height:100%;display:block';ov.appendChild(cv);
 document.documentElement.appendChild(ov);
 const g=cv.getContext('2d');let W,H,D,CX,CY,M;
 function rs(){D=Math.min(2,devicePixelRatio||1);W=cv.width=innerWidth*D;H=cv.height=innerHeight*D;CX=W/2;CY=H*.45;M=Math.min(W,H)}rs();addEventListener('resize',rs);
 const R=(a,b)=>a+Math.random()*(b-a),TAU=6.2832;
 const LET='אבגדהוזחטיכלמנסעפצקרשת'.split('');
 const COL=[[255,250,235],[170,200,255],[255,210,150],[255,160,200],[160,255,230],[200,170,255]];
 const col=(c,a)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
 let AC,MASTER,REV;const layers={};
 function audio(){if(AC)return;try{AC=new (window.AudioContext||window.webkitAudioContext)();MASTER=AC.createGain();MASTER.gain.value=.8;
  REV=AC.createConvolver();const L=AC.sampleRate*3.5,b=AC.createBuffer(2,L,AC.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.4)}REV.buffer=b;
  const wet=AC.createGain();wet.gain.value=.55;REV.connect(wet).connect(AC.destination);MASTER.connect(AC.destination);MASTER.connect(REV)}catch(e){}}
 function pad(name,freqs,vol,type){if(!AC||layers[name])return;const v=AC.createGain();v.gain.value=0;v.gain.linearRampToValueAtTime(vol,AC.currentTime+4);v.connect(MASTER);
  const os=freqs.map((f,i)=>{const o=AC.createOscillator();o.type=type||'sine';o.frequency.value=f;o.detune.value=(i%2?7:-7);const lf=AC.createOscillator(),lg=AC.createGain();lf.frequency.value=.07+i*.03;lg.gain.value=f*.004;lf.connect(lg).connect(o.frequency);lf.start();o.connect(v);o.start();return o});layers[name]={v,os}}
 function fade(name,t){const l=layers[name];if(!l)return;l.v.gain.cancelScheduledValues(AC.currentTime);l.v.gain.setValueAtTime(l.v.gain.value,AC.currentTime);l.v.gain.linearRampToValueAtTime(0,AC.currentTime+(t||4));setTimeout(()=>{l.os.forEach(o=>{try{o.stop()}catch(e){}})},(t||4)*1000+200);delete layers[name]}
 function note(f,dur,vol,type,glide){if(!AC)return;const o=AC.createOscillator(),v=AC.createGain();o.type=type||'sine';o.frequency.value=f;if(glide)o.frequency.exponentialRampToValueAtTime(f*glide,AC.currentTime+dur);v.gain.value=0;v.gain.linearRampToValueAtTime(vol,AC.currentTime+.02);v.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+dur);o.connect(v).connect(MASTER);o.start();o.stop(AC.currentTime+dur+.05)}
 function noise(dur,vol,fq){if(!AC)return;const n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*dur,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2);n.buffer=b;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=fq||200;const v=AC.createGain();v.gain.value=vol;n.connect(f).connect(v).connect(MASTER);n.start()}
 const SCALE=[0,3,5,7,10,12,15,17,19,22,24];const hz=(n,b)=>(b||110)*Math.pow(2,n/12);
 const stars=[...Array(1600)].map(()=>({x:R(-1,1),y:R(-1,1),z:R(.03,1),c:COL[(Math.random()*6)|0]}));
 const sparks=[...Array(1000)].map(()=>({a:R(0,TAU),s:Math.pow(Math.random(),.5),c:COL[(Math.random()*6)|0],sp:R(.6,1.4)}));
 const water=[...Array(500)].map(()=>({x:R(0,1),y:R(0,1),p:R(0,TAU),c:COL[1+((Math.random()*2)|0)]}));
 const birds=[...Array(260)].map((_,i)=>({x:R(0,1),y:R(.1,.8),vx:0,vy:0,ch:LET[i%22],c:COL[(Math.random()*6)|0]}));
 const souls=[...Array(700)].map((_,i)=>({a:R(0,TAU),r:R(.05,1),w:R(.2,1.2)*(Math.random()<.5?-1:1),ch:LET[i%22],c:COL[(Math.random()*6)|0],ph:R(0,TAU)}));
 let trees=[];function grow(x,y,a,l,d){if(d>8||l<3)return;const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;trees.push({x,y,x2,y2,d,b:'ACGT'[(Math.random()*4)|0]});grow(x2,y2,a-R(.25,.55),l*R(.68,.8),d+1);grow(x2,y2,a+R(.25,.55),l*R(.68,.8),d+1)}
 const PI='3141592653589793238462643383279502884197169399375105820974944592307816406286208998628034825342117067982148086513282306647093844609550582231725359408128481117450284102701938521105559644622948954930381964428810975665933446128475648233786783165271201909145648566923460348610454326648213393607260249141273724587006606315588174881520920962829254091715364367892590360011330530548820466521384146951941511609433057270365759591953092186117381932611793105118548074462379962749567351885752724891227938183011949129833673362440656643086021394946395224737190702179860943702770539217176293176752384674818467669405132';
 let tz=0;try{tz=-new Date().getTimezoneOffset()}catch(e){}const pos=((tz*7)%400+400)%400;const MYPI=PI.slice(pos,pos+12);
 const ACTS=[0,9,8,8,8,8,10];
 let phase=-1,last=performance.now();const t0=performance.now();let day=0,dayT=0,suck=0;
 function startDay(n){day=n;dayT=0;
  if(n===1){noise(4,1.1,160);note(hz(0,55),6,.25,'sine',.5);pad('d1',[hz(0,55),hz(7,55)],.16)}
  if(n===2){pad('d2',[hz(0),hz(7),hz(12)],.08,'triangle')}
  if(n===3){trees=[];for(let i=0;i<5;i++)grow(W*(.12+i*.19),H*.98,-Math.PI/2+R(-.15,.15),M*R(.17,.22),0)}
  if(n===4){pad('d4',[hz(24),hz(31),hz(36)],.035,'sine')}
  if(n===5){fade('d2',5)}
  if(n===6){fade('d4',4);pad('d6',[hz(0,82.4),hz(7,82.4),hz(10,82.4)],.07,'sawtooth')}
  if(n===7){day=6;dayT=-1e9;Object.keys(layers).forEach(k=>fade(k,1.4));ov.style.transition='opacity 1.4s';ov.style.opacity=0;setTimeout(()=>{location.href='/ses/adam.html'},1450);return}
  if(n===8){fade('d6',6);fade('d1',8);pad('sh',[hz(0,110),hz(4,110),hz(7,110),hz(11,110)],.06,'sine')}}
 let beat=0;function music(dt){if(!AC)return;beat+=dt;
  if(day===3&&Math.random()<dt*3)note(hz(SCALE[(Math.random()*SCALE.length)|0],220),1.6,.07,'triangle');
  if(day===4&&Math.random()<dt*2)note(hz(SCALE[(Math.random()*6)|0]+24,220),3,.04,'sine');
  if(day===5&&Math.random()<dt*5)note(R(1200,2600),.18,.03,'sine',R(.6,1.6));
  if(day===6&&beat>.6){beat=0;note(60,.35,.5,'sine',.4);if(Math.random()<.7)noise(.08,.25,6000);note(hz(SCALE[(Math.random()*5)|0],220),.4,.06,'square')}}
 ov.addEventListener('pointerdown',()=>{audio();if(AC&&AC.state==='suspended')AC.resume();
  if(phase===-1){phase=0;ov.style.transition='opacity 1.2s';ov.style.opacity=0;setTimeout(()=>{location.href='/ses/weave.html'},1250);return}
  if(day>=1&&day<=6&&dayT>2.5){startDay(day+1)}});
 let line=null,kb=null;const flying=[];const down={};const mobile=innerWidth<700;
 function ins(n){line.insertBefore(n,line._c)}
 function buildWriting(){line=document.createElement('div');line.style.cssText='position:absolute;left:8%;right:8%;bottom:'+(mobile?'215px':'140px')+';min-height:46px;border-bottom:1px solid rgba(255,226,160,.55);box-shadow:0 8px 18px -10px rgba(255,220,150,.7);font:30px "Frank Ruhl Libre",David,serif;color:#fff3d0;text-align:center;direction:rtl;letter-spacing:2px;opacity:0;transition:opacity 3s';ov.appendChild(line);
  const caret=document.createElement('span');caret.style.cssText='display:inline-block;width:2px;height:30px;background:#ffe2a0;vertical-align:middle;animation:sesb 2.4s ease-in-out infinite';line.appendChild(caret);line._c=caret;
  const st=document.createElement('style');st.textContent='@keyframes sesb{0%,100%{opacity:0}50%{opacity:1}}#sesK button{background:rgba(255,240,200,.05);color:#f6e6be;border:1px solid rgba(255,220,150,.2);border-radius:10px;padding:9px 0;font:20px "Frank Ruhl Libre",David,serif}#sesK .w{grid-column:span 3;font-size:15px}';ov.appendChild(st);
  kb=document.createElement('div');kb.id='sesK';kb.style.cssText='position:absolute;left:0;right:0;bottom:12px;max-width:620px;margin:auto;padding:0 10px;display:grid;grid-template-columns:repeat(9,1fr);gap:5px;opacity:0;transition:opacity 3s';
  if(!mobile)kb.style.display='none';
  'קראטוןםפשדגכעיחלךףזסבהנמצתץ'.split('').forEach(ch=>{const b=document.createElement('button');b.textContent=ch;b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();press(ch)});b.addEventListener('pointerup',e=>{e.stopPropagation();release(ch)});b.addEventListener('pointerleave',()=>release(ch));kb.appendChild(b)});
  const sp=document.createElement('button');sp.textContent='רווח';sp.className='w';sp.onpointerdown=e=>{e.stopPropagation();ins(document.createTextNode(' '))};kb.appendChild(sp);
  const bs=document.createElement('button');bs.textContent='⌫';bs.className='w';bs.onpointerdown=e=>{e.stopPropagation();const p=line._c.previousSibling;if(p)line.removeChild(p)};kb.appendChild(bs);
  ov.appendChild(kb);setTimeout(()=>{line.style.opacity=1;kb.style.opacity=1},200);
  const mk=document.createElement('div');mk.textContent='SES';mk.style.cssText='position:absolute;top:12px;left:14px;font:600 13px Georgia,serif;color:rgba(255,220,150,.45);cursor:pointer';mk.onpointerdown=e=>{e.stopPropagation();ov.style.transition='opacity 1.5s';ov.style.opacity=0;setTimeout(()=>ov.remove(),1600);Object.keys(layers).forEach(k=>fade(k,1.5))};ov.appendChild(mk)}
 function press(ch){if(down[ch])return;down[ch]=performance.now()}
 function release(ch){if(!down[ch])return;const held=performance.now()-down[ch];delete down[ch];
  const curl=Math.min(1,Math.max(0,(held-220)/900));const b={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'}[ch]||ch;const i=LET.indexOf(b);
  note(hz(SCALE[i%SCALE.length],220)*(curl>0?1.06:1),3.5,.09,'sine');
  flying.push({ch,curl,t:0,sx:R(.15,.85),sy:R(.12,.4)})}
 addEventListener('keydown',e=>{if(day!==7||!line)return;if(/^[א-ת]$/.test(e.key)){e.preventDefault();if(!e.repeat)press(e.key)}else if(e.key===' '){e.preventDefault();ins(document.createTextNode(' '))}else if(e.key==='Backspace'){e.preventDefault();const p=line._c.previousSibling;if(p)line.removeChild(p)}});
 addEventListener('keyup',e=>{if(day===7&&/^[א-ת]$/.test(e.key))release(e.key)});
 function land(f){const s=document.createElement('span');s.textContent=f.ch;s.style.cssText='display:inline-block;transition:transform 2s ease,color 2s,filter 2s';
  if(f.curl>0){s.style.transform=`rotate(${(f.curl*28).toFixed(0)}deg) skewX(${(-f.curl*18).toFixed(0)}deg)`;s.style.color='#c9a070';s.style.filter='blur(.5px)';s.dataset.c=1}
  else line.querySelectorAll('span[data-c]').forEach(x=>{x.style.transform='';x.style.color='';x.style.filter='';delete x.dataset.c});
  ins(s)}
 function starfield(speed,alpha){stars.forEach(s=>{const z0=s.z;s.z-=speed*.02;if(s.z<=.03){s.z=1;s.x=R(-1,1);s.y=R(-1,1);return}const k=.5/s.z,k0=.5/z0,x=CX+s.x*k*W*.5,y=CY+s.y*k*H*.5;if(x<0||x>W||y<0||y>H)return;const a=Math.min(1,(1-s.z)*1.4)*alpha;
  if(speed>.15){const x0=CX+s.x*k0*W*.5,y0=CY+s.y*k0*H*.5;g.strokeStyle=col(s.c,a);g.lineWidth=Math.max(.6,(1.1-s.z)*2)*D;g.beginPath();g.moveTo(x0,y0);g.lineTo(x,y);g.stroke()}else{g.fillStyle=col(s.c,a);const z=Math.max(.6,(1.1-s.z)*1.8)*D;g.fillRect(x,y,z,z)}})}
 function vortex(T,k){for(let i=0;i<26;i++){const z=((i/26)+1-((T*.18)%1)/26*0)%1,zz=(z-(T*.18)%1+1)%1,sc=.18/(zz+.02);if(sc>3)continue;const a=Math.min(1,(1-zz))*k*.55,rot=T*.25+i*.21;g.strokeStyle=col(COL[i%6],a);g.lineWidth=Math.max(.6,1.6*(1-zz))*D;g.beginPath();
   for(let j=0;j<=90;j++){const u=j/90*TAU,dn=1+Math.sin(u)**2,x=M*sc*Math.cos(u)/dn,y=M*sc*.5*Math.sin(u)*Math.cos(u)/dn,cx=x*Math.cos(rot)-y*Math.sin(rot),cy=x*Math.sin(rot)+y*Math.cos(rot);j?g.lineTo(CX+cx,CY+cy):g.moveTo(CX+cx,CY+cy)}g.stroke()}}
 function glow(x,y,r,c,a){if(r<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col(c,a));gr.addColorStop(1,col(c,0));g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}
 function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;const T=(now-t0)/1000;
  if(phase===-1){g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,W,H);const b=.5+.5*Math.sin(T*TAU/5);glow(CX,CY,(40+40*b)*D,[255,235,190],.9);g.fillStyle='rgba(30,18,6,.9)';g.font=`${12*D}px serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('י',CX,CY);requestAnimationFrame(frame);return}
  dayT+=dt;music(dt);if(day>=1&&day<=6&&dayT>ACTS[day])startDay(day+1);
  g.globalCompositeOperation='source-over';const trail=day===1?.22:day===6?.3:.4;g.fillStyle=`rgba(0,0,5,${trail})`;g.fillRect(0,0,W,H);
  g.globalCompositeOperation='lighter';const t=dayT;g.textAlign='center';g.textBaseline='middle';
  if(day===1){const k=Math.min(1,t/2);const E=Math.pow(k,.55)*Math.hypot(W,H)*.6;if(t<2.5){glow(CX,CY,E*.7+2,[255,240,210],.9*(1-k));sparks.forEach(s=>{const d=E*s.s*s.sp;g.fillStyle=col(s.c,1-k*.5);g.fillRect(CX+Math.cos(s.a)*d,CY+Math.sin(s.a)*d,2*D,2*D)})}
   suck=Math.min(1,Math.max(0,(t-2)/3));starfield(1.4*suck+.1,1);vortex(T,suck)}
  if(day===2){starfield(.25,.7);const my=CY;g.strokeStyle=`rgba(200,225,255,${Math.min(.8,t/2)})`;g.lineWidth=1.5*D;g.beginPath();g.moveTo(0,my);g.lineTo(W,my);g.stroke();
   water.forEach(w=>{const x=w.x*W,dy=Math.abs(Math.sin(T*.6+w.p))*H*.38*w.y+8*D,a=.55*Math.min(1,t/2);g.fillStyle=col(w.c,a);g.fillRect(x,my-dy,1.6*D,1.6*D);g.fillRect(x,my+dy,1.6*D,1.6*D)});
   const s=Math.min(1,Math.max(0,(t-2)/2));if(s>0){g.font=`${46*D}px Georgia,serif`;g.fillStyle=`rgba(255,226,160,${s})`;g.fillText('9',CX-40*D,my-34*D);g.save();g.translate(CX+40*D,my+34*D);g.rotate(Math.PI);g.fillText('9',0,0);g.restore();glow(CX,my,60*D,[255,240,200],.5*s)}}
  if(day===3){starfield(.15,.5);const n=Math.floor(trees.length*Math.min(1,t/5));g.lineCap='round';g.font=`${8*D}px monospace`;
   for(let i=0;i<n;i++){const b=trees[i];g.strokeStyle=col([90+b.d*14,170,90+b.d*12],.28);g.lineWidth=Math.max(.6,(8-b.d)*.7)*D;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x2,b.y2);g.stroke();if(b.d>6){g.fillStyle='rgba(255,240,190,.8)';g.fillText(b.b,b.x2,b.y2)}}}
  if(day===4){starfield(.1,1);const k=Math.min(1,t/3);glow(W*.28,H*.22,90*D*k,[255,200,120],.9);glow(W*.74,H*.28,40*D*k,[200,220,255],.7);
   for(let i=1;i<=12;i++){const r=i*M*.035*k*(1+.02*Math.sin(T*2+i));g.strokeStyle=`rgba(255,226,160,${.25*(1-i/14)})`;g.lineWidth=1*D;g.beginPath();g.arc(CX,CY+H*.1,r,0,TAU);g.stroke()}
   const s=Math.min(1,Math.max(0,(t-3)/2));if(s>0){g.font=`${70*D}px Georgia,serif`;g.fillStyle=`rgba(255,240,200,${s})`;glow(CX,CY+H*.1,80*D,[255,230,170],.5*s);g.fillText('π',CX,CY+H*.1);
    g.font=`${13*D}px Georgia,serif`;for(let i=0;i<MYPI.length;i++){const a=T*.4+i/MYPI.length*TAU,r=M*.3;g.fillStyle=`rgba(255,226,160,${s*.8})`;g.fillText(MYPI[i],CX+Math.cos(a)*r,CY+H*.1+Math.sin(a)*r*.5)}}}
  if(day===5){starfield(.1,.6);let mx=0,my=0;birds.forEach(b=>{mx+=b.x;my+=b.y});mx/=birds.length;my/=birds.length;const tx=.5+.3*Math.cos(T*.5),ty=.45+.2*Math.sin(T*.8);
   g.font=`${15*D}px "Frank Ruhl Libre",serif`;birds.forEach(b=>{b.vx+=(tx-b.x)*.00015+(mx-b.x)*.00005+R(-.0006,.0006);b.vy+=(ty-b.y)*.00015+(my-b.y)*.00005+R(-.0006,.0006);b.vx*=.985;b.vy*=.985;b.x+=b.vx;b.y+=b.vy;g.fillStyle=col(b.c,.85);g.fillText(b.ch,b.x*W,b.y*H)})}
  if(day===6){starfield(.35,.7);const gather=Math.min(1,Math.max(0,(t-5)/3));g.font=`${12*D}px "Frank Ruhl Libre",serif`;
   souls.forEach((s,i)=>{s.a+=s.w*dt*(1+Math.sin(T*3.3)*.3);const pulse=1+.08*Math.sin(T*TAU*1.66+s.ph);let x=CX+Math.cos(s.a)*s.r*M*.48*pulse,y=CY+Math.sin(s.a)*s.r*M*.42*pulse;
    const u=i/souls.length*TAU;let vx,vy;if(i%5===0){vx=CX+Math.cos(u*5)*M*.07;vy=CY-M*.36+Math.sin(u*5)*M*.07}else{const side=i%2?1:-1,h=(i/souls.length),yy=CY-M*.26+h*M*.7,wd=h<.35?M*.16*(.6+h):h<.6?M*.1:M*.06+(h-.6)*M*.1;vx=CX+side*wd;vy=yy}
    x+=(vx-x)*gather;y+=(vy-y)*gather;g.fillStyle=col(s.c,.9);g.fillText(s.ch,x,y)})}
  if(day===7){if(!line)buildWriting();const k=Math.min(1,t/3);starfield(.03,.9);glow(CX,CY*.75,Math.max(W,H)*.6*k,[255,220,160],.12);
   for(let i=flying.length-1;i>=0;i--){const f=flying[i];f.t+=dt;const u=Math.min(1,f.t/7),x0=f.sx*W,y0=f.sy*H,x1=CX,y1=H-(mobile?230:155)*D,x=x0+(x1-x0)*u*u,y=y0+(y1-y0)*u*u;
    glow(x0,y0,30*D*(1-u)+6*D,[255,236,180],.7*(1-u*.7));g.strokeStyle=`rgba(255,236,180,${.35*(1-u)})`;g.lineWidth=1*D;g.beginPath();g.arc(x0,y0,22*D,-1.57,-1.57+TAU*u);g.stroke();
    g.save();g.translate(x,y);g.rotate(f.curl*.8*Math.sin(f.t*3));g.fillStyle='#fff3d0';g.font=`${(34-14*u)*D}px "Frank Ruhl Libre",serif`;g.fillText(f.ch,0,0);g.restore();
    if(f.t>=7){land(f);flying.splice(i,1)}}}
  requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
})();
