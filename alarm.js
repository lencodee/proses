const tabs={tDay:'day',tPlan:'plan',tAlarm:'alarm'};
for(const id in tabs)$(id).onclick=()=>{for(const k in tabs){$(tabs[k]).hidden=k!==id;$(k).setAttribute('aria-pressed',k===id)}};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let alarms=get('alarms',[]),ctx,timer,lock,solved=0;
function late(t){const n=new Date(),d=new Date(),[h,m]=t.split(':');d.setHours(h,m,0,0);return n-d}
function draw(){$('alarms').textContent='';alarms.forEach((a,i)=>{const r=el('div',0,'al'),box=el('span');
const on=el('button',a.on?'Aktif':'Mati'),del=el('button','Hapus');on.setAttribute('aria-pressed',a.on);
on.onclick=()=>{a.on=!a.on;if(late(a.time)>=0)a.last=iso(new Date());save()};del.onclick=()=>{alarms.splice(i,1);save()};
box.append(on,del);r.append(el('span',a.time),box);$('alarms').append(r)})}
function save(){put('alarms',alarms);draw()}
$('add').onclick=()=>{const t=$('at').value;if(!t)return;alarms.push({time:t,on:true,last:late(t)>=0?iso(new Date()):''});save()};
function audio(){ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();ctx.resume()}
function beep(){if(navigator.vibrate)navigator.vibrate(400);if(!ctx)return;for(const s of[0,.3]){const o=ctx.createOscillator(),g=ctx.createGain();o.type='square';o.frequency.value=s?1175:880;g.gain.value=.5;o.connect(g);g.connect(ctx.destination);o.start(ctx.currentTime+s);o.stop(ctx.currentTime+s+.22)}}
async function wake(){try{lock=await navigator.wakeLock.request('screen');return true}catch(e){return false}}
$('guard').onclick=async()=>{audio();beep();$('status').textContent=await wake()?'Mode jaga aktif. Layar akan tetap menyala.':'Suara siap. Atur layar HP agar tidak mati otomatis.'};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&lock)wake()});
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
function math(){const a=R(12,29),b=R(6,9),c=R(15,60),x=R(6,19),p=R(2,8)*5,n=R(3,12)*20;
return mix([{q:`${a} × ${b} − ${c} = ?`,a:a*b-c},{q:`Jika ${b}x + ${c} = ${b*x+c}, berapa x?`,a:x},{q:`${p}% dari ${n}, lalu ditambah ${c} = ?`,a:p*n/100+c}])[0]}
function logic(){const s=R(2,9),d=R(3,6),k=R(2,4),N=mix(['Andi','Bela','Citra','Dodi']),H=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'],i=R(0,6),n=R(3,5);
return mix([{q:`Lanjutkan pola: ${s}, ${s+d}, ${s+2*d+k}, ${s+3*d+3*k}, …`,a:s+4*d+6*k},
{q:`${N[2]} lebih tinggi dari ${N[3]}. ${N[0]} lebih tinggi dari ${N[1]}. ${N[1]} lebih tinggi dari ${N[2]}. Siapa tertinggi kedua?`,a:N[1],o:[...N].sort()},
{q:`${n} hari yang lalu adalah hari ${H[i]}. Lusa hari apa?`,a:H[(i+n+2)%7],o:H}])[0]}
function ask(){const Q=solved===1?logic():math(),box=$('ans');box.textContent='';$('step').textContent=`Soal ${solved+1} dari 3`;$('q').textContent=Q.q;
const check=v=>{if(String(v).trim()===String(Q.a)){solved++;$('msg').textContent='Benar.';solved<3?ask():stop()}else{$('msg').textContent='Salah. Ini soal baru.';ask()}};
if(Q.o)Q.o.forEach(o=>{const b=el('button',o);b.onclick=()=>check(o);box.append(b)});
else{const i=el('input'),b=el('button','Jawab');i.type='number';i.inputMode='numeric';i.setAttribute('aria-label','Jawaban');b.onclick=()=>{if(i.value)check(i.value)};i.onkeydown=e=>{if(e.key==='Enter')b.onclick()};box.append(i,b)}}
function ring(){if(!$('ring').hidden)return;put('ringing',true);solved=0;$('msg').textContent='';$('ring').hidden=false;ask();beep();timer=setInterval(beep,900)}
function stop(){clearInterval(timer);put('ringing',false);$('ring').hidden=true;if(navigator.vibrate)navigator.vibrate(0)}
$('test').onclick=()=>{audio();ring()};
$('ring').addEventListener('pointerdown',audio);
setInterval(()=>{const t=iso(new Date());for(const a of alarms){const l=late(a.time);if(a.on&&a.last!==t&&l>=0&&l<6e5){a.last=t;save();ring()}}},1000);
draw();if(get('ringing',false))ring();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
