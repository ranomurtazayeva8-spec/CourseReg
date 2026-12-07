(function(){
function init(){
if(document.getElementById("cBotBtn"))return;
const s=document.createElement("style");
s.textContent="#cBotBtn{position:fixed;bottom:24px;right:24px;width:62px;height:62px;border-radius:50%;background:linear-gradient(135deg,#4f46e5,#9333ea);color:#fff;border:none;font-size:28px;cursor:pointer;box-shadow:0 10px 25px rgba(79,70,229,.5);z-index:9999}#cBotBox{display:none;position:fixed;bottom:98px;right:24px;width:380px;max-width:93vw;height:520px;background:#fff;border-radius:20px;box-shadow:0 20px 50px rgba(15,23,42,.28);z-index:9999;flex-direction:column;overflow:hidden;border:1px solid #e2e8f0;font-family:inherit}.cb-head{background:linear-gradient(135deg,#4f46e5,#9333ea);color:#fff;padding:14px 16px;display:flex;justify-content:space-between;align-items:center}.cb-msgs{flex:1;padding:14px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;background:#f8fafc;font-size:14px}.cb-m{padding:10px 13px;border-radius:14px;max-width:86%;line-height:1.45}.cb-b{background:#fff;color:#1e293b;border:1px solid #e2e8f0;align-self:flex-start}.cb-u{background:#4f46e5;color:#fff;align-self:flex-end}.cb-btn{display:inline-block;margin-top:8px;padding:6px 12px;background:#16a34a;color:#fff;border:none;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer}.cb-q{display:flex;gap:6px;padding:8px 12px;overflow-x:auto;background:#fff;border-top:1px solid #f1f5f9}.cb-qb{white-space:nowrap;font-size:12px;padding:6px 10px;border-radius:20px;border:1px solid #cbd5e1;background:#f8fafc;cursor:pointer}.cb-in{display:flex;padding:10px;background:#fff;border-top:1px solid #e2e8f0;gap:8px}.cb-in input{flex:1;padding:9px 12px;border:1px solid #cbd5e1;border-radius:10px;outline:none}.cb-in button{padding:9px 15px;background:#4f46e5;color:#fff;border:none;border-radius:10px;cursor:pointer}";
document.head.appendChild(s);
const b=document.createElement("button");b.id="cBotBtn";b.type="button";b.textContent="🤖";document.body.appendChild(b);
const x=document.createElement("div");x.id="cBotBox";
x.innerHTML='<div class="cb-head"><div><strong>🤖 CourseReg AI Pro</strong><div style="font-size:11px;opacity:.9">● Onlayn • Har qanday savolga javob</div></div><button type="button" id="cbX" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer">✕</button></div><div class="cb-msgs" id="cbM"><div class="cb-m cb-b">Assalomu alaykum! Men <b>CourseReg AI</b> yordamchiman. 🤖<br>Kurslar, narxlar, ustozlar, jadval, sertifikat haqida yozing yoki <b>🎯 Mini-test</b> tugmasini bosing!</div></div><div class="cb-q"><button type="button" class="cb-qb" id="bQuiz">🎯 Mini-test</button><button type="button" class="cb-qb" id="bAdv">💡 Maslahat</button><button type="button" class="cb-qb" id="bReg">📋 Arizalarim</button><button type="button" class="cb-qb" id="bCert">🎓 Sertifikat</button></div><div class="cb-in"><input type="text" id="cbInp" placeholder="Savolingizni yozing..."><button type="button" id="cbSend">➤</button></div>';
document.body.appendChild(x);
const m=document.getElementById("cbM"),inp=document.getElementById("cbInp");
let mode="",step=0,data=[];
b.onclick=()=>{x.style.display=x.style.display==="flex"?"none":"flex"};
document.getElementById("cbX").onclick=()=>{x.style.display="none"};
function say(h,u){const d=document.createElement("div");d.className="cb-m "+(u?"cb-u":"cb-b");d.innerHTML=h;m.appendChild(d);m.scrollTop=m.scrollHeight}
window.botEnroll=function(cn){mode="enroll";step=1;data=[cn];say("⚡ <b>"+cn+"</b> kursiga yozilish!<br>Ism va familiyangizni yozing:")};
function runQuiz(){mode="quiz";step=1;data=[];say("🎯 Mini-testni boshlaymiz!",true);say("<b>1-savol:</b> Qaysi yo‘nalish ko‘proq yoqadi?<br>1️⃣ Sayt va mobil ilovalar<br>2️⃣ Dizayn, video va marketing<br>3️⃣ Sun’iy intellekt va xavfsizlik<br><i>1, 2 yoki 3 ni yozing:</i>")}
function send(){
const t=inp.value.trim();if(!t)return;say(t,true);inp.value="";
if(mode==="enroll"){if(step===1){data.push(t);step=2;say("📞 Telefon raqamingizni yozing (+998...):");return}if(step===2){const l=JSON.parse(localStorage.getItem("courseRegs"))||[];l.unshift({id:Date.now(),course:data[0],name:data[1],email:localStorage.getItem("loggedUser")||"student@coursereg.uz",phone:t,date:new Date().toLocaleDateString("uz-UZ")});localStorage.setItem("courseRegs",JSON.stringify(l));if(typeof renderRegistrations==="function")renderRegistrations();mode="";step=0;say("✅ <b>Tabriklayman, "+data[1]+"!</b> Siz <b>"+data[0]+"</b> kursiga yozildingiz!");return}}
if(mode==="quiz"){if(step===1){data.push(t);step=2;say("<b>2-savol:</b> Tajribangiz?<br>1️⃣ Mutlaqo noldan<br>2️⃣ Ozroq bilaman");return}if(step===2){data.push(t);step=3;say("<b>3-savol:</b> Maqsadingiz?<br>1️⃣ Tez ishga kirish<br>2️⃣ Katta IT loyihalar");return}if(step===3){data.push(t);mode="";step=0;let c="Frontend Dasturlash",d="4 oy • 600 000 so‘m/oy";if(data[0].includes("2")){c="UI/UX Dizayn";d="3 oy • 550 000 so‘m/oy"}else if(data[0].includes("3")){c="Sun'iy Intellekt va Data Science";d="6 oy • 850 000 so‘m/oy"}else if(data[2].includes("2")){c="Backend Dasturlash";d="5 oy • 700 000 so‘m/oy"}say("🎯 <b>Sizga eng mos kurs:</b> <b>"+c+"</b> ("+d+")!<br><button type=\"button\" class=\"cb-btn\" onclick=\"botEnroll('"+c.replace(/'/g,"\\'")+"')\">⚡ Hoziroq yozilish</button>");return}}
const q=t.toLowerCase();
if(q.includes("ariza")||q.includes("yozildim")){const l=JSON.parse(localStorage.getItem("courseRegs"))||[];if(!l.length){say("📋 Siz hali birorta kursga ariza yubormadingiz.");return}say("📋 <b>Siz yozilgan kurslar:</b><br>"+l.map((r,i)=>(i+1)+". <b>"+r.course+"</b> ("+r.date+")").join("<br>"));return}
let best=null,bs=0;const keys=q.replace(/[?!.,]/g,"").split(/\s+/).filter(w=>w.length>2&&!["kurs","kursi","haqida","nima","qancha","narxi","kim","bor","bormi","menga","uchun","qaysi","yaxshi"].includes(w));
document.querySelectorAll(".course-row-card").forEach(card=>{const title=(card.querySelector("h3")?.innerText||"").trim(),desc=(card.querySelector("p")?.innerText||"").trim(),info=(card.querySelector(".info-bottom")?.innerText||"").trim(),extra=(card.querySelector(".course-info-side div:last-child")?.innerText||"").trim(),all=(title+" "+desc+" "+info+" "+extra).toLowerCase();let sc=0;keys.forEach(k=>{if(all.includes(k))sc+=(title.toLowerCase().includes(k)?3:1)});if(sc>bs){bs=sc;best={title,desc,info,extra}}});
if(best&&bs>=2){const cl=best.title.replace(/^[^\w\u0400-\u04FF]+/,"").trim();say("📚 <b>"+best.title+"</b><br>"+best.desc+"<br>• <b>Ma'lumot:</b> "+best.info+"<br>• "+best.extra+"<br><button type=\"button\" class=\"cb-btn\" onclick=\"botEnroll('"+cl.replace(/'/g,"\\'")+"')\">⚡ Hoziroq yozilish</button>");return}
if(q.match(/^(salom|assalom|hi|hello|qalay)/))say("Va alaykum assalom! 😊 Qaysi kurs, ustoz, narx yoki jadval bo‘yicha yordam bera olaman?");
else if(q.includes("ingliz")||q.includes("til")||q.includes("noutbuk")||q.includes("kompyuter")||q.includes("talab"))say("💻 <b>Talablar:</b> Ingliz tilini bilish shart emas — darslar o‘zbek tilida noldan o‘tiladi. Markazda kompyuterlar bor.");
else if(q.includes("sertifikat")||q.includes("diplom")||q.includes("ish"))say("🎓 <b>Sertifikat va Ish:</b> Bitiruvchilarga rasmiy Sertifikat beriladi va IT Park kompaniyalariga stajirovkaga tavsiya qilinadi!");
else if(q.includes("vaqt")||q.includes("jadval")||q.includes("soat")||q.includes("kun"))say("🕒 <b>Dars jadvali:</b> Haftada 3 kun, 2 soatdan (09:00, 14:00 yoki 18:30 guruhlar).");
else if(q.includes("narx")||q.includes("pul")||q.includes("tolov")||q.includes("arzon"))say("💰 <b>Narxlar:</b> Oyiga 450 000 so‘mdan 850 000 so‘mgacha. 1-sinov darsi bepul!");
else if(q.includes("manzil")||q.includes("qayer")||q.includes("lokatsiya")||q.includes("metro"))say("📍 <b>Manzillar:</b> Chilonzor (Novza), Yunusobod (Bodomzor), Mirzo Ulug‘bek (IT Park) va Oybek metrosi yonida.");
else if(q.includes("test"))runQuiz();
else if(q.includes("maslahat")||q.includes("qaysi")||q.includes("bilmay"))say("💡 Sizga mos kursni topishim uchun <b>🎯 Mini-test</b> tugmasini bosing yoki qiziqishingizni yozing!");
else say("🤖 <b>\""+t+"\"</b> bo‘yicha bizda 14 ta zamonaviy kurs bor! Kurs nomini yozing (masalan: <i>Python, Flutter, UI/UX, 1C</i>) yoki <b>🎯 Mini-test</b>ni bosing!");
}
document.getElementById("cbSend").onclick=send;
inp.onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();send()}};
document.getElementById("bQuiz").onclick=runQuiz;
document.getElementById("bAdv").onclick=()=>{inp.value="Menga kurs maslahat ber";send()};
document.getElementById("bReg").onclick=()=>{inp.value="Mening arizalarim";send()};
document.getElementById("bCert").onclick=()=>{inp.value="Sertifikat beriladimi?";send()};
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
