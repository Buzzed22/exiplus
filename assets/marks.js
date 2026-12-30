/* Exiplus: the mark map. Every mark in the ten SQA Higher Maths papers, 2022 to 2026.
   Add  <div class="stage board" data-marks="every">  (the eight every-year skills) or  data-marks="all"  (all 18 topics)
   to a page and this file fills it in.  data-marks="plain"  draws the map with nothing beside it.
   T:  [address, full name, short name, practice page number]
   M:  [year, paper, question, topic (its place in T, -1 = outside the 18 topics), skill, marks] */
(function(){
"use strict";
var T=[
["calculus-skills","Calculus skills","Calculus skills","20"],
["differentiation","Differentiation","Differentiation","12"],
["optimisation","Optimisation","Optimisation","13"],
["areas","Areas under and between curves","Areas","14"],
["straight-lines","Straight lines","Straight lines","15"],
["circles","Circles","Circles","16"],
["vectors","Vectors","Vectors","17"],
["factor-theorem","Factor theorem","Factor theorem","3"],
["discriminant","Discriminant","Discriminant","8"],
["inverse-functions","Inverse functions","Inverses","5"],
["composite-functions","Composite functions","Composites","7"],
["graph-transformations","Graph transformations","Transformations","10"],
["wave-function","Wave function","Wave function","1"],
["trig-equations","Trig equations","Trig equations","4"],
["triangle-trig","Triangle and trig formulae","Triangle trig","11"],
["exponentials","Exponential modelling and solving","Exponentials","6"],
["logs","Logs and reduction to linear form","Logs","19"],
["recurrence-relations","Recurrence relations","Recurrence","18"]];
var M=[
[2022,1,"Q1",4,"Perpendicular line",3],
[2022,1,"Q2",16,"Log laws",3],
[2022,1,"Q3",9,"",3],
[2022,1,"Q4",0,"Differentiating powers",3],
[2022,1,"Q5",4,"Gradient and angle of a line",3],
[2022,1,"Q6",0,"Integrating bracket powers",4],
[2022,1,"Q7a(i)",14,"Exact trig ratios from triangle",1],
[2022,1,"Q7a(ii)",14,"Exact trig ratios from triangle",1],
[2022,1,"Q7b",14,"Addition formulae",3],
[2022,1,"Q8",16,"Solving log equations",4],
[2022,1,"Q9",13,"",5],
[2022,1,"Q10a",11,"",3],
[2022,1,"Q10b",11,"",1],
[2022,1,"Q12",0,"Chain rule",3],
[2022,1,"Q13a(i)",7,"",2],
[2022,1,"Q13a(ii)",7,"",3],
[2022,1,"Q13b",11,"",1],
[2022,1,"Q14a(i)",5,"Centre and radius of a circle",2],
[2022,1,"Q14a(ii)",5,"Centre and radius of a circle",2],
[2022,1,"Q14b",5,"Touching circles",2],
[2022,1,"",-1,"",3],
[2022,2,"Q1a",4,"Altitudes and medians",3],
[2022,2,"Q1b",4,"Altitudes and medians",3],
[2022,2,"Q1c",4,"Intersection of lines",2],
[2022,2,"Q2",8,"",3],
[2022,2,"Q3a",12,"",4],
[2022,2,"Q3b",12,"",3],
[2022,2,"Q4a",3,"Area under a curve",4],
[2022,2,"Q4b",3,"Area under a curve",3],
[2022,2,"Q5a(i)",10,"",2],
[2022,2,"Q5a(ii)",10,"",1],
[2022,2,"Q5b",10,"",4],
[2022,2,"Q6",0,"Integrating powers",5],
[2022,2,"Q7",16,"Reduction to linear form",5],
[2022,2,"Q8a",2,"",3],
[2022,2,"Q8b",2,"",6],
[2022,2,"Q9a",5,"Line and circle intersection",5],
[2022,2,"Q9b",5,"Tangent to a circle",4],
[2022,2,"Q10a",15,"Exponential modelling",1],
[2022,2,"Q10b",15,"Solving exponential equations",4],
[2023,1,"Q1",0,"Differentiating powers",3],
[2023,1,"Q2",4,"Perpendicular bisector",4],
[2023,1,"Q3",16,"Solving log equations",3],
[2023,1,"Q4a(i)",14,"Exact trig ratios from triangle",1],
[2023,1,"Q4a(ii)",14,"Exact trig ratios from triangle",1],
[2023,1,"Q4b",14,"Addition formulae",3],
[2023,1,"Q5",8,"",3],
[2023,1,"Q6",0,"Integrating powers",4],
[2023,1,"Q7a",16,"Log laws",2],
[2023,1,"Q7b",16,"Log laws",1],
[2023,1,"Q8",1,"Stationary points",6],
[2023,1,"Q9",9,"",3],
[2023,1,"Q10a",7,"",2],
[2023,1,"Q10b",7,"",5],
[2023,1,"Q11a",0,"Integrating trig functions",3],
[2023,1,"Q11b",3,"Area between curves",1],
[2023,1,"Q13a(i)",10,"",1],
[2023,1,"Q13a(ii)",10,"",2],
[2023,1,"Q13b(i)",14,"Exact trig ratios from triangle",1],
[2023,1,"Q13b(ii)",14,"Double angle formulae",3],
[2023,1,"",-1,"",3],
[2023,2,"Q1a",4,"Altitudes and medians",3],
[2023,2,"Q1b",4,"Gradient and angle of a line",2],
[2023,2,"Q2",1,"Gradient of a tangent",4],
[2023,2,"Q3",0,"Integrating trig functions",2],
[2023,2,"Q4",11,"",2],
[2023,2,"Q5",0,"Chain rule",3],
[2023,2,"Q6",9,"",3],
[2023,2,"Q7",13,"",5],
[2023,2,"Q8",3,"Area between curves",5],
[2023,2,"Q9a",12,"",4],
[2023,2,"Q9b(i)",12,"",1],
[2023,2,"Q9b(ii)",12,"",2],
[2023,2,"Q10",0,"Increasing and decreasing functions",4],
[2023,2,"Q11a",5,"Centre and radius of a circle",3],
[2023,2,"Q11b",5,"Touching circles",3],
[2023,2,"Q12",0,"Integrating powers",4],
[2023,2,"Q13a",15,"Exponential modelling",1],
[2023,2,"Q13b",15,"Solving exponential equations",3],
[2023,2,"Q14a(i)",2,"",1],
[2023,2,"Q14a(ii)",2,"",2],
[2023,2,"Q14b",2,"",4],
[2023,2,"Q15",5,"Tangent to a circle",4],
[2024,1,"Q1",4,"Gradient and angle of a line",3],
[2024,1,"Q2a",17,"",1],
[2024,1,"Q2b(i)",17,"",1],
[2024,1,"Q2b(ii)",17,"",2],
[2024,1,"Q3",0,"Chain rule",2],
[2024,1,"Q4",6,"Dividing a line in a ratio",2],
[2024,1,"Q5",9,"",3],
[2024,1,"Q6a(i)",14,"Double angle formulae",3],
[2024,1,"Q6a(ii)",14,"Double angle formulae",1],
[2024,1,"Q6b",14,"Double angle formulae",1],
[2024,1,"Q7",5,"Tangent to a circle",4],
[2024,1,"Q8",8,"",4],
[2024,1,"Q9",16,"Log laws",3],
[2024,1,"Q10a",7,"",2],
[2024,1,"Q10b",7,"",4],
[2024,1,"Q11a",12,"",4],
[2024,1,"Q11b",12,"",3],
[2024,1,"Q12",0,"Rate of change",4],
[2024,1,"Q13a",4,"Perpendicular bisector",4],
[2024,1,"Q13b",5,"Circle through three points",4],
[2024,2,"Q1a",4,"Altitudes and medians",3],
[2024,2,"Q1b",4,"Altitudes and medians",3],
[2024,2,"Q1c",4,"Intersection of lines",2],
[2024,2,"Q2",1,"Gradient of a tangent",5],
[2024,2,"Q3a",6,"Scalar product",2],
[2024,2,"Q3b(i)",6,"Scalar product",1],
[2024,2,"Q3b(ii)",6,"Scalar product",4],
[2024,2,"Q4a",11,"",2],
[2024,2,"Q4b",0,"Graph of the derivative",3],
[2024,2,"Q5",0,"Integrating trig functions",3],
[2024,2,"Q6",16,"Reduction to linear form",5],
[2024,2,"Q7",3,"Area between curves",5],
[2024,2,"Q8a",10,"",2],
[2024,2,"Q9a",1,"Stationary points",4],
[2024,2,"Q9b",0,"Max and min on an interval",2],
[2024,2,"Q10a",5,"Centre and radius of a circle",2],
[2024,2,"Q10b",5,"Touching circles",2],
[2024,2,"Q11a",15,"Exponential modelling",1],
[2024,2,"Q11b",15,"Solving exponential equations",4],
[2024,2,"Q12",13,"",5],
[2024,2,"",-1,"",5],
[2025,1,"Q1",1,"Gradient of a tangent",4],
[2025,1,"Q2",4,"Perpendicular bisector",4],
[2025,1,"Q3",0,"Integrating powers",4],
[2025,1,"Q4",16,"Log laws",3],
[2025,1,"Q5",11,"",2],
[2025,1,"Q6a(i)",14,"Double angle formulae",3],
[2025,1,"Q6a(ii)",14,"Double angle formulae",1],
[2025,1,"Q6b",14,"Addition formulae",3],
[2025,1,"Q7a",7,"",2],
[2025,1,"Q7b",7,"",3],
[2025,1,"Q8",16,"Solving log equations",3],
[2025,1,"Q9",5,"Line and circle intersection",4],
[2025,1,"Q10",6,"Scalar product",5],
[2025,1,"Q11",8,"",4],
[2025,1,"Q12",0,"Integrating trig functions",4],
[2025,1,"Q13a",1,"Stationary points",3],
[2025,1,"Q13b",1,"Sketch from given information",3],
[2025,2,"Q1a",4,"Altitudes and medians",3],
[2025,2,"Q1b",4,"Altitudes and medians",3],
[2025,2,"Q1c",4,"Intersection of lines",2],
[2025,2,"Q3",3,"Area under a curve",4],
[2025,2,"Q4",9,"",3],
[2025,2,"Q5a",6,"Collinearity",3],
[2025,2,"Q5b",6,"Dividing a line in a ratio",1],
[2025,2,"Q6a",12,"",4],
[2025,2,"Q6b",12,"",3],
[2025,2,"Q7",0,"Integrating bracket powers",2],
[2025,2,"Q8",6,"Vector addition with components",2],
[2025,2,"Q9a",17,"",2],
[2025,2,"Q9b",17,"",1],
[2025,2,"Q10a",2,"",3],
[2025,2,"Q10b",2,"",6],
[2025,2,"Q11",13,"",4],
[2025,2,"Q12a",10,"",2],
[2025,2,"Q12b",0,"Chain rule",2],
[2025,2,"Q13a",15,"Exponential modelling",1],
[2025,2,"Q13b",15,"Solving exponential equations",4],
[2025,2,"Q14a",5,"Centre and radius of a circle",2],
[2025,2,"Q14b",5,"Centre and radius of a circle",2],
[2025,2,"Q14c",5,"Touching circles",3],
[2025,2,"",-1,"",3],
[2026,1,"Q2",0,"Integrating powers",4],
[2026,1,"Q3",5,"Tangent to a circle",4],
[2026,1,"Q4a",14,"Exact trig ratios from triangle",1],
[2026,1,"Q4b(i)",14,"Addition formulae",4],
[2026,1,"Q4b(ii)",14,"Addition formulae",2],
[2026,1,"Q4c",14,"Addition formulae",1],
[2026,1,"Q5a(i)",10,"",2],
[2026,1,"Q5a(ii)",10,"",1],
[2026,1,"Q6",6,"Vector path in a cuboid",2],
[2026,1,"Q7",1,"Gradient of a tangent",4],
[2026,1,"Q8",16,"Solving log equations",4],
[2026,1,"Q9a",6,"Collinearity",3],
[2026,1,"Q9b",6,"Dividing a line in a ratio",2],
[2026,1,"Q10",0,"Integrating trig functions",4],
[2026,1,"Q11a(i)",7,"",2],
[2026,1,"Q11a(ii)",8,"",2],
[2026,1,"Q12a",9,"",2],
[2026,1,"Q12b(i)",9,"",2],
[2026,1,"",-1,"",9],
[2026,2,"Q1",8,"",3],
[2026,2,"Q2a",6,"Scalar product",1],
[2026,2,"Q2b",6,"Scalar product",4],
[2026,2,"Q3",9,"",3],
[2026,2,"Q4",5,"Equation of a circle",2],
[2026,2,"Q5a",17,"",1],
[2026,2,"Q5b",17,"",1],
[2026,2,"Q5c",17,"",2],
[2026,2,"Q6",11,"",3],
[2026,2,"Q7",3,"Area under a curve",4],
[2026,2,"Q8a",4,"Perpendicular bisector",4],
[2026,2,"Q8b",4,"Angle between two lines",2],
[2026,2,"Q9",0,"Increasing and decreasing functions",4],
[2026,2,"Q10",13,"",5],
[2026,2,"Q11",16,"Reduction to linear form",5],
[2026,2,"Q12a",1,"Stationary points",3],
[2026,2,"Q12b",0,"Max and min on an interval",3],
[2026,2,"Q13a",12,"",4],
[2026,2,"Q13b",12,"",3],
[2026,2,"Q14a",15,"Exponential modelling",1],
[2026,2,"Q14b",15,"Solving exponential equations",4],
[2026,2,"Q15",14,"Double angle formulae",3]];
var EVERY=[12,7,13,15,9,8,10,11],YEARS=[2022,2023,2024,2025,2026],IN_APP=!!document.getElementById("pO");

T.forEach(function(t,i){t.years=YEARS.map(function(y){return M.reduce(function(s,m){return s+(m[3]===i&&m[0]===y?m[5]:0)},0)});t.sum=t.years.reduce(function(a,b){return a+b},0)});
function list(a){return a.length<2?a.join(""):a.slice(0,-1).join(", ")+" and "+a[a.length-1]}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* one row per paper, one block per question; --n is its marks, --x sets when it lights up */
function draw(el){
 var h="";
 YEARS.forEach(function(y){[1,2].forEach(function(p){var x=0,full=p===1?55:65;
  h+='<div class="mm-r"><span class="mm-l"><b>'+(p===1?y:"")+'</b><span>Paper '+p+'</span></span><div class="mm-b" style="--w:'+(full/65).toFixed(4)+'">';
  M.forEach(function(m,i){if(m[0]!==y||m[1]!==p)return;h+='<i data-i="'+i+'" style="--n:'+m[5]+';--x:'+((y-2022)*110+x*5)+'"></i>';x+=m[5]});
  h+="</div></div>"})});
 el.innerHTML=h}
function light(el,on,name){
 [].forEach.call(el.querySelectorAll("i"),function(b){b.classList.toggle("on",on.indexOf(M[b.getAttribute("data-i")][3])>=0)});
 el.setAttribute("role","img");el.setAttribute("aria-label","Map of the ten papers from 2022 to 2026, one row each. Highlighted: "+name)}

function board(root,kind){
 var eight={name:kind==="every"?"All eight skills":"Every-year skills",on:EVERY,sum:EVERY.reduce(function(a,i){return a+T[i].sum},0),when:"Came up every single year"},
  one=function(i){var t=T[i],ys=YEARS.filter(function(y,k){return t.years[k]});return{name:t[2],on:[i],sum:t.sum,when:ys.length===5?"Came up every year":"Came up in "+list(ys),t:t}},
  choices=[eight].concat((kind==="every"?EVERY:T.map(function(t,i){return i})).map(one));
 root.innerHTML='<div class="skills" role="group" aria-label="'+(kind==="every"?"Skills that came up every year":"Topics")+'"></div><div><div class="readout" aria-live="polite"></div><div class="mm"></div><p class="mm-key">'
  +(kind==="every"?"Every block is a real exam question. The longer it is, the more marks it was worth.":"Every block is a question. The longer it is, the more marks it was worth. "+M.reduce(function(s,m){return s+(m[3]<0?m[5]:0)},0)+" of the 600 marks are in questions outside the 18 topics.")+"</p></div>";
 var box=root.querySelector(".skills"),read=root.querySelector(".readout"),map=root.querySelector(".mm");
 draw(map);
 box.innerHTML=choices.map(function(c,k){return '<button type="button" data-k="'+k+'" aria-pressed="false"><span>'+esc(c.name)+'</span><span>'+c.sum+'<span class="sr-only"> marks</span></span></button>'}).join("");
 function pick(k){var c=choices[k],bs=box.querySelectorAll("button");
  [].forEach.call(bs,function(b,j){b.setAttribute("aria-pressed",String(j===k))});light(map,c.on,c.name);
  read.innerHTML='<span class="n">'+c.sum+'</span><p><b>marks out of 600</b>'+c.when+"</p>"+(c.t?IN_APP?'<a class="btn sm glass" href="#'+c.t[0]+'" data-go="'+c.t[3]+'">Practise it</a>':'<a class="btn sm glass" href="/topics/'+c.t[0]+'/">See the topic</a>':"");
  if(box.scrollWidth>box.clientWidth)box.scrollTo({left:bs[k].offsetLeft-box.offsetLeft-parseFloat(getComputedStyle(box).paddingLeft),behavior:"smooth"})}
 box.addEventListener("click",function(e){var b=e.target.closest("button");if(b){map.classList.remove("sweep");pick(+b.getAttribute("data-k"))}});
 map.addEventListener("click",function(e){var b=e.target.closest("i");if(!b)return;var t=M[b.getAttribute("data-i")][3];
  for(var k=1;k<choices.length;k++)if(choices[k].on[0]===t){map.classList.remove("sweep");pick(k);return}});
 map.classList.add("sweep");
 /* the first choice lights up when the map is first on screen */
 var go=function(){requestAnimationFrame(function(){requestAnimationFrame(function(){pick(0)})})};
 if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();go()}},{threshold:.15});io.observe(map)}else go()}

