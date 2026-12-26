/* ARCIS · Yaklaşım çizimi: kendini çizen cephe ve plan; IŞIK / ORAN / MALZEME / GÜNLÜK YAŞAM
   kutucukları çizimin üzerine ilgili katmanı açar. Çizim temsilidir. */
(()=>{
 const old=document.querySelector('.approach .sketch'),pillars=document.querySelector('.approach .pillars');
 if(!old||!pillars)return;
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const st=document.createElement('style');st.textContent=`
 .arch-fig{margin:38px 0 0;max-width:500px}
 .arch-fig svg{width:100%;height:auto;display:block;overflow:visible}
 .arch-fig g.v{opacity:0;transition:opacity .45s ease;pointer-events:none}
 .arch-fig g.v.is-on{opacity:1}
 .arch-fig .ln{fill:none;stroke:#3a3734;stroke-width:1.25;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.05s cubic-bezier(.4,0,.2,1) var(--d,0s)}
 .arch-fig .ln.t{stroke:#8a8178;stroke-width:.75}
 .arch-fig .ln.w{stroke-width:4.2;stroke-linecap:butt}
 .arch-fig .ln.a{stroke:#ea8324}
 .arch-fig .ln.ds{stroke-dasharray:none}
 .arch-fig g.is-drawn .ln{stroke-dashoffset:0}
 .arch-fig .fl{opacity:0;transition:opacity .9s ease var(--d,0s)}
 .arch-fig g.is-drawn .fl{opacity:1}
 .arch-fig text{font:600 8px 'Instrument Sans','Segoe UI',Arial,sans-serif;letter-spacing:.12em;fill:#8a8178;opacity:0;transition:opacity .6s ease var(--d,0s)}
 .arch-fig text.a{fill:#b65b16}
 .arch-fig g.is-drawn text{opacity:1}
 .arch-fig .walk{stroke-dasharray:3 5;animation:af-walk 1.4s linear infinite}
 @keyframes af-walk{to{stroke-dashoffset:-16}}
 .arch-fig figcaption{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:16px;font-size:11px;letter-spacing:.14em;font-weight:600;color:#65615c}
 .af-views{display:flex;gap:4px}
 .af-views button{font:inherit;letter-spacing:.14em;background:none;border:0;border-bottom:1px solid transparent;padding:4px 6px;color:#8a8178;cursor:pointer}
 .af-views button[aria-pressed=true]{color:var(--ink);border-bottom-color:var(--ink)}
 .af-views button:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
 .pillars li{padding:0!important;overflow:hidden}
 .pillars button{font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;padding:9px 20px;cursor:pointer;border-radius:999px}
 .pillars li.is-active{background:var(--ink)!important;border-color:var(--ink)!important;color:#fff!important}
 .pillars button:focus-visible{outline:3px solid #ea8324;outline-offset:2px}
 .pillar-note{margin:18px 0 0;min-height:3.2em;font-size:15px;color:var(--ink);transition:opacity .3s}
 .pillar-note b{font-weight:600}
 @media(max-width:900px){.arch-fig{max-width:420px;margin-top:4px}.pillar-note{min-height:0;margin-top:14px}.pillar-note:empty{margin:0}}
 @media(max-width:600px){.arch-fig text{font-size:11px;letter-spacing:.08em}}
 ${calm?'.arch-fig .ln,.arch-fig .fl,.arch-fig text,.arch-fig g.v{transition:none!important}.arch-fig .walk{animation:none}':''}`;
 document.head.appendChild(st);

 // d: gecikme (sn), c: sınıf
 const P=(d,c,s)=>`<path pathLength="1" class="ln ${c||''}" style="--d:${s||0}s" d="${d}"/>`;
 const T=(x,y,txt,s,c,anchor)=>`<text x="${x}" y="${y}" class="${c||''}" style="--d:${s||0}s"${anchor?` text-anchor="${anchor}"`:''}>${txt}</text>`;
 const F=(d,fill,s,op)=>`<path class="fl" d="${d}" fill="${fill}" style="--d:${s||0}s"${op?` fill-opacity="${op}"`:''}/>`;

 const defs=`<defs>
  <pattern id="af-wood" width="5" height="10" patternUnits="userSpaceOnUse"><path d="M2.5 0V10" stroke="#b65b16" stroke-width=".6" opacity=".55"/></pattern>
  <pattern id="af-brick" width="16" height="8" patternUnits="userSpaceOnUse"><path d="M0 .25H16M0 4.25H16M4 .25V4.25M12 4.25V8.25" stroke="#8a8178" stroke-width=".5" fill="none"/></pattern>
  <pattern id="af-glass" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="#6f8796" stroke-width=".6" opacity=".7"/></pattern>
  <pattern id="af-plaster" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".55" fill="#8a8178" opacity=".55"/><circle cx="4.5" cy="4.5" r=".45" fill="#8a8178" opacity=".4"/></pattern>
 </defs>`;

 // --- Katmanlar (cephenin altında kalacak dolgular önce gelir) ---
 const malzeme=`<g class="v" data-k="malzeme">
  ${F('M90 110H330V190H90Z','url(#af-wood)',.1)}
  ${F('M90 190H330V270H90Z','url(#af-plaster)',.25)}
  ${F('M330 160H440V270H330Z','url(#af-brick)',.4)}
  ${F('M112 128H162V170H112ZM182 128H232V170H182ZM252 128H302V170H252ZM112 208H232V270H112ZM360 186H420V232H360Z','url(#af-glass)',.55)}
  ${P('M210 150L210 72H250',  't a',.7)}${T(254,75,'HOLZ',.9,'a')}
  ${P('M420 246L470 246V290', 't a',.8)}${T(474,294,'ZIEGEL',1,'a','start')}
  ${P('M137 140L137 60H110',  't a',.9)}${T(106,63,'CAM',1.1,'a','end')}
  ${P('M100 250L60 250V300',  't a',1)}${T(56,304,'SIVA',1.2,'a','end')}
 </g>`;
 const isik=`<g class="v" data-k="isik">
  ${F('M90 110H330V124H90ZM330 160H440V170H330ZM60 196H90V206H60Z','#363436',.9,'.1')}
  ${F('M112 128H162V170H112ZM182 128H232V170H182ZM252 128H302V170H252ZM112 208H232V270H112Z','#ea8324',.7,'.16')}
  ${P('M38 34a12 12 0 1 0 .01 0','a',0)}
  ${P('M38 14V8M38 60V66M18 34H12M58 34H64M24 20l-4-4M52 48l4 4M52 20l4-4M24 48l-4 4','a t',.25)}
  ${P('M54 48L137 150M54 48L207 150M54 48L277 150M54 48L172 240','a t',.45)}
  ${T(70,24,'SÜDEN · NACHMITTAG',.8,'a','start')}
 </g>`;
 const oran=`<g class="v" data-k="oran">
  ${P('M90 110H250V270','a t',0)}
  ${P('M250 110A160 160 0 0 0 90 270','a',.3)}
  ${P('M137 100V280M207 100V280M277 100V280','a t',.5)}
  ${P('M137 92H207M207 92H277','a t',.7)}
  ${T(172,88,'a',.9,'a','middle')}${T(242,88,'a',.95,'a','middle')}
  ${P('M70 110V270','a t',.8)}${T(66,194,'1',1,'a','end')}
  ${P('M90 300H330','a t',.9)}${T(210,312,'1,5',1.05,'a','middle')}
  ${T(470,128,'ORAN 1 : 1,5',1.1,'a','end')}
 </g>`;

 const cephe=`<g class="v" data-k="cephe">
  ${P('M18 270H502','t',0)}
  ${P('M90 270V110H330V270',null,.12)}
  ${P('M84 110V103H336V110',null,.45)}
  ${P('M90 190H330',null,.6)}
  ${P('M56 190V196H90',null,.7)}
  ${P('M330 270V160H440V270',null,.75)}
  ${P('M326 160V154H446V160',null,.95)}
  ${P('M112 128H162V170H112ZM137 128V170',null,1.05)}
  ${P('M182 128H232V170H182ZM207 128V170',null,1.15)}
  ${P('M252 128H302V170H252ZM277 128V170',null,1.25)}
  ${P('M112 270V208H232V270M152 208V270M192 208V270',null,1.3)}
  ${P('M262 270V214H300V270',null,1.4)}
  ${P('M293 243a1.6 1.6 0 1 0 .01 0','a',1.55)}
  ${P('M254 207H308','t',1.5)}
  ${P('M360 186H420V232H360ZM390 186V232',null,1.5)}
  ${P('M478 270V250M478 250c-15 0-22-11-22-22s9-20 22-20 22 9 22 20-7 22-22 22z','t',1.6)}
  ${P('M22 270h22M22 190h22M22 110h22','t',1.7)}
  ${P('M28 270l-4-6h8zM28 190l-4-6h8zM28 110l-4-6h8z','a',1.8)}
  ${T(35,265,'±0,00',1.9)}${T(35,185,'+3,00',1.95)}${T(35,105,'+6,00',2)}
  ${P('M90 286V296M330 286V296M440 286V296','t',1.85)}
  ${P('M90 291H440','a',1.95)}
 </g>`;
 const plan=`<g class="v" data-k="plan">
  ${P('M90 262H140M220 262H262M298 262H350M410 262H440','w',0)}
  ${P('M90 70H150M230 70H300M360 70H440','w',.12)}
  ${P('M90 70V130M90 190V262M440 70V262','w',.24)}
  ${P('M300 70V150M300 182V262M300 166H360M392 166H440','w',.4)}
  ${P('M140 260.5H220M140 263.5H220M350 260.5H410M350 263.5H410M150 68.5H230M150 71.5H230M300 68.5H360M300 71.5H360M88.5 130V190M91.5 130V190','t',.6)}
  ${P('M262 262V226M262 226A36 36 0 0 1 298 262','t',.8)}
  ${P('M300 150H332M332 150A32 32 0 0 1 300 182','t',.9)}
  ${P('M360 166V198M360 198A32 32 0 0 0 392 166','t',1)}
  ${P('M96 76H206V94H114V150H96','t',1.1)}
  ${P('M478 96a11 11 0 1 0 .01 0M478 81V107M478 81l-4 7h8z','a',1.2)}
  ${T(478,76,'K',1.3,'a','middle')}
  ${T(190,176,'WOHNEN · KÜCHE',1.3,null,'middle')}${T(370,122,'SCHLAFEN',1.35,null,'middle')}${T(370,216,'ARBEITEN',1.4,null,'middle')}
  ${P('M90 286V296M300 286V296M440 286V296','t',1.4)}${P('M90 291H440','a',1.5)}
 </g>`;
 const yasam=`<g class="v" data-k="yasam">
  ${P('M118 216H204V244H118ZM118 223H204','t',.1)}
  ${P('M146 194a15 8 0 1 0 30 0a15 8 0 1 0 -30 0','t',.25)}
  ${P('M212 110H262V138H212ZM218 104h10M246 104h10M218 144h10M246 144h10','t',.35)}
  ${P('M372 84H428V140H372ZM372 98H428M380 88h16v8h-16zM404 88h16v8h-16z','t',.45)}
  ${P('M376 232H428V250H376ZM392 222h14v8h-14z','t',.55)}
  <path class="ln a walk" style="--d:.6s;opacity:.9" d="M280 256C278 214 230 198 196 178S146 138 152 118C190 150 262 170 302 166S356 154 388 150"/>
  <circle r="3.2" fill="#ea8324" class="fl" style="--d:.7s"><animateMotion dur="7s" repeatCount="indefinite" path="M280 256C278 214 230 198 196 178S146 138 152 118C190 150 262 170 302 166S356 154 388 150" keyPoints="0;1;1;0;0" keyTimes="0;.45;.5;.95;1" calcMode="linear"/></circle>
  ${T(90,56,'TÄGLICHE WEGE',.9,'a','start')}
 </g>`;

 const fig=document.createElement('figure');fig.className='arch-fig';
 fig.innerHTML=`<svg viewBox="0 0 520 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schematische Hauszeichnung: Südansicht und Erdgeschossgrundriss">${defs}${malzeme}${isik}${oran}${cephe}${plan}${yasam}</svg>
 <figcaption><span class="af-cap">SÜDANSICHT</span><span class="af-views" role="group" aria-label="Zeichnungsansicht"><button type="button" data-v="cephe" aria-pressed="true">ANSICHT</button><button type="button" data-v="plan" aria-pressed="false">PLAN</button></span></figcaption>`;
 old.replaceWith(fig);
 const G=k=>fig.querySelector(`g[data-k="${k}"]`),cap=fig.querySelector('.af-cap'),vbtn=[...fig.querySelectorAll('.af-views button')];

 // Kutucukları düğmeye çevir
 const INFO={
  isik:{v:'cephe',t:'<b>Licht.</b> Der Lauf der Sonne bestimmt die Lage der Fenster, die Tiefe des Dachüberstands und die Stimmung der Räume im Tagesverlauf.'},
  oran:{v:'cephe',t:'<b>Proportion.</b> Rhythmus und Proportion geben der Fassade ein ruhiges, ausgewogenes Bild.'},
  malzeme:{v:'cephe',t:'<b>Material.</b> Holz, Ziegel, Putz und Glas bringen jeweils eigene Textur, Farbe und Pflege mit.'},
  yasam:{v:'plan',t:'<b>Alltag.</b> Wir entwickeln den Grundriss danach, wie Sie sich im Laufe des Tages im Haus bewegen.'}
 };
 const keys=['isik','oran','malzeme','yasam'];
 const note=document.createElement('p');note.className='pillar-note';note.setAttribute('aria-live','polite');pillars.after(note);
 const lis=[...pillars.querySelectorAll('li')];
 lis.forEach((li,i)=>{const k=keys[i];if(!k)return;const b=document.createElement('button');b.type='button';b.textContent=li.textContent.trim();b.setAttribute('aria-pressed','false');b.dataset.k=k;li.textContent='';li.appendChild(b);b.addEventListener('click',()=>{stopAuto();pick(active===k?null:k);});});

 // Mobilde çizim, kutucukların hemen altına taşınır: dokununca değişen çizim ekranda kalsın
 const home=fig.parentNode,homeNext=fig.nextSibling,narrow=matchMedia('(max-width:900px)');
 function place(){if(narrow.matches){if(note.nextSibling!==fig)note.after(fig);}else if(fig.parentNode!==home){home.insertBefore(fig,homeNext);}}
 place();narrow.addEventListener?.('change',place);

 let view=null,active=null;
 function draw(g){if(!g)return;g.classList.remove('is-drawn');void g.getBoundingClientRect();g.classList.add('is-on');requestAnimationFrame(()=>requestAnimationFrame(()=>g.classList.add('is-drawn')));}
 function hide(g){if(g)g.classList.remove('is-on','is-drawn');}
 function setView(v){
  if(v===view)return;hide(G(view));view=v;draw(G(v));
  cap.textContent=v==='plan'?'GRUNDRISS ERDGESCHOSS':'SÜDANSICHT';
  vbtn.forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v?'true':'false'));
 }
 function pick(k){
  keys.forEach(x=>hide(G(x)));active=k;
  lis.forEach(li=>{const b=li.querySelector('button');const on=b&&b.dataset.k===k;li.classList.toggle('is-active',on);b&&b.setAttribute('aria-pressed',on?'true':'false');});
  if(!k){note.innerHTML='';return;}
  const same=view===INFO[k].v;setView(INFO[k].v);setTimeout(()=>{if(active===k)draw(G(k));},same?120:700);
  note.innerHTML=INFO[k].t;
 }
 vbtn.forEach(b=>b.addEventListener('click',()=>{stopAuto();if(active&&INFO[active].v!==b.dataset.v)pick(null);setView(b.dataset.v);}));

 // Görününce cepheyi çiz; kimse dokunmazsa cephe ↔ plan arasında sakin bir döngü
 let timer=0,auto=!calm;
 function stopAuto(){auto=false;clearTimeout(timer);}
 function loop(){if(!auto)return;timer=setTimeout(()=>{if(!auto)return;setView(view==='cephe'?'plan':'cephe');loop();},7000);}
 const start=()=>{setView('cephe');loop();};
 if('IntersectionObserver' in window&&!calm){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();start();}},{threshold:.35});io.observe(fig);}else start();
})();
