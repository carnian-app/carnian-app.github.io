// SES · entry as a soul-astronaut: one breathing point, the big bang, the flight, the landing. No words.
(function(){
 if(sessionStorage.getItem('ses_bb'))return;
 const ov=document.createElement('div');
 ov.style.cssText='position:fixed;inset:0;z-index:99999;background:#000;cursor:pointer;touch-action:none';
 const cv=document.createElement('canvas');cv.style.cssText='width:100%;height:100%;display:block';ov.appendChild(cv);
 document.documentElement.appendChild(ov);
 const g=cv.getContext('2d');let W,H,D;
 function rs(){D=Math.min(2,devicePixelRatio||1);W=cv.width=innerWidth*D;H=cv.height=innerHeight*D}rs();addEventListener('resize',rs);
 const R=(a,b)=>a+Math.random()*(b-a);
 const COL=[[255,255,250],[180,205,255],[255,215,160],[255,170,200],[170,255,235]];
 const stars=[...Array(1800)].map(()=>({x:R(-1,1),y:R(-1,1),z:R(.05,1),c:COL[(Math.random()*5)|0]}));
 const neb=[...Array(9)].map(()=>({x:R(-1,1),y:R(-1,1),z:R(.3,1),r:R(.3,.9),c:[[110,60,190],[40,90,200],[220,120,60],[170,50,140],[40,150,170],[230,180,90]][(Math.random()*6)|0]}));
 const sparks=[...Array(900)].map(()=>{const a=R(0,6.283),s=R(.2,1);return{a,s,c:COL[(Math.random()*5)|0]}});
 let phase=0,t0=performance.now(),tb=0,speed=0,AC=null;
 function boom(){try{AC=new (window.AudioContext||window.webkitAudioContext)();const n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*4,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);n.buffer=b;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=180;const v=AC.createGain();v.gain.value=.9;n.connect(f).connect(v).connect(AC.destination);n.start();
  const o=AC.createOscillator(),ov2=AC.createGain();o.frequency.value=55;ov2.gain.value=0;ov2.gain.linearRampToValueAtTime(.18,AC.currentTime+2);ov2.gain.linearRampToValueAtTime(0,AC.currentTime+9);o.connect(ov2).connect(AC.destination);o.start();o.stop(AC.currentTime+9.5)}catch(e){}}
 ov.addEventListener('pointerdown',()=>{if(phase===0){phase=1;tb=performance.now();boom()}else if(phase===3){end()}});
 function end(){phase=4;ov.style.transition='opacity 1.6s';ov.style.opacity='0';sessionStorage.setItem('ses_bb','1');setTimeout(()=>ov.remove(),1700)}
 function frame(now){const T=(now-t0)/1000;const cx=W/2,cy=H/2;
  if(phase===0){g.fillStyle='#000';g.fillRect(0,0,W,H);const b=.5+.5*Math.sin(T*2*Math.PI/5),r=(5+5*b)*D;
   const gr=g.createRadialGradient(cx,cy,0,cx,cy,r*9);gr.addColorStop(0,`rgba(255,250,230,${.9})`);gr.addColorStop(.12,`rgba(255,235,190,${.5+.3*b})`);gr.addColorStop(1,'rgba(255,220,160,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,r*9,0,7);g.fill();
   // the point is a yud
   g.fillStyle='rgba(20,12,4,.85)';g.font=`${10*D}px serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('י',cx,cy+1)}
  else{const tt=(now-tb)/1000;
   // 1: the bang
   if(phase===1){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,0,W,H);const k=Math.min(1,tt/2.2),E=Math.pow(k,.6)*Math.hypot(W,H)*.6;
    const fl=g.createRadialGradient(cx,cy,0,cx,cy,E*.8+1);fl.addColorStop(0,`rgba(255,255,240,${1-k})`);fl.addColorStop(.3,`rgba(255,200,120,${.6*(1-k)})`);fl.addColorStop(1,'rgba(120,60,200,0)');g.fillStyle=fl;g.fillRect(0,0,W,H);
    sparks.forEach(s=>{const d=E*s.s,x=cx+Math.cos(s.a)*d,y=cy+Math.sin(s.a)*d;g.fillStyle=`rgba(${s.c},${1-k*.6})`;g.fillRect(x,y,2*D,2*D)});
    if(tt>2.2){phase=2;speed=1}}
   // 2: the flight through stars and nebulae, slowing down toward home
   if(phase===2||phase===3){const ft=tt-2.2;speed=phase===2?Math.max(.02,1.6*Math.exp(-ft/2.6)):.02;if(phase===2&&ft>8)phase=3;
    g.fillStyle=`rgba(0,0,4,${speed>.3?.35:.9})`;g.fillRect(0,0,W,H);
    neb.forEach(n=>{n.z-=speed*.006;if(n.z<.15){n.z=1;n.x=R(-1,1);n.y=R(-1,1)}const k=.4/n.z,x=cx+n.x*k*W*.5,y=cy+n.y*k*H*.5,r=n.r*k*Math.max(W,H)*.35;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${n.c},${.22*(1-n.z)+.04})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)});
    stars.forEach(s=>{const z0=s.z;s.z-=speed*.02;if(s.z<=.02){s.z=1;s.x=R(-1,1);s.y=R(-1,1);return}const k=.5/s.z,k0=.5/z0,x=cx+s.x*k*W*.5,y=cy+s.y*k*H*.5,x0=cx+s.x*k0*W*.5,y0=cy+s.y*k0*H*.5;if(x<0||x>W||y<0||y>H)return;const a=Math.min(1,(1-s.z)*1.4);g.strokeStyle=`rgba(${s.c},${a})`;g.lineWidth=Math.max(.6,(1.1-s.z)*2)*D;g.beginPath();g.moveTo(x0,y0);g.lineTo(x+.5,y+.5);g.stroke()});
    if(phase===3){const b=.5+.5*Math.sin(T*2*Math.PI/10);g.fillStyle=`rgba(255,230,170,${.25+.25*b})`;g.beginPath();g.arc(cx,H*.86,(8+6*b)*D,0,7);g.fill();if(ft>16)end()}}}
  if(phase<4)requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
})();
