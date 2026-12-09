'use strict';
/* cons: конспекти до тем (перегляд + друк/PDF). Безкоштовні: CF; решта — за підпискою */
const CF=['sol','ph'];
const consOK=id=>!!S.sub||CF.includes(id);
const CONS_CSS=`@page{size:A4;margin:13mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:13px/1.5 'Montserrat',Arial,sans-serif;color:#101820;background:#fff}
.pg{max-width:780px;margin:0 auto;padding:18px}
.top{display:flex;justify-content:space-between;align-items:center;font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#5B665F}
.top i{display:inline-block;width:10px;height:10px;border-radius:50%;background:#C6F432;border:2px solid #101820;margin-right:6px;vertical-align:-1px}
h1{font-size:28px;line-height:1.12;margin:10px 0 2px;letter-spacing:-.02em;font-weight:800}
.sub{color:#5B665F;margin:0 0 12px;font-weight:600}
.bar{height:6px;border-radius:3px;background:linear-gradient(90deg,#E53935,#FF9A1F,#FFE600,#C6F432,#27C4E8,#8A5CF6);margin-bottom:14px}
h2{break-after:avoid;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#5B665F;margin:16px 0 6px;font-weight:800}
.box{border:2px solid #101820;border-radius:14px;padding:11px 14px;margin:0 0 8px;break-inside:avoid}
.cl{background:#F3F5F2;border-color:#E1E6E2;border-width:1px}
.mn{background:#FFE600;border:2px solid #101820;border-radius:14px;padding:10px 14px;font-weight:700;margin-top:14px;break-inside:avoid}
p{margin:0 0 6px}ul{margin:4px 0 6px;padding-left:18px}li{margin-bottom:3px}
.hl{background:#FFE600;border-radius:4px;padding:0 4px}
.m{font-family:'STIX Two Text',Georgia,serif;font-style:italic;font-size:15px}
.tm{display:grid;grid-template-columns:1fr 1fr;gap:6px 12px}.tm div{border:1px solid #E1E6E2;border-radius:10px;padding:7px 10px;break-inside:avoid}.tm b{display:block}.tm span{color:#5B665F;font-size:12px}
.er{display:flex;gap:8px;margin-bottom:5px;break-inside:avoid}.er u{flex:none;width:20px;height:20px;border-radius:50%;background:#FF9A1F;color:#101820;text-decoration:none;font-weight:800;text-align:center;font-size:12px;line-height:20px;border:2px solid #101820}
.st{display:flex;gap:8px;margin:3px 0}.st u{flex:none;width:20px;height:20px;border-radius:50%;background:#C6F432;border:2px solid #101820;text-decoration:none;font-weight:800;text-align:center;font-size:11px;line-height:17px}
.q{border-left:4px solid #C6F432;padding:2px 0 2px 10px;margin-bottom:7px;break-inside:avoid}.q b{display:block}
.ft{margin-top:18px;padding-top:8px;border-top:1px solid #E1E6E2;font-size:10px;color:#5B665F;display:flex;justify-content:space-between}
@media screen{body{background:#F3F5F2}.pg{background:#fff;margin:16px auto;border-radius:16px}}`;
function consBody(id){
  const l=L(),i=l==='uk'?0:2,p=l==='uk'?0:1,c=topic(id)[l],x=X[id],pr=a=>a[p];
  const ex=x.ex[0],sec=(SECS||[]).flatMap(s=>s.items).find(it=>(it.ids||[]).includes(id));
  return `<div class="top"><span><i></i>${T('Хімія для медиків','Chemistry for Medics')}</span><span>${T('Конспект','Study sheet')}</span></div>
<h1>${c.t}</h1><p class="sub">${c.s}</p><div class="bar"></div>
<h2>${T('Простими словами','In plain words')}</h2><div class="box cl">${pr(x.plain)}</div>
<h2>${T('Головне та формули','Key points & formulas')}</h2><div class="box">${c.th.join('')}</div>
<h2>${T('У медицині','In medicine')}</h2><div class="box cl"><p>${pr(x.med)}</p></div>
<h2>${T('Ключові терміни','Key terms')}</h2><div class="tm">${x.terms.map(r=>`<div><b>${r[i]}</b><span>${r[i+1]}</span></div>`).join('')}</div>
<h2>${T('Типові помилки','Common mistakes')}</h2>${x.mist.map(m=>`<div class="er"><u>!</u><span>${pr(m)}</span></div>`).join('')}
<h2>${T('Приклад із розбором','Worked example')}</h2><div class="box"><p><b>${pr(ex.q)}</b></p>${ex.st.map((s,j)=>`<div class="st"><u>${j+1}</u><span><span class="hl m">${pr(s[0])}</span></span></div>`).join('')}<p style="margin-top:6px;font-weight:800"><span class="hl">${pr(ex.a)}</span></p></div>
<div class="mn">${T('Мнемоніка','Mnemonic')}: ${c.mn}</div>
<h2>${T('Перевірте себе','Test yourself')}</h2>${x.chk.map(q=>`<div class="q"><b>${q[i]}</b>${q[i+1]}</div>`).join('')}
<div class="ft"><span>${T('Тема','Topic')}${sec?' · '+(l==='uk'?'Тема ':'Topic ')+sec.n+'. '+sec[l]:''}</span><span>${S.name?esc(S.name)+' · ':''}${new Date().toLocaleDateString(l==='uk'?'uk-UA':'en-GB')}</span></div>`;
}
function consDoc(id,pdf){return `<!doctype html><html lang="${L()}"><head><meta charset="utf-8"><title>${T('Конспект','Study sheet')} · ${topic(id)[L()].t}</title>${pdf?'':'<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;800&family=STIX+Two+Text:ital@1&display=swap&subset=cyrillic,cyrillic-ext,latin" rel="stylesheet">'}<style>${pdf?CONS_CSS.replace(/@media screen\{.*\}\s*$/s,'').replace("'Montserrat',Arial","Arial").replace("'STIX Two Text',Georgia","Georgia"):CONS_CSS}</style></head><body><div class="pg">${consBody(id)}</div></body></html>`}
const PW=794,PH=1123,MG=32;
function consPages(id){
  return new Promise((res,rej)=>{
    const f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;left:-9999px;top:0;width:'+PW+'px;height:600px;border:0';
    f.onload=()=>{try{
      const d=f.contentDocument,H=d.documentElement.scrollHeight,pg=d.querySelector('.pg');
      pg.style.cssText='margin:0;max-width:none;width:'+PW+'px;padding:0 '+MG+'px;box-sizing:border-box';
      const H2=d.documentElement.scrollHeight;
      const leaf=[...d.querySelectorAll('p,li,.st,.er,.q,.tm>div,h1,h2,.mn,.top,.sub,.bar,.ft,.box>div')].map(e=>{const r=e.getBoundingClientRect();return[r.top+d.defaultView.scrollY,r.bottom+d.defaultView.scrollY,e.tagName==='H2']});
      const bx=[...d.querySelectorAll('.box')].map(e=>{const r=e.getBoundingClientRect();return[r.top+d.defaultView.scrollY,r.bottom+d.defaultView.scrollY]});
      const cand=[...new Set(leaf.filter(l=>!l[2]).map(l=>Math.round(l[1])))].filter(y=>!leaf.some(l=>l[0]+1<y&&l[1]-1>y)&&!bx.some(b=>b[0]+1<y&&b[1]-1>y&&b[1]-b[0]<PH-2*MG)).sort((x,y)=>x-y);
      const body=pg.outerHTML,css=d.querySelector('style').textContent;
      const ch=PH-2*MG,cuts=[0];let pos=0;
      while(H2-pos>ch){const lim=pos+ch;let c=cand.filter(y=>y>pos+ch*0.45&&y<=lim).pop();if(!c)c=lim;cuts.push(c);pos=c}
      cuts.push(H2);
      const x=new DOMParser().parseFromString('<div xmlns="http://www.w3.org/1999/xhtml">'+body+'</div>','text/html').body.firstChild;
      const xml=new XMLSerializer().serializeToString(x);
      const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+PW+'" height="'+H2+'"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="font:13px/1.5 Arial,Helvetica,sans-serif;color:#101820;background:#fff;width:'+PW+'px"><style>'+css+'</style>'+xml.replace(/^<div[^>]*>/,'').replace(/<\/div>$/,'')+'</div></foreignObject></svg>';
      const img=new Image();
      img.onload=()=>{try{
        const S2=2,out=[];
        for(let i=0;i<cuts.length-1;i++){
          const sy=cuts[i],sh=cuts[i+1]-sy;if(sh<14&&i>0)continue;const cv=document.createElement('canvas');cv.width=PW*S2;cv.height=PH*S2;
          const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);
          g.drawImage(img,0,sy,PW,sh,0,MG*S2,PW*S2,sh*S2);
          const u=cv.toDataURL('image/jpeg',0.92).split(',')[1],bin=atob(u),arr=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)arr[k]=bin.charCodeAt(k);
          out.push({w:cv.width,h:cv.height,d:arr});
        }
        f.remove();res(out);
      }catch(e){f.remove();rej(e)}};
      img.onerror=()=>{f.remove();rej(new Error('img'))};
      img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
    }catch(e){f.remove();rej(e)}};
    f.srcdoc=consDoc(id,true);document.body.appendChild(f);
  });
}
function mkPdf(pgs){
  const enc=new TextEncoder(),chunks=[],off=[];let len=0;
  const put=x=>{const b=typeof x==='string'?enc.encode(x):x;chunks.push(b);len+=b.length};
  const obj=(n,body)=>{off[n]=len;put(n+' 0 obj\n');put(body);put('\nendobj\n')};
  const n=pgs.length,W=595.28,Hh=841.89;
  put('%PDF-1.4\n');
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
  obj(2,'<< /Type /Pages /Kids ['+pgs.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] /Count '+n+' >>');
  pgs.forEach((p,i)=>{
    const a=3+i*3,c='q '+W+' 0 0 '+Hh+' 0 0 cm /Im0 Do Q';
    obj(a,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+Hh+'] /Resources << /XObject << /Im0 '+(a+2)+' 0 R >> >> /Contents '+(a+1)+' 0 R >>');
    obj(a+1,'<< /Length '+c.length+' >>\nstream\n'+c+'\nendstream');
    off[a+2]=len;put((a+2)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+p.w+' /Height '+p.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+p.d.length+' >>\nstream\n');put(p.d);put('\nendstream\nendobj\n');
  });
  const tot=3+n*3,xr=len;
  put('xref\n0 '+tot+'\n0000000000 65535 f \n');
  for(let i=1;i<tot;i++)put(String(off[i]).padStart(10,'0')+' 00000 n \n');
  put('trailer\n<< /Size '+tot+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF');
  return new Blob(chunks,{type:'application/pdf'});
}
let consBusy=false;
async function consPdf(id){
  if(consBusy)return;consBusy=true;toast(T('Готуємо PDF…','Preparing PDF…'));
  try{
    const bl=mkPdf(await consPages(id)),name=T('konspekt-','study-sheet-')+id+'.pdf';
    let dl=null;try{dl=window.claude&&await window.claude.use('downloads')}catch(e){}
    if(dl){await dl.save({filename:name,data:bl});toast(T('PDF збережено','PDF saved'))}
    else{const u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),8000);toast(T('PDF збережено','PDF saved'))}
  }catch(e){if(!(e&&e.code==='declined'))toast(T('Не вдалося зберегти PDF у цьому вікні. Відкрийте платформу в окремій вкладці','Could not save the PDF here. Open the platform in its own tab'))}
  consBusy=false;
}
function vCons(c){
  const ok=consOK(cur),free=CF.includes(cur)&&!S.sub;
  const names=CF.map(k=>topic(k)[L()].t).join(', ');
  const bar=ok?`<div class="card k" style="max-width:860px;display:flex;gap:16px;flex-wrap:wrap;align-items:center;justify-content:space-between"><div><span class="badge b-ok">${free?T('Безкоштовний конспект','Free study sheet'):T('Доступно за підпискою','Included in your subscription')}</span><p class="muted" style="margin-top:8px;font-size:16px;max-width:520px">${T('Конспект зберігається як PDF-файл на 2–3 сторінки A4.','The sheet is saved as a 2–3 page A4 PDF file.')}</p></div><div class="row"><button class="btn" data-a="pdf">${T('Завантажити PDF','Download PDF')}</button></div></div>`
  :`<div class="card k" style="max-width:860px"><span class="badge b-pre">${lockI()}${T('Преміум','Premium')}</span><h2 style="margin-top:12px;font-size:clamp(24px,3vw,34px)">${T('PDF-конспект цієї теми — у підписці','The PDF study sheet for this topic is in the subscription')}</h2><p class="muted" style="margin-top:8px;font-size:18px">${T('Безкоштовні конспекти: '+names+'. Нижче — що саме ви отримаєте.','Free study sheets: '+names+'. Below is what you get.')}</p><div class="row" style="margin-top:16px"><button class="btn" data-a="buy" data-v="">${t('subGet')}</button></div></div>${buyDlg()}`;
  return `<div class="th" style="max-width:860px">${bar}<div class="consprev ${ok?'':'dim'}"><iframe title="${T('Конспект','Study sheet')}" style="width:100%;height:1500px;border:0;display:block" onload="try{this.style.height=this.contentDocument.documentElement.scrollHeight+2+'px'}catch(e){}" srcdoc="${consDoc(cur).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"></iframe></div></div>`;
}
