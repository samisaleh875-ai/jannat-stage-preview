(function(){if(window.__jnHeroLoader)return;window.__jnHeroLoader=true;
var s=document.createElement("script");s.src="js/hero-inject.js?v=1";s.async=false;document.head.appendChild(s);})();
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
