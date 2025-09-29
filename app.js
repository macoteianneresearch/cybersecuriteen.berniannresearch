
(function(){
  function qs(s){return document.querySelector(s)}
  function qsa(s){return Array.from(document.querySelectorAll(s))}
  const USERS_KEY='cst_users', LOG_KEY='cst_log', CUR_KEY='cst_current';
  function loadUsers(){return JSON.parse(localStorage.getItem(USERS_KEY)||'[]')}
  function saveUsers(u){localStorage.setItem(USERS_KEY, JSON.stringify(u))}
  function pushLog(detail){ const l=JSON.parse(localStorage.getItem(LOG_KEY)||'[]'); l.unshift({time:new Date().toLocaleString(), detail:detail, user: localStorage.getItem(CUR_KEY)||'guest'}); localStorage.setItem(LOG_KEY, JSON.stringify(l)); if(qs('#activityFeed')) renderDashboard(); }
  function getLogs(){return JSON.parse(localStorage.getItem(LOG_KEY)||'[]')}
  // Signup
  const signupForm = qs('#signupForm'); if(signupForm){ signupForm.addEventListener('submit', function(e){ e.preventDefault(); const fd=new FormData(signupForm); const user={name:fd.get('name'), birthday:fd.get('birthday'), age:fd.get('age'), scanId:fd.get('scanId'), role:fd.get('role')}; const users=loadUsers(); const idx=users.findIndex(u=>u.scanId===user.scanId); if(idx>=0) users[idx]=user; else users.unshift(user); saveUsers(users); localStorage.setItem(CUR_KEY,user.scanId); pushLog(user.name+' signed up ('+user.role+')'); alert('Account created and signed in.'); window.location.href='dashboard.html'; }); }
  // Login
  const loginForm = qs('#loginForm'); if(loginForm){ loginForm.addEventListener('submit', function(e){ e.preventDefault(); const fd=new FormData(loginForm); const scan=fd.get('scanId'); const users=loadUsers(); const u=users.find(x=>x.scanId===scan); if(!u){ alert('User not found. Sign up first.'); return; } localStorage.setItem(CUR_KEY,scan); pushLog(u.name+' logged in'); alert('Welcome back, '+u.name); window.location.href='dashboard.html'; }); }
  // Logout
  const logout = qs('#logout'); if(logout) logout.addEventListener('click', function(e){ e.preventDefault(); localStorage.removeItem(CUR_KEY); alert('Logged out'); window.location.href='index.html'; });
  // Dashboard render
  function renderDashboard(){ if(!qs('#activityFeed')) return; const feed=qs('#activityFeed'); feed.innerHTML=''; const logs=getLogs(); if(logs.length===0) feed.innerHTML='<div class="small">No activity yet</div>'; logs.slice(0,200).forEach(it=>{ const d=document.createElement('div'); d.className='card'; d.style.marginBottom='8px'; d.innerHTML='<div style="font-weight:700">'+it.detail+'</div><div style="font-size:12px;color:#9fb3c8">'+it.user+' • '+it.time+'</div>'; feed.appendChild(d); }); const alerts = logs.filter(l=>/report|suspicious|phish|reported/i.test(l.detail)).length; const sims = logs.filter(l=>/Opened|Simulation|Facebook|Gmail/i.test(l.detail)).length; const lessons = logs.filter(l=>/Opened lesson|Read lesson|Lesson/i.test(l.detail)).length; if(qs('#statAlerts')) qs('#statAlerts').innerText = alerts; if(qs('#statSims')) qs('#statSims').innerText = sims; if(qs('#statLessons')) qs('#statLessons').innerText = lessons; }
  document.addEventListener('DOMContentLoaded', renderDashboard);
  // Helpers
  function rand(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
  function initials(name){ return name.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase(); }
  function minutesAgo(n){ return n+'m'; }
  // Pools
  const fbSafe=[{user:'Anna Gomez',text:'Lovely day at the beach! 🌊',mins:15},{user:'Classmates',text:'Reminder: project due next week.',mins:120},{user:'Local Bakery',text:'New pastries available today!',mins:240},{user:'School PTA',text:'Meeting on Friday at 5pm',mins:500},{user:'Mom',text:'Dinner at 6!',mins:60}];
  const fbScam=[{user:'Promo Deals PH',textPrefix:'Win ₱',link:'claim-now-free.xyz'},{user:'FreeGiftOfficial',textPrefix:'You have been selected to receive',link:'freeprize-claim.net'},{user:'Giveaway Now',textPrefix:'Click to claim your cash reward',link:'get-rich-fast.info'}];
  const gmSafe=[{from:'friend@example.com',subject:'Lunch tomorrow?',snippet:'Wanna meet at 12?',mins:90},{from:'store@receipt.com',subject:'Order confirmed',snippet:'Your order #12345 is on the way',mins:300},{from:'teacher@school.edu',subject:'Homework update',snippet:'Please review chapter 4',mins:1440}];
  const gmPhish=[{from:'security@googIe.com',subject:'URGENT: Verify your account now',snippet:'We noticed suspicious activity. Click to verify: secure-verify-login.com'},{from:'no-reply@bank-secure.com',subject:'Action required: Confirm transaction',snippet:'We blocked a payment. Click: bank-verify.info'}];
  // Renderers
  window.CST = {
    renderFacebook: function(container){
      if(!container) return;
      container.innerHTML='';
      const pool = fbSafe.slice().sort(()=>0.5-Math.random()).slice(0,4);
      if(Math.random()<0.9){ const scam = rand(fbScam); pool.splice(Math.floor(Math.random()*pool.length),0,{user:scam.user,text:scam.textPrefix+' '+(Math.floor(Math.random()*90000)+1000)+' today! Click: '+scam.link,scam:true,mins: Math.floor(Math.random()*60)+5}); }
      pool.forEach(p=>{ const el=document.createElement('div'); el.className='post'+(p.scam? ' suspicious':''); el.innerHTML=`<div class="avatar">${initials(p.user)}</div><div class="post-body"><div class="post-meta"><strong>${p.user}</strong> · <span class="small">${minutesAgo(p.mins||30)}</span></div><div class="post-text">${p.text}</div>${p.scam? '<div class="post-actions" style="margin-top:8px"><button class="btn inspect">Inspect</button> <button class="btn ghost ignore">Ignore</button></div>':''}</div>`; container.appendChild(el); });
      // handlers
      setTimeout(()=>{ qsa('.inspect').forEach(b=> b.addEventListener('click', function(e){ e.preventDefault(); const root = b.closest('.suspicious'); if(root){ const msg='This post appears to be a scam. Do not click the link.'; qs('#iosBody').textContent = msg; qs('#iosWarning').classList.add('show'); pushLog('Inspected suspicious post: '+msg); } })); qsa('.ignore').forEach(b=> b.addEventListener('click', function(e){ e.preventDefault(); pushLog('Ignored suspicious post'); alert('Ignored (demo)'); })); qsa('.suspicious').forEach(s=> s.addEventListener('click', function(e){ if(e.target.classList.contains('inspect')||e.target.classList.contains('ignore')) return; const msg='This post appears to be suspicious.'; qs('#iosBody').textContent = msg; qs('#iosWarning').classList.add('show'); pushLog('Inspected suspicious post: '+msg); })); },60); pushLog('Opened Facebook simulation'); },
    renderGmail: function(container){
      if(!container) return;
      container.innerHTML='';
      const pool = gmSafe.slice().sort(()=>0.5-Math.random());
      if(Math.random()<0.9) pool.splice(Math.floor(Math.random()*pool.length),0, rand(gmPhish));
      pool.forEach(m=>{ const div=document.createElement('div'); div.className='email-row'+(m.scam? ' suspicious':''); div.innerHTML=`<div class="email-sender">${initials(m.from||m.from||'ME')}</div><div class="email-meta"><div class="email-sub">${m.subject}</div><div class="email-snippet">${m.snippet||''}</div></div><div style="min-width:80px;color:var(--muted);font-size:13px">${m.mins? minutesAgo(m.mins):''}</div>`; container.appendChild(div); });
      setTimeout(()=>{ qsa('.suspicious').forEach(el=> el.addEventListener('click', function(e){ e.preventDefault(); const msg='This email looks like phishing: suspicious sender or link.'; qs('#iosBody').textContent = msg; qs('#iosWarning').classList.add('show'); pushLog('Inspected suspicious email: '+msg); })); },60); pushLog('Opened Gmail simulation'); }
  };
  // modal controls
  document.addEventListener('DOMContentLoaded', function(){ const report=qs('#reportBtn'); if(report) report.addEventListener('click', function(){ pushLog('Reported suspicious content'); qs('#iosWarning').classList.remove('show'); alert('Reported (demo)'); }); const dismiss=qs('#dismissBtn'); if(dismiss) dismiss.addEventListener('click', function(){ pushLog('Dismissed warning'); qs('#iosWarning').classList.remove('show'); }); const clear=qs('#btnClear'); if(clear) clear.addEventListener('click', function(){ if(confirm('Clear logs?')){ localStorage.removeItem(LOG_KEY); alert('Cleared'); location.reload(); } }); });
})();
