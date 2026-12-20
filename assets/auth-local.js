(function(){
if(window.CLOUD)return;
window.LOCKED=true;
const K='klt.adm',FK='klt.admf',IT=150000,enc=new TextEncoder();
const b64=u=>btoa(String.fromCharCode(...u)),ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const rd=()=>{try{return JSON.parse(localStorage.getItem(K))}catch(e){return null}};
const wr=a=>{try{localStorage.setItem(K,JSON.stringify(a));return true}catch(e){return false}};
async function hash(pw,salt,it){const k=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveBits']);return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:it},k,256))}
async function mk(s){const salt=crypto.getRandomValues(new Uint8Array(16));return{salt:b64(salt),hash:b64(await hash(s,salt,IT)),it:IT}}
async function chk(s,o){const a=await hash(s,ub(o.salt),o.it),b=ub(o.hash);return a.length===b.length&&a.every((v,i)=>v===b[i])}
const norm=c=>c.toUpperCase().replace(/[^A-Z0-9]/g,'');
function rcode(){const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789',r=crypto.getRandomValues(new Uint8Array(16));return Array.from(r,v=>A[v%A.length]).join('').replace(/(.{4})(?=.)/g,'$1-')}
const fl=()=>{try{return JSON.parse(localStorage.getItem(FK))||{n:0,t:0}}catch(e){return{n:0,t:0}}};
const left=()=>Math.max(0,Math.ceil((fl().t-Date.now())/1000));
function bad(){const f=fl();f.n++;if(f.n>=5)f.t=Date.now()+60000*Math.min(f.n-4,30);try{localStorage.setItem(FK,JSON.stringify(f))}catch(e){}}
function good(){try{localStorage.removeItem(FK)}catch(e){}}
const pwOk=(p,u)=>p.length>=8&&/\p{L}/u.test(p)&&/\d/.test(p)&&p.toLowerCase()!==u.toLowerCase();
const unOk=u=>/^[A-Za-z0-9_.-]{3,30}$/.test(u);
const PWMSG='পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে এবং অন্তত একটি অক্ষর ও একটি সংখ্যা থাকতে হবে।';
const UNMSG='ইউজারনেম ৩ থেকে ৩০ অক্ষরের হতে হবে (ইংরেজি অক্ষর, সংখ্যা এবং _ . - ব্যবহার করা যাবে)।';
const WAIT=w=>`অনেকবার ভুল হয়েছে। ${bn(w)} সেকেন্ড পরে আবার চেষ্টা করুন।`;
const g=$('#gate'),val=id=>$('#'+id).value;
const msg=(id,t,ok)=>{const e=$('#'+id);e.textContent=t;e.className=ok?'ok':'err'};
const fld=(id,l,t='text',v='',ac='off')=>`<label class="fld">${l}<input id="${id}" type="${t}" value="${esc(v)}" autocomplete="${ac}"></label>`;
const card=(t,s,b)=>`<div class="gc"><img src="${$('#logo img').src}" alt=""><h2>${t}</h2><p class="mu">${s}</p>${b}<div class="err" id="er"></div><p class="mu" style="margin-top:12px;font-size:.78rem">স্থানীয় মোড: কেন্দ্রীয় লগইন (Firebase) সংযুক্ত নয়</p></div>`;
let acc=rd();
function show(v,code){
  window.LOCKED=true;$('#shell').hidden=true;g.hidden=false;
  if(v==='setup'){
    g.innerHTML=card('এডমিন একাউন্ট তৈরি করুন','প্রথমবার ব্যবহারের জন্য একটি এডমিন একাউন্ট খুলুন। একাউন্টের তথ্য শুধু এই ব্রাউজারে সংরক্ষিত থাকবে।',fld('a_n','আপনার নাম')+fld('a_u','ইউজারনেম (ইংরেজি অক্ষর ও সংখ্যা)','text','','username')+fld('a_p','পাসওয়ার্ড','password','','new-password')+fld('a_p2','পাসওয়ার্ড আবার লিখুন','password','','new-password')+'<button class="big" id="go">একাউন্ট তৈরি করুন</button>');
    $('#go').onclick=async()=>{
      const n=val('a_n').trim(),u=val('a_u').trim(),p=val('a_p'),p2=val('a_p2');
      if(!n)return msg('er','আপনার নাম লিখুন।');
      if(!unOk(u))return msg('er',UNMSG);
      if(!pwOk(p,u))return msg('er',PWMSG);
      if(p!==p2)return msg('er','দুটি পাসওয়ার্ড মিলছে না।');
      $('#go').disabled=true;const c=rcode();
      acc={u:u.toLowerCase(),...(await mk(p)),rc:await mk(norm(c)),pf:{name:n,desig:'',mobile:'',email:'',photo:''}};
      if(!wr(acc)){$('#go').disabled=false;return msg('er','ব্রাউজার তথ্য সংরক্ষণ করতে দিচ্ছে না।')}
      show('code',c);
    };
  }else if(v==='code'){
    g.innerHTML=card('রিকভারি কোড','পাসওয়ার্ড ভুলে গেলে এই কোড দিয়ে নতুন পাসওয়ার্ড দিতে পারবেন। কোডটি আর দেখানো হবে না, তাই এখনই লিখে বা ছবি তুলে নিরাপদ জায়গায় রাখুন।',`<div class="rk">${code}</div><label class="fld" style="display:flex;gap:8px;align-items:center"><input id="a_ck" type="checkbox" style="width:auto;margin:0">আমি কোডটি নিরাপদ জায়গায় রেখেছি</label><button class="big" id="go" disabled>চালিয়ে যান</button>`);
    $('#a_ck').onchange=e=>$('#go').disabled=!e.target.checked;$('#go').onclick=enter;
  }else if(v==='recover'){
    g.innerHTML=card('পাসওয়ার্ড পুনরুদ্ধার','একাউন্ট তৈরির সময় পাওয়া রিকভারি কোড এবং নতুন পাসওয়ার্ড দিন।',fld('a_c','রিকভারি কোড')+fld('a_p','নতুন পাসওয়ার্ড','password','','new-password')+fld('a_p2','নতুন পাসওয়ার্ড আবার লিখুন','password','','new-password')+'<button class="big" id="go">পাসওয়ার্ড পুনঃস্থাপন করুন</button><button class="btn ghost" id="bk" style="margin-top:8px">লগইনে ফিরে যান</button>');
    $('#bk').onclick=()=>show('login');
    $('#go').onclick=async()=>{
      const w=left();if(w)return msg('er',WAIT(w));
      const c=norm(val('a_c')),p=val('a_p'),p2=val('a_p2');
      if(!pwOk(p,acc.u))return msg('er',PWMSG);
      if(p!==p2)return msg('er','দুটি পাসওয়ার্ড মিলছে না।');
      $('#go').disabled=true;const ok=await chk(c,acc.rc);$('#go').disabled=false;
      if(!ok){bad();return msg('er','রিকভারি কোড ঠিক নয়।')}
      good();const n=rcode();Object.assign(acc,await mk(p),{rc:await mk(norm(n))});wr(acc);show('code',n);
    };
  }else{
    g.innerHTML=card('এডমিন লগইন','কাজ শুরু করতে লগইন করুন।',fld('a_u','ইউজারনেম','text','','username')+fld('a_p','পাসওয়ার্ড','password','','current-password')+'<button class="big" id="go">লগইন</button><button class="btn ghost" id="fg" style="margin-top:8px">পাসওয়ার্ড ভুলে গেছেন?</button>');
    $('#fg').onclick=()=>show('recover');
    $('#go').onclick=async()=>{
      const w=left();if(w)return msg('er',WAIT(w));
      const u=val('a_u').trim().toLowerCase(),p=val('a_p');
      $('#go').disabled=true;const ok=(await chk(p,acc))&&u===acc.u;$('#go').disabled=false;
      if(ok){good();enter()}else{bad();msg('er','ইউজারনেম বা পাসওয়ার্ড ভুল।')}
    };
  }
}
g.onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){const b=$('#go');if(b&&!b.disabled)b.click()}};
function enter(){window.LOCKED=false;g.innerHTML='';g.hidden=true;$('#shell').hidden=false;who()}
function who(){
  const p=acc.pf,i=(p.name||acc.u).trim()[0]||'?';
  $('#who').innerHTML=`${p.photo?`<img src="${esc(p.photo)}" alt="">`:`<span class="av">${esc(i)}</span>`}<span>${esc(p.name||acc.u)}</span><button class="btn ghost" id="bpf">প্রোফাইল</button><button class="btn ghost" id="blo">লগআউট</button>`;
  $('#bpf').onclick=profile;$('#blo').onclick=()=>{const m=$('#pf');if(m)m.remove();show('login')};
}
function profile(){
  const old=$('#pf');if(old)old.remove();const p=acc.pf,m=document.createElement('div');m.id='pf';
  m.innerHTML=`<div class="pc"><h2>এডমিন প্রোফাইল</h2><h3>ব্যক্তিগত তথ্য</h3>${fld('p_n','নাম','text',p.name)+fld('p_d','পদবি','text',p.desig)+fld('p_m','মোবাইল নম্বর','text',p.mobile)+fld('p_e','ইমেইল','email',p.email)}<label class="fld">প্রোফাইল ছবি (ঐচ্ছিক)<input id="p_f" type="file" accept="image/*"></label><button class="btn" id="p_s" style="margin-top:12px">তথ্য সংরক্ষণ করুন</button><div id="p_er1"></div><h3>লগইন তথ্য ও পাসওয়ার্ড</h3>${fld('p_cp','বর্তমান পাসওয়ার্ড (পরিবর্তনের জন্য আবশ্যক)','password','','current-password')+fld('p_u','ইউজারনেম','text',acc.u,'username')+fld('p_np','নতুন পাসওয়ার্ড (না বদলাতে চাইলে ফাঁকা রাখুন)','password','','new-password')+fld('p_np2','নতুন পাসওয়ার্ড আবার লিখুন','password','','new-password')}<label class="fld" style="display:flex;gap:8px;align-items:center"><input id="p_rc" type="checkbox" style="width:auto;margin:0">নতুন রিকভারি কোড তৈরি করুন</label><button class="btn" id="p_s2" style="margin-top:12px">হালনাগাদ করুন</button><div id="p_er2"></div><div id="p_code"></div><button class="btn ghost" id="p_x" style="margin-top:16px">বন্ধ করুন</button></div>`;
  document.body.appendChild(m);let ph=null;
  $('#p_x').onclick=()=>m.remove();
  $('#p_f').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=160;c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,160,160);ph=c.toDataURL('image/jpeg',.85);msg('p_er1','ছবি নেওয়া হয়েছে। এখন তথ্য সংরক্ষণ করুন চাপুন।',1)};im.src=r.result};r.readAsDataURL(f)};
  $('#p_s').onclick=()=>{
    const n=val('p_n').trim(),e=val('p_e').trim();
    if(!n)return msg('p_er1','নাম লিখুন।');
    if(e&&!/^\S+@\S+\.\S+$/.test(e))return msg('p_er1','ইমেইল ঠিকভাবে লিখুন।');
    acc.pf={name:n,desig:val('p_d').trim(),mobile:val('p_m').trim(),email:e,photo:ph||acc.pf.photo};
    if(!wr(acc))return msg('p_er1','সংরক্ষণ করা যায়নি।');
    who();msg('p_er1','তথ্য সংরক্ষিত হয়েছে।',1);
  };
  $('#p_s2').onclick=async()=>{
    const cp=val('p_cp'),u=val('p_u').trim().toLowerCase(),np=val('p_np'),np2=val('p_np2'),w=left();
    if(w)return msg('p_er2',WAIT(w));
    if(!cp)return msg('p_er2','বর্তমান পাসওয়ার্ড লিখুন।');
    if(!unOk(u))return msg('p_er2',UNMSG);
    if(np&&!pwOk(np,u))return msg('p_er2',PWMSG);
    if(np!==np2)return msg('p_er2','নতুন পাসওয়ার্ড দুটি মিলছে না।');
    $('#p_s2').disabled=true;const ok=await chk(cp,acc);$('#p_s2').disabled=false;
    if(!ok){bad();return msg('p_er2','বর্তমান পাসওয়ার্ড ভুল।')}
    good();let c='';acc.u=u;if(np)Object.assign(acc,await mk(np));
    if($('#p_rc').checked){c=rcode();acc.rc=await mk(norm(c))}
    if(!wr(acc))return msg('p_er2','সংরক্ষণ করা যায়নি।');
    ['p_cp','p_np','p_np2'].forEach(i=>$('#'+i).value='');
    msg('p_er2','লগইন তথ্য হালনাগাদ হয়েছে।',1);
    $('#p_code').innerHTML=c?`<p class="mu">নতুন রিকভারি কোড (আর দেখানো হবে না):</p><div class="rk">${c}</div>`:'';
  };
}
if(!window.crypto||!crypto.subtle)g.innerHTML=card('নিরাপদ সংযোগ প্রয়োজন','এই পেজটি HTTPS (https://) লিংকে খুলুন, অথবা কম্পিউটারে ফাইল হিসেবে সরাসরি খুলুন।','');
else show(acc&&acc.u?'login':'setup');
})();
