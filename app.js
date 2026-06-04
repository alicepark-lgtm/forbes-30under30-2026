var QS=[
{q:"주말 오후, 가장 끌리는 활동은?",opts:[{tx:"악기 연주하거나 그림 그리기 - 나만의 세계로",t:{art:3,solo:2}},{tx:"세상을 바꿀 아이디어를 노트에 적기",t:{social:3,innovation:2}},{tx:"논문이나 기술 블로그를 읽으며 공부하기",t:{research:3,data:2}},{tx:"친구들과 모여 콘텐츠 만들거나 공연 연습하기",t:{perf:3,collab:2}}]},
{q:"나의 원동력에 가장 가까운 것은?",opts:[{tx:"아름다움과 감동을 만들어내고 싶다",t:{art:3,perf:2}},{tx:"사회의 불편한 문제를 직접 해결하고 싶다",t:{social:3,empathy:3}},{tx:"아무도 풀지 못한 기술적 난제를 정복하고 싶다",t:{tech:3,research:2}},{tx:"세계 무대에서 한국을 대표하는 존재가 되고 싶다",t:{global:3,perf:2}}]},
{q:"새로운 프로젝트를 시작할 때 나는?",opts:[{tx:"혼자 깊이 파고들며 완벽하게 준비한다",t:{solo:3,research:2}},{tx:"빠르게 팀을 꾸리고 함께 달린다",t:{collab:3,startup:2}},{tx:"현장에 직접 나가 문제를 피부로 느낀다",t:{empathy:3,social:2}},{tx:"데이터를 모아 전략을 먼저 세운다",t:{data:3,tech:2}}]},
{q:"당신이 가장 끌리는 키워드는?",opts:[{tx:"탄소중립, 지속가능성, 환경",t:{eco:5,social:3}},{tx:"우주, AI, 딥테크, 반도체",t:{tech:4,research:3,innovation:3}},{tx:"무대, 패션, 아트, 퍼포먼스",t:{art:4,perf:3}},{tx:"스타트업, 창업, 비즈니스 모델",t:{startup:4,data:2}}]},
{q:"10년 뒤 이루고 싶은 것은?",opts:[{tx:"세계 무대에서 인정받는 예술가 혹은 퍼포머",t:{art:3,perf:3,global:2}},{tx:"유니콘 스타트업을 창업한 CEO",t:{startup:4,innovation:3}},{tx:"네이처 논문 여러 편을 낸 과학자",t:{research:4,solo:3,data:3}},{tx:"더 공평하고 나은 사회를 만든 사회혁신가",t:{social:4,empathy:3}}]},
{q:"당신이 가장 자신 있는 능력은?",opts:[{tx:"감각적인 표현력 - 사람들을 감동시키는 힘",t:{art:3,perf:3}},{tx:"분석력 - 복잡한 데이터에서 패턴을 찾는 능력",t:{data:4,research:3}},{tx:"실행력 - 아이디어를 빠르게 현실로 만드는 힘",t:{startup:4,innovation:3}},{tx:"공감 능력 - 타인의 아픔과 필요를 먼저 느끼는 힘",t:{empathy:4,social:3}}]},
{q:"어떤 환경에서 가장 잘 성장하나요?",opts:[{tx:"혼자 집중하는 조용한 연구실 또는 작업실",t:{solo:4,research:3}},{tx:"빠르게 변화하는 스타트업 사무실",t:{startup:4,collab:2}},{tx:"전 세계가 무대인 글로벌 환경",t:{global:4,perf:2}},{tx:"현장과 맞닿아 있는 지역사회 커뮤니티",t:{empathy:4,social:3}}]},
{q:"나를 가장 잘 표현하는 문장은?",opts:[{tx:"나는 세상에 없던 걸 만드는 사람이다",t:{innovation:4,art:2,tech:2}},{tx:"나는 보이지 않는 문제를 찾아내는 사람이다",t:{research:3,data:3,social:2}},{tx:"나는 사람들과 함께할 때 가장 빛나는 사람이다",t:{collab:4,perf:3}},{tx:"나는 불편한 현실을 외면하지 못하는 사람이다",t:{empathy:4,social:3,eco:2}}]},
{q:"도전적인 상황에서 나의 선택은?",opts:[{tx:"수년간 묵묵히 기다리며 기회를 만든다",t:{solo:3,research:2}},{tx:"빠른 피벗과 실험으로 돌파구를 찾는다",t:{startup:4,innovation:3}},{tx:"글로벌 무대로 나가 더 큰 시장을 노린다",t:{global:4,perf:2}},{tx:"나의 가치관과 철학을 흔들리지 않고 지킨다",t:{solo:3,art:2,empathy:2}}]},
{q:"내가 영향을 주고 싶은 곳은?",opts:[{tx:"음악, 미술, 패션 등 문화예술 씬",t:{art:4,perf:3}},{tx:"기후, 환경, 사회적 약자를 위한 현장",t:{eco:4,social:4,empathy:3}},{tx:"AI, 반도체, 바이오 등 첨단 기술 분야",t:{tech:4,research:3,innovation:3}},{tx:"콘텐츠, 엔터테인먼트, 글로벌 팬덤",t:{perf:4,global:3,collab:2}}]}
];
var REASONS={ART:"창의적 표현과 감각적인 세계를 중시하는 성향이 Art & Style 분야 인물과 잘 맞습니다.",SOCIAL:"사회 문제에 대한 공감과 실질적 해결을 추구하는 성향이 Social Impact 인물과 일치합니다.",DEEP:"기술 깊이와 혁신적 문제 해결을 즐기는 성향이 Deep Tech 분야 인물과 닮았습니다.",CONSUMER:"빠른 실행력과 사용자 중심의 제품 감각이 Consumer Tech 인물과 맞닿아 있습니다.",SCIENCE:"데이터와 연구에서 답을 찾는 분석적 성향이 Science 분야 인물과 공명합니다.",ENTERTAINMENT:"무대 위에서 빛나고 전 세계 사람들과 연결되고 싶은 열망이 Entertainment 인물과 닮았습니다."};
var CATS=["ART","SOCIAL","DEEP","CONSUMER","SCIENCE","ENTERTAINMENT"];
function ini(n){return n.replace(/\s*\(.*?\)\s*/g,"").trim().slice(0,2);}
function renderGrid(){
  var h="";
  for(var ci=0;ci<CATS.length;ci++){
    var cat=CATS[ci],m=CAT[cat],g=P.filter(function(x){return x.c===cat;});
    h+='<section id="sec-'+cat+'" style="color:'+m.c+'">';
    h+='<div class="sec-hdr"><div class="sec-line" style="background:'+m.c+'"></div>';
    h+='<div class="sec-label">'+m.l+' <span class="sec-cnt">('+g.length+'인)</span></div>';
    h+='<div class="sec-line" style="background:'+m.c+'"></div></div><div class="grid">';
    for(var pi=0;pi<g.length;pi++){
      var p=g[pi],age=p.age?"만 "+p.age+"세":"",af=p.aff?" &middot; "+p.aff:"";
      h+='<div class="card" onclick="goDetail('+p.id+')">';
      h+='<div class="card-top"><div class="card-av bg-'+cat+'">';
      h+='<img src="'+p.img+'" onerror="this.style.display=\'none\'">'+ini(p.name)+'</div>';
      h+='<span class="card-tag">'+m.l+'</span><span class="card-num">'+p.id+'</span></div>';
      h+='<div class="card-body"><div class="card-name">'+p.name+'</div>';
      if(age)h+='<div class="card-age">'+age+'</div>';
      h+='<div class="card-role">'+p.role+af+'</div><div class="card-title">'+p.hl+'</div></div></div>';
    }
    h+='</div></section>';
  }
  document.getElementById("mainContent").innerHTML=h;
}
renderGrid();
function doFilter(cat,btn){
  var bs=document.querySelectorAll(".fbtn");
  for(var i=0;i<bs.length;i++)bs[i].classList.remove("on");
  btn.classList.add("on");
  for(var ci=0;ci<CATS.length;ci++){
    var s=document.getElementById("sec-"+CATS[ci]);
    if(s)s.className=(cat==="all"||cat===CATS[ci])?"":"hide";
  }
}
function getP(id){for(var i=0;i<P.length;i++)if(P[i].id===id)return P[i];return null;}
function goDetail(id){location.href="detail.html?id="+id;}
function openModal(id){
  var p=getP(id);if(!p)return;
  var m=CAT[p.c],age=p.age?"만 "+p.age+"세 &middot; ":"",aff=p.aff?'<div class="modal-aff">'+p.aff+'</div>':"";
  document.getElementById("modalTop").innerHTML=
    '<div class="modal-av bg-'+p.c+'"><img src="'+p.img+'" onerror="this.style.display=\'none\'">'+ini(p.name)+'</div>'+
    '<div><span class="modal-pill" style="background:'+m.c+'">'+m.l+'</span>'+
    '<div class="modal-name">'+p.name+'</div><div class="modal-meta">'+age+p.role+'</div>'+aff+'</div>'+
    '<button class="modal-x" onclick="closeModal()">&#x2715;</button>';
  document.getElementById("modalBody").innerHTML=
    '<div class="modal-ht">'+p.hl+'</div><div class="modal-txt">'+p.body+'</div>';
  document.getElementById("modalOv").style.display="flex";
}
function closeModal(){document.getElementById("modalOv").style.display="none";}
var qi=0,ans=[],rPerson=null;
function openQuiz(){
  qi=0;ans=[];for(var i=0;i<QS.length;i++)ans.push(null);
  document.getElementById("quizResult").style.display="none";
  document.getElementById("quizBody").style.display="block";
  document.getElementById("qprog").style.display="block";
  document.getElementById("quizOv").style.display="flex";
  drawQ();
}
function closeQuiz(){document.getElementById("quizOv").style.display="none";}
function drawQ(){
  var q=QS[qi],n=qi+1,pct=Math.round(n/QS.length*100),sel=ans[qi];
  document.getElementById("qNum").textContent="Q"+n;
  document.getElementById("qTxt").textContent=q.q;
  document.getElementById("qLabel").textContent=n+" / "+QS.length;
  document.getElementById("qPct").textContent=pct+"%";
  document.getElementById("qFill").style.width=pct+"%";
  var h="";
  for(var i=0;i<q.opts.length;i++)h+='<button class="qopt'+(sel===i?" sel":"")+'" onclick="pick('+i+')">'+q.opts[i].tx+'</button>';
  document.getElementById("qOpts").innerHTML=h;
  document.getElementById("qPrev").style.visibility=qi===0?"hidden":"visible";
  document.getElementById("qNext").disabled=(sel===null||sel===undefined);
  document.getElementById("qNext").textContent=qi===QS.length-1?"결과 보기":"다음";
}
function pick(i){ans[qi]=i;drawQ();}
function goPrev(){if(qi>0){qi--;drawQ();}}
function goNext(){
  if(ans[qi]===null||ans[qi]===undefined)return;
  if(qi<QS.length-1){qi++;drawQ();}else showResult();
}
function showResult(){
  var sc={};for(var pi=0;pi<P.length;pi++)sc[P[pi].id]=0;
  for(var ai=0;ai<ans.length;ai++){
    if(ans[ai]===null||ans[ai]===undefined)continue;
    var tm=QS[ai].opts[ans[ai]].t;
    for(var pi=0;pi<P.length;pi++){var p=P[pi];for(var tr in tm){if(p.t[tr])sc[p.id]+=p.t[tr]*tm[tr];}}
  }
  var ranked=P.slice().sort(function(a,b){return sc[b.id]-sc[a.id];});
  var top=ranked[0];rPerson=top;
  renderRC(top);
  document.getElementById("resTtl").textContent="당신의 페르소나는 바로 이 분!";
  document.getElementById("resReason").textContent=REASONS[top.c];
  var runners=ranked.slice(1,4),ch='<div class="res-run-lbl">함께 매칭된 인물들</div><div class="res-chips">';
  for(var i=0;i<runners.length;i++)ch+='<button class="res-chip" onclick="swapR('+runners[i].id+')">'+runners[i].name+'</button>';
  document.getElementById("resRunners").innerHTML=ch+'</div>';
  document.getElementById("quizBody").style.display="none";
  document.getElementById("qprog").style.display="none";
  document.getElementById("quizResult").style.display="block";
}
function renderRC(p){
  var m=CAT[p.c],age=p.age?"만 "+p.age+"세 &middot; ":"",aff=p.aff?'<div class="res-aff">'+p.aff+'</div>':"";
  document.getElementById("resCard").innerHTML=
    '<div class="res-av bg-'+p.c+'"><img src="'+p.img+'" onerror="this.style.display=\'none\'">'+ini(p.name)+'</div>'+
    '<div><span class="res-pill" style="background:'+m.c+'">'+m.l+'</span>'+
    '<div class="res-name">'+p.name+'</div><div class="res-age">'+age+p.role+'</div>'+aff+
    '<div class="res-hl">"'+p.hl+'"</div></div>';
}
function swapR(id){var p=getP(id);if(!p)return;rPerson=p;renderRC(p);document.getElementById("resReason").textContent=REASONS[p.c];}
function viewResult(){if(rPerson){closeQuiz();goDetail(rPerson.id);}}
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeModal();closeQuiz();}});