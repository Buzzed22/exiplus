/* Exiplus: the marked question on the home page ("Marked the way the exam is").
   Loaded only when a new visitor sees the home page. Nothing here is saved or counted: it shows how marking works,
   and "Practise this topic" opens the real practice page. */
(function(){
"use strict";
var tabs=document.getElementById("tryTabs"),box=document.getElementById("tryQ");if(!tabs||!box)return;

/* ---- maths written in a small part of TeX, drawn with the site's own maths font ---- */
var NAMES={cos:"cos",sin:"sin",tan:"tan",ln:"ln",times:"×",circ:"°",perp:"⊥",le:"≤"};
function maths(s){var i=0;
 function group(){if(s[i]==="{"){i++;var o=run("}");i++;return o}var c=one();return c}
 function one(){var c=s[i++];
  if(c==="\\"){var m=/^[a-zA-Z]+/.exec(s.slice(i));if(!m){i++;return " "}var w=m[0];i+=w.length;
   if(w==="frac"||w==="tfrac"){var a=group(),b=group();return '<span class="fr"><span>'+a+"</span><span>"+b+"</span></span>"}
   if(w==="sqrt")return '√<span class="ov">'+group()+"</span>";
   if(w==="text"){i++;var e=s.indexOf("}",i),t=s.slice(i,e);i=e+1;return '<span class="u">'+t.replace(/ /g,"\u00a0")+"</span>"}
   if(/^(cos|sin|tan|ln)$/.test(w)){while(s[i]===" ")i++;return "\u2009"+w+(/[(^]/.test(s[i]||"")?"":"\u2009")}
   while(s[i]===" "&&w!=="times"&&w!=="le")i++;if(w==="quad"||w==="qquad")return '<span class="gp"></span>';return w==="times"||w==="le"?" "+NAMES[w]+" ":NAMES[w]||""}
  if(c==="^"||c==="_"){var g=group();return g==="°"?g:(c==="^"?"<sup>":"<sub>")+g+(c==="^"?"</sup>":"</sub>")}
  if(c==="-"){var prev=s.slice(0,i-1).replace(/\s+$/,"").slice(-1),un=!prev||/[=(,{<>+\-]/.test(prev);return un?"−":" − "}
  if(c==="+"||c==="="||c==="<"||c===">")return " "+(c==="<"?"&lt;":c===">"?"&gt;":c)+" ";
  if(c===" ")return "";
  if(c===",")return ", ";
  return /[a-zA-Z]/.test(c)?"<i>"+c+"</i>":c}
 function run(end){var o="";while(i<s.length&&s[i]!==end)o+=one();return o}
 return '<span class="mx">'+run().replace(/ {2,}/g," ").replace(/( )(<\/span>|$)/g,"$2")+"</span>"}

/* ---- question makers: each gives a fresh question, its answers and its marking scheme ----
   parts: {tag, text, marks, rows:[{id, tpl:[maths | box number], ans, tol, set, note}]}
   scheme: {g: what the marker looks for, i: this question's working, row: the answer that proves it}; no row = marked on working */
function rng(seed){var a=seed>>>0,r=function(){a=(a+0x6D2B79F5)|0;var t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};r();r();
 return{int:function(lo,hi){return lo+Math.floor(r()*(hi-lo+1))},pick:function(x){return x[Math.floor(r()*x.length)]}}}
function poly(cs,v){v=v||"x";var n=cs.length-1,o="";cs.forEach(function(c,i){if(!c)return;var p=n-i,m=Math.abs(c),b=(m===1&&p?"":m)+(p?v+(p>1?"^{"+p+"}":""):"");o+=o?(c<0?" - ":" + ")+b:(c<0?"-":"")+b});return o||"0"}
function put(cs,n){return poly(cs,"("+n+")")}                                          /* 3(2)^2 + 6(2) + 2 */
function br(n){return n<0?"("+n+")":""+n}
function minus(v,r){return r?"("+v+(r<0?" + ":" - ")+Math.abs(r)+")":v}
function root(n){var s=Math.sqrt(n);return Number.isInteger(s)?""+s:"\\sqrt{"+n+"}"}
var Q={
"wave-function":["Wave function",function(R){var c=R.pick([[8,15],[5,12],[3,4],[2,3],[4,5],[12,5],[1,3],[7,4]]),p=c[0],q=c[1]*R.pick([1,1,-1]),n=p*p+q*q,k=Math.sqrt(n),rel=Math.atan(Math.abs(q)/p)*180/Math.PI,a=q>0?rel:360-rel;
 return{parts:[{text:"Express "+maths((p===1?"":p)+"\\cos x^\\circ "+(q<0?"-":"+")+" "+Math.abs(q)+"\\sin x^\\circ")+" in the form "+maths("k\\cos(x-a)^\\circ")+", where "+maths("k>0")+" and "+maths("0<a<360")+".",marks:4,rows:[
   {id:"cmp",tpl:["k\\cos a^\\circ =",0,"k\\sin a^\\circ =",1],ans:[p,q],say:["k cos a","k sin a"]},{id:"k",tpl:["k =",0],ans:[k],tol:.05,say:["k"]},{id:"a",tpl:["a =",0],ans:[a],tol:.11,note:"to 1 decimal place",say:["a"]}]}],
  scheme:[{g:"Use the compound angle formula",i:"k\\cos x^\\circ\\cos a^\\circ + k\\sin x^\\circ\\sin a^\\circ"},{g:"Compare coefficients",i:"k\\cos a^\\circ = "+p+",\\quad k\\sin a^\\circ = "+q,row:"cmp"},{g:"Find k",i:"k = \\sqrt{"+p+"^2 + "+br(q)+"^2} = "+root(n),row:"k"},
   {g:"Find a, in the right quadrant",i:q>0?"\\tan a^\\circ = \\tfrac{"+q+"}{"+p+"},\\quad a = "+a.toFixed(1):"a = 360 - "+rel.toFixed(1)+" = "+a.toFixed(1),row:"a"}],
  hint:"Expand "+maths("k\\cos(x-a)^\\circ")+" first. The number in front of "+maths("\\cos x^\\circ")+" is "+maths("k\\cos a^\\circ")+"."}}],
"differentiation":["Differentiation",function(R){var b,c,d,p,m,y;do{b=R.pick([-5,-4,-3,-2,2,3]);c=R.pick([-6,-4,-2,1,2,3,5]);d=R.int(1,8);p=R.pick([1,2,3,-1]);m=3*p*p+2*b*p+c;y=p*p*p+b*p*p+c*p+d}while(Math.abs(m)<2||y-m*p===0);var k=y-m*p;
 return{parts:[{text:"A curve has equation "+maths("y = "+poly([1,b,c,d]))+". Find the equation of the tangent to the curve at the point where "+maths("x = "+p)+".",marks:4,rows:[
   {id:"m",tpl:["\\text{gradient }m =",0],ans:[m],say:["gradient m"]},{id:"y",tpl:["\\text{at }x = "+p+",\\;y =",0],ans:[y],say:["y-coordinate"]},{id:"eq",tpl:["\\text{tangent }y =",0,"x +",1],ans:[m,k],say:["tangent gradient","tangent constant"]}]}],
  scheme:[{g:"Differentiate",i:"\\frac{dy}{dx} = "+poly([3,2*b,c])},{g:"Calculate the gradient",i:"m = "+put([3,2*b,c],p)+" = "+m,row:"m"},{g:"Find the y-coordinate",i:"y = "+put([1,b,c,d],p)+" = "+y,row:"y"},
   {g:"Find the equation of the tangent",i:"y "+(y<0?"+":"-")+" "+Math.abs(y)+" = "+m+minus("x",p)+",\\quad y = "+poly([m,k]),row:"eq"}],
  hint:"Differentiate first. Putting "+maths("x = "+p)+" into "+maths("\\frac{dy}{dx}")+" gives the gradient; putting it into the original equation gives the y-coordinate."}}],
"discriminant":["Discriminant",function(R){var a=R.int(1,7)*R.pick([1,-1]),c=R.int(1,5),k1=a+2*c,k2=a-2*c,mid="(k "+(a<0?"+":"-")+" "+Math.abs(a)+")";
 return{parts:[{text:"The equation "+maths("x^2 + "+mid+"x + "+c*c+" = 0")+" has equal roots. Find the possible values of "+maths("k")+".",marks:4,rows:[
   {id:"quad",tpl:["k^2 +",0,"k +",1,"= 0"],ans:[-2*a,a*a-4*c*c],say:["k coefficient","constant"]},{id:"k",tpl:["k =",0,"\\text{or }k =",1],ans:[k1,k2],set:1,say:["first k","second k"]}]}],
  scheme:[{g:"Use the condition for equal roots",i:"b^2 - 4ac = 0"},{g:"Substitute into the discriminant",i:mid+"^2 - 4 \\times 1 \\times "+c*c},{g:"Write in standard quadratic form",i:poly([1,-2*a,a*a-4*c*c],"k")+" = 0",row:"quad"},
   {g:"Find both values of k",i:minus("k",k1)+minus("k",k2)+" = 0,\\quad k = "+k2+",\\; k = "+k1,row:"k"}],
  hint:"Equal roots means the discriminant is zero: "+maths("b^2 - 4ac = 0")+". Here "+maths("b = "+mid.slice(1,-1))+"."}}],
"straight-lines":["Straight lines",function(R){var h=R.pick([1,2])*R.pick([1,-1]),q=R.pick([2,3])*R.pick([1,-1]),w=h*q,mx=R.int(-3,4),my=R.int(-3,5),pp=-q,c=my-pp*mx,pt=function(x,y){return"("+x+", "+y+")"};
 return{parts:[{text:"A and B are the points "+maths(pt(mx-w,my-h))+" and "+maths(pt(mx+w,my+h))+". Find the equation of the perpendicular bisector of AB.",marks:4,rows:[
   {id:"mid",tpl:["\\text{midpoint }(",0,",",1,")"],ans:[mx,my],say:["midpoint x","midpoint y"]},{id:"g",tpl:["m_{AB} =",0],ans:[1/q],tol:.01,note:"a fraction is fine",say:["gradient of AB"]},{id:"p",tpl:["m_\\perp =",0],ans:[pp],say:["perpendicular gradient"]},{id:"eq",tpl:["y =",0,"x +",1],ans:[pp,c],say:["line gradient","line constant"]}]}],
  scheme:[{g:"Find the midpoint of AB",i:pt(mx,my),row:"mid"},{g:"Find the gradient of AB",i:"m_{AB} = \\frac{"+2*h+"}{"+2*w+"} = "+(q<0?"-":"")+"\\tfrac{1}{"+Math.abs(q)+"}",row:"g"},{g:"Use the perpendicular gradient",i:"m_\\perp = "+pp,row:"p"},
   {g:"Find the equation",i:"y "+(my<0?"+":"-")+" "+Math.abs(my)+" = "+pp+minus("x",mx)+",\\quad y = "+poly([pp,c]),row:"eq"}],
  hint:"Bisector means it goes through the midpoint. Perpendicular means the two gradients multiply to −1."}}],
"exponentials":["Exponentials",function(R){var M=R.pick([40,60,80,120,150]),r=R.pick([2,3,4,5,6])/100,t1=R.pick([5,10,20]),a=M*Math.exp(-r*t1),t=Math.LN2/r;
 return{parts:[{tag:"(a)",text:"The mass, "+maths("M")+" grams, of a radioactive sample after "+maths("t")+" years is given by "+maths("M = "+M+"e^{-"+r+"t}")+". Find the mass after "+t1+" years.",marks:1,rows:[{id:"a",tpl:["M =",0,"\\text{ g}"],ans:[a],tol:.1,note:"to 1 decimal place",say:["mass"]}]},
   {tag:"(b)",text:"How long does it take for the mass to halve?",marks:4,rows:[{id:"t",tpl:["t =",0,"\\text{ years}"],ans:[t],tol:.11,note:"to 1 decimal place",say:["time"]}]}],
  scheme:[{g:"Evaluate the mass",i:"M = "+M+"e^{-"+r+" \\times "+t1+"} = "+a.toFixed(1),row:"a"},{g:"Set up the equation",i:M/2+" = "+M+"e^{-"+r+"t}"},{g:"Get the exponential on its own",i:"e^{-"+r+"t} = 0.5"},{g:"Take logs of both sides",i:"-"+r+"t = \\ln 0.5"},
   {g:"Solve for t",i:"t = \\frac{\\ln 0.5}{-"+r+"} = "+t.toFixed(1),row:"t"}],
  hint:"Halved means "+maths("M = "+M/2)+". Divide by "+M+" before you take logs."}}]};

/* reads what is typed: −3, 1/2, √13, 2√5, 3,5 */
function read(s){s=String(s).trim().replace(/[−–]/g,"-").replace(",",".").replace(/\s+/g,"").replace(/^\+/,"").replace(/°$/,"").replace(/sqrt\(?([\d.]+)\)?/i,"√$1");var m;
 if(/^-?\d*\.?\d+$/.test(s))return parseFloat(s);
 if((m=/^(-?)(\d*\.?\d+)\/(-?\d*\.?\d+)$/.exec(s)))return(m[1]?-1:1)*m[2]/m[3];
 if((m=/^(-?)(\d*\.?\d+)?√\(?(\d*\.?\d+)\)?$/.exec(s)))return(m[1]?-1:1)*(m[2]||1)*Math.sqrt(m[3]);
 return NaN}
function right(r,v){v=v.map(read);if(v.some(isNaN))return false;var near=function(x,y){return Math.abs(x-y)<=(r.tol||.001)+1e-9},up=function(a){return r.set?a.slice().sort(function(x,y){return x-y}):a},a=up(r.ans);v=up(v);return a.every(function(x,i){return near(v[i],x)})}

/* ---- the question and its marking ---- */
var YES='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.4l2.8 2.8L11 4.4"/></svg>',NO='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M4 4l6 6M10 4l-6 6"/></svg>',S;
function fresh(t){return{t:t,seed:Math.floor(Math.random()*1e9),v:{},self:{}}}
function show(focus){
 var q=Q[S.t][1](rng(S.seed)),$=function(s){return box.querySelector(s)},$$=function(s){return[].slice.call(box.querySelectorAll(s))},checkedAt=0;
 tabs.innerHTML=Object.keys(Q).map(function(t){return'<button type="button" data-t="'+t+'" aria-pressed="'+(t===S.t)+'">'+Q[t][0]+"</button>"}).join("");
 box.innerHTML='<form class="card qx" novalidate><p class="qx-h">'+(S.intro?"This answer got 3 out of 4. The last line went wrong.":"Type your answers, or work it out on paper first.")+"</p>"
  +q.parts.map(function(p){return'<div class="qx-p"><p>'+(p.tag?'<span class="qx-t">'+p.tag+"</span> ":"")+p.text+'</p><span class="qx-m">'+p.marks+(p.marks===1?" mark":" marks")+'</span><div class="qx-r">'
   +p.rows.map(function(r){var pairs=[],cur="";r.tpl.forEach(function(c){if(typeof c==="number"){pairs.push(cur+'<input data-v="'+r.id+c+'" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="12" aria-label="'+r.say[c]+'">');cur=""}else cur="<span>"+maths(c)+"</span>"});pairs[pairs.length-1]+=cur;
    return'<div class="qx-a" data-r="'+r.id+'">'+pairs.map(function(x){return'<span class="qx-b">'+x+"</span>"}).join("")+(r.note?'<span class="note">'+r.note+"</span>":"")+"</div>"}).join("")+"</div></div>"}).join("")
  +'<div class="qx-act"></div></form><div class="qside"><div class="qs-h"><h3>Marking scheme</h3><span class="qs-s"></span></div><div class="blocks" aria-hidden="true"></div><ol class="qs-l"></ol><p class="qs-n"></p></div>';
 $$("input").forEach(function(i){i.value=S.v[i.getAttribute("data-v")]||""});
 function mark(){var ok={};q.parts.forEach(function(p){p.rows.forEach(function(r){ok[r.id]=right(r,r.ans.map(function(_,i){return S.v[r.id+i]||""}))})});var lines=q.scheme.map(function(l,i){return l.row?ok[l.row]:!!S.self[i]});return{ok:ok,lines:lines,got:lines.filter(Boolean).length}}
 function paint(first){var m=mark(),n=q.scheme.length,open=q.scheme.some(function(l,i){return !l.row&&!S.self[i]});
  $(".qs-s").innerHTML=S.done?"<b>"+m.got+"</b> out of "+n:n+" marks";
  $(".blocks").innerHTML=m.lines.map(function(_,i){return'<i style="--i:'+i+'"></i>'}).join("");if(first)void box.offsetWidth;
  $$(".blocks i").forEach(function(b,i){b.classList.toggle("on",!!S.done&&i<m.got)});
  $(".qs-l").innerHTML=q.scheme.map(function(l,i){var wait=!S.done||(!l.row&&!S.self[i]);
   return"<li>"+(wait?'<span class="dot">'+(i+1)+"</span>":m.lines[i]?'<span class="dot yes">'+YES+'<span class="sr-only">Mark earned</span></span>':'<span class="dot no">'+NO+'<span class="sr-only">Mark missed</span></span>')
    +"<div>"+l.g+(S.done?'<div class="qx-w">'+maths(l.i)+"</div>":"")+"</div>"+(S.done&&!l.row?'<button type="button" class="qx-i'+(S.self[i]?" on":"")+'" data-self="'+i+'" aria-pressed="'+!!S.self[i]+'">'+(S.self[i]?"Undo":"I wrote this")+"</button>":"")+"</li>"}).join("");
  $(".qs-n").textContent=!S.done?"One mark for each line. The working appears when you check your answers.":open?"Some lines are marked on your working. If you wrote the line down, tick it off.":"";
  $$(".qx-a").forEach(function(a){a.classList.toggle("no",!!S.done&&!m.ok[a.getAttribute("data-r")])});
  $(".qx-act").innerHTML=(S.hint&&!S.done?'<p class="hint-box">'+q.hint+"</p>":"")+(S.say?'<p class="qx-s" role="status">'+S.say+"</p>":"")
   +(S.done?'<button type="submit" class="btn pri">New question</button><button type="button" class="btn" data-do="again">Change my answers</button>':'<button type="submit" class="btn pri">Check answers</button>'+(S.hint?"":'<button type="button" class="btn" data-do="hint">Hint</button>'))
   +'<a class="qx-go" href="#'+S.t+'" data-go="'+{"wave-function":1,"differentiation":12,"discriminant":8,"straight-lines":15,"exponentials":6}[S.t]+'">Practise this topic</a>'}
 paint(false);
 box.oninput=function(e){var v=e.target.getAttribute("data-v");if(v)S.v[v]=e.target.value};
 $("form").onsubmit=function(e){e.preventDefault();e.stopPropagation();if(Date.now()-checkedAt<900)return;S.say="";
  if(S.done){S=fresh(S.t);show(true);return}
  if(!Object.keys(S.v).some(function(k){return S.v[k].trim()})){S.say="Fill in at least one answer first.";paint();$("input").focus();return}
  S.done=true;checkedAt=Date.now();paint(true);$(".qs-s").setAttribute("role","status");
  if(innerWidth<1000)$(".qside").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})};
 box.onkeydown=function(e){if(e.key==="Enter"&&e.target.tagName==="INPUT")e.stopPropagation()};
 box.onclick=function(e){var b=e.target.closest("button");if(!b||b.type==="submit")return;S.say="";
  if(b.hasAttribute("data-self")){var i=b.getAttribute("data-self");S.self[i]=!S.self[i];paint();$('[data-self="'+i+'"]').focus()}
  else if(b.getAttribute("data-do")==="again"){S.done=false;S.self={};paint();$("input").focus()}
  else if(b.getAttribute("data-do")==="hint"){S.hint=true;paint()}};
 if(focus)$("input").focus()}
tabs.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var t=b.getAttribute("data-t");S=fresh(t);show();tabs.querySelector('[data-t="'+t+'"]').focus({preventScroll:true})});

/* it opens on a real slip, already marked: 3 cos x − 4 sin x, with the angle left in the wrong quadrant */
var seed=1,q0;do{q0=Q["wave-function"][1](rng(++seed)).parts[0].rows[0].ans}while(q0.join()!=="3,-4");
S={t:"wave-function",seed:seed,v:{cmp0:"3",cmp1:"−4",k0:"5",a0:"53.1"},self:{0:true},done:true,intro:true};
show();
window.ExTry={Q:Q,rng:rng,right:right,maths:maths};
})();
