(function(){
"use strict";
var KEY="lg";
function want(){
  try{
    var u=new URLSearchParams(location.search).get("lang");
    if(u){localStorage.setItem(KEY,u);return u;}
    return localStorage.getItem(KEY)||"ar";
  }catch(e){return "ar";}
}
var L=want();
if(L!=="en")return;
document.documentElement.lang="en";
document.documentElement.dir="ltr";
fetch("i18n/ar-en.json").then(function(r){return r.json();}).then(function(d){
  var map={},keys=[];
  Object.keys(d).forEach(function(k){
    var v=d[k];
    if(v&&v.ar&&v.en){var a=String(v.ar).trim();if(a&&map[a]===undefined){map[a]=v.en;keys.push(a);}}
  });
  keys.sort(function(a,b){return b.length-a.length;});
  function tr(s){
    if(!s)return s;
    var t=s.trim();
    if(map[t]!==undefined)return s.replace(t,map[t]);
    var out=s;
    for(var i=0;i<keys.length;i++){
      var a=keys[i];
      if(a.length>3&&out.indexOf(a)>-1)out=out.split(a).join(map[a]);
    }
    return out;
  }
  var SKIP=/(^|\s)(ayah|hero-ayah|quran|qtext|jnd-quran|arabic-only)(\s|$)/i;
  function ok(el){
    for(var n=el;n&&n.nodeType===1;n=n.parentElement){
      if(n.hasAttribute&&n.hasAttribute("data-no-i18n"))return false;
      var c=n.className;
      if(c&&typeof c==="string"&&SKIP.test(c))return false;
    }
    return true;
  }
  var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),nodes=[];
  while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(function(n){
    if(!/[\u0600-\u06FF]/.test(n.nodeValue))return;
    if(!ok(n.parentElement))return;
    var v=tr(n.nodeValue);
    if(v!==n.nodeValue)n.nodeValue=v;
  });
  ["title","aria-label","alt","placeholder"].forEach(function(attr){
    Array.prototype.forEach.call(document.querySelectorAll("["+attr+"]"),function(el){
      var v=el.getAttribute(attr);
      if(v&&/[\u0600-\u06FF]/.test(v)&&ok(el))el.setAttribute(attr,tr(v));
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll("select option"),function(o){
    if(/[\u0600-\u06FF]/.test(o.textContent)&&ok(o))o.textContent=tr(o.textContent);
  });
  document.title="Jannat Al-Quran — The Comprehensive Islamic Encyclopedia";
  window.__i18nApplied=true;
  window.__i18nKeys=keys.length;
}).catch(function(){});
window.jnSetLang=function(l){try{localStorage.setItem(KEY,l);}catch(e){}location.reload();};
document.addEventListener("click",function(e){
  var t=e.target.closest?e.target.closest("[data-lang-toggle],#langBtn,a[href*='langs']"):null;
  if(t){e.preventDefault();window.jnSetLang(document.documentElement.lang==="en"?"ar":"en");}
},true);
})();
