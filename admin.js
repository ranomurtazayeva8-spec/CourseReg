(function(){
function initAdmin(){
if(document.getElementById("adminNavBtn"))return;
const nav=document.querySelector(".nav-links");
if(nav){const li=document.createElement("li");li.innerHTML='<a href="#" id="adminNavBtn" style="color:#4f46e5;font-weight:700;">🛡️ Admin</a>';nav.insertBefore(li,nav.firstChild);}
const modal=document.createElement("div");
modal.id="adminModal";
modal.style.cssText="display:none;position:fixed;inset:0;background:rgba(15,23,42,.75);z-index:10000;align-items:center;justify-content:center;padding:16px;";
modal.innerHTML=`
<div style="background:#fff;width:780px;max-width:96vw;max-height:88vh;border-radius:18px;padding:24px;overflow-y:auto;position:relative;box-shadow:0 20px 50px rgba(0,0,0,.3);">
<button type="button" id="closeAdmin" style="position:absolute;top:14px;right:18px;background:none;border:none;font-size:22px;cursor:pointer;">✕</button>
<h2 style="margin:0 0 6px;">🛡️ Administrator Boshqaruv Paneli</h2>
<p style="margin:0 0 16px;color:#64748b;font-size:14px;">Kelib tushgan arizalarni tasdiqlash, rad etish va boshqarish</p>
<div id="adminStats" style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px;"></div>
<div id="adminTableWrap" style="overflow-x:auto;"></div>
</div>`;
document.body.appendChild(modal);

document.getElementById("adminNavBtn").onclick=function(e){
e.preventDefault();
const pass=prompt("Admin panelga kirish uchun parolni kiriting:");
if(pass!=="admin123"){if(pass!==null)alert("❌ Parol noto'g'ri!");return;}
renderAdmin();
modal.style.display="flex";
};
document.getElementById("closeAdmin").onclick=()=>{modal.style.display="none";};

window.setRegStatus=function(id,st){
const list=JSON.parse(localStorage.getItem("courseRegs"))||[];
const item=list.find(x=>x.id===id);
if(item)item.status=st;
localStorage.setItem("courseRegs",JSON.stringify(list));
if(typeof renderRegistrations==="function")renderRegistrations();
renderAdmin();
};
window.delRegAdmin=function(id){
let list=JSON.parse(localStorage.getItem("courseRegs"))||[];
list=list.filter(x=>x.id!==id);
localStorage.setItem("courseRegs",JSON.stringify(list));
if(typeof renderRegistrations==="function")renderRegistrations();
renderAdmin();
};

function renderAdmin(){
const list=JSON.parse(localStorage.getItem("courseRegs"))||[];
const ok=list.filter(x=>x.status==="Tasdiqlandi").length;
const no=list.filter(x=>x.status==="Rad etildi").length;
document.getElementById("adminStats").innerHTML=`
<div style="flex:1;min-width:140px;background:#eef2ff;padding:12px;border-radius:12px;"><strong>Jami arizalar:</strong> ${list.length} ta</div>
<div style="flex:1;min-width:140px;background:#dcfce7;padding:12px;border-radius:12px;color:#166534;"><strong>Tasdiqlangan:</strong> ${ok} ta</div>
<div style="flex:1;min-width:140px;background:#fee2e2;padding:12px;border-radius:12px;color:#991b1b;"><strong>Rad etilgan:</strong> ${no} ta</div>`;
if(!list.length){document.getElementById("adminTableWrap").innerHTML="<p style='color:#64748b;'>Hozircha arizalar kelib tushmagan.</p>";return;}
let rows=list.map(r=>{
const st=r.status||"Kutilmoqda";
const badge=st==="Tasdiqlandi"?"#16a34a":(st==="Rad etildi"?"#dc2626":"#d97706");
return `<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px;"><strong>${r.name}</strong><br><span style="font-size:12px;color:#64748b;">${r.phone}</span></td>
<td style="padding:10px;">${r.course}<br><span style="font-size:12px;color:#64748b;">${r.date||""}</span></td>
<td style="padding:10px;"><span style="background:${badge};color:#fff;padding:3px 9px;border-radius:12px;font-size:12px;">${st}</span></td>
<td style="padding:10px;white-space:nowrap;">
<button type="button" onclick="setRegStatus(${r.id},'Tasdiqlandi')" style="background:#16a34a;color:#fff;border:none;padding:5px 9px;border-radius:6px;cursor:pointer;margin-right:4px;">✅</button>
<button type="button" onclick="setRegStatus(${r.id},'Rad etildi')" style="background:#f59e0b;color:#fff;border:none;padding:5px 9px;border-radius:6px;cursor:pointer;margin-right:4px;">❌</button>
<button type="button" onclick="delRegAdmin(${r.id})" style="background:#ef4444;color:#fff;border:none;padding:5px 9px;border-radius:6px;cursor:pointer;">🗑️</button>
</td></tr>`;
}).join("");
document.getElementById("adminTableWrap").innerHTML=`<table style="width:100%;border-collapse:collapse;font-size:14px;text-align:left;"><thead><tr style="background:#f8fafc;border-bottom:2px solid #cbd5e1;"><th style="padding:10px;">O'quvchi</th><th style="padding:10px;">Kurs</th><th style="padding:10px;">Holati</th><th style="padding:10px;">Amallar</th></tr></thead><tbody>${rows}</tbody></table>`;
}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initAdmin);else initAdmin();
})();

