/* ===== เพิ่มใหม่: โปรไฟล์ / สุขภาพ / ปฏิทินนัดหมาย (แก้ไขได้) / GPS (เก็บข้อมูลใน localStorage) ===== */
var XKEY="pawpulse.dash.v1",X=[],calV=new Date(),gpos=null,gKey="",lastCur=-1,editEv=null;
calV.setDate(1);
var MON=["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];
var VAC={"สุนัข":["วัคซีนรวมสุนัข","วัคซีนพิษสุนัขบ้า","ป้องกันพยาธิหนอนหัวใจ"],"แมว":["วัคซีนรวมแมว","วัคซีนพิษสุนัขบ้า","วัคซีนลิวคีเมียแมว"]};
var KIND={vac:"วัคซีน",vet:"นัดหมอ",med:"ยา/อาหาร",oth:"อื่นๆ"};
var KCOL={vac:"var(--mid)",vet:"#6ea8ff",med:"var(--good)",oth:"var(--mute)"};
function d0(d){return new Date(d.getFullYear(),d.getMonth(),d.getDate())}
function rnd(a,b){return Math.floor(Math.random()*(b-a+1))+a}
function uid(){return "e"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function mkVac(t){var now=d0(new Date());return (VAC[t]||VAC["สุนัข"]).map(function(n){var d=new Date(now);d.setDate(d.getDate()+rnd(-20,60));return {id:uid(),n:n,d:d.getTime(),k:"vac"}})}
function pad(n){return (n<10?"0":"")+n}
function toIn(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
function fromIn(v){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v);if(!m)return null;var d=new Date(+m[1],+m[2]-1,+m[3]);return isNaN(d)?null:d}
function saveX(){try{localStorage.setItem(XKEY,JSON.stringify(X))}catch(e){var el=$("photoErr");el.textContent="บันทึกไม่สำเร็จ พื้นที่เก็บข้อมูลของเบราว์เซอร์อาจเต็ม";el.hidden=false}}
function loadX(){
 try{X=JSON.parse(localStorage.getItem(XKEY))||[]}catch(e){X=[]}
 var ch=false;
 PETS.forEach(function(p,i){
  if(!X[i]){X[i]={photo:null,h:i==1?"chronic":"healthy",cond:i==1?"โรคไต (ตัวอย่าง)":"",notes:i==1?"อาหารเฉพาะโรคไต ตรวจเลือดทุก 3 เดือน":"",vac:mkVac(p.t)};ch=true}
  X[i].vac.forEach(function(v){if(!v.id){v.id=uid();ch=true}if(!v.k){v.k="vac";ch=true}});
 });
 if(ch)saveX();
}
function mk(tag,txt,cls){var e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e}

/* ---------- โปรไฟล์ + สุขภาพ ---------- */
function renderProfile(){
 var p=PETS[cur],x=X[cur],chronic=x.h==="chronic",pic=$("pic");
 pic.textContent=x.photo?"":p.n.charAt(0);
 pic.style.background=x.photo?"var(--c) url("+x.photo+") center/cover no-repeat":"";
 $("pName").textContent=p.n;
 $("pSub").textContent=p.t+" · "+p.sp;
 var b=$("badge");b.textContent=chronic?"มีโรคประจำตัว":"สุขภาพดี";
 b.style.setProperty("--bc",chronic?"var(--mid)":"var(--good)");
 var info=$("hInfo");info.innerHTML="";
 if(chronic){
  var a=mk("p");a.appendChild(mk("b","โรคประจำตัว: "));a.appendChild(document.createTextNode(x.cond||"ไม่ระบุ"));info.appendChild(a);
  if(x.notes){var n=mk("p");n.appendChild(mk("b","ยา/ข้อควรระวัง: "));n.appendChild(document.createTextNode(x.notes));info.appendChild(n)}
 }
}
function closeHForm(){$("hForm").hidden=true;$("editBtn").hidden=false}

/* ---------- ปฏิทิน (เพิ่ม/แก้ไข/ลบ นัดได้) ---------- */
function openEv(id,date){
 var x=X[cur],ev=null;
 if(id)x.vac.forEach(function(v){if(v.id===id)ev=v});
 editEv=ev?ev.id:null;
 $("evTitle").value=ev?ev.n:"";
 $("evDate").value=toIn(ev?new Date(ev.d):(date||d0(new Date())));
 $("evKind").value=ev?ev.k:"vet";
 $("evDel").hidden=!ev;$("evErr").hidden=true;
 $("evForm").hidden=false;
 $("evForm").scrollIntoView({block:"nearest",behavior:"smooth"});
 $("evTitle").focus();
}
function closeEv(){$("evForm").hidden=true;editEv=null}

function renderCal(){
 var x=X[cur],y=calV.getFullYear(),m=calV.getMonth(),now=d0(new Date());
 $("calT").textContent=MON[m]+" "+(y+543);
 var first={};
 x.vac.slice().sort(function(a,b){return a.d-b.d}).forEach(function(v){var d=new Date(v.d);var k=d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate();if(!first[k])first[k]=v});
 var g=$("calG");g.innerHTML="";
 var f=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();
 for(var i=0;i<f;i++){var e=mk("div",null,"cc blank");g.appendChild(e)}
 for(var d=1;d<=days;d++)(function(d){
  var k=y+"-"+m+"-"+d,ev=first[k],isT=y==now.getFullYear()&&m==now.getMonth()&&d==now.getDate();
  var c=mk("button",d,"cc"+(ev?" v":"")+(isT?" t":""));c.type="button";
  c.setAttribute("aria-label",d+" "+MON[m]+(ev?" มีนัด: "+ev.n:"")+" — แตะเพื่อเพิ่มนัด");
  if(ev)c.style.setProperty("--k",KCOL[ev.k]||KCOL.oth);
  c.onclick=function(){openEv(null,new Date(y,m,d))};
  g.appendChild(c);
 })(d);
 var L=$("vacL");L.innerHTML="";
 if(!x.vac.length){L.appendChild(mk("li","ยังไม่มีนัด กด \"+ เพิ่มนัด\" หรือแตะวันที่ในปฏิทิน","hint"));return}
 x.vac.slice().sort(function(a,b){return a.d-b.d}).forEach(function(v){
  var dt=new Date(v.d),diff=Math.round((d0(dt)-now)/864e5),cls,lb;
  if(diff<0){cls="late";lb="เลยกำหนด "+(-diff)+" วัน"}else if(diff===0){cls="soon";lb="วันนี้"}else if(diff<=30){cls="soon";lb="อีก "+diff+" วัน"}else{cls="ok";lb="อีก "+diff+" วัน"}
  var li=mk("li",null,"vi"),w=mk("div"),p1=mk("p",v.n),sm=mk("small");
  var dot=mk("span",null,"kd");dot.style.setProperty("--k",KCOL[v.k]||KCOL.oth);
  sm.appendChild(dot);sm.appendChild(document.createTextNode((KIND[v.k]||"อื่นๆ")+" · "+dt.getDate()+" "+MON[dt.getMonth()]+" "+(dt.getFullYear()+543)));
  w.appendChild(p1);w.appendChild(sm);
  var r=mk("div",null,"vr");r.appendChild(mk("span",lb,"tag "+cls));
  var eb=mk("button","แก้ไข","lk");eb.type="button";eb.setAttribute("aria-label","แก้ไข "+v.n);eb.onclick=function(){openEv(v.id)};
  r.appendChild(eb);li.appendChild(w);li.appendChild(r);L.appendChild(li);
 });
}
$("evAdd").onclick=function(){openEv(null,null)};
$("evCancel").onclick=closeEv;
$("evDel").onclick=function(){
 if(!editEv||!confirm("ลบรายการนี้ใช่หรือไม่?"))return;
 X[cur].vac=X[cur].vac.filter(function(v){return v.id!==editEv});
 saveX();closeEv();renderCal();
};
$("evForm").onsubmit=function(e){
 e.preventDefault();
 var t=$("evTitle").value.trim(),d=fromIn($("evDate").value),er=$("evErr");
 if(!t){er.textContent="กรุณาใส่ชื่อรายการ";er.hidden=false;$("evTitle").focus();return}
 if(!d){er.textContent="กรุณาเลือกวันที่";er.hidden=false;$("evDate").focus();return}
 var k=$("evKind").value,x=X[cur];
 if(editEv){x.vac.forEach(function(v){if(v.id===editEv){v.n=t;v.d=d.getTime();v.k=k}})}
 else x.vac.push({id:uid(),n:t,d:d.getTime(),k:k});
 saveX();calV=new Date(d.getFullYear(),d.getMonth(),1);closeEv();renderCal();
};
$("calPrev").onclick=function(){calV.setMonth(calV.getMonth()-1);renderCal()};
$("calNext").onclick=function(){calV.setMonth(calV.getMonth()+1);renderCal()};

/* ---------- GPS ---------- */
function renderGps(){
 var pos=gpos||{lat:13.7563,lon:100.5018,real:false},dd=.004;
 var key=pos.lat+","+pos.lon;
 if(key!==gKey){gKey=key;
  $("mapF").src="https://www.openstreetmap.org/export/embed.html?bbox="+[pos.lon-dd,pos.lat-dd,pos.lon+dd,pos.lat+dd].join("%2C")+"&layer=mapnik&marker="+pos.lat+"%2C"+pos.lon;
  $("gOpen").href="https://www.openstreetmap.org/?mlat="+pos.lat+"&mlon="+pos.lon+"#map=17/"+pos.lat+"/"+pos.lon;
 }
 var n=PETS[cur].n;
 $("gStat").textContent=pos.real?n+" อยู่ที่ตำแหน่งนี้ (ตัวอย่าง)":"ยังไม่ได้ตำแหน่งจริง แสดงกรุงเทพฯ ไปก่อน กด \"อัปเดตตำแหน่ง\"";
 $("gCo").textContent="พิกัด "+pos.lat.toFixed(5)+", "+pos.lon.toFixed(5)+(pos.t?" · อัปเดต "+pos.t.toLocaleTimeString("th-TH"):"");
}
$("gBtn").onclick=function(){
 if(!navigator.geolocation){$("gStat").textContent="เบราว์เซอร์นี้ไม่รองรับ GPS";return}
 $("gStat").textContent="กำลังหาตำแหน่ง...";
 navigator.geolocation.getCurrentPosition(function(r){gpos={lat:r.coords.latitude,lon:r.coords.longitude,real:true,t:new Date()};renderGps()},
  function(e){gpos=null;renderGps();$("gStat").textContent=e.code===1?"ไม่ได้รับอนุญาตให้ใช้ตำแหน่ง แสดงกรุงเทพฯ แทน":"หาตำแหน่งไม่สำเร็จ แสดงกรุงเทพฯ แทน"},
  {enableHighAccuracy:true,timeout:10000,maximumAge:30000});
};

function renderExtras(){
 if(cur!==lastCur){lastCur=cur;closeHForm();closeEv();$("photoErr").hidden=true}
 renderProfile();renderCal();renderGps();
}

/* ---------- รูป: ย่อเป็น 256px ก่อนเก็บ ---------- */
$("photoBtn").onclick=function(){$("photoIn").click()};
$("photoIn").onchange=function(e){
 var f=e.target.files&&e.target.files[0],er=$("photoErr");if(!f)return;
 if(!/^image\//.test(f.type)){er.textContent="กรุณาเลือกไฟล์รูปภาพ";er.hidden=false;return}
 var rd=new FileReader();
 rd.onload=function(){var im=new Image();
  im.onload=function(){var s=256,k=Math.max(s/im.width,s/im.height),w=im.width*k,h=im.height*k,c=document.createElement("canvas");
   c.width=c.height=s;c.getContext("2d").drawImage(im,(s-w)/2,(s-h)/2,w,h);
   X[cur].photo=c.toDataURL("image/jpeg",.8);saveX();er.hidden=true;renderProfile()};
  im.onerror=function(){er.textContent="เปิดรูปนี้ไม่ได้ ลองรูปอื่น";er.hidden=false};
  im.src=rd.result};
 rd.readAsDataURL(f);e.target.value="";
};

/* ---------- แก้ไขข้อมูลสุขภาพ ---------- */
function chronicUI(){$("chronicBox").hidden=document.querySelector('input[name=hs]:checked').value!=="chronic"}
Array.prototype.forEach.call(document.querySelectorAll("input[name=hs]"),function(r){r.onchange=chronicUI});
$("editBtn").onclick=function(){
 var x=X[cur];
 document.querySelector("input[name=hs][value="+x.h+"]").checked=true;
 $("fCond").value=x.cond;$("fNotes").value=x.notes;chronicUI();
 $("hForm").hidden=false;$("editBtn").hidden=true;$("fCond").focus();
};
$("cancelBtn").onclick=closeHForm;
$("hForm").onsubmit=function(e){
 e.preventDefault();var x=X[cur],ch=document.querySelector("input[name=hs]:checked").value==="chronic";
 x.h=ch?"chronic":"healthy";x.cond=ch?$("fCond").value.trim():"";x.notes=ch?$("fNotes").value.trim():"";
 saveX();renderProfile();closeHForm();
};

loadX();
