/* ARCIS · Kalem izi: fare hareket ettikçe arkasında incecik, hızla silinen bir mürekkep çizgisi bırakır.
   Bağlantıların üzerinde ucunda küçük turuncu bir nokta belirir. Sistem imleci yerinde kalır.
   Yalnız fare kullanan cihazlarda ve "azaltılmış hareket" kapalıyken çalışır; altbilgiden kapatılabilir. */
(()=>{
 const fine=matchMedia('(hover:hover) and (pointer:fine)'),calm=matchMedia('(prefers-reduced-motion: reduce)');
 if(!fine.matches||calm.matches)return;
 const KEY='arcis-kalem-izi';let off=false;try{off=localStorage.getItem(KEY)==='kapali';}catch(e){}
 const st=document.createElement('style');st.textContent=`
 .ki{position:fixed;inset:0;width:100vw;height:100vh;z-index:70;pointer-events:none}
 body.gallery-open .ki{opacity:0}
 .ki-toggle{font:inherit;font-size:12px;background:none;border:0;padding:0;color:inherit;cursor:pointer;border-bottom:1px solid transparent}
 .ki-toggle:hover{border-bottom-color:currentColor}.ki-toggle:focus-visible{outline:3px solid #363436;outline-offset:3px}`;
 document.head.appendChild(st);
 const cv=document.createElement('canvas');cv.className='ki';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
 const ctx=cv.getContext('2d');let dpr=1;
 function size(){dpr=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
 size();addEventListener('resize',size);

 const foot=document.querySelector('footer');
 const btn=document.createElement('button');btn.type='button';btn.className='ki-toggle';
 const label=()=>{btn.textContent=off?'Stiftspur einschalten':'Stiftspur ausschalten';btn.setAttribute('aria-pressed',off?'false':'true');};label();
 btn.addEventListener('click',()=>{off=!off;try{localStorage.setItem(KEY,off?'kapali':'acik');}catch(e){}label();pts.length=0;ctx.clearRect(0,0,innerWidth,innerHeight);});
 if(foot){const top=[...foot.children].find(c=>c.matches('a[href="#"]'));foot.insertBefore(btn,top||null);}

 const LIFE=420,DARK='.hero,.contact,.project-cta,.office-mark,.wa-float',LINK='a,button,summary,select,input,textarea,label,[role="button"]';
 // Fare konumu doğrudan çizilmez: her karede yumuşatılmış bir kalem ucu fareye doğru süzülür.
 // Bu, olay sıklığından gelen kırıkları giderir ve çizgiyi akıcı bir kalem hareketine çevirir.
 const pts=[];let raf=0,dark=false,link=false,dot=0,mx=-50,my=-50,sx=null,sy=null,moving=0;
 addEventListener('mousemove',e=>{
  if(off)return;mx=e.clientX;my=e.clientY;if(sx===null){sx=mx;sy=my;}
  moving=performance.now();
  const t=e.target instanceof Element?e.target:null;
  dark=!!(t&&t.closest(DARK));link=!!(t&&t.closest(LINK));
  if(!raf)raf=requestAnimationFrame(frame);
 },{passive:true});
 document.addEventListener('mouseleave',()=>{link=false;sx=null;});

 function frame(now){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  if(sx!==null){
   sx+=(mx-sx)*.32;sy+=(my-sy)*.32;
   const last=pts[pts.length-1];
   if(!last||Math.hypot(sx-last.x,sy-last.y)>.9)pts.push({x:sx,y:sy,t:now});
   if(pts.length>70)pts.shift();
  }
  while(pts.length&&now-pts[0].t>LIFE)pts.shift();
  const ink=dark?'246,243,236':'54,52,54';
  if(pts.length>2){
   ctx.lineCap='round';ctx.lineJoin='round';
   // tek parça yumuşak eğri; kuyruğa doğru incelir ve silikleşir
   const n=pts.length;
   for(let i=2;i<n;i++){
    const p0=pts[i-2],p1=pts[i-1],p2=pts[i],k=i/n,age=Math.max(0,1-(now-p2.t)/LIFE);
    const al=age*Math.pow(k,1.4)*.5;if(al<=.01)continue;
    ctx.strokeStyle=`rgba(${ink},${al.toFixed(3)})`;ctx.lineWidth=.5+1.1*k;
    ctx.beginPath();ctx.moveTo((p0.x+p1.x)/2,(p0.y+p1.y)/2);ctx.quadraticCurveTo(p1.x,p1.y,(p1.x+p2.x)/2,(p1.y+p2.y)/2);ctx.stroke();
   }
  }
  // bağlantı üzerinde uçta küçük turuncu nokta
  dot+=((link?1:0)-dot)*.25;
  if(dot>.02){ctx.fillStyle=`rgba(234,131,36,${(dot*.9).toFixed(3)})`;ctx.beginPath();ctx.arc(mx+10,my+12,2.6*dot+.4,0,7);ctx.fill();}
  const chasing=sx!==null&&Math.hypot(mx-sx,my-sy)>.5;
  raf=(chasing||pts.length>1||Math.abs((link?1:0)-dot)>.02)?requestAnimationFrame(frame):0;
 }
 calm.addEventListener?.('change',()=>{if(calm.matches){off=true;cv.remove();btn.remove();}});
})();
