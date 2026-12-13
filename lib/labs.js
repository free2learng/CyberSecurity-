import {esc} from './content';
/* Hands-on labs. Each lab draws into the element it is given. Everything is simulated in the browser. */
const LABS={};

LABS.networking=el=>{
  const R=[['r443','Allow port 443 (HTTPS) from anyone',443,'any'],['r80','Allow port 80 (HTTP) from anyone',80,'any'],['r22a','Allow port 22 (SSH) from anyone',22,'any'],['r22o','Allow port 22 (SSH) from the office IP only',22,'office'],['r23','Allow port 23 (Telnet) from anyone',23,'any'],['r3389','Allow port 3389 (Remote Desktop) from anyone',3389,'any']];
  const T=[{w:'Customer opening the shop (HTTPS)',ip:'192.0.2.40',port:443,src:'any',ok:1},{w:'Customer typing http:// (gets redirected to HTTPS)',ip:'192.0.2.41',port:80,src:'any',ok:1},{w:'Your admin at the office (SSH)',ip:'198.51.100.7',port:22,src:'office',ok:1},{w:'Bot guessing SSH passwords',ip:'203.0.113.66',port:22,src:'any',ok:0},{w:'Scanner probing Telnet',ip:'203.0.113.80',port:23,src:'any',ok:0},{w:'Attacker trying Remote Desktop',ip:'192.0.2.77',port:3389,src:'any',ok:0}];
  const on={r443:1,r80:1,r22a:1};let def='allow';
  el.innerHTML=`<div class="lab"><div class="panel"><h3>Rules (checked top to bottom)</h3>${R.map(r=>`<label class="chk"><input type="checkbox" id="fw-${r[0]}" data-r="${r[0]}"><span>${esc(r[1])}</span></label>`).join('')}<div class="row"><label for="fw-def"><b>Everything else:</b></label><select id="fw-def" style="width:auto"><option value="allow">Allow</option><option value="deny">Deny</option></select></div><p class="muted">Sample setup: some rules are ticked and "everything else" is set to Allow, which is how many badly configured servers start.</p></div><div class="panel"><h3>Incoming traffic</h3><div class="row" style="margin:0 0 6px"><span class="big" id="fw-score"></span><span class="muted" id="fw-msg"></span></div><div id="fw-out"></div></div></div>`;
  const out=el.querySelector('#fw-out');
  const go=()=>{let sc=0;out.innerHTML=T.map(t=>{const hit=R.find(r=>on[r[0]]&&r[2]===t.port&&(r[3]==='any'||t.src==='office'));const allowed=hit?1:def==='allow'?1:0;const right=allowed===t.ok;if(right)sc++;
    return `<div class="res ${right?'good':'bad'}"><b>${esc(t.w)}</b><span class="muted">from ${t.ip} to port ${t.port}</span><br><span class="tag ${allowed?'g':'r'}">${allowed?'Allowed':'Blocked'}</span> <span class="muted">${hit?'by: '+esc(hit[1]):'by the "everything else" rule'}</span>${right?'':`<br>${t.ok?'This visitor should get in.':'This should be blocked.'}`}</div>`}).join('');
    el.querySelector('#fw-score').textContent=`${sc}/6`;el.querySelector('#fw-msg').textContent=sc===6?'Perfect: least privilege plus default deny.':'Not there yet. Check the pink rows.'};
  R.forEach(r=>{const c=el.querySelector(`#fw-${r[0]}`);c.checked=!!on[r[0]];c.addEventListener('change',()=>{on[r[0]]=c.checked?1:0;go()})});
  const s=el.querySelector('#fw-def');s.value=def;s.addEventListener('change',()=>{def=s.value;go()});go();
};

