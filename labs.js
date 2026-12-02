const extendedSettings = {
  4:{m:2,h:3},
  5:{m1:2,m2:3,u:4},
  6:{I:.8,tau:2},
  7:{r:4,GM:100},
  8:{m:1,k:20,A:.4},
  9:{A1:.02,A2:.01,Q:.04}
};
const extendedControls={
  4:[['m','질량','Mass',.5,6,.5,'kg'],['h','출발 높이','Initial height',1,8,.5,'m']],
  5:[['m1','움직이는 카트 질량','Incoming cart mass',1,5,.5,'kg'],['m2','정지한 카트 질량','Target cart mass',1,5,.5,'kg'],['u','초기 속력','Incoming speed',1,6,.5,'m/s']],
  6:[['I','관성모멘트','Rotational inertia',.2,2,.1,'kg·m²'],['tau','알짜토크','Net torque',-4,4,.5,'N·m']],
  7:[['r','궤도 반지름','Orbital radius',2,8,.5,'m'],['GM','GM','GM',50,200,10,'m³/s²']],
  8:[['m','질량','Mass',.5,4,.5,'kg'],['k','용수철 상수','Spring stiffness',10,60,5,'N/m'],['A','진폭','Amplitude',.1,.8,.05,'m']],
  9:[['A1','입구 단면적','Inlet area',.015,.04,.005,'m²'],['A2','출구 단면적','Outlet area',.005,.015,.0025,'m²'],['Q','부피유량','Volume flow',.01,.06,.005,'m³/s']]
};
function expandedDuration(unit,p) {
  if(unit===4)return Math.sqrt(2*p.h/9.8);
  if(unit===5||unit===6)return 4;
  if(unit===7)return 2*Math.PI*Math.sqrt(p.r**3/p.GM);
  if(unit===8)return 4*Math.PI*Math.sqrt(p.m/p.k);
  return p.A1/p.Q+p.A2/p.Q;
}
function expandedLabPage() {
  const p=extendedSettings[state.unit];lab.playing=false;lab.duration=expandedDuration(state.unit,p);lab.t=Math.min(lab.t,lab.duration);
  return '<div class="eyebrow">EXPLORE / '+tr(UNITS[state.unit-1].title)+'</div><h1>'+L('조건을 바꾸고, 관계를 확인해요.','Change the conditions. See the relationship.')+'</h1>'+unitTabs(state.unit)+
    '<div class="lab"><div class="control">'+extendedControls[state.unit].map(([key,ko,en,min,max,step,unit])=>'<div><label for="extended-'+key+'">'+L(ko,en)+' <output id="extended-'+key+'-value">'+p[key]+' '+unit+'</output></label><input type="range" id="extended-'+key+'" data-extended="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+p[key]+'"></div>').join('')+'</div><div><div id="lab-display"></div>'+
    '<div class="card row"><button id="play" class="primary">▶ '+L('재생','Play')+'</button><button id="reset-time">'+L('처음으로','Reset')+'</button><label id="time-label" for="time">t=0 s</label><input id="time" aria-label="Time" type="range" min="0" max="'+lab.duration+'" step="0.001" value="'+lab.t+'" style="width:100%"></div></div></div>';
}
function expandedLabRender() {
  const unit=state.unit,p=extendedSettings[unit],t=lab.t,T=lab.duration;
  let drawing='',graphs=[],values=[],note='';
  const axis='<path d="M40 145H650" stroke="#a7bdb2" stroke-width="2"/>';
  const rect=(x,y,w,h,color='#2d8070')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+color+'"/>';
  if(unit===4){
    const height=s=>Math.max(0,p.h-4.9*s*s),K=s=>p.m*9.8*(p.h-height(s)),U=s=>p.m*9.8*height(s);
    drawing=axis+rect(120,135-90*height(t)/p.h,35,25)+arrow(165,65,165,110,'#c17a37','mg')+
      '<text x="220" y="38">E = '+rnd(p.m*9.8*p.h)+' J</text>'+rect(250,125-80*K(t)/(p.m*9.8*p.h),70,80*K(t)/(p.m*9.8*p.h))+
      rect(380,125-80*U(t)/(p.m*9.8*p.h),70,80*U(t)/(p.m*9.8*p.h),'#9a77c7')+'<text x="270" y="145">K</text><text x="400" y="145">U</text>';
    graphs=[['K–t','J',K,'#237b68'],['U–t','J',U,'#9a77c7'],['E–t','J',()=>p.m*9.8*p.h,'#188eb2']];
    values=[['h',rnd(height(t))+' m'],['v',rnd(9.8*t)+' m/s'],['K + U',rnd(K(t)+U(t))+' J']];
    note=L('공기저항 없는 자유낙하, 물체+지구 계예요. 바닥에 닿기 직전까지 운동에너지와 위치에너지의 합이 일정해요.','Free fall without drag, using the object–Earth system. Kinetic plus potential energy stays constant until ground contact.');
  }else if(unit===5){
    const vf=p.m1*p.u/(p.m1+p.m2),moment1=s=>p.m1*(s<2?p.u:vf),moment2=s=>s<2?0:p.m2*vf;
    const totalK=s=>s<2?p.m1*p.u*p.u/2:(p.m1+p.m2)*vf*vf/2;
    const left=t<2?100+170*t:440+50*vf*(t-2),right=t<2?475:left+40;
    drawing=axis+rect(Math.min(590,left),100,40,40)+rect(Math.min(630,right),100,40,40,'#9980bf')+'<text x="80" y="45">m₁ = '+p.m1+' kg</text><text x="440" y="45">m₂ = '+p.m2+' kg</text>';
    graphs=[['p₁–t','kg·m/s',moment1,'#237b68'],['p₂–t','kg·m/s',moment2,'#9a77c7'],['K–t','J',totalK,'#188eb2']];
    values=[['p_total',rnd(moment1(t)+moment2(t))+' kg·m/s'],['v_after',rnd(vf)+' m/s'],['ΔE_internal',rnd(p.m1*p.u*p.u/2-totalK(t))+' J']];
    note=L('외부 충격량을 무시하는 완전 비탄성 충돌이에요. 2 s에 순간적으로 붙는 이상화 모델이며 그림 위치는 도식이에요. 운동량은 보존되고 운동에너지는 내부 에너지로 일부 전환돼요.','Idealized perfectly inelastic collision with negligible external impulse. Contact is instantaneous at 2 s; the apparatus is schematic. Total momentum is conserved while some kinetic energy converts internally.');
  }else if(unit===6){
    const alpha=p.tau/p.I,angle=.5*alpha*t*t,w=s=>alpha*s;
    drawing='<circle cx="250" cy="85" r="65" fill="#e0eee8" stroke="#287b68" stroke-width="3"/><line x1="250" y1="85" x2="'+(250+60*Math.cos(angle))+'" y2="'+(85-60*Math.sin(angle))+'" stroke="#188eb2" stroke-width="4"/><circle cx="250" cy="85" r="5" fill="#284a43"/><text x="390" y="80">α = '+rnd(alpha)+' rad/s²</text>';
    graphs=[['ω–t','rad/s',w,'#237b68'],['L–t','kg·m²/s',s=>p.I*w(s),'#9a77c7'],['K–t','J',s=>p.I*w(s)**2/2,'#188eb2']];
    values=[['θ',rnd(angle)+' rad'],['ω',rnd(w(t))+' rad/s'],['K',rnd(p.I*w(t)**2/2)+' J']];
    note=L('정지에서 출발하는 고정축 강체예요. 마찰 없는 축에 일정한 알짜토크가 가해지고 반시계 방향이 양이에요.','A fixed-axis rigid body starts from rest under constant net torque with no axle friction. Counterclockwise is positive.');
  }else if(unit===7){
    const omega=2*Math.PI/T,phase=omega*t,speed=Math.sqrt(p.GM/p.r),x=s=>p.r*Math.cos(omega*s),y=s=>p.r*Math.sin(omega*s);
    drawing='<ellipse cx="290" cy="90" rx="112" ry="65" fill="none" stroke="#a9beb6"/><circle cx="290" cy="90" r="18" fill="#d8a048"/><circle cx="'+(290+112*Math.cos(phase))+'" cy="'+(90-65*Math.sin(phase))+'" r="9" fill="#168ab1"/>'+arrow(290+112*Math.cos(phase),90-65*Math.sin(phase),290+75*Math.cos(phase),90-44*Math.sin(phase),'#9276b9','g');
    graphs=[['x–t','m',x,'#237b68'],['y–t','m',y,'#9a77c7'],['speed–t','m/s',()=>speed,'#188eb2']];
    values=[['r',p.r+' m'],['v',rnd(speed)+' m/s'],['T',rnd(T)+' s']];
    note=L('작은 위성의 원궤도 모델이에요. 그림은 공간을 줄인 투영 도식이며 좌표 그래프는 실제 원궤도의 x, y 성분을 표시해요.','Circular orbit of a small satellite. The apparatus is a compressed projection; the graphs show x and y components of the actual circular orbit.');
  }else if(unit===8){
    const w=Math.sqrt(p.k/p.m),x=s=>p.A*Math.cos(w*s),v=s=>-p.A*w*Math.sin(w*s),a=s=>-w*w*x(s),px=350+200*x(t);
    drawing=axis+'<path d="M50 45V145M50 107H100" fill="none" stroke="#6a8178" stroke-width="3"/><path d="'+Array.from({length:17},(_,i)=>(i?'L':'M')+(100+(px-100)*i/16)+' '+(i%2?92:122)).join(' ')+'" stroke="#9b7bc0" stroke-width="2" fill="none"/>'+rect(px,90,45,45)+arrow(px+23,65,px+23+(a(t)>0?55:-55),65,'#188eb2','a');
    graphs=[['x–t','m',x,'#237b68'],['v–t','m/s',v,'#9a77c7'],['a–t','m/s²',a,'#188eb2']];
    values=[['T',rnd(2*Math.PI/w)+' s'],['E',rnd(p.k*p.A*p.A/2)+' J'],['x',rnd(x(t))+' m']];
    note=L('마찰 없는 수평 용수철, x=0은 평형점이에요. 처음 오른쪽 끝점에서 놓아 두 주기를 재생해요.','Horizontal spring without damping, with x=0 at equilibrium. Release from the right turning point and play two cycles.');
  }else{
    const v1=p.Q/p.A1,v2=p.Q/p.A2,transition=1/v1,pos=t<transition?t*v1:1+(t-transition)*v2;
    const deltaP=500*(v2*v2-v1*v1);
    drawing='<path d="M65 40H320L370 70H640M65 145H320L370 113H640" fill="none" stroke="#188eb2" stroke-width="3"/><circle cx="'+(65+Math.min(2,pos)*280)+'" cy="93" r="8" fill="#287b68"/><text x="140" y="30">A₁</text><text x="490" y="58">A₂</text>';
    graphs=[['position–t','m',s=>s<transition?v1*s:1+v2*(s-transition),'#237b68'],['speed–t','m/s',s=>s<transition?v1:v2,'#9a77c7'],['Q–t','m³/s',()=>p.Q,'#188eb2']];
    values=[['v₁',rnd(v1)+' m/s'],['v₂',rnd(v2)+' m/s'],['P₁ − P₂',rnd(deltaP)+' Pa']];
    note=L('물의 정상·비압축성·이상적 수평 흐름이에요. 두 구간은 각각 1 m이며 접속 구간은 짧게 이상화했어요. ρ=1000 kg/m³, 같은 높이에서 베르누이 식으로 압력차를 구해요.','Steady, incompressible, ideal horizontal water flow. Each section is 1 m; the transition is idealized as short. Use ρ=1000 kg/m³ and Bernoulli at equal height for pressure difference.');
  }
  $('#lab-display').innerHTML='<div class="card"><svg viewBox="0 0 700 175" role="img" aria-label="'+esc(tr(UNITS[unit-1].title))+'">'+drawing+'</svg></div>'+readouts(values)+'<div class="graphs">'+graphs.map(([name,units,fn,color])=>chart(name,units,fn,T,t,color,'',false,true)).join('')+'</div><p class="note">'+note+'</p>';
  $('#time').max=T;$('#time').value=t;$('#time-label').textContent='t = '+t.toFixed(2)+' s';$('#play').textContent=lab.playing?L('일시정지','Pause'):L('재생','Play');
  $$('[data-graph-time]').forEach(el=>el.onclick=e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*300;lab.t=Math.max(0,Math.min(T,(x-38)/235*T));updateLab()});
}
function bindExpandedLab(){
  $$('[data-extended]').forEach(input=>input.oninput=()=>{
    const key=input.dataset.extended;extendedSettings[state.unit][key]=Number(input.value);
    const control=extendedControls[state.unit].find(c=>c[0]===key);
    $('#'+input.id+'-value').textContent=input.value+' '+control[6];
    lab.t=0;lab.playing=false;lab.duration=expandedDuration(state.unit,extendedSettings[state.unit]);updateLab();
  });
}
