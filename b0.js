'use strict';
/* b0: спільні помічники для нових тем (малювання молекул, графіки) */
const AT=l=>/O/.test(l)?'#C62828':/N/.test(l)?'#2A4BD7':/S/.test(l)?'#8A6A00':'#101820';
/* зигзаг: sp={n,ord:{i:2|3},cis:[i],lab:{i:'OH'},br:[[i,label,order,dir]],L} */
function zig(sp){
  const L=sp.L||32,sn=L/2,cs=L*Math.cos(Math.PI/6),A=[],B=[];let x=0,lvl=0;
  for(let i=0;i<sp.n;i++){
    A.push({x,y:-lvl*sn,l:(sp.lab||{})[i]||'',lv:lvl});
    if(i<sp.n-1){const cis=(sp.cis||[]).includes(i);B.push([i,i+1,(sp.ord||{})[i]||1]);if(cis)x+=L;else{x+=cs;lvl=1-lvl}}
  }
  (sp.br||[]).forEach(([i,l,o,d])=>{const a=A[i],dir=d!=null?d:(a.lv?-1:1);A.push({x:a.x,y:a.y+dir*L,l:l||'',lv:0});B.push([i,A.length-1,o||1])});
  return{A,B};
}
function drawMol(m,ox,oy,sc,ctrs){
  const{A,B}=m,s=sc||1,g=[];
  const gap=11;
  B.forEach(([i,j,o,k])=>{
    const a=A[i],b=A[j];let dx=b.x-a.x,dy=b.y-a.y;const d=Math.hypot(dx,dy),ux=dx/d,uy=dy/d,nx=-uy,ny=ux;
    const sa=a.l?gap:0,sb=b.l?gap:0;
    const ln=(off,sh)=>{const x1=a.x+ux*(sa+sh)+nx*off,y1=a.y+uy*(sa+sh)+ny*off,x2=b.x-ux*(sb+sh)+nx*off,y2=b.y-uy*(sb+sh)+ny*off;return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`};
    if(o===1)g.push(ln(0,0));
    else if(k==='in'&&ctrs){const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;let c=ctrs[0],bd=1e9;ctrs.forEach(q=>{const dd=Math.hypot(q[0]-mx,q[1]-my);if(dd<bd){bd=dd;c=q}});const side=((c[0]-mx)*nx+(c[1]-my)*ny)>0?1:-1;g.push(ln(0,0));g.push(ln(side*5,d*0.14))}
    else if(o===2){g.push(ln(-2.6,0));g.push(ln(2.6,0))}
    else{g.push(ln(0,0));g.push(ln(-4,0));g.push(ln(4,0))}
  });
  const tx=A.filter(a=>a.l).map(a=>`<text x="${a.x.toFixed(1)}" y="${a.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="17" font-weight="800" fill="${AT(a.l)}" stroke="none">${a.l}</text>`).join('');
  return `<g transform="translate(${ox} ${oy}) scale(${s})" stroke="#101820" stroke-width="3" stroke-linecap="round" fill="none">${g.join('')}${tx}</g>`;
}
function zigMol(sp,ox,oy,sc){return drawMol(zig(sp),ox,oy,sc)}
/* правильний n-кутник: повертає координати вершин */
function polyPts(n,R,cx,cy,a0){const r=[];for(let i=0;i<n;i++){const a=(a0+i*360/n)*Math.PI/180;r.push({x:cx+R*Math.cos(a),y:cy-R*Math.sin(a),l:''})}return r}
/* універсальний графік. o:{x0,x1,y0,y1,xt:[[v,l]],yt:[[v,l]],xl,yl,curves:[{pts,c,dash,w}],pt:[x,y,c],vx:[[x,c]],hy:[[y,c]]} */
function plot(o){
  const l=64,r=22,t=20,b=50,W=640,H=290,pw=W-l-r,ph=H-t-b,X=v=>l+(v-o.x0)/(o.x1-o.x0)*pw,Y=v=>t+ph-(v-o.y0)/(o.y1-o.y0)*ph;
  let s=`<rect x="${l}" y="${t}" width="${pw}" height="${ph}" fill="#F6F8F4"/>`;
  (o.xt||[]).forEach(([v,lb])=>{s+=`<line x1="${X(v)}" y1="${t}" x2="${X(v)}" y2="${t+ph}" stroke="#E3E8E0" stroke-width="1.5"/><text x="${X(v)}" y="${t+ph+20}" text-anchor="middle" font-size="14" font-weight="600" fill="#5B665F">${lb}</text>`});
  (o.yt||[]).forEach(([v,lb])=>{s+=`<line x1="${l}" y1="${Y(v)}" x2="${l+pw}" y2="${Y(v)}" stroke="#E3E8E0" stroke-width="1.5"/><text x="${l-8}" y="${Y(v)+5}" text-anchor="end" font-size="14" font-weight="600" fill="#5B665F">${lb}</text>`});
  (o.vx||[]).forEach(([v,c])=>{s+=`<line x1="${X(v)}" y1="${t}" x2="${X(v)}" y2="${t+ph}" stroke="${c||'#101820'}" stroke-width="2.5" stroke-dasharray="6 5"/>`});
  (o.hy||[]).forEach(([v,c])=>{s+=`<line x1="${l}" y1="${Y(v)}" x2="${l+pw}" y2="${Y(v)}" stroke="${c||'#101820'}" stroke-width="2.5" stroke-dasharray="6 5"/>`});
  s+=`<path d="M${l} ${t}V${t+ph}H${l+pw}" fill="none" stroke="#101820" stroke-width="3"/>`;
  (o.curves||[]).forEach(c=>{s+=`<path d="${c.pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(Math.max(o.y0,Math.min(o.y1,p[1]))).toFixed(1)).join('')}" fill="none" stroke="${c.c||'#101820'}" stroke-width="${c.w||4}" ${c.dash?'stroke-dasharray="7 6"':''} stroke-linejoin="round" stroke-linecap="round"/>`});
  if(o.pt)s+=`<circle cx="${X(o.pt[0])}" cy="${Y(Math.max(o.y0,Math.min(o.y1,o.pt[1])))}" r="9" fill="${o.pt[2]||'#C6F432'}" stroke="#101820" stroke-width="3"/>`;
  s+=`<text x="${l+pw/2}" y="${H-6}" text-anchor="middle" font-size="14" font-weight="800">${o.xl||''}</text><text x="14" y="${t+ph/2}" text-anchor="middle" font-size="14" font-weight="800" transform="rotate(-90 14 ${t+ph/2})">${o.yl||''}</text>`;
  return s;
}
const SVGW=(inner,label)=>`<svg viewBox="0 0 640 290" role="img" aria-label="${label}">${inner}</svg>`;
function sci(v,d){if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v))),m=v/Math.pow(10,e);return m.toFixed(d==null?1:d)+'·10<sup>'+(e<0?'−':'')+Math.abs(e)+'</sup>'}
function sciT(v,d){if(v===0)return '0';const e=Math.floor(Math.log10(Math.abs(v))),m=v/Math.pow(10,e),sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const ex=String(Math.abs(e)).split('').map(c=>sup[+c]).join('');return m.toFixed(d==null?1:d)+'·10'+(e<0?'⁻':'')+ex}
const RT37=61.5; /* RT/F·ln10 при 37 °C, мВ */