LABS.systems=el=>{
  const who=[['u','Owner'],['g','Group'],['o','Others']],pr=[['r','Read',4],['w','Write',2],['x','Run',1]];
  let st={u:7,g:5,o:5};
  el.innerHTML=`<div class="lab"><div class="panel"><h3>Choose permissions</h3><table class="t"><thead><tr><th></th>${pr.map(p=>`<th>${p[1]} (${p[2]})</th>`).join('')}</tr></thead><tbody>${who.map(w=>`<tr><th>${w[1]}</th>${pr.map(p=>`<td><input type="checkbox" id="pm-${w[0]}${p[0]}" data-w="${w[0]}" data-v="${p[2]}" style="width:24px;height:24px;accent-color:var(--acc)" aria-label="${w[1]} ${p[1]}"></td>`).join('')}</tr>`).join('')}</tbody></table><div class="row">${[['644','Normal file'],['755','Script'],['600','Private key'],['777','Danger']].map(p=>`<button data-p="${p[0]}">${p[0]} ${p[1]}</button>`).join('')}</div></div><div class="panel"><h3>Result</h3><div class="big" id="pm-num"></div><p class="mono" id="pm-ls" style="font-size:20px;margin:8px 0"></p><p>Command: <code id="pm-cmd"></code></p><p id="pm-say"></p><div id="pm-warn"></div></div></div>`;
  const str=n=>(n&4?'r':'-')+(n&2?'w':'-')+(n&1?'x':'-');
  const say=(n,w)=>{const a=[];if(n&4)a.push('read');if(n&2)a.push('change');if(n&1)a.push('run');return `${w} can ${a.length?a.join(', '):'do nothing with'} it`};
  const go=()=>{const num=`${st.u}${st.g}${st.o}`;el.querySelector('#pm-num').textContent=num;el.querySelector('#pm-ls').textContent='-'+str(st.u)+str(st.g)+str(st.o)+'  report.sh';el.querySelector('#pm-cmd').textContent=`chmod ${num} report.sh`;
    el.querySelector('#pm-say').textContent=`${say(st.u,'The owner')}; ${say(st.g,'the group')}; ${say(st.o,'everyone else')}.`;
    const w=[];if(st.o&2)w.push('Anyone on the system can change this file. Attackers love world-writable files.');if(st.g&2&&!(st.o&2))w.push('Every group member can change this file. Make sure that is intended.');if(!(st.u&4))w.push('Even the owner cannot read it.');if((st.u&1||st.g&1||st.o&1)&&!(st.u&4))w.push('Run permission without read rarely makes sense for scripts.');
    el.querySelector('#pm-warn').innerHTML=w.length?w.map(x=>`<div class="res bad">${esc(x)}</div>`).join(''):`<div class="res good">No obvious problems.${num==='640'?' You built 640: owner reads and writes, group reads, others nothing. Common for config files.':''}${num==='600'?' 600 is right for SSH private keys.':''}</div>`;
    who.forEach(x=>pr.forEach(p=>{el.querySelector(`#pm-${x[0]}${p[0]}`).checked=!!(st[x[0]]&p[2])}))};
  el.querySelectorAll('tbody input').forEach(c=>c.addEventListener('change',()=>{st[c.dataset.w]^=+c.dataset.v;go()}));
  el.querySelectorAll('[data-p]').forEach(b=>b.addEventListener('click',()=>{const p=b.dataset.p;st={u:+p[0],g:+p[1],o:+p[2]};go()}));go();
};

