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
["جنة القرءان|Jannat Al-Quran","الجمعية الإسلامية لأمريكا الشمالية|Islamic Society of North America","جامعة العلوم الإسلامية بكراتشي|University of Islamic Sciences, Karachi","العصر: قياسي|Asr: Standard","العصر: حنفي|Asr: Hanafi","دفتر الآيات|Ayah Notebook","الرئيسية|Home","صلاتي|My Prayer","تابع صلواتك الخمس، واحفظ سلسلة أيامك، وسبّح بعد كل صلاة. كل شيء يُحفظ في جهازك وحده، بلا حساب ولا تسجيل.|Track your five prayers, keep your streak, and make tasbih after each prayer. Everything is saved on your device alone, with no account and no sign-up.","مواقيت اليوم|Today's Prayer Times","مواقيت محسوبة على طريقة الهيئة المصرية العامة للمساحة|Times calculated by the Egyptian General Authority of Survey","حدّد مدينتي|Set my city","صلوات اليوم|Today's Prayers","اضغط على حالة كل صلاة. «في وقتها» أو «قضاء» تحتسب اليوم مكتملًا، و«فائتة» تُسجّلها كما هي.|Tap each prayer's status. On time or made up counts the day as complete; missed records it as missed.","في وقتها|On time","قضاء|Made up","فائتة|Missed","سلسلتي|My Streak","السلسلة تزيد يومًا كلما سجّلت الصلوات الخمس كلها في يوم.|The streak grows by a day each time you log all five prayers in one day.","السلسلة|Streak","صلوات هذا الشهر|Prayers this month","أيام مكتملة|Complete days","نسخة احتياطية|Back up","استعادة نسخة|Restore backup","آخر سبعة أيام — كل مربع يوم، وكلما زاد اللون زاد عدد الصلوات المسجّلة فيه.|Last seven days. Each square is a day, and the deeper the colour the more prayers logged.","المسبحة|Tasbih Counter","سبحان الله|Subhan Allah","الحمد لله|Alhamdulillah","الله أكبر|Allahu Akbar","لا إله إلا الله|La ilaha illa Allah","أستغفر الله|Astaghfirullah","يُحفظ عدّك لليوم، ويبدأ من جديد كل يوم.|Your count is saved for today and starts fresh each day.","تصفير العدّ|Reset count","تنبيه وقت الصلاة|Prayer Time Alert","نبّهني عند دخول وقت الصلاة. التنبيه يشتغل والصفحة مفتوحة في المتصفح.|Notify me when a prayer time begins. The alert works while the page is open in the browser.","فعّل التنبيه|Enable alert","العودة للرئيسية|Back to Home","103 — العصر|103 — Al-Asr","89 — الفجر|89 — Al-Fajr","62 — الجمعة|62 — Al-Jumuah","رجوع|Back","وضع كبير ومريح|Large, comfortable mode","احفظ|Save","تقدم|Progress","تظليل ذهبي|Gold highlight","تظليل أخضر|Green highlight","تظليل أزرق|Blue highlight","بلا تظليل|No highlight","معجم كلمات القرآن|Quran Word Lexicon","صفحة Tafsir|Tafsir page","القرآن والذكر|Quran and Dhikr","الحديث|Hadith","المواقيت والعبادة|Prayer Times and Worship","السبحة|Tasbih","الرقية|Ruqyah","آية|Ayah","آية الكرسي|Ayat al-Kursi","أحكام النون الساكنة والتنوين وأحكام الميم|Rules of Noon Sakinah, Tanween and Meem","اكتب تدبرك في الآية|Write your reflection on this ayah","ملاحظتي على هذه الآية|My note on this ayah","مفيش في الآية دي نون ساكنة أو تنوين أو ميم ساكنة بحكم واضح من الحرف اللي بعدها.|This ayah has no noon sakinah, tanween or meem sakinah with a clear rule from the following letter.","تُحفظ في جهازك وحده، وتظهر كلها في «دفتر الآيات».|Saved on your device alone, and all shown in the Ayah Notebook.","الصوت: التلاوة مشاري راشد العفاسي من verses.quran.com، والموقع ما بيستضيفش أي ملف صوت.|Audio: recitation by Mishary Rashid Alafasy from verses.quran.com. The site does not host any audio file.","كل آية كتبت فيها ملاحظة أو ظلّلتها، في مكان واحد. المحفوظ في جهازك وحدو.|Every ayah you noted or highlighted, in one place. Saved on your device alone.","آية الكرسي: توحيد الله وقيوميته، أقرأها بعد كل صلاة.|Ayat al-Kursi: the oneness and self-subsistence of Allah, recited after every prayer.","سورة آل عمران — الآية 1|Surah Al Imran — Ayah 1"
].forEach(function(p){
 var a=p.split("|")[0],e=p.split("|")[1]; if(map[a]===undefined){map[a]=e;keys.push(a);}
});
["آية ١|Ayah 1","آية ٢|Ayah 2","آية ٣|Ayah 3","آية ٤|Ayah 4","آية ٥|Ayah 5","آية ٦|Ayah 6","آية ٧|Ayah 7","اكتب تدبرك في الآية|Write your reflection on this ayah","ملاحظتي على هذه الآية|My note on this ayah","تُحفظ في جهازك وحده، وتظهر كلها في «دفتر الآيات».|Saved on your device alone, and all shown in the Ayah Notebook.","دفتر الآيات ←|Ayah Notebook →","المكتبة والتطبيقات|Library and Apps","المكتبة|Library","الآية السابقة|Previous ayah","الآية التالية|Next ayah","انسخ الآية|Copy ayah","حكم تجويدي في الآية|Tajweed note on this ayah","روابط تخص الآية|Links for this ayah","مفيش نص لهذه الآية في الملف.|No text for this ayah in the file.","مفيش آية قريبة منها في المعنى بشكل واضح.|No clearly related ayah found.","مش قادر أجيب التلاوة دلوقتي — جرّب تحدّث الصفحة أو تفتحها على نت أقوى.|Can't load the recitation right now. Try refreshing the page or opening it on a stronger connection.","الآيات القريبة مختارة بالكلمات المشتركة بينها وبين الآية دي من نص المصحف.|Related ayahs are picked by words they share with this ayah in the Quran text.","مفيش في الآية دي نون ساكنة أو تنوين أو ميم ساكنة بحكم واضح من الحرف اللي بعدها.|This ayah has no noon sakinah, tanween or meem sakinah with a clear rule from the following letter.","أبتدئ قراءة القرآن باسم الله مستعينا به، (اللهِ) علم على الرب -تبارك وتعالى- المعبود بحق دون سواه، وهو أخص أسماء الله تعالى، ولا يسمى به غيره سبحانه. (الرَّحْمَنِ) ذي الرحمة العامة الذي وسعت رحمته جميع الخلق، (الرَّحِيمِ) بالمؤمنين، وهما اسمان من أسمائه تعالى، يتضمنان إثبات صفة الرحمة لله تعالى كما يليق بجلاله.|I begin reciting the Quran with the name of Allah, seeking His help. (Allah) is the name of the Lord, exalted, the one truly worshipped, and the most particular of His names. (Ar-Rahman) is the one of universal mercy whose mercy embraces all creation; (Ar-Rahim) is the one merciful to the believers."].forEach(function(p){var a=p.split("|")[0],e=p.split("|")[1];if(map[a]===undefined){map[a]=e;keys.push(a);}});
["سورة آل عمران — الآية ١|Surah Al Imran — Ayah 1","سورة آل عمران — الآية 1|Surah Al Imran — Ayah 1","المكتبة والتطبيقات|Library and Apps","كل وابطي|All my links","الصوت: التلاوة مشاري راشد العفاسي من verses.quran.com، والموقع ما بيستضيفش أي ملف صوت.|Audio: recitation by Mishary Rashid Alafasy from verses.quran.com. The site does not host any audio file.","الصوت: Recitation مشاري راشد العفاسي من verses.quran.com، والموقع ما بيستضيفش أي ملف صوت.|Audio: recitation by Mishary Rashid Alafasy from verses.quran.com. The site does not host any audio file."].forEach(function(p){var a=p.split("|")[0],e=p.split("|")[1];if(map[a]===undefined){map[a]=e;keys.push(a);}});
["كل آية كتبت فيها ملاحظة أو ظلّلتها، في مكان واحد. المحفوظ في جهازك وحده.|Every ayah you noted or highlighted, in one place. Saved on your device alone.","التطبيقات|Apps","التطبيقات الإسلامية|Islamic Apps"].forEach(function(p){var a=p.split("|")[0],e=p.split("|")[1];if(map[a]===undefined){map[a]=e;keys.push(a);}});
["كل آية كتبت فيها ملاحظة أو ظلّلتها، في مكان واحد. المحفوظ في جهازك وحده.|Every ayah you noted or highlighted, in one place. Saved on your device alone.","آية الكرسي: توحيد الله وقيوميته، أقرأها بعد كل صلاة.|Ayat al-Kursi: the oneness and self-subsistence of Allah, recited after every prayer."].forEach(function(p){var a=p.split("|")[0],e=p.split("|")[1];if(map[a]===undefined){map[a]=e;keys.push(a);}});
["حاسبة الزكاة|Zakat Calculator","احسب زكاة مالك بسهولة. الأرقام بتتحفظ على جهازك وحده، ومفيش أي بيانات بتطلع منه.|Work out the zakat on your wealth. The numbers stay on your device; nothing is sent anywhere.","النصاب|Nisab","اختار نصاب الذهب أو الفضة، وحدّد سعر الجرام النهارده.|Choose the gold or silver nisab and set today's gram price.","نصاب الذهب — ٨٥ جرام|Gold nisab — 85 g","نصاب الفضة — ٥٩٥ جرام|Silver nisab — 595 g","سعر جرام الذهب|Gold gram price","سعر جرام الفضة|Silver gram price","الأموال|Wealth","اكتب القيمة اللي عدّت عليها سنة قمرية كاملة.|Enter amounts held for a full lunar year.","النقود والحسابات البنكية|Cash and bank accounts","ذهب (وزن بالجرام)|Gold (grams)","فضة (وزن بالجرام)|Silver (grams)","أسهم وصناديق استثمار|Shares and investment funds","عروض تجارة (بسعر البيع)|Trade goods (at sale value)","فلوس لك عند الناس|Money owed to you","ديون عليك (تُخصم)|Debts you owe (deducted)","النتيجة|Result","المال الزكوي|Zakatable wealth","قيمة النصاب|Nisab value","الزكاة الواجبة (٢٫٥٪)|Zakat due (2.5%)","تصفير|Reset","الحاسبة دي إرشادية. لو مالك مركّب أو عندك ظروف خاصة (زرع، أنعام، ديون مشدودة) ارجع لفتوى أهل العلم.|This calculator is a guide. For mixed wealth or special cases (crops, livestock, tight debts) consult a scholar.","ج.م|EGP","جم|g"].forEach(function(p){var a=p.split("|")[0],e=p.split("|")[1];if(map[a]===undefined){map[a]=e;keys.push(a);}});
["حاسبة الميراث|Inheritance Calculator","قسّم التركة على الورثة حسب الفرائض. الحساب بيتم على جهازك، ومفيش أي بيانات بتطلع منه.|Divide the estate among the heirs by the fixed shares. The calculation happens on your device; nothing is sent anywhere.","التركة|Estate","اكتب صافي التركة بعد سداد الديون والوصية (ثلث أو أقل).|Enter the net estate after debts and the will (a third or less).","الورثة|Heirs","اكتب عدد كل وارث موجود. اللي مش موجود سيبه صفر.|Enter the number of each heir present. Leave the rest at zero.","الزوجة (أو الزوجات)|Wife (or wives)","الأبناء (ذكور)|Sons","التوزيع|Distribution","الحاسبة دي للحالات الشائعة: الزوج/الزوجة، الأب، الأم، الأبناء والبنات، ومعالجة العول والتعصيب. الحالات المركّبة (جد، إخوة، أولاد الابن، الحجب المعقّد) محتاجة فتوى أو محامي مواريث.|This calculator covers common cases: spouse, father, mother, sons and daughters, with awl and asabah. Complex cases (grandfather, siblings, grandchildren, intricate blocking) need a scholar or an inheritance lawyer.","البنت|Daughter","الزوجات|Wives","الزوج|Husband","الأب|Father","الأم|Mother","البنات|Daughters","الأبناء|Sons"].forEach(function(p){var a=p.split("|")[0],e=p.split("|")[1];if(map[a]===undefined){map[a]=e;keys.push(a);}});
keys.sort(function(x,y){return y.length-x.length;});
function norm(t){return String(t||"").replace(/[\u064B-\u0652\u0670\u0640]/g,"").replace(/\s+/g," ").trim();}
var rev={};Object.keys(map).forEach(function(a){rev[norm(a)]=map[a];});
var SURAH={"الفاتحة":"Al-Fatihah","البقرة":"Al-Baqarah","آل عمران":"Al Imran","النساء":"An-Nisa","المائدة":"Al-Maidah","الأنعام":"Al-Anam","الأعراف":"Al-Araf","الأنفال":"Al-Anfal","التوبة":"At-Tawbah","يونس":"Yunus","هود":"Hud","يوسف":"Yusuf","الرعد":"Ar-Rad","إبراهيم":"Ibrahim","الحجر":"Al-Hijr","النحل":"An-Nahl","الإسراء":"Al-Isra","الكهف":"Al-Kahf","مريم":"Maryam","طه":"Ta-Ha","الأنبياء":"Al-Anbiya","الحج":"Al-Hajj","المؤمنون":"Al-Muminun","النور":"An-Nur","الفرقان":"Al-Furqan","الشعراء":"Ash-Shuara","النمل":"An-Naml","القصص":"Al-Qasas","العنكبوت":"Al-Ankabut","الروم":"Ar-Rum","لقمان":"Luqman","السجدة":"As-Sajdah","الأحزاب":"Al-Ahzab","سبأ":"Saba","فاطر":"Fatir","يس":"Ya-Sin","الصافات":"As-Saffat","ص":"Sad","الزمر":"Az-Zumar","غافر":"Ghafir","فصلت":"Fussilat","الشورى":"Ash-Shura","الزخرف":"Az-Zukhruf","الدخان":"Ad-Dukhan","الجاثية":"Al-Jathiyah","الأحقاف":"Al-Ahqaf","محمد":"Muhammad","الفتح":"Al-Fath","الحجرات":"Al-Hujurat","ق":"Qaf","الذاريات":"Adh-Dhariyat","الطور":"At-Tur","النجم":"An-Najm","القمر":"Al-Qamar","الرحمن":"Ar-Rahman","الواقعة":"Al-Waqiah","الحديد":"Al-Hadid","المجادلة":"Al-Mujadilah","الحشر":"Al-Hashr","الممتحنة":"Al-Mumtahanah","الصف":"As-Saff","المنافقون":"Al-Munafiqun","التغابن":"At-Taghabun","الطلاق":"At-Talaq","التحريم":"At-Tahrim","الملك":"Al-Mulk","القلم":"Al-Qalam","الحاقة":"Al-Haqqah","المعارج":"Al-Maarij","نوح":"Nuh","الجن":"Al-Jinn","المزمل":"Al-Muzzammil","المدثر":"Al-Muddaththir","القيامة":"Al-Qiyamah","الإنسان":"Al-Insan","المرسلات":"Al-Mursalat","النبأ":"An-Naba","النازعات":"An-Naziat","عبس":"Abasa","التكوير":"At-Takwir","الانفطار":"Al-Infitar","المطففين":"Al-Mutaffifin","الانشقاق":"Al-Inshiqaq","البروج":"Al-Buruj","الطارق":"At-Tariq","الأعلى":"Al-Ala","الغاشية":"Al-Ghashiyah","الفجر":"Al-Fajr","البلد":"Al-Balad","الشمس":"Ash-Shams","الليل":"Al-Layl","الضحى":"Ad-Duha","الشرح":"Ash-Sharh","التين":"At-Tin","العلق":"Al-Alaq","القدر":"Al-Qadr","البينة":"Al-Bayyinah","الزلزلة":"Az-Zalzalah","العاديات":"Al-Adiyat","القارعة":"Al-Qariah","التكاثر":"At-Takathur","الهمزة":"Al-Humazah","الفيل":"Al-Fil","قريش":"Quraysh","الماعون":"Al-Maun","الكوثر":"Al-Kawthar","الكافرون":"Al-Kafirun","النصر":"An-Nasr","المسد":"Al-Masad","الإخلاص":"Al-Ikhlas","الفلق":"Al-Falaq","الناس":"An-Nas","العصر":"Al-Asr","الجمعة":"Al-Jumuah"};
function tr(s){var t=norm(s);if(rev[t]!==undefined)return rev[t];var mm=t.match(/^(\d+)\s*—\s*(.+)$/);if(mm&&SURAH[mm[2]])return mm[1]+" — "+SURAH[mm[2]];var out=s;for(var i=0;i<keys.length;i++){var a=keys[i];if(a.length>4&&out.indexOf(a)>-1)out=out.split(a).join(map[a]);}return out;}
function latin(s){
 return String(s).replace(/[\u0660-\u0669]/g,function(d){return String(d.charCodeAt(0)-0x0660);})
 .replace(/[\u06F0-\u06F9]/g,function(d){return String(d.charCodeAt(0)-0x06F0);})
 .replace(/\s*ص\b/g," AM").replace(/\s*م\b/g," PM");
}
window.__jnTr=tr;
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
UI["آية"]="Ayah";UI["سورة"]="Surah";UI["تفسير"]="Tafsir";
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
  list.forEach(function(n){var p=n.parentElement;if(!p)return;var tag=p.tagName;if(tag==='SCRIPT'||tag==='STYLE'||tag==='NOSCRIPT')return;var v=n.nodeValue;if(window.__jnTr){v=window.__jnTr(v);}v=fix(v);if(v!==n.nodeValue)n.nodeValue=v;});
}
run();[200,700,1500,3000,5000].forEach(function(d){setTimeout(run,d);});
var tmr=null;if(window.MutationObserver){new MutationObserver(function(){clearTimeout(tmr);tmr=setTimeout(run,120);}).observe(document.body,{subtree:true,childList:true,characterData:true});}
setInterval(run,2500);
})();