/* what a block is, when you point at it or tap it */
var tip=null;
function showTip(e){var b=e.target.closest&&e.target.closest(".board .mm-b i");
 if(!b){if(tip)tip.hidden=true;return}
 if(!tip){tip=document.createElement("div");tip.className="mm-tip";tip.setAttribute("role","tooltip");document.body.appendChild(tip)}
 var m=M[b.getAttribute("data-i")],t=T[m[3]],n=m[5]+(m[5]===1?" mark":" marks");
 tip.innerHTML=t?"<b>"+esc(t[1])+"</b>"+(m[4]&&m[4]!==t[1]?esc(m[4])+". ":"")+m[0]+" Paper "+m[1]+", "+esc(m[2])+". "+n:"<b>Other questions</b>"+m[0]+" Paper "+m[1]+". "+n+" outside the 18 topics";
 tip.hidden=false;var w=tip.offsetWidth,h=tip.offsetHeight;
 tip.style.left=Math.max(8,Math.min(innerWidth-w-8,e.clientX-w/2))+"px";tip.style.top=(e.clientY-h-16<8?e.clientY+22:e.clientY-h-16)+"px"}
document.addEventListener("pointermove",showTip);document.addEventListener("pointerdown",showTip);
addEventListener("scroll",function(){if(tip)tip.hidden=true},{passive:true});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&tip)tip.hidden=true});

[].forEach.call(document.querySelectorAll("[data-marks]"),function(el){var k=el.getAttribute("data-marks");
 if(k==="plain"){draw(el);light(el,EVERY,"");el.removeAttribute("role");el.removeAttribute("aria-label")}else board(el,k)});
})();