LABS.web=el=>{
  const users={admin:'Sup3r!Secret',alex:'blue42'};
  el.innerHTML=`<div class="lab"><div class="panel"><h3>Login</h3><label for="sq-u">Username</label><input type="text" id="sq-u" autocomplete="off" spellcheck="false"><label for="sq-p" style="display:block;margin-top:10px">Password</label><input type="text" id="sq-p" autocomplete="off" spellcheck="false"><label class="chk" style="margin-top:10px"><input type="checkbox" id="sq-safe"><span><b>Safe mode</b>: use a parameterised query</span></label><div class="row"><button class="pri" id="sq-go">Log in</button><button id="sq-reset">Reset example</button></div><p class="muted">Simulated, no real database. Accounts in the fake table: admin and alex.</p></div><div class="panel"><h3>What the database receives</h3><div class="codebox" id="sq-q"></div><div id="sq-r"></div></div></div>`;
  const u=el.querySelector('#sq-u'),p=el.querySelector('#sq-p'),safe=el.querySelector('#sq-safe');
  const taut=s=>/or\s+'?(\w+)'?\s*=\s*'?\1'?/i.test(s);
  const login=()=>{const U=u.value,Pw=p.value;
    if(safe.checked)return users[U]&&users[U]===Pw?{ok:1,m:`Logged in as ${U}. Correct name and password.`}:{ok:0,m:'Login failed. Your input was treated as plain text, so the trick did nothing. This is the fix.'};
    const full=`name = '${U}' AND pass = '${Pw}'`;const ci=full.indexOf('--');const live=ci>=0?full.slice(0,ci):full;
    if((live.match(/'/g)||[]).length%2)return{ok:0,m:'Database error: unclosed quotation mark. Detailed errors like this tell an attacker their input reaches SQL unfiltered.'};
    const cU=U.includes('--');
    if(taut(Pw)&&!cU)return{ok:1,m:'Logged in as admin, the first row. The always-true OR in the password field made the whole condition true.'};
    if(taut(U)&&cU)return{ok:1,m:'Logged in as admin, the first row in the table. OR 1=1 is always true and -- removed the password check.'};
    if(taut(U))return{ok:0,m:'Close! SQL checks AND before OR, so the password check still applied. Add -- at the end to comment it out.'};
    const mm=/^name = '([^']*)'\s*(AND pass = '([^']*)')?/.exec(live);
    if(mm){const n=mm[1];if(mm[2]===undefined)return users[n]?{ok:1,m:`Logged in as ${n} with no password. The -- cut the password check off.`}:{ok:0,m:'No user with that name.'};if(users[n]&&users[n]===mm[3])return{ok:1,m:`Logged in as ${n}. Correct name and password.`}}
    return{ok:0,m:'Login failed.'}};
  const show=()=>{const U=esc(u.value),Pw=esc(p.value);
    el.querySelector('#sq-q').innerHTML=safe.checked?`SELECT * FROM users\nWHERE name = ? AND pass = ?\n\nparameter 1: <span class="q">"${U}"</span>\nparameter 2: <span class="q">"${Pw}"</span>`:`SELECT * FROM users\nWHERE name = '<span class="q">${U}</span>'\nAND pass = '<span class="q">${Pw}</span>'`;
    const r=login();el.querySelector('#sq-r').innerHTML=`<div class="res ${r.ok&&!safe.checked?'bad':'good'}"><b>${r.ok?'Access granted':'Access denied'}</b>${esc(r.m)}</div>`};
  const reset=()=>{u.value="' OR '1'='1' --";p.value='anything';safe.checked=false;show()};
  el.querySelector('#sq-go').addEventListener('click',show);el.querySelector('#sq-reset').addEventListener('click',reset);
  safe.addEventListener('change',show);[u,p].forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter')show()}));reset();
};

LABS.identity=el=>{
  const common=['password','123456','12345678','qwerty','letmein','iloveyou','admin','welcome','monkey','dragon','football','abc123','111111','sunshine','summer','winter','spring','autumn','dublin','ireland','princess','master','hunter','troubador','dragon','shadow','liverpool','arsenal'];
  const S=[['fast','Fast hash (MD5) on 1 × RTX 5090',2.195e11,'About 219.5 billion guesses per second (published hashcat benchmark, 2025).'],['bcrypt','bcrypt (cost 10) on 12 × RTX 5090',1.15e5,'About 115,000 guesses per second, worked out from Hive Systems\' 2025 table (8 lowercase letters in about 3 weeks).']];
  let sc='bcrypt';
  el.innerHTML=`<div class="lab"><div class="panel"><h3>Try a made-up password</h3><label for="pw-in">Password (stays on this page; never use a real one)</label><input type="text" id="pw-in" autocomplete="off" spellcheck="false"><div class="row">${['Summer2024!','Tr0ub4dor&3','k9#Qz!v2Lp','correct horse battery staple'].map(x=>`<button data-x="${esc(x)}">${esc(x)}</button>`).join('')}</div><h3 style="margin-top:16px">How was it stored?</h3>${S.map(s=>`<label class="chk"><input type="radio" name="pw-s" id="pw-s-${s[0]}" value="${s[0]}"><span><b>${esc(s[1])}</b><br><span class="muted">${esc(s[3])}</span></span></label>`).join('')}</div><div class="panel"><h3>Worst-case time to crack</h3><div class="big" id="pw-t"></div><p class="muted" id="pw-b"></p><div style="height:12px;border-radius:6px;background:var(--line);overflow:hidden"><i id="pw-bar" style="display:block;height:100%;background:var(--acc);width:0"></i></div><div id="pw-w" style="margin-top:10px"></div><p class="muted">Estimates are the time to try every candidate in the attacker's search, so most passwords fall sooner. Online logins are much slower because sites limit attempts; these figures apply when a password database has been stolen.</p></div></div>`;
  const inp=el.querySelector('#pw-in');
  const fmt=s=>{if(s<1)return'under a second';const u=[['years',31557600],['days',86400],['hours',3600],['minutes',60],['seconds',1]];for(const [n,v] of u)if(s>=v){const x=s/v;if(n==='years'&&x>=1e6)return'over a million years';return`${x<10?x.toFixed(1):Math.round(x).toLocaleString('en-IE')} ${n}`}};
  const leet=x=>x.toLowerCase().replace(/0/g,'o').replace(/[1!|]/g,'i').replace(/3/g,'e').replace(/[4@]/g,'a').replace(/[5$]/g,'s').replace(/7/g,'t');
  const smart=s=>{const words=s.trim().split(/\s+/);if(words.length>=3&&/^[a-z ]+$/.test(s))return[Math.pow(7776,words.length),`Treated as ${words.length} random words from a 7,776-word list (the usual passphrase method).`];
    const core=leet(s).replace(/[^a-z]/g,'');const word=common.find(c=>core.startsWith(c)||core===c);if(word){const dig=(s.match(/\d/g)||[]).length,sym=(s.match(/[^a-zA-Z0-9]/g)||[]).length;return[1e5*4*Math.pow(10,Math.min(dig,4))*Math.pow(33,Math.min(sym,2)),'Cracking tools try common words with capitals, number swaps, years and symbols added first.']}return null};
  const go=()=>{const s=inp.value;let pool=0;if(/[a-z]/.test(s))pool+=26;if(/[A-Z]/.test(s))pool+=26;if(/\d/.test(s))pool+=10;if(/[^a-zA-Z0-9]/.test(s))pool+=33;
    const bits=s.length?s.length*Math.log2(pool||1):0;const w=[];const base=s.toLowerCase().replace(/[^a-z]/g,'');
    if(s&&s.split(' ').length<3&&common.some(c=>leet(s).replace(/[^a-z]/g,'').startsWith(c)))w.push(['bad','Built on a common word. Swapping o for 0 or adding ! does not fool cracking tools: they try those variations automatically.']);
    if(s.toLowerCase()==='correct horse battery staple')w.push(['bad','This exact phrase is famous (from an xkcd comic) and is in every cracker\'s wordlist. Use your own randomly generated words.']);
    if(/(19|20)\d\d/.test(s))w.push(['bad','Contains a year. Attackers add years and "!" to words automatically.']);
    if(s.length&&s.length<15)w.push(['bad',`${s.length} characters. NIST now requires at least 15 for a password used without MFA.`]);
    if(s.split(' ').length>=4)w.push(['good','A passphrase of several words: long and memorable. Words picked at random by a generator are best, rather than a famous phrase.']);
    if(s.length>=15&&!w.some(x=>x[0]==='bad'))w.push(['good','Long and hard to predict. This is what a password manager generates.']);
    w.push(['good','Even a perfect password can be phished or leaked. Turn on MFA or use a passkey as well.']);
    const rate=S.find(x=>x[0]===sc)[2];const bf=Math.pow(2,bits);const sm=s.length?smart(s):null;const g=sm?Math.min(sm[0],bf):bf;const secs=s.length?g/rate:0;
    el.querySelector('#pw-t').textContent=s.length?fmt(secs):'Type above';el.querySelector('#pw-b').textContent=s.length?(sm?`${sm[1]} Pure brute force of every ${s.length}-character combination would take ${fmt(bf/rate)}.`:`${s.length} characters from a pool of ${pool} (about ${Math.round(bits)} bits), with no obvious pattern, so the attacker must try every combination.`):'';
    el.querySelector('#pw-bar').style.width=Math.min(bits/100,1)*100+'%';el.querySelector('#pw-w').innerHTML=w.map(x=>`<div class="res ${x[0]}">${esc(x[1])}</div>`).join('')};
  inp.addEventListener('input',go);el.querySelectorAll('[data-x]').forEach(b=>b.addEventListener('click',()=>{inp.value=b.dataset.x;go()}));
  S.forEach(s=>{const r=el.querySelector(`#pw-s-${s[0]}`);r.checked=s[0]===sc;r.addEventListener('change',()=>{sc=s[0];go()})});inp.value='Summer2024!';go();
};

LABS.threats=el=>{
  const F=['The display name says Northgate Bank, but the address is n0rthgate-verify.com: a zero instead of an o, on a domain the bank does not own.','Urgency and threats ("24 hours") are designed to stop you thinking.','"Dear customer": your real bank knows your name.','No real bank asks for your card number and password by email. Ever.','The button looks official, but the link goes to an unrelated domain over plain http. Hover to check before clicking.','"Statement_8812.pdf.exe" is a program pretending to be a PDF. The real file type is the last extension: .exe.'];
  const found=new Set();
  el.innerHTML=`<div class="lab"><div class="panel"><div class="mail"><div><b>From:</b> Northgate Bank &lt;<span class="flag" data-f="0">security@n0rthgate-verify.com</span>&gt;</div><div><b>Subject:</b> <span class="flag" data-f="1">URGENT: your account will be suspended in 24 hours</span></div><hr style="border:0;border-top:1px solid var(--line)"><p><span class="flag" data-f="2">Dear customer,</span></p><p>We detected unusual sign-in activity on your account. To keep access, <span class="flag" data-f="3">confirm your card number and online banking password</span> using the secure link below.</p><p><span class="flag" data-f="4" style="display:inline-block;background:var(--ink);color:var(--bg);padding:8px 14px;border-radius:8px">Verify my account</span><br><span class="muted">Link points to http://n0rthgate-verify.com/login</span></p><p>Thank you,<br>Northgate Security Team</p><p>Attachment: <span class="flag" data-f="5">Statement_8812.pdf.exe</span></p></div><p class="muted">Sample email made up for training. Northgate Bank is fictional.</p><div class="row"><button id="ph-all">Show all answers</button></div></div><div class="panel"><h3>Red flags found</h3><div class="big" id="ph-n">0/6</div><div id="ph-l"></div></div></div>`;
  const draw=()=>{el.querySelector('#ph-n').textContent=`${found.size}/6`;el.querySelector('#ph-l').innerHTML=[...found].sort().map(i=>`<div class="res good">${esc(F[i])}</div>`).join('')+(found.size===6?'<div class="res good"><b>All six found.</b>Do not click anything. Report it with your mail app\'s "report phishing" button or to your IT team, then delete it. If you did click, tell IT straight away and change the password on the real site.</div>':'')};
  const hit=s=>{found.add(+s.dataset.f);s.classList.add('hit');draw()};
  el.querySelectorAll('.flag').forEach(s=>{s.tabIndex=0;s.setAttribute('role','button');s.addEventListener('click',()=>hit(s));s.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hit(s)}})});
  el.querySelector('#ph-all').addEventListener('click',()=>el.querySelectorAll('.flag').forEach(hit));draw();
};

