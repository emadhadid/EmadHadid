const catalog={
de:{
stack:["AI Automation Stack","Eine technische Umgebung, die n8n, Agent Zero und ComfyUI verbindet.","Die Komponenten können als Ausgangspunkt für Automatisierungs-, Agenten- und Bildgenerierungs-Workflows dienen.","Das Repository enthält Compose-Konfiguration, Skripte und Anleitungen. Ein vollständiger Betriebs- und Sicherheitstest wurde nicht durchgeführt.","Technische Einrichtung · Entwickler · KI-Interessierte","Der konkrete Umfang, Hardwarebedarf und sichere Zugangsdaten müssen vor einer Bereitstellung abgestimmt werden."],
n8n:["n8n Workflow Collection","Eine Sammlung von n8n-Workflow-Beispielen, organisiert nach Integrationen und Anwendungsfällen.","Sie kann helfen, Automatisierungsansätze zu finden und als Basis für eigene Abläufe zu verstehen.","Workflow-Dateien und eine vorhandene Such-/Filteroberfläche im Repository.","n8n-Anwender · Automatisierungsberater · Teams","Das Repository verweist auf die Sammlung von Zie619. Es wird keine exklusive Urheberschaft behauptet. Kommerzielle Weitergabe erst nach Prüfung der jeweiligen Lizenzen und Rechte."],
api:["Workflow Documentation API","FastAPI-Backend zur Dokumentation und Suche von n8n-Workflows mit SQLite und FTS5.","Die Schnittstellen können Workflows, Kategorien, Integrationen und Kennzahlen bereitstellen.","Der Code für API und Datenbank ist dokumentiert. Die Datenbasis muss lokal bereitgestellt und der Dienst separat gehostet werden.","Backend-Entwicklung · n8n-Teams · technische Betreiber","Der Dienst läuft nicht automatisch auf GitHub Pages. Für den Live-Betrieb sind Workflow-Dateien, Datenbank und Backend-Hosting erforderlich."],
goldplayer:["GOLD PLAYER","Android-Mediaplayer-Prototyp auf Basis von Kotlin und AndroidX Media3.","Direkte Wiedergabe eigener HTTPS-Quellen, lokale verschlüsselte Quellenbibliothek, Audio-/Untertitel-Auswahl, externe SRT/VTT-Dateien und PiP auf unterstützten Android-Geräten.","Der private Projektstand beschreibt einen frühen Android-Prototyp. Ein Debug-APK-Build und Unit-Tests sind dokumentiert; Tests auf physischen Geräten und Android-TV-Kompatibilität sind noch nicht bestätigt.","Android-Nutzer · Medienwiedergabe · Entwicklungspartner","Kein Medieninhalt und keine Playlists werden mitgeliefert. Das Projekt ist kein fertiges iOS- oder Android-TV-Produkt. Details und Verfügbarkeit auf Anfrage."],
medcards:["MEDCARDS.AI","Konzept eines KI-gestützten Lernbegleiters für medizinische Ausbildung mit adaptiven klinischen Fällen.","Die Idee beschreibt personalisiertes Lernen mit Feedback und Vorschlägen für nächste Lernschritte.","Dokumentation, SQL-Schemata, Prompts und Projektkonfiguration.","Medizinische Bildung · EdTech · Entwicklungspartner","Das Projekt wird als Konzept/Entwicklungsprojekt und nicht als fertige Plattform angeboten. Medizinische Inhalte benötigen fachliche Prüfung."]
},
ar:{
stack:["AI Automation Stack","بيئة تقنية تجمع n8n وAgent Zero وComfyUI.","يمكن استخدام المكونات كنقطة انطلاق لأتمتة سير العمل ووكلاء الذكاء الاصطناعي وتوليد الصور.","يحتوي المستودع على إعدادات Compose وسكربتات وأدلة. لم يُجر اختبار تشغيلي وأمني شامل.","الإعداد التقني · المطورون · المهتمون بالذكاء الاصطناعي","يجب الاتفاق مسبقاً على نطاق العمل ومتطلبات الجهاز وبيانات الدخول الآمنة."],
n8n:["n8n Workflow Collection","مجموعة من أمثلة سير العمل في n8n منظمة حسب التكاملات وحالات الاستخدام.","تساعد في العثور على أفكار للأتمتة وبناء مسارات خاصة.","ملفات سير عمل وواجهة بحث وتصفية موجودة في المستودع.","مستخدمو n8n · مستشارو الأتمتة · الفرق","يشير المستودع إلى مجموعة Zie619. لا ندّعي الملكية الحصرية. لا يتم البيع أو التوزيع التجاري قبل التحقق من التراخيص والحقوق."],
medcards:["MEDCARDS.AI","تصور لمرافق تعليمي مدعوم بالذكاء الاصطناعي للتعليم الطبي والحالات السريرية التكيفية.","تصف الفكرة تعلماً مخصصاً مع ملاحظات واقتراحات لخطوات التعلم التالية.","وثائق ومخططات SQL وتعليمات وإعدادات المشروع.","التعليم الطبي · تقنيات التعليم · شركاء التطوير","يُعرض المشروع كمفهوم قيد التطوير وليس منصة مكتملة. المحتوى الطبي يحتاج مراجعة مختصين."]
}};
let lang="de";
try{const savedLang=localStorage.getItem("store-language");if(savedLang==="ar"||savedLang==="de")lang=savedLang}catch(e){}
const $=s=>document.querySelector(s);
const ui={
de:{collection:"THE COLLECTION",about:"EINFACH UND DIREKT",contact:"LET'S TALK",status:["SETUP / PRÜFUNG","QUELLENHINWEIS","IN ENTWICKLUNG"],back:"Alle Projekte",labels:["Projektüberblick","Zweck und Nutzen","Enthaltene Elemente","Geeignet für","Nächste Schritte"],note:"Wichtiger Hinweis",hello:"Hallo Emad, ich interessiere mich für ",menu:"Menü öffnen"},
ar:{collection:"مجموعة المشاريع",about:"ببساطة ووضوح",contact:"لنتحدث",status:["الإعداد والمراجعة","ملاحظة حول المصدر","قيد التطوير"],back:"كل المشاريع",labels:["نبذة عن المشروع","الهدف والفائدة","العناصر الموجودة","الفئة المناسبة","الخطوات التالية"],note:"ملاحظة مهمة",hello:"مرحباً عماد، أود الاستفسار عن ",menu:"فتح القائمة"}
};
function setLang(){
document.documentElement.lang=lang;
document.documentElement.dir=lang==="ar"?"rtl":"ltr";
try{localStorage.setItem("store-language",lang)}catch(e){}
document.querySelectorAll("[data-de]").forEach(e=>e.innerHTML=e.dataset[lang]);
document.querySelectorAll("[data-de-placeholder]").forEach(e=>e.placeholder=e.dataset[lang+"Placeholder"]);
if($("#lang"))$("#lang").textContent=lang==="de"?"العربية":"Deutsch";
if($("#menu-toggle"))$("#menu-toggle").setAttribute("aria-label",ui[lang].menu);
const sectionLabels=document.querySelectorAll("#projects>small,.about>small,#contact>small");
[ui[lang].collection,ui[lang].about,ui[lang].contact].forEach((v,i)=>{if(sectionLabels[i])sectionLabels[i].textContent=v});
document.querySelectorAll("#grid article>small").forEach((e,i)=>{if(ui[lang].status[i])e.textContent=ui[lang].status[i]});
if($("#detail"))renderDetail();
}
$("#lang")?.addEventListener("click",()=>{lang=lang==="de"?"ar":"de";setLang()});
$("#menu-toggle")?.addEventListener("click",()=>{
const open=$("header").classList.toggle("nav-open");
$("#menu-toggle").setAttribute("aria-expanded",String(open));
});
document.querySelectorAll("header nav a").forEach(a=>a.addEventListener("click",()=>{
$("header")?.classList.remove("nav-open");
$("#menu-toggle")?.setAttribute("aria-expanded","false");
}));
if($("#year"))$("#year").textContent=new Date().getFullYear();
function filter(){
const q=($("#search")?.value||"").toLocaleLowerCase(lang),f=$(".filters .active")?.dataset.filter||"all";
document.querySelectorAll("#grid article").forEach(a=>a.hidden=!(a.innerText.toLocaleLowerCase(lang).includes(q)&&(f==="all"||a.dataset.cat===f)));
}
$("#search")?.addEventListener("input",filter);
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{
document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("active",x===b));filter();
}));
function renderDetail(){
const id=new URLSearchParams(location.search).get("id"),key=["stack","n8n","medcards","api","goldplayer"].includes(id)?id:"stack",p=catalog[lang][key],labels=ui[lang].labels;
const back=lang==="de"?"← Alle Projekte":"← كل المشاريع";
$("#detail").innerHTML="<a href='index.html#projects'>"+back+"</a><h1>"+p[0]+"</h1>"+p.slice(1,5).map((v,i)=>"<h2>"+labels[i]+"</h2><p>"+v+"</p>").join("")+"<div class='notice'><strong>"+ui[lang].note+"</strong><p>"+p[5]+"</p></div><h2>"+labels[4]+"</h2><a class='cta' target='_blank' rel='noopener' href='https://wa.me/4917656657466?text="+encodeURIComponent(ui[lang].hello+p[0])+"'>WhatsApp ↗</a> <a class='mail' href='mailto:emadhadid@hotmail.de'>"+(lang==="de"?"E-Mail":"البريد الإلكتروني")+"</a>";
}
if($("#detail"))renderDetail();
setLang();
