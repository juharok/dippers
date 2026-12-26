/* 모임 궁합 — 셋부터 일곱까지, 여러 사람의 일주를 한꺼번에 견준다. 사람 수만큼의 다각형으로 그리고 선 위에 점수를 적는다.
   서버가 없다. 모임은 링크 안에 있고, 받은 사람이 자기를 더해 다시 공유할 수 있다.
   링크에 담는 것: 이름 · 일주 · 수호신 · 무작위 번호. 생년월일시는 이 기기에서 셈하고 버린다. */
(function(){
  "use strict";
  var root=document.getElementById("moim-root"),J=window.DSaju,SH=window.DSHARE;
  if(!root||!J||!SH)return;
  var MAX=7,KEY="dippers-moim";
  var NUM=["","한","두","세","네","다섯","여섯","일곱"];
  /* 오행이 맡는 힘 (목·화·토·금·수 = 수호신 차례) */
  var POW=["시작하고 뻗는 힘","밝히고 끌어모으는 힘","받아 주고 묶는 힘","맺고 끊는 힘","듣고 헤아리는 힘"];

  var css=document.createElement("style");css.textContent=
   '.by{display:grid;gap:14px;font-family:var(--f-ui)}.by[hidden],.by [hidden]{display:none!important}.by p{margin:0}'+
   '.by-top{background:var(--bg-2);border:1px solid var(--line);border-radius:18px;padding:18px 10px 16px;text-align:center}.by-top .cnt{font-size:13px;color:var(--muted)}.by-top .avg{font-family:var(--f-display);font-size:44px;line-height:1.15;color:var(--gold)}.by-top .say{font-family:var(--f-display);font-size:19px;line-height:1.5}'+
   '.by-top svg{display:block;width:100%;max-width:560px;height:auto;margin:8px auto 0}.by-top text{font-family:var(--f-ui);text-anchor:middle;fill:var(--ink);paint-order:stroke;stroke:var(--bg-2);stroke-width:7px;stroke-linejoin:round}.by-top .nm{font-size:20px;font-weight:600}.by-top .sc{font-size:21px;font-weight:600}.by-top .pt{cursor:pointer}'+
   '.by-five{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;text-align:center}.by-five div{border:1px solid var(--line);border-radius:12px;padding:8px 2px;font-size:13px}.by-five b{display:block;font-size:18px}.by-five .z{opacity:.45}'+
   '.by-pairs{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.by-pairs div{border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--bg-2)}.by-pairs small{display:block;font-size:12px;color:var(--muted)}.by-pairs b{display:block;font-size:16px;margin-top:3px;overflow-wrap:anywhere}.by-pairs em{font-style:normal;font-family:var(--f-display);font-size:26px;color:var(--gold)}.by-pairs .mid em{color:var(--ink)}.by-pairs .bad em{color:var(--red,#C0392B)}'+
   '.by-list{list-style:none;margin:0;padding:0;border:1px solid var(--line);border-radius:14px;overflow:hidden}.by-list li+li{border-top:1px solid var(--line)}'+
   '.by-list button{display:grid;grid-template-columns:10px minmax(0,1fr) auto;gap:2px 12px;align-items:center;width:100%;min-height:58px;padding:10px 14px;background:none;border:0;color:var(--ink);text-align:left;font:inherit;cursor:pointer}.by-list i{width:10px;height:10px;border-radius:50%;grid-row:1/3}.by-list b{font-size:15px;overflow-wrap:anywhere}.by-list span{font-size:13px;color:var(--muted);grid-column:2/4}.by-list small{font-size:12px;color:var(--muted)}'+
   '.by-list ol{list-style:none;margin:0;padding:0 14px 12px 36px;display:grid;gap:4px;font-size:14px}.by-list ol li{display:flex;justify-content:space-between;border:0!important}.by-list ol b{color:var(--gold)}'+
   '.by-list ol li{flex-wrap:wrap}.by-list ol small{flex:1 1 100%;line-height:1.5}.by-rows{flex:1 1 100%;display:grid;gap:12px}.by fieldset{display:flex;flex-wrap:wrap;gap:10px 12px;margin:0;padding:10px 14px 14px;border:1px solid var(--line);border-radius:12px;min-width:0}.by legend{padding:0 6px;font-size:13px;font-weight:600;color:var(--gold)}.by form .plus{flex:1 1 100%;border-style:dashed;border-radius:10px}.by-pairs em{display:block}.by-how{border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-bottom:12px;font-size:13px;line-height:1.65;color:var(--muted)}.by-how summary{min-height:44px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--ink)}.by-how ul{margin:8px 0;padding-left:20px}.by-how p:last-child{margin-bottom:14px}'+
   '.by-act{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.by-act button,.by form button{min-height:46px;padding:11px 20px;border-radius:999px;border:1px solid var(--gold);background:none;color:var(--gold);font:600 15px var(--f-ui);cursor:pointer}.by-act .on,.by form button.on{background:var(--gold);color:var(--bg)}.by .lnk{border:0!important;background:none;color:var(--muted);font:400 13px var(--f-ui);min-height:44px;padding:8px 10px;cursor:pointer}'+
   '.by-note{border:1px solid var(--gold);border-radius:14px;padding:12px 16px;font-size:14px;line-height:1.55;text-align:center;background:color-mix(in srgb,var(--gold) 8%,transparent)}.by-dim{font-size:12px;line-height:1.6;color:var(--muted);text-align:center}'+
   '.by form{display:flex;flex-wrap:wrap;gap:12px;padding:16px;border:1px solid var(--line);border-radius:14px;background:var(--bg-2)}.by form label{display:flex;flex-direction:column;gap:6px;flex:1 1 140px;min-width:0;font-size:12px;color:var(--muted)}.by form input{font:16px var(--f-ui);color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:10px 12px;min-width:0;max-width:100%;box-sizing:border-box;width:100%}.by form button.on{flex:1 1 100%;border-radius:10px}.by form p{flex:1 1 100%}'+
   '.by button:focus-visible{outline:2px solid var(--gold);outline-offset:2px}.by-wrap img{max-width:100%}'+
   ''+
   'body:has(#s-play:not([hidden]) #p-moim:not([hidden])) .fab,body.by-in .fab{display:none}';
  document.head.appendChild(css);

  /* ── 링크 ── */
  function rid(n){var a=new Uint8Array(n),s="";crypto.getRandomValues(a);for(var i=0;i<n;i++)s+=(a[i]%36).toString(36);return s;}
  function clean(t){return Array.from(String(t).replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,"").replace(/\s+/g," ").trim()).slice(0,6).join("").trim();}
  function b64(t){return btoa(String.fromCharCode.apply(null,new TextEncoder().encode(t))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}
  function unb64(t){return new TextDecoder("utf-8",{fatal:true}).decode(Uint8Array.from(atob(t.replace(/-/g,"+").replace(/_/g,"/")),function(c){return c.charCodeAt(0)}));}
  function enc(p){return p.id+p.ds+p.dom+p.db.toString(36)+b64(p.nick);}
  function dec(t){var m=/^([0-9a-z]{3})(\d)([0-4])([0-9ab])([\w-]{2,34})$/.exec(t);if(!m)return null;var p={id:m[1],ds:+m[2],dom:+m[3],db:parseInt(m[4],36)};
    if(p.ds%2!==p.db%2)return null;                                            // 육십갑자에 없는 짝
    try{p.nick=clean(unb64(m[5]))}catch(x){return null}return p.nick?p:null;}
  /* #moim-방번호.사람.사람.x뺀번호.z — 끝의 z는 링크가 잘렸는지 보는 표시 */
  function toHash(r){return "#moim-"+[r.gid].concat(r.m.map(enc),r.gone.slice(-MAX).map(function(i){return "x"+i}),"z").join(".");}
  function fromHash(h){var q=/^#moim-([0-9a-z]{6})\.(.+)\.z$/.exec(h);if(!q)return null;var r={gid:q[1],m:[],gone:[]},ok=true;
    q[2].split(".").forEach(function(s){if(/^x[0-9a-z]{3}$/.test(s)){r.gone.push(s.slice(1));return;}var p=dec(s);if(!p||r.m.some(function(o){return o.id===p.id}))ok=false;else r.m.push(p);});
    return ok&&r.m.length&&r.m.length<=MAX?r:null;}

  /* ── 이 기기의 기억: 본 모임(링크에 있는 것만), 그 가운데 내가 누구인지 ── */
  function load(){try{var o=JSON.parse(localStorage.getItem(KEY));return o&&typeof o==="object"?o:{}}catch(x){return {}}}
  function save(r){try{var o=load();o[r.gid]={h:toHash(r),me:r.me||"",by:r.by||[],dirty:!!r.dirty,t:Date.now()};
    Object.keys(o).sort(function(a,b){return o[b].t-o[a].t}).slice(20).forEach(function(k){delete o[k]});localStorage.setItem(KEY,JSON.stringify(o));}catch(x){}}
  /* 같은 모임의 갈라진 링크를 합친다. 뺀 사람은 되살리지 않는다 */
  function merge(link){var k=load()[link.gid],old=k&&fromHash(k.h),r={gid:link.gid,me:k?k.me:"",by:k&&k.by||[],gone:link.gone.slice(),m:[],dirty:false,over:[]};
    if(k&&!old)old={m:[],gone:[]};
    if(old)old.gone.forEach(function(i){if(r.gone.indexOf(i)<0){r.gone.push(i);if(link.m.some(function(p){return p.id===i}))r.dirty=true;}});
    link.m.concat(old?old.m:[]).forEach(function(p){if(r.gone.indexOf(p.id)>=0)return;var at=-1;r.m.forEach(function(q,i){if(q.id===p.id)at=i});
      if(at>=0){if(p.id===r.me&&enc(p)!==enc(r.m[at])){r.m[at]=p;r.dirty=true;}return;}                    // 내 것은 이 기기 것이 맞다
      if(r.m.length>=MAX){r.over.push(p.nick);return;}
      r.m.push(p);if(!link.m.some(function(q){return q.id===p.id}))r.dirty=true;});
    if(r.me&&!r.m.some(function(p){return p.id===r.me}))r.me="";
    return r;}

  /* ── 셈: 두 사람의 일주(태어난 날의 두 글자)를 명리의 합·충·생극으로 견준다. 앞뒤 차례와 상관없이 같다 ── */
  var EL=["목(木)","화(火)","토(土)","금(金)","수(水)"],GEN=["목생화","화생토","토생금","금생수","수생목"],KE=["목극토","화극금","토극수","금극목","수극화"],
    HAP={"0,5":"갑기합","1,6":"을경합","2,7":"병신합","3,8":"정임합","4,9":"무계합"},CH={"0,6":"갑경충","1,7":"을신충","2,8":"병임충","3,9":"정계충"},
    SIX=["0,1","2,11","3,10","4,9","5,8","6,7"],WON=["0,7","1,6","2,9","3,8","4,11","5,10"],HY=["2,5","5,8","2,8","1,10","7,10","1,7","0,3"];
  function why(a,b){var x=Math.min(a.ds,b.ds),y=Math.max(a.ds,b.ds),k=x+","+y,e=x>>1,g=y>>1,d=(g-e+5)%5,L=[];
    if(HAP[k])L.push([HAP[k],14,"두 일간이 짝을 이루어 끌린다"]);else if(CH[k])L.push([CH[k],-6,"두 일간이 정면으로 맞선다"]);
    if(d===0)L.push(["둘 다 "+EL[e],4,"같은 기운이라 말하지 않아도 통한다"]);else if(d===1||d===4)L.push([GEN[d===1?e:g],8,"한쪽이 다른 쪽을 길러 준다"]);else if(!HAP[k]&&!CH[k])L.push([KE[d===2?e:g],-4,"한쪽이 다른 쪽을 누른다"]);
    var p=Math.min(a.db,b.db),q=Math.max(a.db,b.db),z=p+","+q,nm2=J.BRK[p]+J.BRK[q];
    if(SIX.indexOf(z)>=0)L.push([nm2+" 육합",10,"함께 지내면 생활이 잘 맞는다"]);else if(q-p===6)L.push([nm2+" 충",-9,"생활의 속도가 달라 자주 부딪친다"]);else if(p!==q&&(q-p)%4===0)L.push([nm2+" 삼합",8,"같은 데를 보고 함께 움직인다"]);
    else if(WON.indexOf(z)>=0)L.push([nm2+" 원진",-7,"까닭 없이 서운해지기 쉽다"]);else if(HY.indexOf(z)>=0)L.push([nm2+" 형",-5,"서로를 고치려 든다"]);else if(p===q)L.push(["일지가 같은 "+J.BRK[p],5,"지내는 결이 닮았다"]);
    return L;}
  function score(a,b){return why(a,b).reduce(function(t,w){return t+w[1]},62);}
  function sg(n){return n>0?"+"+n:"−"+(-n);}
  function brief(a,b){return why(a,b).map(function(w){return w[0]}).join(" · ");}
  /* 수호신 차례가 곧 목·화·토·금·수 */
  function read(m){var P=[],n=m.length,o={n:n,best:null,worst:null,P:P};
    for(var i=0;i<n;i++)for(var j=i+1;j<n;j++)P.push({a:i,b:j,s:score(m[i],m[j])});
    if(!P.length)return o;
    o.best=P.reduce(function(x,y){return y.s>x.s?y:x});if(P.length>1)o.worst=P.reduce(function(x,y){return y.s<=x.s?y:x});
    o.avg=Math.round(P.reduce(function(t,p){return t+p.s},0)/P.length);
    o.each=m.map(function(_,i){var q=P.filter(function(p){return p.a===i||p.b===i});return q.reduce(function(t,p){return t+p.s},0)/q.length});
    if(n>2){o.hub=o.each.indexOf(Math.max.apply(null,o.each));
      o.five=[0,0,0,0,0];m.forEach(function(p){o.five[p.dom]++});var none=[0,1,2,3,4].filter(function(e){return !o.five[e]}),top=o.five.indexOf(Math.max.apply(null,o.five));
      o.say=!none.length?"다섯 기운이 모두 모였다.":none.length<3?"빈 기운은 "+none.map(function(e){return EL[e]}).join("·")+". "+none.map(function(e){return POW[e]}).join(", ")+"은 서로 챙겨야 한다.":EL[top]+(top===0||top===3?"이":"가")+" 가장 짙다. "+POW[top]+"이 센 모임이다.";}
    return o;}
  function head(s,n){return n===2?(s>=85?"서로를 끌어당기는 사이":s>=73?"편안하게 오래 가는 사이":s>=60?"맞춰 가며 깊어지는 사이":"부딪치며 단단해지는 사이"):s>=70?"모이면 편안한 모임":s>=63?"맞춰 가며 깊어지는 모임":"부딪치며 단단해지는 모임";}
  function lowT(s){return s<60?"부딪치기 쉬운 둘":"맞춰 가야 할 둘";}
  /* 다각형 꼭짓점: 셋이면 삼각형, 넷이면 사각형. 둘이면 선 하나 */
  function spot(n,cx,cy,r){var L=[],st=n===2?180:n===4?-135:-90;for(var i=0;i<n;i++){var t=(st+360*i/n)*Math.PI/180;L.push(n===1?[cx,cy,0,1]:[cx+r*Math.cos(t),cy+r*Math.sin(t),Math.cos(t),Math.sin(t)]);}return L;}
  function rim(n,p){return p.b-p.a===1||p.b-p.a===n-1;}
  /* 가운데를 지나는 대각선끼리 숫자가 겹치지 않게 한쪽으로 비켜 적는다 */
  function mid(n,p,V){var t=!rim(n,p)&&n%2===0?.35:.5,a=V[p.a],b=V[p.b];return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];}
  /* 여섯부터는 선이 열다섯이 넘어, 고르기 전에는 테두리와 가장 높은·낮은 점수만 적는다 */
  function shown(o,p,sel){return sel>=0?(p.a===sel||p.b===sel):o.n<6||rim(o.n,p)||p===o.best||p===o.worst;}

  /* ── 그리기 ── */
  function el(t,a,x){var e=document.createElement(t);for(var k in a||{}){if(k==="on")e.addEventListener("click",a[k]);else if(a[k]===true)e.setAttribute(k,"");else if(a[k]!=null&&a[k]!==false)e.setAttribute(k,a[k]);}
    (Array.isArray(x)?x:x==null?[]:[x]).forEach(function(c){if(c)e.append(c)});return e;}   // 글자는 언제나 글자로만 넣는다
  function sv(t,a,x){var e=document.createElementNS("http://www.w3.org/2000/svg",t);for(var k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e;}
  function nm(p){return p.id===R.me?"나":p.nick;}
  var R=null,box=el("div",{class:"by"}),pick="";root.append(box);
  function ev(n){if(window.gcEvent)window.gcEvent(n);}
  function shape(o){var s=sv("svg",{viewBox:"0 0 560 "+(o.n===2?200:430),role:"img","aria-label":o.n+"명의 궁합. 점수는 아래 목록에도 있다"}),m=R.m,n=o.n,V=spot(n,280,n===2?85:n===3?245:n===5||n===7?222:215,n===3?165:n===4?178:n===2?170:152),sel=-1,T=[];
    m.forEach(function(p,i){if(p.id===pick)sel=i});
    o.P.slice().sort(function(x,y){return (x===o.best||x===o.worst)-(y===o.best||y===o.worst)}).forEach(function(p){var on=shown(o,p,sel),hi=n>2&&p===o.best,lo=n>2&&p===o.worst&&p.s<60,a=V[p.a],b=V[p.b],c=hi?"var(--gold)":lo?"var(--red,#C0392B)":"var(--muted)";
      s.append(sv("line",{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:c,"stroke-width":hi||lo?4:1.6,opacity:sel>=0&&!on?.12:hi||lo?1:rim(n,p)?.75:.4}));
      if(on){var q=mid(n,p,V);T.push(sv("text",{x:q[0],y:q[1]+7,class:"sc",style:hi||lo?"fill:"+c:""},p.s));}});
    T.forEach(function(t){s.append(t)});
    V.forEach(function(v,i){var p=m[i],g=sv("g",{class:"pt",opacity:sel>=0&&sel!==i?.75:1}),d=n===2?[0,42]:n===1?[0,46]:[v[2]*22,v[3]<-.3?-24:v[3]>.3?40:7],an=n<3||Math.abs(v[2])<.35?"middle":v[2]>0?"start":"end";if(n>4&&an!=="middle"&&Math.abs(v[3])>.5)d[0]=v[2]*6;
      if(n===4){an="middle";d[0]=0;}
      g.append(sv("circle",{cx:v[0],cy:v[1],r:26,fill:"transparent"}),sv("circle",{cx:v[0],cy:v[1],r:sel===i?15:12,fill:J.EHEX[p.dom],stroke:"var(--bg-2)","stroke-width":3}),sv("text",{x:v[0]+d[0],y:v[1]+d[1],class:"nm",style:"text-anchor:"+an},nm(p)));
      g.addEventListener("click",function(){if(n<3)return;pick=pick===p.id?"":p.id;s.replaceWith(shape(o));});s.append(g);});
    return s;}
  function row(last,mine){var use=!!last,nick=el("input",{type:"text",maxlength:"12",autocomplete:"off",placeholder:"6자까지"}),d=el("input",{type:"date",min:"1900-01-01",max:"2100-12-31"}),t=el("input",{type:"time"}),
      dl=el("label",{},["생년월일 (양력)",d]),tl=el("label",{},["태어난 시각(모르면 비움)",t]),had=el("p",{class:"by-dim"},["방금 본 사주로 들어갑니다. ",el("button",{type:"button",class:"lnk",on:function(){use=false;sync();d.focus();}},"다른 생일로")]);
    function sync(){dl.hidden=tl.hidden=use;had.hidden=!use;}sync();
    var n=el("fieldset",{},[el("legend",{},mine?"나":"다른 사람"),el("label",{},["이름",nick]),dl,tl,had]);
    n.nick=nick;n.blank=function(){return !nick.value.trim()&&!d.value};n.get=function(){var c=clean(nick.value),q=last;if(!c)return "이름을 적어 주세요.";
      if(!use){var v=d.value.split("-").map(Number),h=t.value?t.value.split(":").map(Number):[null,0];if(!(v[0]>=1900&&v[0]<=2100))return "1900년부터 2100년 사이의 날짜를 넣어 주세요.";q=J.calc(v[0],v[1],v[2],h[0],h[1]);}
      return {nick:c,ds:q.ds,db:q.db,dom:q.dom};};return n;}
  /* 처음에는 세 칸. 비워 둔 칸은 건너뛴다. 한 사람이 여러 사람을 한꺼번에 적을 수 있다. 첫 칸은 아직 내가 없을 때만 「나」 */
  function form(label){var me=!(R&&R.me),room=MAX-(R?R.m.length:0),rows=[],hold=el("div",{class:"by-rows"}),err=el("p",{class:"by-dim",role:"alert"}),ask=el("p",{class:"by-dim"},"다른 사람의 생일은 그 사람에게 물어보고 넣어 주세요."),
      add=el("button",{type:"button",class:"plus",on:function(){more1().nick.focus();}},"+ 한 사람 더 적기");
    function more1(){var first=!rows.length,r=row(first&&me&&J.last&&J.last(),first&&me),x=el("button",{type:"button",class:"lnk",on:function(){rows.splice(rows.indexOf(r),1);r.remove();sync();}},"이 칸 지우기");if(!first)r.append(x);rows.push(r);hold.append(r);sync();return r;}
    function sync(){add.hidden=rows.length>=room;ask.hidden=me&&rows.length<2;}more1();if(!R){more1();more1();}
    var f=el("form",{},[hold,add,ask,el("button",{class:"on"},label),err]);
    f.addEventListener("submit",function(e){e.preventDefault();var L=[];for(var i=0;i<rows.length;i++){if(rows[i].blank()&&(i||rows.length>1)&&!(i===0&&me))continue;var q=rows[i].get();if(typeof q==="string"){err.textContent=q;rows[i].nick.focus();return;}L.push(q);}if(!L.length){err.textContent="이름과 생년월일을 적어 주세요.";return;}join(L,me);});
    f.focusFirst=function(){rows[0].nick.focus()};return f;}
  function setHash(h){try{history.replaceState(null,"",location.pathname+location.search+h)}catch(x){}}
  function join(L,me){if(!R)R={gid:rid(6),m:[],gone:[],me:"",by:[],over:[]};var made=!R.m.length;
    L.slice(0,MAX-R.m.length).forEach(function(q,i){do{q.id=rid(3)}while(R.gone.indexOf(q.id)>=0||R.m.some(function(p){return p.id===q.id}));
      R.m.push(q);if(me&&i===0)R.me=q.id;else R.by.push(q.id);});
    R.dirty=true;R.over=[];save(R);setHash(toHash(R));ev(made?"moim-create":"moim-join");draw();root.scrollIntoView({block:"start"});}
  function drop(id){R.gone.push(id);R.m=R.m.filter(function(p){return p.id!==id});if(R.me===id)R.me="";R.by=R.by.filter(function(i){return i!==id});R.dirty=true;
    if(!R.m.length){try{var o=load();delete o[R.gid];localStorage.setItem(KEY,JSON.stringify(o))}catch(x){}R=null;setHash("#moim");}else{save(R);setHash(toHash(R));}
    draw(R?"뺐습니다. 이미 보낸 링크에는 남아 있습니다.":"");}
  function text(o){if(o.n===1)return "우리 모임의 궁합을 봅니다. 이름과 생일을 더해 주세요.";
    if(o.n===2)return R.m[0].nick+"·"+R.m[1].nick+" "+o.avg+"점. "+head(o.avg,2)+".";
    return "우리 모임 "+o.avg+"점. 제일 잘 맞는 둘은 "+R.m[o.best.a].nick+"·"+R.m[o.best.b].nick+" "+o.best.s+"점.";}
  var MSG={copied:"링크를 복사했습니다.",fail:"복사하지 못했습니다. 주소창의 주소를 복사해 주세요.","saved+copied":"그림을 저장하고 링크도 복사했습니다.",saved:"그림을 저장했습니다."};
  function url(){return SH.SITE+"moim/"+toHash(R);}
  function draw(msg){box.replaceChildren();
    pick="";
    if(!R){if(msg)box.append(el("p",{class:"by-note",role:"status"},msg));
      box.append(el("p",{class:"by-dim"},"셋부터 일곱까지. 비워 둔 칸은 건너뜁니다."),form("모임 궁합 보기"),safe());mine();return;}
    var o=read(R.m),me=R.m.filter(function(p){return p.id===R.me})[0],hint=el("p",{class:"by-dim",role:"status"}),wrap=el("div",{class:"by-wrap",hidden:true}),full=o.n>=MAX,note=msg||(R.over.length?"일곱 명이 이미 차서 "+R.over.join(", ")+"은(는) 들어가지 못했습니다.":R.dirty&&(me||R.by.length)?"바뀐 모임은 아직 이 화면에서만 보입니다.":R.dirty?"따로 받은 두 링크를 하나로 합쳤습니다.":"");
    box.append(el("div",{class:"by-top"},[o.n>1?el("p",{class:"cnt"},o.n===2?"두 사람의 궁합":NUM[o.n]+" 사람의 모임 궁합"):null,o.n>1?el("p",{class:"avg"},String(o.avg)):null,el("p",{class:"say"},o.n===1?"한 사람 더 있어야 궁합이 나옵니다":head(o.avg,o.n)),o.n>1?shape(o):null,o.n>5?el("p",{class:"cnt"},"사람을 누르면 그 사람의 점수가 모두 보입니다"):null]));
    var bn;if(note)box.append(bn=el("p",{class:"by-note",role:"status"},note));
    function pair(t,q,c){return el("div",{class:c},[el("small",{},t),el("b",{},nm(R.m[q.a])+" · "+nm(R.m[q.b])),el("em",{},String(q.s)),el("small",{},brief(R.m[q.a],R.m[q.b]))]);}
    if(o.n>2){var hb=R.m[o.hub];box.append(el("div",{class:"by-pairs"},[pair("제일 잘 맞는 둘",o.best,""),pair(lowT(o.worst.s),o.worst,o.worst.s<60?"bad":"mid"),el("div",{},[el("small",{},"모임을 이어 주는 사람"),el("b",{},nm(hb)),el("em",{},String(Math.round(o.each[o.hub]))),el("small",{},"모두와의 평균이 가장 높다")])]),
      el("div",{class:"by-five"},EL.map(function(e,i){return el("div",{class:o.five[i]?"":"z"},[el("b",{style:"color:"+J.EHEX[i]},String(o.five[i])),e])})),el("p",{class:"by-dim",style:"font-size:14px"},o.say));}
    else if(o.n===2)box.append(el("p",{class:"by-dim",style:"font-size:14px"},brief(R.m[0],R.m[1])||"특별한 합도 충도 없다"));
    var share=el("button",{type:"button",class:me||full||R.by.length?"on":"",on:function(){ev("moim-share");hint.textContent="";SH.link("모임 궁합",text(o),url()).then(function(x){if(x==="cancel")return;if(x!=="fail"){R.dirty=false;save(R);if(bn&&!msg)bn.remove();}hint.textContent=MSG[x]||"";});}},"공유"),
      jf=null,jb=full?null:el("button",{type:"button",class:me||R.by.length?"":"on",on:function(){jb.hidden=true;jf.hidden=false;jf.focusFirst();}},me?"사람 더하기":"나도 넣기");
    if(jb){jf=form("더하기");jf.hidden=true;}
    box.append(el("div",{class:"by-act"},[jb,share]));if(jf)box.append(jf);box.append(hint);
    box.append(el("ul",{class:"by-list"},R.m.map(function(p,i){var ol=null,li,b=el("button",{type:"button","aria-expanded":"false",on:function(){if(o.n<2&&R.by.indexOf(p.id)<0)return;var op=b.getAttribute("aria-expanded")==="true";b.setAttribute("aria-expanded",String(!op));
        if(op){ol.remove();return;}ol=el("ol",{},R.m.filter(function(q){return q!==p}).map(function(q){return {q:q,s:score(p,q)}}).sort(function(x,y){return y.s-x.s}).map(function(z){return el("li",{},[el("span",{},nm(z.q)),el("b",{},String(z.s)),el("small",{},why(p,z.q).map(function(w){return w[0]+" "+sg(w[1])+" — "+w[2]}).join(" / ")||"특별한 합도 충도 없다")])}));if(R.by.indexOf(p.id)>=0)ol.append(el("li",{},el("button",{type:"button",class:"lnk",on:function(){drop(p.id)}},"이 사람 빼기")));li.append(ol);}},
        [el("i",{style:"background:"+J.EHEX[p.dom]}),el("b",{},p.nick+(p.id===R.me?" (나)":"")),el("small",{},J.STEMK[p.ds]+J.BRK[p.db]+" 일주 · "+J.G[p.dom].name),el("span",{},J.DM[p.ds][0]+(o.n>2?" · 모두와의 평균 "+Math.round(o.each[i]):""))]);
      return li=el("li",{},b);})));
    box.append(safe(),el("div",{class:"by-act"},[el("button",{type:"button",class:"lnk",on:function(){var c=card(o),n="DIPPERS-moim.png";if(window.claude&&claude.use){J.saveViaClaude(this,c,n,hint,wrap);return;}SH.image(c.blob,n,text(o),url()).then(function(x){hint.textContent=MSG[x]||"";});}},"그림으로 저장"),
      me?el("button",{type:"button",class:"lnk",on:function(){drop(R.me)}},"나 빼기"):null,el("button",{type:"button",class:"lnk",on:function(){R=null;setHash("#moim");draw();root.scrollIntoView({block:"start"});}},"새 모임")]),wrap);more();}
  function safe(){return el("div",{},[el("details",{class:"by-how"},[el("summary",{},"점수는 어떻게 나오나요?"),
      el("p",{},"이름은 셈에 쓰지 않습니다. 생년월일을 만세력으로 풀어, 태어난 날의 두 글자(일주)를 서로 견줍니다. 62점에서 시작해 아래를 더하고 뺍니다."),
      el("ul",{},["일간의 합(갑기·을경·병신·정임·무계) +14, 충 −6","오행이 서로 낳으면(상생) +8, 같으면 +4, 누르면(상극) −4","일지의 육합 +10, 삼합 +8, 같은 글자 +5, 충 −9, 원진 −7, 형 −5"].map(function(t){return el("li",{},t)})),
      el("p",{},"수호신은 여덟 글자에서 가장 짙은 오행입니다. 합과 충은 명리학에서 내려오는 것이고, 몇 점씩 더하고 뺄지는 칠성록에서 정한 것입니다. 「나의 가호」의 궁합은 여덟 글자의 오행까지 견주어서 점수가 다를 수 있습니다.")]),
    el("p",{class:"by-dim"},"링크에는 이름과 일주, 수호신만 담깁니다. 생년월일시는 이 기기에서 셈하고 버립니다.")]);}
  function mine(){var o=load(),k=Object.keys(o).filter(function(g){return fromHash(o[g].h||"")}).sort(function(a,b){return o[b].t-o[a].t}).slice(0,3);
    if(k.length)box.append(el("div",{class:"by-act"},k.map(function(g){var r=fromHash(o[g].h);return el("button",{type:"button",class:"lnk",on:function(){R=merge(r);R.dirty=!!o[g].dirty;setHash(toHash(R));draw();}},r.m.map(function(p){return p.nick}).slice(0,3).join("·")+(r.m.length>3?" 외 "+(r.m.length-3):"")+"의 모임 ›");})));more();}
  function more(){var app=document.getElementById("s-works");box.append(el("p",{class:"sj-more"},app?el("button",{type:"button","data-go":"s-works","data-pane":"p-peek7"},"이 수호신들이 나오는 이야기 ›"):el("a",{href:"#works"},"이 수호신들이 나오는 이야기 ›")));}

  /* 그림 카드 1080×1350 */
  function card(o){var W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;var x=cv.getContext("2d"),ui="'IBM Plex Sans KR',sans-serif",ser="'Song Myung','Noto Serif KR',serif",gold="#E2C27A",ink="#EDE4CC",mut="#ABA28C",red="#E0634C",BG="#0E1220",n=o.n,m=R.m;
    function T(t,px,py,f,c,al,mw){x.font=f;x.fillStyle=c;x.textAlign=al||"center";if(mw)x.fillText(t,px,py,mw);else x.fillText(t,px,py);}
    function O(t,px,py,f,c,al){x.font=f;x.textAlign=al||"center";x.lineWidth=14;x.lineJoin="round";x.strokeStyle=BG;x.strokeText(t,px,py);x.fillStyle=c;x.fillText(t,px,py);}
    x.fillStyle=BG;x.fillRect(0,0,W,H);T("칠성록 · 모임 궁합",W/2,84,"500 28px "+ui,mut);
    if(n>1){T(String(o.avg),W/2,206,"400 112px "+ser,gold);T(head(o.avg,n),W/2,268,"400 42px "+ser,ink);}
    var V=spot(n,W/2,n===2?620:n===3?700:650,n===3?285:n===4?300:n===2?300:255);
    o.P.slice().sort(function(a,b){return (a===o.best||a===o.worst)-(b===o.best||b===o.worst)}).forEach(function(p){var hi=n>2&&p===o.best,lo=n>2&&p===o.worst&&p.s<60;x.globalAlpha=hi||lo?1:rim(n,p)?.7:.35;x.strokeStyle=hi?gold:lo?red:mut;x.lineWidth=hi||lo?7:3;x.beginPath();x.moveTo(V[p.a][0],V[p.a][1]);x.lineTo(V[p.b][0],V[p.b][1]);x.stroke();});x.globalAlpha=1;
    o.P.forEach(function(p){if(!shown(o,p,-1))return;var q=mid(n,p,V);O(String(p.s),q[0],q[1]+13,"600 38px "+ui,n>2&&p===o.best?gold:n>2&&p===o.worst&&p.s<60?red:ink);});
    V.forEach(function(v,i){x.fillStyle=J.EHEX[m[i].dom];x.beginPath();x.arc(v[0],v[1],22,0,6.3);x.fill();var side=n>4&&Math.abs(v[2])>.35,up=v[3]<-.3,dn=v[3]>.3||n<3;O(m[i].nick,v[0]+(side?v[2]*34:0),v[1]+(up?-40:dn?68:13),"600 36px "+ui,ink,side?(v[2]>0?"left":"right"):"center");});
    var y=1086;if(n>2)[["제일 잘 맞는 둘",o.best,gold],[lowT(o.worst.s),o.worst,o.worst.s<60?red:ink]].forEach(function(q){T(q[0],90,y,"400 28px "+ui,mut,"left");T(m[q[1].a].nick+" · "+m[q[1].b].nick,380,y,"600 34px "+ui,ink,"left",480);T(String(q[1].s),W-90,y,"400 48px "+ser,q[2],"right");T(brief(m[q[1].a],m[q[1].b]),380,y+38,"400 25px "+ui,mut,"left",560);y+=98;});
    else if(n===2)T(brief(m[0],m[1]),W/2,900,"400 32px "+ui,mut,"center",900);
    T("juharok.github.io/dippers/moim",W/2,1312,"400 25px "+ui,mut);return J.toCard(cv);}

  /* ── 열기 ── */
  function show(){if(window.DMoimOpen)window.DMoimOpen();else{var s=document.getElementById("moim");setTimeout(function(){s.scrollIntoView()},300);}}
  function route(){var h=location.hash;if(!/^#moim/.test(h))return false;if(h.length>7){var r=fromHash(h);if(!r){R=null;setHash("#moim");draw("링크가 잘려서 모임을 읽지 못했습니다. 받은 링크를 다시 눌러 주세요.");}else{R=merge(r);save(R);if(R.dirty)setHash(toHash(R));draw();ev("moim-open");}}else draw();show();return true;}
  document.addEventListener("click",function(e){if(!(e.target.closest&&e.target.closest("[data-moim]")))return;R=null;draw();show();setHash("#moim");});
  window.addEventListener("hashchange",function(){if(location.hash.length>7)route();});
  var sec=document.getElementById("moim");if(sec&&window.IntersectionObserver)new IntersectionObserver(function(en){document.body.classList.toggle("by-in",en[0].isIntersecting);},{rootMargin:"-40% 0px -40% 0px"}).observe(sec);
  if(!route())draw();
  window.DMoim={read:read,score:score,why:why,toHash:toHash,fromHash:fromHash,clean:clean};
})();