LABS.defence=el=>{
  const E=[['09:00:05','192.168.1.20','alex','fail'],['09:00:20','192.168.1.20','alex','fail'],['09:00:31','192.168.1.20','alex','ok'],
  ['09:02:10','203.0.113.66','root','fail'],['09:02:14','203.0.113.66','root','fail'],['09:02:19','203.0.113.66','admin','fail'],['09:02:23','203.0.113.66','admin','fail'],['09:02:28','203.0.113.66','test','fail'],['09:02:33','203.0.113.66','admin','fail'],['09:02:37','203.0.113.66','root','fail'],['09:02:41','203.0.113.66','admin','fail'],['09:02:46','203.0.113.66','admin','fail'],['09:02:52','203.0.113.66','admin','ok'],
  ['09:03:00','192.0.2.77','oracle','fail'],['09:04:10','192.0.2.77','oracle','fail'],['09:05:00','192.168.1.31','maria','fail'],['09:05:12','192.168.1.31','maria','ok'],['09:05:20','192.0.2.77','postgres','fail'],['09:06:30','192.0.2.77','oracle','fail']].sort((a,b)=>a[0].localeCompare(b[0]));
  const bad=new Set(['203.0.113.66','192.0.2.77']);const sec=t=>{const [h,m,s]=t.split(':').map(Number);return h*3600+m*60+s};
  const ips=[...new Set(E.map(e=>e[1]))];
  const maxWin=ip=>{const f=E.filter(e=>e[1]===ip&&e[3]==='fail').map(e=>sec(e[0]));let best=0;f.forEach(t=>{best=Math.max(best,f.filter(x=>x>=t&&x<t+300).length)});return best};
  const mx=Object.fromEntries(ips.map(i=>[i,maxWin(i)]));
  el.innerHTML=`<div class="lab"><div class="panel"><h3>Rule</h3><label for="si-n">Alert when one IP fails at least <b id="si-v"></b> times in 5 minutes</label><input type="range" id="si-n" min="1" max="10" step="1"><div id="si-ips"></div><div id="si-msg"></div></div><div class="panel"><h3>Login log (sample)</h3><div class="codebox" id="si-log" style="white-space:pre;font-size:13px"></div><p class="muted">Pink lines come from IPs your rule currently flags.</p></div></div>`;
  const n=el.querySelector('#si-n');
  const go=()=>{const N=+n.value;el.querySelector('#si-v').textContent=N;let caught=0,fa=0;
    el.querySelector('#si-ips').innerHTML=`<table class="t" style="margin-top:10px"><thead><tr><th>IP</th><th>Most fails in 5 min</th><th>Result</th></tr></thead><tbody>${ips.map(ip=>{const al=mx[ip]>=N,b=bad.has(ip);if(al&&b)caught++;if(al&&!b)fa++;const r=al&&b?['g','Caught attacker']:!al&&b?['r','Missed attacker']:al?['r','False alarm']:['g','Quiet, correctly'];return`<tr><td class="mono">${ip}</td><td>${mx[ip]}</td><td><span class="tag ${r[0]}">${r[1]}</span></td></tr>`}).join('')}</tbody></table>`;
    el.querySelector('#si-msg').innerHTML=caught===2&&!fa?'<div class="res good"><b>Well tuned.</b>Both attackers caught, no false alarms. Now look closely: 203.0.113.66 then logged in successfully as admin at 09:02:52. That is a confirmed incident. Contain it: disable the account, block the IP and check what the session did.</div>':fa?'<div class="res bad"><b>Too sensitive.</b>Staff who mistype a couple of times are being flagged. Analysts soon start ignoring noisy rules, which is how real attacks slip through.</div>':'<div class="res bad"><b>Too relaxed.</b>The slow attacker on 192.0.2.77 stays under your threshold. Attackers deliberately go "low and slow" to avoid exactly this kind of rule.</div>';
    const al=new Set(ips.filter(i=>mx[i]>=N));el.querySelector('#si-log').innerHTML=E.map(e=>{const l=`${e[0]}  ${e[3]==='ok'?'OK  ':'FAIL'}  ${e[2].padEnd(9)} ${e[1]}`;return al.has(e[1])?`<span class="q">${esc(l)}</span>`:esc(l)}).join('\n')};
  n.value=8;n.addEventListener('input',go);go();
};

