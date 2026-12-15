const $=s=>document.querySelector(s);
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cl=v=>v==null?'':String(v).trim();
const bd=t=>t.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
const F=[['ক্রমিক নং','sl'],['নাম','name'],['পিতার নাম','fa'],['ইউনিয়ন','un'],['গ্রাম/ওয়ার্ড','vi'],['মোবাইল নম্বর','mo'],['জাতীয় পরিচয় পত্র নম্বর','nid']];
const G={};let order=[],cur=null,busy=false;
function rnd(n){const a=new Uint32Array(1),m=Math.floor(4294967296/n)*n;do{crypto.getRandomValues(a)}while(a[0]>=m);return a[0]%n}
function init(sets){
  for(const k in G)delete G[k];order=[];
  sets.forEach(([k,list])=>{if(list.length){G[k]={name:k,rows:list,rem:list.map((_,i)=>i),sel:[],wt:[],mode:'sel',last:null};order.push(k)}});
  cur=order[0]||null;render();
}
function load(wb){
  const sets=wb.SheetNames.map(sn=>{
    const rows=sn.trim()==='নির্দেশনা'?[]:XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:''});
    const list=[];
    rows.forEach(r=>{
      if(!/^\d+$/.test(bd(cl(r[0])))||!cl(r[1]))return;
      let m=cl(r[6]);if(/^\d{10}$/.test(m))m='0'+m;
      list.push({sl:cl(r[0]),name:cl(r[1]),fa:cl(r[2]),un:cl(r[3])||sn.trim(),vi:cl(r[4]),nid:cl(r[5]),mo:m});
    });
    return [sn.trim(),list];
  });
  init(sets);
}
function cardHTML(L,roll){
  if(!L)return '<div class="empty">ড্র শুরু করতে নিচের বোতাম চাপুন</div>';
  const t=roll?'লটারি চলছে…':(L.kind==='sel'?'নির্বাচিত':'অপেক্ষমাণ')+' · ক্রম '+bn(L.n);
  return `<div class="tag ${roll?'':L.kind}">${t}</div><dl>${F.map(([a,k])=>`<div class="${k==='name'?'nm':''}"><dt>${a}</dt><dd>${roll&&k!=='name'&&k!=='vi'?'• • •':esc(L.r[k])}</dd></div>`).join('')}</dl>`;
}
function tbl(t,a,k){
  return `<section class="lst ${k}"><h3>${t} <span class="mu">(${bn(a.length)} জন)</span></h3>${a.length?`<div class="sc"><table><thead><tr><th>ক্রম</th>${F.map(f=>`<th>${f[0]}</th>`).join('')}</tr></thead><tbody>${a.map(L=>`<tr><td>${bn(L.n)}</td>${F.map(f=>`<td>${esc(L.r[f[1]])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<p class="mu">এখনো কেউ নেই</p>'}</section>`;
}
function render(){upd();
  if(!cur){$('#app').innerHTML='<div class="hint">ফাইলে কোনো কৃষকের তথ্য পাওয়া যায়নি।</div>';return}
  const g=G[cur];
  $('#app').innerHTML=`<nav>${order.map(k=>{const x=G[k];return `<button class="tab${k===cur?' on':''}" data-k="${esc(k)}">${esc(x.name)}<small>${x.done?'✓ সম্পন্ন · ':''}মোট ${bn(x.rows.length)} · নির্বাচিত ${bn(x.sel.length)} · অপেক্ষমাণ ${bn(x.wt.length)}</small></button>`}).join('')}</nav>
  <section class="stage"><div class="top"><h2>${esc(g.name)}</h2><span class="badge ${g.mode==='sel'?'':'wait'}">${g.mode==='sel'?'নির্বাচিত তালিকার ড্র':'অপেক্ষমাণ তালিকার ড্র'}</span>${g.done?'<span class="badge">✓ লটারি সম্পন্ন</span>':''}<span class="mu">লটারিতে বাকি: ${bn(g.rem.length)} জন</span></div>
  <div id="card" class="${g.last&&g.last.kind==='wait'?'w':''}">${cardHTML(g.last)}</div>
  <div class="acts"><button id="draw" class="big"${g.rem.length&&!g.done?'':' disabled'}>${g.last?'পরবর্তী ড্র':'ড্র শুরু করুন'}</button>${g.mode==='sel'&&g.sel.length&&!g.done?'<button id="tow" class="btn ghost">নির্বাচন শেষ, ওয়েটিং লিস্ট শুরু</button>':''}${resetBar(g)}</div></section>
  ${tbl('নির্বাচিত তালিকা',g.sel,'sel')}${tbl('অপেক্ষমাণ তালিকা (ওয়েটিং লিস্ট)',g.wt,'wt')}${nextBar(g)}`;
  $('#draw').onclick=draw;bindNext(g);bindReset(g);
  const tw=$('#tow');if(tw)tw.onclick=()=>{if(busy)return;g.mode='wait';render()};
  document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{if(busy)return;cur=b.dataset.k;ask=false;rs=false;render()});
}
function draw(){
  if(busy||!cur||window.LOCKED)return;const g=G[cur];if(!g.rem.length)return;
  busy=true;$('#draw').disabled=true;
  const pick=rnd(g.rem.length),idx=g.rem[pick],card=$('#card');
  const iv=setInterval(()=>{const r=g.rows[g.rem[rnd(g.rem.length)]];card.innerHTML=cardHTML({r:r},true)},70);
  setTimeout(()=>{
    clearInterval(iv);g.rem.splice(pick,1);
    const arr=g.mode==='sel'?g.sel:g.wt;
    const L={r:g.rows[idx],n:arr.length+1,kind:g.mode};
    arr.push(L);g.last=L;busy=false;exported=false;rs=false;render();
    $('#card').classList.add('pop');
  },2400);
}
let DL=null;
let exported=false;
function upd(){const t=$('#tpl');if(t)t.hidden=!DL;const b=$('#exp'),c=$('#cls');if(b)b.hidden=!(DL&&order.some(k=>G[k].sel.length||G[k].wt.length));if(c)c.hidden=!(DL&&exported)}
DL={save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return{status:'saved'}}};upd();
async function exportX(){
  const H=['ক্রম','ক্রমিক নং','নাম','পিতার নাম','ইউনিয়ন','গ্রাম/ওয়ার্ড','মোবাইল নম্বর','জাতীয় পরিচয় পত্র নম্বর'],K=['sl','name','fa','un','vi','mo','nid'],T='আমন ধান সংগ্রহ ২০২৬-২৭ · কৃষক লটারি'+(LOC.u?' — '+LOC.u+', '+LOC.z:''),used=new Set(),wb=XLSX.utils.book_new();
  const sm=[[T],[],['ইউনিয়ন','মোট আবেদনকারী','নির্বাচিত','অপেক্ষমাণ']];
  order.forEach(k=>sm.push([G[k].name,G[k].rows.length,G[k].sel.length,G[k].wt.length]));
  const s0=XLSX.utils.aoa_to_sheet(sm);s0['!cols']=[22,16,12,12].map(w=>({wch:w}));XLSX.utils.book_append_sheet(wb,s0,'সারসংক্ষেপ');used.add('সারসংক্ষেপ');
  order.forEach(k=>{
    const g=G[k],rows=[[T],['ইউনিয়ন: '+g.name],[],['নির্বাচিত তালিকা ('+g.sel.length+' জন)'],H];
    g.sel.forEach(L=>rows.push([L.n,...K.map(c=>L.r[c])]));
    rows.push([],['অপেক্ষমাণ তালিকা ('+g.wt.length+' জন)'],H);
    g.wt.forEach(L=>rows.push([L.n,...K.map(c=>L.r[c])]));
    const ws=XLSX.utils.aoa_to_sheet(rows);ws['!cols']=[8,10,28,28,16,18,16,22].map(w=>({wch:w}));
    const b=(g.name.replace(/[\\\/?*\[\]:]/g,' ').slice(0,28)||'ইউনিয়ন');let nm=b,i=2;while(used.has(nm))nm=b+' '+i++;used.add(nm);
    XLSX.utils.book_append_sheet(wb,ws,nm);
  });
  const data=XLSX.write(wb,{bookType:'xlsx',type:'array'}),st=$('#st');
  try{const r=await DL.save({filename:'krishok-lottery-result-'+new Date().toISOString().slice(0,10)+'.xlsx',data});if(r.status==='saved'){exported=true;upd()}st.textContent=r.status==='saved'?'ফাইল সেভ হয়েছে':''}
  catch(e){st.textContent=e&&e.code==='declined'?'':'এক্সপোর্ট করা যায়নি, কম্পিউটারের ব্রাউজারে খুলে আবার চেষ্টা করুন।'}
}
$('#exp').onclick=exportX;
let ask=false,cq=null;
function nxt(){const i=order.indexOf(cur);for(let j=1;j<order.length;j++){const k=order[(i+j)%order.length];if(!G[k].done)return k}return null}
function nextBar(g){
  if(g.done||!g.sel.length)return '';
  const n=nxt();
  if(ask)return `<div class="nb"><p>${esc(g.name)} ইউনিয়নের লটারি শেষ বলে নিশ্চিত? এরপর এই ইউনিয়নে আর ড্র করা যাবে না।</p><button id="nyes" class="big">${n?'হ্যাঁ, পরবর্তী ইউনিয়নে যান':'হ্যাঁ, লটারি শেষ করুন'}</button><button id="nno" class="btn ghost">না, ফিরে যাই</button></div>`;
  return `<div class="nb"><button id="nx" class="big">${n?'পরবর্তী ইউনিয়নে লটারি শুরু করুন':'এই ইউনিয়নের লটারি শেষ করুন'}</button><span class="mu">${n?'পরবর্তী: '+esc(G[n].name):'এটিই শেষ ইউনিয়ন'}</span></div>`;
}
function bindNext(g){
  const a=$('#nx');if(a)a.onclick=()=>{if(busy)return;ask=true;render()};
  const b=$('#nno');if(b)b.onclick=()=>{ask=false;render()};
  const c=$('#nyes');if(c)c.onclick=()=>{if(busy)return;const n=nxt();g.done=true;ask=false;if(n)cur=n;render();if(!n)$('#st').textContent='সব ইউনিয়নের লটারি সম্পন্ন। এখন Excel এ এক্সপোর্ট করুন।'};
}
let rs=false;
function resetBar(g){
  if(!g.last&&!g.done)return '';
  return rs?`<span class="mu">${esc(g.name)} ইউনিয়নের সব ড্র মুছে যাবে। নিশ্চিত?</span><button id="ryes" class="btn">হ্যাঁ, রিসেট করুন</button><button id="rno" class="btn ghost">না</button>`:'<button id="rst" class="btn ghost">এই ইউনিয়নের লটারি রিসেট</button>';
}
function bindReset(g){
  const a=$('#rst');if(a)a.onclick=()=>{if(busy)return;rs=true;render()};
  const b=$('#rno');if(b)b.onclick=()=>{rs=false;render()};
  const c=$('#ryes');if(c)c.onclick=()=>{if(busy)return;g.rem=g.rows.map((_,i)=>i);g.sel=[];g.wt=[];g.last=null;g.mode='sel';g.done=false;rs=false;ask=false;exported=false;render();$('#st').textContent=g.name+' ইউনিয়নের লটারি রিসেট হয়েছে।'};
}
$('#cls').onclick=()=>{
  const c=$('#cls');
  if(!cq){c.textContent='আবার চাপলে সব মুছে বন্ধ হবে';cq=setTimeout(()=>{cq=null;c.textContent='বন্ধ করুন (Exit)'},5000);return}
  clearTimeout(cq);
  for(const k in G)delete G[k];order=[];cur=null;
  document.querySelector('header .ctl').hidden=true;
  $('#app').innerHTML='<div class="hint"><h2>লটারি সম্পন্ন হয়েছে</h2><p>সকল ফলাফল Excel ফাইলে সংরক্ষিত। ধন্যবাদ।</p><p class="mu">ট্যাবটি বন্ধ করতে Ctrl+W চাপুন।</p></div>';
  try{window.close()}catch(e){}
};
const nm=x=>Array.isArray(x)?x[0]:x,col=new Intl.Collator('bn'),srt=a=>a.slice().sort((x,y)=>col.compare(nm(x),nm(y)));
let LOC={d:'',z:'',u:''};
function opts(el,ph,arr,val){el.innerHTML='<option value="">'+ph+'</option>'+arr.map(x=>{const n=nm(x);return `<option value="${esc(n)}"${n===val?' selected':''}>${esc(n)}</option>`}).join('')}
function geoUpd(){
  const d=GEO.find(x=>x[0]===LOC.d),zs=d?srt(d[1]):[],z=zs.find(x=>x[0]===LOC.z),us=z?srt(z[1]):[];
  if(!z)LOC.z='';if(!us.includes(LOC.u))LOC.u='';
  opts($('#sd'),'বিভাগ নির্বাচন করুন',GEO,LOC.d);opts($('#sz'),'জেলা নির্বাচন করুন',zs,LOC.z);opts($('#su'),'উপজেলা নির্বাচন করুন',us,LOC.u);
  $('#sz').disabled=!d;$('#su').disabled=!z;
  $('#loc').textContent=LOC.u?LOC.u+', '+LOC.z:'বিভাগ, জেলা ও উপজেলা নির্বাচন করুন';
  $('#f').disabled=!LOC.u;$('#fl').classList.toggle('off',!LOC.u);
  try{localStorage.setItem('klt.geo',JSON.stringify(LOC))}catch(e){}
}
['sd','sz','su'].forEach((id,i)=>$('#'+id).onchange=e=>{LOC['dzu'[i]]=e.target.value;if(i<2)LOC.u='';if(i<1)LOC.z='';geoUpd()});
try{const g=JSON.parse(localStorage.getItem('klt.geo'));if(g&&g.d)LOC={d:g.d||'',z:g.z||'',u:g.u||''}}catch(e){}
geoUpd();
$('#tpl').onclick=async()=>{const st=$('#st');try{const r=await DL.save({filename:'krishok-list-blank-format.xlsx',data:Uint8Array.from(atob(TPL),c=>c.charCodeAt(0))});st.textContent=r.status==='saved'?'ব্ল্যাংক ফরম্যাট সেভ হয়েছে':''}catch(e){st.textContent=e&&e.code==='declined'?'':'ডাউনলোড করা যায়নি।'}};
document.addEventListener('keydown',e=>{if(['ArrowRight','PageDown',' '].includes(e.key)&&cur&&!window.LOCKED&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)){e.preventDefault();draw()}});
$('#f').onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  const rd=new FileReader();
  rd.onload=()=>{try{load(XLSX.read(rd.result,{type:'array'}))}catch(x){$('#app').innerHTML='<div class="hint">ফাইলটি পড়া যায়নি। ইন্টারনেট সংযোগ আছে কি না এবং ফাইলটি .xlsx কি না দেখুন।</div>'}};
  rd.readAsArrayBuffer(f);
};
$('#demo').onclick=()=>{
  const N=['রহিম উদ্দিন','করিম শেখ','সালমা খাতুন','জামাল হোসেন','রূপা বেগম','আনোয়ার মোল্যা','শিউলি আক্তার','মিজান মন্ডল','নাসিমা বেগম','হাসান আলী'],V=['কোটা','পোতপাড়া','দেয়াপাড়া','নাউলি'];
  const mk=(u,n)=>[u,N.slice(0,n).map((x,i)=>({sl:String(i+1),name:x,fa:'ডেমো পিতা '+bn(i+1),un:u,vi:V[i%4],nid:'900000000'+(i+10),mo:'01700-0000'+(i+10)}))];
  init([mk('ডেমো ইউনিয়ন ক',10),mk('ডেমো ইউনিয়ন খ',7)]);
};
