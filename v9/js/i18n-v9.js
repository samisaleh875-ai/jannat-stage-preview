(function(){
"use strict";
function lang(){try{return localStorage.getItem("lg")==="en"?"en":"ar";}catch(e){return "ar";}}
if(lang()!=="en")return;
var D=window.JQ_I18N||{},pack=D.en||{},ar=D.ar||{};
var map={},keys=[];
Object.keys(ar).forEach(function(k){
  var a=String(ar[k]||"").trim(), e=pack[k];
  if(a&&e&&map[a]===undefined){map[a]=e;keys.push(a);}
});
keys.sort(function(x,y){return y.length-x.length;});
function norm(t){return String(t||"").replace(/\s+/g," ").trim();}
var rev={};Object.keys(map).forEach(function(a){rev[norm(a)]=map[a];});
function tr(s){
  var t=norm(s);
  if(rev[t]!==undefined)return rev[t];
  var out=s;
  for(var i=0;i<keys.length;i++){var a=keys[i];if(a.length>4&&out.indexOf(a)>-1)out=out.split(a).join(map[a]);}
  return out;
}
var SKIP=/(^|\s)(ayah|hero-ayah|qtext|jnd-quran|arabic-only)(\s|$)/i;
function ok(el){for(var n=el;n&&n.nodeType===1;n=n.parentElement){if(n.hasAttribute&&n.hasAttribute("data-no-i18n"))return false;var c=n.className;if(c&&typeof c==="string"&&SKIP.test(c))return false;}return true;}
function run(){
  document.documentElement.lang="en";document.documentElement.dir="ltr";
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),nodes=[];
  while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(function(n){
    if(!/[\u0600-\u06FF]/.test(n.nodeValue))return;
    if(!ok(n.parentElement))return;
    var v=tr(n.nodeValue);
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
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(run,60);});
else setTimeout(run,60);
setTimeout(run,1200);
})();