LABS.governance=el=>{
  const R=[['A','Laptop with customer data stolen from a car',3,4,'Reduce: full-disk encryption (FileVault, BitLocker) and a rule against leaving laptops in cars.'],['B','Ransomware arriving through a phishing email',4,5,'Reduce: MFA, phishing training, EDR and offline backups tested regularly. Consider insurance to transfer part of the cost.'],['C','Website down for an hour from a traffic flood',2,2,'Accept and monitor, or reduce cheaply with a DDoS protection service.'],['D','Staff member emails a file to the wrong person',4,3,'Reduce: external-recipient warnings, labels on sensitive files and training. A GDPR breach may need reporting within 72 hours.']];
  el.innerHTML=`<div class="lab"><div class="panel"><h3>Risks (sample)</h3>${R.map((r,i)=>`<div style="padding:10px 0;border-bottom:1px solid var(--line)"><b><span class="dot" style="display:inline-grid;margin-right:6px">${r[0]}</span>${esc(r[1])}</b><div class="row" style="margin-top:6px"><label for="rk-l${i}" style="flex:1 1 140px">Likelihood <b id="rk-lv${i}"></b><input type="range" id="rk-l${i}" min="1" max="5" data-i="${i}" data-k="2"></label><label for="rk-i${i}" style="flex:1 1 140px">Impact <b id="rk-iv${i}"></b><input type="range" id="rk-i${i}" min="1" max="5" data-i="${i}" data-k="3"></label></div><div class="muted" id="rk-s${i}"></div></div>`).join('')}</div><div class="panel"><h3>Risk matrix</h3><div class="grid5" id="rk-g"></div><p class="muted" style="text-align:center;margin:6px 0 0">Impact, left to right. Likelihood, bottom to top.</p><div class="row" style="font-size:14px"><span class="tag" style="color:var(--ok)">1-4 Low</span><span class="tag" style="color:#b58900">5-9 Medium</span><span class="tag" style="color:#e2603b">10-19 High</span><span class="tag r">20-25 Critical</span></div></div></div>`;
  const band=s=>s>=20?['Critical','#ff2e7e','act now']:s>=10?['High','#ff8a5c','treat urgently']:s>=5?['Medium','#ffd84a','plan a fix']:['Low','#5fd3f3','accept and monitor'];
  const go=()=>{let h='';for(let l=5;l>=1;l--){h+=`<div class="ax">${l}</div>`;for(let i=1;i<=5;i++){const b=band(l*i);h+=`<div style="background:color-mix(in srgb,${b[1]} 35%,transparent)">${R.filter(r=>r[2]===l&&r[3]===i).map(r=>`<span class="dot">${r[0]}</span>`).join('')}</div>`}}
    h+='<div class="ax"></div>'+[1,2,3,4,5].map(i=>`<div class="ax" style="min-height:24px">${i}</div>`).join('');el.querySelector('#rk-g').innerHTML=h;
    R.forEach((r,i)=>{const s=r[2]*r[3],b=band(s);el.querySelector(`#rk-lv${i}`).textContent=r[2];el.querySelector(`#rk-iv${i}`).textContent=r[3];el.querySelector(`#rk-s${i}`).textContent=`Score ${s}: ${b[0]}, ${b[2]}. ${r[4]}`})};
  el.querySelectorAll('input[type=range]').forEach(s=>{const r=R[+s.dataset.i];s.value=r[+s.dataset.k];s.addEventListener('input',()=>{r[+s.dataset.k]=+s.value;go()})});go();
};

