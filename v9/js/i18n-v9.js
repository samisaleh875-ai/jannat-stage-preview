(function(){if(window.__jnHeroLoader)return;window.__jnHeroLoader=true;
var s=document.createElement("script");s.src="js/hero-inject.js?t="+Date.now();s.async=false;document.head.appendChild(s);})();
(function(){
"use strict";
function lang(){try{return localStorage.getItem("lg")==="en"?"en":"ar";}catch(e){return "ar";}}
if(lang()!=="en")return;
var D=window.JQ_I18N||{},pack=D.en||{},ar=D.ar||{};
var map={},keys=[];
Object.keys(ar).forEach(function(k){var a=String(ar[k]||"").trim(),e=pack[k];if(a&&e&&map[a]===undefined){map[a]=e;keys.push(a);}});
["مرحبًا بك في|Welcome to","جديد · صلاتي ودفتر الآيات|New · My Prayer & Ayah Notebook",
 "متابعة صلواتك الخمس وسلسلة أيامك، ومسبحة الأذكار، ودفتر تكتب فيه ملاحظاتك على الآيات.|Track your five prayers and streak, the dhikr counter, and a notebook for your notes on ayahs.",
 "افتح صلاتي|Open My Prayer","دسوق|Desouq","الأقسام|Sections","مزيد من الأقسام|More sections",
 "المكتبة الإسلامية|Islamic Library","موسوعة العلماء|Scholars Encyclopedia","السيرة النبوية|Prophetic Biography",
 "الحديث النبوي|Prophetic Hadith","الأذكار|Dhikr","القرآن الكريم|The Holy Quran","ركن الأطفال|Kids Corner",
 "مواقيت الصلاة|Prayer Times","مقالات وخواطر|Articles & Reflections","الفتاوى والإرشادات|Fatwas & Guidance",
 "العلوم الشرعية|Islamic Sciences","التسميع الصوتي|Audio Recitation","إذاعة القرآن|Quran Radio"].forEach(function(p){
 var a=p.split("|")[0],e=p.split("|")[1]; if(map[a]===undefined){map[a]=e;keys.push(a);}
});
["جنة القرءان|Jannat Al-Quran","الجمعية الإسلامية لأمريكا الشمالية|Islamic Society of North America","جامعة العلوم الإسلامية بكراتشي|University of Islamic Sciences, Karachi","العصر: قياسي|Asr: Standard","العصر: حنفي|Asr: Hanafi","دفتر الآيات|Ayah Notebook","الرئيسية|Home","صلاتي|My Prayer","تابع صلواتك الخمس، واحفظ سلسلة أيامك، وسبّح بعد كل صلاة. كل شيء يُحفظ في جهازك وحده، بلا حساب ولا تسجيل.|Track your five prayers, keep your streak, and make tasbih after each prayer. Everything is saved on your device alone, with no account and no sign-up.","مواقيت اليوم|Today's Prayer Times","مواقيت محسوبة على طريقة الهيئة المصرية العامة للمساحة|Times calculated by the Egyptian General Authority of Survey","حدّد مدينتي|Set my city","صلوات اليوم|Today's Prayers","اضغط على حالة كل صلاة. «في وقتها» أو «قضاء» تحتسب اليوم مكتملًا، و«فائتة» تُسجّلها كما هي.|Tap each prayer's status. On time or made up counts the day as complete; missed records it as missed.","في وقتها|On time","قضاء|Made up","فائتة|Missed","سلسلتي|My Streak","السلسلة تزيد يومًا كلما سجّلت الصلوات الخمس كلها في يوم.|The streak grows by a day each time you log all five prayers in one day.","السلسلة|Streak","صلوات هذا الشهر|Prayers this month","أيام مكتملة|Complete days","نسخة احتياطية|Back up","استعادة نسخة|Restore backup","آخر سبعة أيام — كل مربع يوم، وكلما زاد اللون زاد عدد الصلوات المسجّلة فيه.|Last seven days. Each square is a day, and the deeper the colour the more prayers logged.","المسبحة|Tasbih Counter","سبحان الله|Subhan Allah","الحمد لله|Alhamdulillah","الله أكبر|Allahu Akbar","لا إله إلا الله|La ilaha illa Allah","أستغفر الله|Astaghfirullah","يُحفظ عدّك لليوم، ويبدأ من جديد كل يوم.|Your count is saved for today and starts fresh each day.","تصفير العدّ|Reset count","تنبيه وقت الصلاة|Prayer Time Alert","نبّهني عند دخول وقت الصلاة. التنبيه يشتغل والصفحة مفتوحة في المتصفح.|Notify me when a prayer time begins. The alert works while the page is open in the browser.","فعّل التنبيه|Enable alert","العودة للرئيسية|Back to Home"
].forEach(function(p){
 var a=p.split("|")[0],e=p.split("|")[1]; if(map[a]===undefined){map[a]=e;keys.push(a);}
});
keys.sort(function(x,y){return y.length-x.length;});
function norm(t){return String(t||"").replace(/\s+/g," ").trim();}
var rev={};Object.keys(map).forEach(function(a){rev[norm(a)]=map[a];});
function tr(s){var t=norm(s);if(rev[t]!==undefined)return rev[t];var out=s;for(var i=0;i<keys.length;i++){var a=keys[i];if(a.length>4&&out.indexOf(a)>-1)out=out.split(a).join(map[a]);}return out;}
function latin(s){
 return String(s).replace(/[\u0660-\u0669]/g,function(d){return String(d.charCodeAt(0)-0x0660);})
 .replace(/[\u06F0-\u06F9]/g,function(d){return String(d.charCodeAt(0)-0x06F0);})
 .replace(/\s*ص\b/g," AM").replace(/\s*م\b/g," PM");
}
var SKIP=/(^|\s)(ayah|hero-ayah|qtext|jnd-quran|arabic-only)(\s|$)/i;
function ok(el){for(var n=el;n&&n.nodeType===1;n=n.parentElement){if(n.hasAttribute&&n.hasAttribute("data-no-i18n"))return false;var c=n.className;if(c&&typeof c==="string"&&SKIP.test(c))return false;}return true;}
function fixCount(s){
 var m=s.match(/^باقي\s+(\d+)\s*س\s*(\d+)\s*د$/);
 if(m)return m[1]+" h "+m[2]+" m left";
 m=s.match(/^متبقي على\s*(.*)$/); if(m)return "Time left until "+m[1];
 return s;
}
function run(){
 document.documentElement.lang="en";document.documentElement.dir="ltr";
 Array.prototype.forEach.call(document.querySelectorAll(".jn-tl"),function(el){
 var txt=norm(el.textContent); if(!txt)return; var v=tr(txt); if(v!==txt){el.innerHTML="";el.appendChild(document.createTextNode(v));}
 });
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),nodes=[];
 while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(function(n){
 if(!/[\u0600-\u06FF]/.test(n.nodeValue))return;
 if(!ok(n.parentElement))return;
 var v=tr(n.nodeValue);
 v=fixCount(latin(v));
 if(v!==n.nodeValue)n.nodeValue=v;
 });
 ["title","aria-label","alt","placeholder"].forEach(function(a){
 Array.prototype.forEach.call(document.querySelectorAll("["+a+"]"),function(el){
 var v=el.getAttribute(a);
 if(v&&/[\u0600-\u06FF]/.test(v)&&ok(el))el.setAttribute(a,tr(v));
 });
 });
 window.__jnEnDone=(document.body.innerText.match(/[\u0600-\u06FF]/g)||[]).length;
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(run,60);});else setTimeout(run,60);
setTimeout(run,900);setTimeout(run,2000);
})();