(function syncStudentStatus(){
    const origRender = window.renderRegistrations;
    window.renderRegistrations = function(){
        if (typeof origRender === 'function') origRender();
        const list = JSON.parse(localStorage.getItem('courseRegs')) || [];
        const wrap = document.getElementById('registrationsList');
        if (!wrap || !list.length) return;
        const cards = wrap.children;
        list.forEach((r, idx) => {
            if (!cards[idx]) return;
            const st = r.status || 'Kutilmoqda ⏳';
            const color = st.includes('Tasdiqlandi') ? '#16a34a' : (st.includes('Rad etildi') ? '#dc2626' : '#d97706');
            let badge = cards[idx].querySelector('.st-badge');
            if (!badge) {
                badge = document.createElement('div');
                badge.className = 'st-badge';
                badge.style.cssText = 'margin-top:8px;display:inline-block;padding:4px 12px;border-radius:12px;font-size:13px;font-weight:700;color:#fff;';
                cards[idx].appendChild(badge);
            }
            badge.style.background = color;
            badge.textContent = 'Holati: ' + st + (st.includes('Rad etildi') ? ' (Joylar to\'lgan yoki ma\'lumot xato)' : '');
        });
    };
    if (typeof window.renderRegistrations === 'function') window.renderRegistrations();
})();

window.printReceipt = function(id){
    const list = JSON.parse(localStorage.getItem('courseRegs')) || [];
    const r = list.find(x => x.id === id);
    if (!r) return;
    const w = window.open('', '_blank', 'width=600,height=700');
    w.document.write(`
        <html><head><title>CourseReg — Rasmiy Yo'llanma #${r.id}</title>
        <style>body{font-family:Arial,sans-serif;padding:30px;background:#f8fafc}.card{max-width:500px;margin:auto;background:#fff;border:2px solid #4f46e5;border-radius:16px;padding:28px}.top{display:flex;justify-content:space-between;align-items:center;border-bottom:2px dashed #cbd5e1;padding-bottom:14px;margin-bottom:18px}.row{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:15px}.stamp{margin-top:22px;padding:12px;border:2px solid #16a34a;color:#16a34a;font-weight:bold;text-align:center;border-radius:10px;transform:rotate(-2deg)}</style>
        </head><body><div class="card">
        <div class="top"><h2 style="margin:0;color:#4f46e5;">CourseReg IT Academy</h2><span>ID: #${String(r.id).slice(-6)}</span></div>
        <h3 style="text-align:center;margin-top:0;">🎓 KURSGA QABUL YO'LLANMASI</h3>
        <div class="row"><span>O'quvchi:</span><strong>${r.name}</strong></div>
        <div class="row"><span>Tanlangan kurs:</span><strong>${r.course}</strong></div>
        <div class="row"><span>Telefon raqam:</span><strong>${r.phone}</strong></div>
        <div class="row"><span>Ariza sanasi:</span><strong>${r.date || '08.12.2026'}</strong></div>
        <div class="row"><span>Holati:</span><strong style="color:#16a34a;">✅ TASDIQLANGAN</strong></div>
        <div class="stamp">✔ RASMIY TASDIQLANDI • COURSEREG TASHKENT</div>
        <p style="font-size:12px;color:#64748b;margin-top:18px;text-align:center;">Ushbu yo'llanmani 1-sinov darsiga kelganingizda administratorga ko'rsating.</p>
        </div><script>window.print();<\/script></body></html>
    `);
    w.document.close();
};

(function attachReceiptButtons(){
    const prevRender = window.renderRegistrations;
    window.renderRegistrations = function(){
        if (typeof prevRender === 'function') prevRender();
        const list = JSON.parse(localStorage.getItem('courseRegs')) || [];
        const wrap = document.getElementById('registrationsList');
        if (!wrap || !list.length) return;
        const cards = wrap.children;
        list.forEach((r, idx) => {
            if (!cards[idx]) return;
            if ((r.status || '').includes('Tasdiqlandi') && !cards[idx].querySelector('.rcpt-btn')) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'rcpt-btn';
                btn.textContent = '🖨️ Yo\'llanmani yuklab olish (PDF)';
                btn.style.cssText = 'margin-top:10px;margin-left:10px;padding:6px 14px;background:#4f46e5;color:#fff;border:none;border-radius:10px;font-size:13px;font-weight:600;cursor:pointer;';
                btn.onclick = () => window.printReceipt(r.id);
                cards[idx].appendChild(btn);
            }
        });
    };
    if (typeof window.renderRegistrations === 'function') window.renderRegistrations();
})();