LABS.scripting=el=>{
  const code=['counts = {}','for line in open("auth.log"):','    if "Failed password" in line:','        ip = line.split()[-1]','        counts[ip] = counts.get(ip, 0) + 1','for ip, n in counts.items():','    if n >= 3:','        print("ALERT", ip, n)'];
  const why=['Make an empty dictionary called counts. It will hold IP → number of failures.','Loop: take the next line of the log file and call it line.','Check: does this line contain the words "Failed password"?','Split the line into words and take the last one ([-1]), which is the IP address on these sample lines.','Add 1 to this IP\'s count. .get(ip, 0) means "the current count, or 0 if this IP is new".','Second loop: go through every IP and its count n.','Check: is the count 3 or more?','Print an alert line for this IP.'];
  const logs=['Failed password for root from 203.0.113.66','Accepted password for alex from 192.168.1.20','Failed password for admin from 203.0.113.66','Failed password for alex from 192.168.1.20','Failed password for root from 203.0.113.66'];
  const tr=[];const c={},out=[];const cp=()=>({...c});tr.push({l:0,v:{counts:{}},o:[]});
  for(const line of logs){tr.push({l:1,v:{line,counts:cp()},o:[...out]});const f=line.includes('Failed password');tr.push({l:2,v:{line,counts:cp(),'test result':f?'True':'False'},o:[...out]});if(f){const ip=line.split(' ').pop();tr.push({l:3,v:{line,ip,counts:cp()},o:[...out]});c[ip]=(c[ip]||0)+1;tr.push({l:4,v:{line,ip,counts:cp()},o:[...out]})}}
  for(const [ip,n] of Object.entries(c)){tr.push({l:5,v:{ip,n,counts:cp()},o:[...out]});tr.push({l:6,v:{ip,n,'test result':n>=3?'True':'False'},o:[...out]});if(n>=3){out.push(`ALERT ${ip} ${n}`);tr.push({l:7,v:{ip,n},o:[...out]})}}
  tr.push({l:-1,v:{counts:cp()},o:[...out]});
  let k=0;
  el.innerHTML=`<div class="lab"><div class="panel"><h3>Script</h3><div class="codebox" id="py-c"></div><div class="row"><button id="py-b">‹ Back</button><button class="pri" id="py-s">Step ›</button><button id="py-a">Run to end</button><button id="py-r">Reset</button><span class="muted" id="py-k"></span></div><div class="res" id="py-w"></div></div><div class="panel"><h3>Variables</h3><div class="codebox" id="py-v" style="white-space:pre-wrap"></div><h3 style="margin-top:14px">Output</h3><div class="codebox" id="py-o"></div><h3 style="margin-top:14px">auth.log (sample)</h3><div class="codebox" style="font-size:13px">${logs.map(esc).join('\n')}</div></div></div>`;
  const pv=v=>typeof v==='object'?'{'+Object.entries(v).map(([a,b])=>`'${a}': ${b}`).join(', ')+'}':typeof v==='string'&&v!=='True'&&v!=='False'?`"${v}"`:v;
  const go=()=>{const t=tr[k];el.querySelector('#py-c').innerHTML=code.map((l,i)=>i===t.l?`<span class="hl">${esc(l)}</span>`:esc(l)).join('\n');
    el.querySelector('#py-v').textContent=Object.entries(t.v).map(([a,b])=>`${a} = ${pv(b)}`).join('\n');el.querySelector('#py-o').textContent=t.o.join('\n')||' ';
    el.querySelector('#py-w').innerHTML=t.l<0?'<b>Finished.</b>Only 203.0.113.66 reached 3 failures, so only it triggered an alert. 192.168.1.20 failed once, which is normal.':`<b>Line ${t.l+1}</b>${esc(why[t.l])}`;
    el.querySelector('#py-k').textContent=`step ${k+1} of ${tr.length}`;el.querySelector('#py-s').disabled=k>=tr.length-1;el.querySelector('#py-b').disabled=k<=0};
  el.querySelector('#py-s').addEventListener('click',()=>{if(k<tr.length-1)k++;go()});el.querySelector('#py-b').addEventListener('click',()=>{if(k>0)k--;go()});el.querySelector('#py-a').addEventListener('click',()=>{k=tr.length-1;go()});el.querySelector('#py-r').addEventListener('click',()=>{k=0;go()});k=3;go();
};

