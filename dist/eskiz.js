/* ARCIS · Çizgiden mekâna: render ile aynı görselden üretilen çizgi eskizini kaydırıcıyla karşılaştırma.
   Eskiz tarayıcıda kenar tespitiyle (Sobel) üretilir; ek görsel dosyası gerekmez. */
(()=>{
 const fig=document.querySelector('.sketch-compare');if(!fig)return;
 const st=document.createElement('style');st.textContent=`
 .sketch-compare{margin:44px 0 10px}
 .sc-stage{position:relative;overflow:hidden;border-radius:3px;background:#e6dfd3;user-select:none;-webkit-user-select:none;touch-action:pan-y}
 .sc-stage img{display:block;width:100%;height:auto}
 .sc-sketch{position:absolute;inset:0;width:100%;height:100%;clip-path:inset(0 calc(100% - var(--p,50%)) 0 0);opacity:0;transition:opacity .8s ease}
 .sc-sketch.is-ready{opacity:1}
 .sc-line{position:absolute;top:0;bottom:0;left:var(--p,50%);width:1px;margin-left:-.5px;background:#f6f3ec;box-shadow:0 0 0 .5px #3634362e;pointer-events:none}
 .sc-knob{position:absolute;top:50%;left:var(--p,50%);width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:#f6f3ec;border:1px solid #363436;display:flex;align-items:center;justify-content:center;gap:8px;color:#363436;font-size:13px;pointer-events:none;box-shadow:0 6px 20px #2b292926;transition:transform .3s cubic-bezier(.16,1,.3,1)}
 .sc-stage:hover .sc-knob,.sc-range:focus-visible~.sc-knob{transform:scale(1.08)}
 .sc-range:focus-visible~.sc-knob{outline:3px solid #363436;outline-offset:3px}
 .sc-range{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;-webkit-appearance:none;appearance:none}
 .sc-tag{position:absolute;top:18px;padding:7px 12px;border-radius:999px;font:600 10px/1 var(--sans,'Segoe UI',sans-serif);letter-spacing:.16em;pointer-events:none}
 .sc-tag.l{left:18px;background:#f6f3ecee;color:#363436;border:1px solid #36343433}
 .sc-tag.r{right:18px;background:#1b1917a6;color:#fff}
 .sketch-compare figcaption{display:flex;justify-content:space-between;gap:20px;align-items:baseline;padding:16px 0 0;font-size:13px;color:#65615c}
 .sketch-compare figcaption b{font:400 clamp(20px,1.8vw,24px)/1.2 var(--serif,Georgia,serif);color:var(--ink)}
 @media(max-width:600px){.sc-knob{width:40px;height:40px;margin:-20px 0 0 -20px}.sc-tag{top:12px}.sc-tag.l{left:12px}.sc-tag.r{right:12px}.sketch-compare figcaption{flex-direction:column;gap:6px}}`;
 document.head.appendChild(st);

 const stage=fig.querySelector('.sc-stage'),img=stage.querySelector('img'),cv=stage.querySelector('.sc-sketch'),range=stage.querySelector('.sc-range');
 const setP=v=>stage.style.setProperty('--p',v+'%');
 range.addEventListener('input',()=>{setP(range.value);intro=false;});
 setP(range.value);

 function build(){
  const MAXW=1280,s=Math.min(1,MAXW/img.naturalWidth),w=Math.round(img.naturalWidth*s),h=Math.round(img.naturalHeight*s);
  const src=document.createElement('canvas');src.width=w;src.height=h;const sx=src.getContext('2d',{willReadFrequently:true});
  sx.drawImage(img,0,0,w,h);let px;try{px=sx.getImageData(0,0,w,h).data;}catch(e){return;}
  const n=w*h,g=new Float32Array(n),b=new Float32Array(n),mag=new Float32Array(n);
  for(let i=0,j=0;i<n;i++,j+=4)g[i]=(px[j]*.299+px[j+1]*.587+px[j+2]*.114)/255;
  // 3x3 bulanıklaştırma: dokuyu yumuşatıp ana çizgileri bırakır
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;b[i]=(g[i]*4+g[i-1]*2+g[i+1]*2+g[i-w]*2+g[i+w]*2+g[i-w-1]+g[i-w+1]+g[i+w-1]+g[i+w+1])/16;}
  let hist=new Uint32Array(256);
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;
   const gx=-b[i-w-1]-2*b[i-1]-b[i+w-1]+b[i-w+1]+2*b[i+1]+b[i+w+1],gy=-b[i-w-1]-2*b[i-w]-b[i-w+1]+b[i+w-1]+2*b[i+w]+b[i+w+1];
   const m=Math.sqrt(gx*gx+gy*gy);mag[i]=m;hist[Math.min(255,m*160|0)]++;}
  const pct=q=>{let c=0,t=n*q;for(let k=0;k<256;k++){c+=hist[k];if(c>=t)return k/160;}return 1.6;};
  const lo=pct(.84),hi=Math.max(lo+.02,pct(.975));
  const out=cv.getContext('2d');cv.width=w;cv.height=h;
  const od=out.createImageData(w,h),o=od.data;
  const P=[246,243,236],I=[54,52,54];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,j=i*4;
   let a=Math.max(0,Math.min(1,(mag[i]-lo)/(hi-lo)));a=Math.pow(a,.85)*.92;
   // koyu alanlara seyrek diyagonal tarama
   const tone=b[i]||g[i];if(tone<.3&&((x+y)%7===0))a=Math.max(a,.16);
   o[j]=P[0]+(I[0]-P[0])*a;o[j+1]=P[1]+(I[1]-P[1])*a;o[j+2]=P[2]+(I[2]-P[2])*a;o[j+3]=255;}
  out.putImageData(od,0,0);
  cv.classList.add('is-ready');startIntro();
 }
 // Görünür olunca bir kez üret, ardından kısa bir tanıtım hareketi
 let intro=true;
 function startIntro(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const keys=[[0,50],[700,72],[1500,30],[2300,50]],t0=performance.now();
  (function f(now){if(!intro)return;const t=now-t0;let k=0;while(k<keys.length-2&&t>keys[k+1][0])k++;const [a,va]=keys[k],[bt,vb]=keys[k+1];const u=Math.min(1,(t-a)/(bt-a)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,v=va+(vb-va)*e;setP(v.toFixed(2));range.value=Math.round(v);if(t<keys[keys.length-1][0])requestAnimationFrame(f);})(t0);
 }
 const go=()=>{if(img.complete&&img.naturalWidth)build();else img.addEventListener('load',build,{once:true});};
 if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();(window.requestIdleCallback||setTimeout)(go,{timeout:600});}},{rootMargin:'200px'});io.observe(fig);}else go();
})();