(function(){
'use strict';
function isEn(){try{return localStorage.getItem('lg')==='en';}catch(e){return false;}}
var CITY={"القاهرة": "Cairo", "الإسكندرية": "Alexandria", "الجيزة": "Giza", "العاشر من رمضان": "10th of Ramadan", "الزقازيق": "Zagazig", "المنصورة": "Mansoura", "طنطا": "Tanta", "بنها": "Banha", "شبرا الخيمة": "Shubra El Kheima", "دمياط": "Damietta", "بورسعيد": "Port Said", "الإسماعيلية": "Ismailia", "السويس": "Suez", "كفر الشيخ": "Kafr El Sheikh", "دمنهور": "Damanhour", "مرسى مطروح": "Marsa Matruh", "الفيوم": "Fayoum", "بني سويف": "Beni Suef", "المنيا": "Minya", "أسيوط": "Assiut", "سوهاج": "Sohag", "قنا": "Qena", "الأقصر": "Luxor", "أسوان": "Aswan", "الغردقة": "Hurghada", "شرم الشيخ": "Sharm El Sheikh", "مكة المكرمة": "Makkah", "المدينة المنورة": "Madinah", "الرياض": "Riyadh", "جدة": "Jeddah", "الدمام": "Dammam", "دبي": "Dubai", "أبوظبي": "Abu Dhabi", "الدوحة": "Doha", "الكويت": "Kuwait", "المنامة": "Manama", "مسقط": "Muscat", "عمّان": "Amman", "القدس": "Jerusalem", "غزة": "Gaza", "بيروت": "Beirut", "دمشق": "Damascus", "بغداد": "Baghdad", "الخرطوم": "Khartoum", "طرابلس": "Tripoli", "تونس": "Tunis", "الجزائر": "Algiers", "الرباط": "Rabat", "نواكشوط": "Nouakchott", "إستانبول": "Istanbul", "لندن": "London", "باريس": "Paris", "برلين": "Berlin", "نيويورك": "New York", "دسوق": "Desouq"};
var UI={"الفجر": "Fajr", "الشروق": "Sunrise", "الظهر": "Dhuhr", "العصر": "Asr", "المغرب": "Maghrib", "العشاء": "Isha", "الجمعة": "Friday", "السبت": "Saturday", "الأحد": "Sunday", "الاثنين": "Monday", "الثلاثاء": "Tuesday", "الأربعاء": "Wednesday", "الخميس": "Thursday", "يناير": "January", "فبراير": "February", "مارس": "March", "أبريل": "April", "مايو": "May", "يونيو": "June", "يوليو": "July", "أغسطس": "August", "سبتمبر": "September", "أكتوبر": "October", "نوفمبر": "November", "ديسمبر": "December", "الأزرق Al-Mulkي": "Royal Blue", "الأخضر الوقور": "Emerald", "الرملي الدافئ": "Warm Sand", "Al-Lailي الداكن": "Midnight", "The seerah والتاريخ": "The Seerah and History", "The Holy Quran وTafsir": "The Holy Quran and Tafsir", "Adhkar والرقية": "Adhkar and Ruqyah", "Prayer ومواعيدها": "Prayer and Times", "Radio الإسلامية": "Islamic Radio", "Recitation check والتلاوات": "Recitation Check and Tilawat", "ش": "E", "ج": "N", "س": "S", "ص": "AM", "م": "PM", "هـ": "AH", "محرم": "Muharram", "صفر": "Safar", "ربيع الأول": "Rabi al-Awwal", "ربيع الآخر": "Rabi al-Thani", "جمادى الأولى": "Jumada al-Awwal", "جمادى الآخرة": "Jumada al-Thani", "رجب": "Rajab", "شعبان": "Shaban", "رمضان": "Ramadan", "شوال": "Shawwal", "ذو القعدة": "Dhul Qadah", "ذو الحجة": "Dhul Hijjah", "سورة": "Surah", "آخر تحديث": "Last updated"};
function digits(s){return s.replace(/[\u0660-\u0669]/g,function(c){return String('\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.indexOf(c));});}
function fix(t){
  if(CITY[t])return CITY[t];
  if(UI[t])return UI[t];
  var s=digits(t);
  s=s.replace(/(^|[\s(])\u0635(?=$|[\s)])/g,'$1AM').replace(/(^|[\s(])\u0645(?=$|[\s)])/g,'$1PM');
  function bnd(k,v){var re=new RegExp('(^|[^\\u0621-\\u064A\\u0671-\\u06D3])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^\\u0621-\\u064A\\u0671-\\u06D3])','g');s=s.replace(re,'$1'+v+'$2');}
  Object.keys(UI).forEach(function(k){if(k.length>1&&s.indexOf(k)>=0)bnd(k,UI[k]);});
  Object.keys(CITY).forEach(function(k){if(s.indexOf(k)>=0)bnd(k,CITY[k]);});
  return s;
}
function run(){
  if(!isEn())return;
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,list=[];
  while((n=w.nextNode())){if(/[\u0600-\u06FF\u0660-\u0669]/.test(n.nodeValue||''))list.push(n);}
  list.forEach(function(n){var p=n.parentElement;if(!p)return;var tag=p.tagName;if(tag==='SCRIPT'||tag==='STYLE'||tag==='NOSCRIPT')return;var v=fix(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;});
}
run();[200,700,1500,3000,5000].forEach(function(d){setTimeout(run,d);});
var tmr=null;if(window.MutationObserver){new MutationObserver(function(){clearTimeout(tmr);tmr=setTimeout(run,120);}).observe(document.body,{subtree:true,childList:true,characterData:true});}
setInterval(run,2500);
})();