LABS.practice=el=>{
  const st={};
  const G2=[['scan','Scan the target with nmap'],['ftp','Log in to FTP anonymously'],['notes','Download and read notes.txt'],['ssh','SSH in as dev'],['flag','Read flag.txt'],['ftpOff','Defend: stop the FTP service'],['pw','Defend: change dev\'s password'],['ufw','Defend: switch on the firewall'],['rescan','Defend: re-scan to confirm']];
  const H={scan:'nmap -sV 10.10.10.5',ftp:'ftp 10.10.10.5',notes:'get notes.txt',ssh:'ssh dev@10.10.10.5',flag:'cat flag.txt',ftpOff:'sudo systemctl disable --now vsftpd',pw:'sudo passwd dev',ufw:'sudo ufw enable',rescan:'nmap -sV 10.10.10.5'};
  el.innerHTML=`<div class="lab"><div class="panel"><div class="term" id="tm-o" aria-live="polite"></div><form id="tm-f" class="row" autocomplete="off"><label for="tm-i" class="muted" style="flex:none">$</label><input type="text" id="tm-i" spellcheck="false" autocapitalize="off" style="flex:1;font-family:'JetBrains Mono',monospace" placeholder="type a command, e.g. help"><button class="pri">Run</button></form><p class="muted" style="margin:10px 0 0">Tap a command to put it in the box, then press Run.</p><div class="chips" id="tm-chips"></div></div><div class="panel"><h3>Objectives</h3><div id="tm-g"></div><div class="row"><button id="tm-h">Hint</button><button id="tm-r">Start over</button></div><p class="muted" id="tm-hint"></p><p class="muted">Everything here is simulated. No real machine is touched.</p></div></div>`;
  const o=el.querySelector('#tm-o'),inp=el.querySelector('#tm-i');
  const add=(t,cls)=>{const d=document.createElement('div');if(cls)d.className=cls;d.textContent=t;o.appendChild(d);o.scrollTop=o.scrollHeight};
  const nextG=()=>G2.find(g=>!st[g[0]]);
  const drawG2=()=>{el.querySelector('#tm-g').innerHTML=G2.map(g=>`<div class="goal ${st[g[0]]?'done':''}"><i></i><span>${esc(g[1])}</span></div>`).join('')};
  const run=k=>{
    if(k==='help')return'Commands you can try:\n  nmap -sV 10.10.10.5    scan for open ports and versions\n  ftp 10.10.10.5         connect to FTP\n  get notes.txt          download a file over FTP\n  ssh dev@10.10.10.5     log in over SSH\n  ls, cat <file>, whoami, clear\nLater, as defender: sudo systemctl ..., sudo passwd ..., sudo ufw ...';
    if(/^nmap( -[a-zA-Z]+)* 10\.10\.10\.5$/.test(k)){if(st.flag&&st.ftpOff&&st.ufw){st.rescan=1;return'Starting Nmap 7.99 ( https://nmap.org )\nPORT   STATE    SERVICE\n22/tcp filtered ssh     (only the office network may connect)\n80/tcp open     http\n\nPort 21 is gone. Target hardened. Well done!'}st.scan=1;return`Starting Nmap 7.99 ( https://nmap.org )\nPORT   STATE SERVICE VERSION\n21/tcp ${st.ftpOff?'closed':'open  '} ftp     vsftpd 3.0.5${st.ftpOff?'':'  (Anonymous FTP login allowed)'}\n22/tcp open   ssh     OpenSSH 9.6\n80/tcp open   http    Apache httpd 2.4.58\n\nTip: "Anonymous FTP login allowed" looks interesting.`}
    if(k==='ftp 10.10.10.5'){if(st.ftpOff)return'ftp: connect: Connection refused';st.ftp=1;return'Connected to 10.10.10.5.\n220 (vsFTPd 3.0.5)\nName: anonymous\n230 Login successful.\nftp> ls\nnotes.txt\n\nTip: get notes.txt'}
    if(k==='get notes.txt'||k==='cat notes.txt'){if(!st.ftp)return'notes.txt: No such file. Find a way onto the server first.';st.notes=1;return'226 Transfer complete.\n\nnotes.txt:\n"dev - your SSH password is Winter2026. Change it soon! - IT"'}
    if(k==='ssh dev@10.10.10.5'){if(st.pw)return"dev@10.10.10.5's password: Winter2026\nPermission denied. (The password was changed.)";if(st.ufw)return'ssh: connect to host 10.10.10.5 port 22: Connection timed out (firewall)';if(!st.notes)return"dev@10.10.10.5's password: ?\nYou do not know dev's password yet. Look for it first.";st.ssh=1;return"dev@10.10.10.5's password: Winter2026\nWelcome to Ubuntu 24.04 LTS\ndev@target:~$\n\nTip: ls"}
    if(k==='ls')return st.ssh?'flag.txt  projects':'Desktop  Downloads  tools    (this is your own Kali machine)';
    if(k==='cat flag.txt'){if(!st.ssh)return'cat: flag.txt: No such file or directory';st.flag=1;return'FLAG{anonymous-ftp-leaks-passwords}\n\nAttack complete. Now switch sides: you are the defender.\nFix the three problems that let you in. Press Hint if stuck.'}
    if(k==='whoami')return st.ssh?'dev':'kali';
    if(/^sudo /.test(k)&&!st.flag)return'Finish the attack first (read flag.txt), then defend.';
    if(/^sudo systemctl (stop|disable|disable --now) vsftpd$/.test(k)){st.ftpOff=1;return'vsftpd stopped. Nothing is listening on port 21 any more.'}
    if(k==='sudo passwd dev'){st.pw=1;return'New password: ************\nRetype new password: ************\npasswd: password updated successfully'}
    if(k==='sudo ufw enable'){st.ufw=1;return'Firewall is active and enabled on system startup\nDefault: deny (incoming), allow (outgoing)\nRules: 80/tcp ALLOW Anywhere · 22/tcp ALLOW 192.168.56.0/24 (office)'}
    return`${k.split(' ')[0]}: command not found. Type help.`};
  const drawChips=()=>{const base=['help','nmap -sV 10.10.10.5','ftp 10.10.10.5','get notes.txt','ssh dev@10.10.10.5','ls','cat flag.txt','whoami','clear'];const def=['sudo systemctl disable --now vsftpd','sudo passwd dev','sudo ufw enable'];const list=st.flag?def.concat(['nmap -sV 10.10.10.5','ssh dev@10.10.10.5','clear']):base;const box=el.querySelector('#tm-chips');box.innerHTML=list.map(c=>`<button type="button" data-c="${esc(c)}">${esc(c)}</button>`).join('');box.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{inp.value=b.dataset.c}))};
  const exec=c=>{const k=c.trim().replace(/\s+/g,' ');if(!k)return;add('$ '+k,'p');if(k==='clear'){o.innerHTML='';return}add(run(k));drawG2();drawChips()};
  el.querySelector('#tm-f').addEventListener('submit',e=>{e.preventDefault();exec(inp.value);inp.value='';el.querySelector('#tm-hint').textContent=''});
  el.querySelector('#tm-h').addEventListener('click',()=>{const g=nextG();el.querySelector('#tm-hint').textContent=g?`Try: ${H[g[0]]}`:'All done. You attacked and hardened the machine.'});
  el.querySelector('#tm-r').addEventListener('click',()=>{for(const x in st)delete st[x];o.innerHTML='';exec('help');drawG2()});
  exec('help');drawG2();drawChips();
};


export {LABS};
