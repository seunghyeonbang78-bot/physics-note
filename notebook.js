/* Compact diagrams shared by notes, investigations and the new labs. */
function modelDrawing(kind, title = '', topic = '') {
  const blue = '#1584a3', purple = '#9272b8', green = '#287564';
  const line = (x,y,X,Y,color='#677b78') => '<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+color+'" stroke-width="2"/>';
  const block = (x,y,w,h,label) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="#dcedef" stroke="'+blue+'" stroke-width="2"/><text x="'+(x+w/2)+'" y="'+(y+h/2+5)+'" text-anchor="middle">'+label+'</text>';
  const circle=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#e4efeb" stroke="'+green+'" stroke-width="2"/>';
  let art='';
  if(topic==='vertical-equilibrium'){
    art=line(106,22,233,22)+line(168,22,168,40)+'<path d="M168 40L153 48L183 59L153 70L183 81L168 91" fill="none" stroke="'+purple+'" stroke-width="3"/>'+block(145,92,46,38,'m')+arrow(201,100,201,151,blue,'mg')+'<text x="112" y="62">k</text>';
  } else if(topic==='spring-combination'){
    art=line(64,23,64,142)+block(235,70,50,60,'m');
    for(const y of [82,115])art+='<path d="M64 '+y+'L90 '+y+Array.from({length:12},(_,i)=>'L'+(90+i*12)+' '+(y+(i%2?7:-7))).join('')+'L235 '+y+'" fill="none" stroke="'+purple+'" stroke-width="2"/>';
    art+='<text x="155" y="62">k</text><text x="155" y="148">k</text>';
  } else if(topic==='cycles'){
    art=circle(105,92,52)+line(105,92,105,55)+line(105,92,136,102)+'<text x="84" y="157">t_total</text>'+line(223,22,300,22)+line(260,22,291,118)+circle(291,118,12)+'<text x="218" y="157">n cycles</text>';
  } else if(topic==='momentum'){
    art=line(35,130,315,130)+block(130,85,60,42,'m')+arrow(192,65,264,65,blue,'v');
  } else if(topic==='impulse'){
    art=line(45,138,310,138)+line(45,138,45,22)+'<path d="M65 137V63H270V137" fill="#dceff6" stroke="'+blue+'" stroke-width="2"/><text x="16" y="26">F_avg</text><text x="292" y="159">t</text><text x="149" y="160">Δt</text>';
  } else if(topic==='point-inertia'){
    art=circle(165,89,5)+line(77,89,253,89)+circle(77,89,15)+circle(253,89,15)+'<text x="110" y="72">r</text><text x="70" y="123">m</text><text x="246" y="123">m</text>';
  } else if(topic==='density'){
    art=block(47,61,57,45,'m')+line(27,112,124,112)+block(41,119,71,22,'scale')+block(223,41,65,100,'V')+'<text x="225" y="163">volume</text>';
  } else if(topic==='pressure'){
    art=line(45,132,300,132)+block(112,78,110,51,'A')+arrow(167,20,167,73,purple,'F⊥');
  } else if(['hydrostatic','absolute-pressure','buoyancy','tank-hole'].includes(topic)){
    art='<path d="M65 28V149H264V28" fill="none" stroke="'+blue+'" stroke-width="2"/><path d="M66 58H263V147H66Z" fill="#dceff6"/>';
    if(topic==='buoyancy')art+=block(139,96,49,31,'V_sub')+arrow(163,91,163,62,green,'F_b');
    else if(topic==='tank-hole')art+='<path d="M264 116Q299 115 321 155" fill="none" stroke="'+blue+'" stroke-width="4"/>'+line(224,58,224,116,purple)+'<text x="230" y="90">h</text>';
    else art+=line(286,58,286,125,purple)+'<text x="297" y="96">h</text><circle cx="165" cy="125" r="4" fill="'+purple+'"/><text x="152" y="113">P</text>'+(topic==='absolute-pressure'?'<text x="118" y="44">P_atm</text>':'');
  } else if(topic==='braking'){
    art=line(30,125,325,125)+block(142,85,48,38,'m')+arrow(139,103,76,103,purple,'f_k')+arrow(193,64,257,64,blue,'u');
  } else if(kind==='work'||kind==='wall'){
    art=line(30,125,325,125)+block(100,85,48,38,'m')+arrow(150,101,223,65,blue,'F')+line(92,147,245,147,purple)+'<text x="160" y="165">d →</text>';
    if(kind==='wall') art+=line(270,45,270,125);
  } else if(kind==='collision'||kind==='com'){
    art=line(30,127,327,127)+block(53,88,58,36,'m₁')+block(244,88,58,36,'m₂');
    art+=kind==='com'?line(80,151,270,151)+'<text x="70" y="169">x₁</text><text x="263" y="169">x₂</text>':arrow(115,70,180,70,blue,'u₁')+'<text x="242" y="65">u₂ = 0</text>';
    if(topic==='recoil')art=line(30,127,327,127)+block(100,88,58,36,'M')+circle(242,105,12)+arrow(99,68,39,68,purple,'V')+arrow(244,68,305,68,blue,'u');
  } else if(kind==='rotation'){
    art=circle(164,89,61)+circle(164,89,4)+line(164,89,225,89,purple)+arrow(225,89,225,37,blue,'F')+'<text x="190" y="110">R</text><path d="M123 62Q143 35 178 47" fill="none" stroke="'+purple+'" stroke-width="3"/><text x="100" y="48">ω</text>';
  } else if(kind==='beam'){
    art=block(42,80,270,12,'')+'<path d="M60 94L45 120H75Z M292 94L278 120H307Z" fill="#cad8d0"/>'+arrow(177,40,177,78,blue,'F')+line(59,143,294,143,purple)+'<text x="166" y="162">L</text>';
  } else if(kind==='orbit'){
    art=circle(110,92,26)+'<ellipse cx="110" cy="92" rx="112" ry="72" stroke="'+purple+'" stroke-dasharray="5 4" fill="none"/>'+circle(220,92,10)+line(110,92,209,92)+'<text x="150" y="113">r</text><text x="103" y="98">M</text><text x="233" y="98">m</text>'+arrow(220,78,220,28,blue,'v');
  } else if(kind==='spring'){
    art=line(40,37,40,136)+'<path d="M40 88H65L73 72L87 104L101 72L115 104L129 72L143 104L157 72L171 104L179 88H202" stroke="'+purple+'" stroke-width="2" fill="none"/>'+block(202,66,48,43,'m')+line(50,112,305,112)+'<text x="90" y="54">k</text>'+arrow(198,141,268,141,blue,'x');
  } else if(kind==='pendulum'){
    art=line(83,20,243,20)+line(161,20,230,130,purple)+circle(230,130,14)+'<path d="M161 20V151" stroke="#9cacaa" stroke-dasharray="4 3"/><path d="M105 131Q162 172 231 130" stroke="'+blue+'" fill="none" stroke-dasharray="5 3"/><text x="191" y="75">ℓ</text><text x="170" y="52">θ</text>';
  } else if(kind==='fluid'){
    art='<path d="M65 35V149H280V35" fill="none" stroke="#667c77" stroke-width="2"/><path d="M66 65H279V147H66Z" fill="#d2eaf2"/>'+block(137,57,64,50,'ρ_B')+line(292,65,292,127,purple)+'<text x="301" y="101">h</text><text x="92" y="132">ρ_fluid</text>';
  } else if(kind==='pipe'||kind==='hydraulic'){
    art='<path d="M30 40H110L185 70H320 M30 132H110L185 103H320" stroke="'+blue+'" stroke-width="3" fill="none"/>'+arrow(40,86,96,86,green,'v₁')+arrow(206,87,295,87,purple,'v₂')+'<text x="42" y="25">A₁</text><text x="245" y="60">A₂</text>';
    if(kind==='hydraulic')art='<path d="M70 42V136H275V42 M112 42V99H216V42" fill="none" stroke="'+blue+'" stroke-width="3"/>'+block(62,64,58,10,'')+block(208,64,75,10,'')+arrow(91,22,91,60,purple,'F₁')+arrow(245,62,245,22,green,'F₂');
  } else if(kind==='ramp'){
    art='<path d="M60 40L293 139H60Z" fill="#eef1ec" stroke="#728178" stroke-width="2"/>'+block(99,43,42,26,'m')+line(38,43,38,137,purple)+'<text x="20" y="96">h</text>';
  } else if(kind==='bars'){
    art=line(65,142,307,142)+block(83,52,44,90,'E₁')+block(174,82,44,60,'E₂')+block(264,112,30,30,'Q')+'<text x="66" y="25">Energy / J</text>';
  } else if(kind==='lift'){
    art=line(90,20,90,150)+line(250,20,250,150)+block(132,68,75,65,'m')+arrow(213,64,213,29,blue,'v')+arrow(170,60,170,23,purple,'F');
  } else if(kind==='vector'){
    art=line(45,135,299,135)+line(45,135,45,28)+arrow(46,134,235,134,blue,'v_x')+arrow(235,134,235,42,purple,'v_y')+arrow(46,134,235,42,green,'v');
  } else {
    art=line(55,143,310,143)+line(55,143,55,25)+'<path d="M55 142L165 40L281 142" fill="#d9ebee" stroke="'+blue+'" stroke-width="2"/><text x="40" y="18">F</text><text x="302" y="165">'+(kind==='pulse'?'t':'x')+'</text>';
  }
  return '<svg viewBox="0 0 350 180" role="img" aria-label="'+esc(title||kind)+'">'+art+'</svg>';
}

function notebookLearn() {
  const unit=UNITS.find(u=>u.id===state.unit),list=LESSONS.filter(l=>l.u===state.unit);
  const theme=unit.fig||({1:'work',2:'vector',3:'ramp'}[state.unit]);
  return '<div class="eyebrow">LEARN / STUDY NOTES</div><h1>'+tr(unit.title)+'</h1>'+unitTabs(state.unit)+
    '<div class="notebook-layout"><aside class="notebook-index"><b>'+L('이 유닛의 노트','In this unit')+'</b>'+list.map(l=>'<a href="#note-'+l.id+'">'+esc(tr(l.title))+'</a>').join('')+
    '<button id="notes-practice" class="primary">'+L('이 유닛 문제 풀기','Practice this unit')+' →</button><button id="notes-lab">'+L('시뮬레이션 보기','Open the lab')+'</button></aside>'+
    '<div class="notebook"><div class="notebook-cover">'+modelDrawing(theme,tr(unit.title))+'<p>'+L('노란 문장은 핵심 조건, 초록 줄은 공식이에요. 각 예제에서 식이 어떻게 쓰이는지 확인하세요.','Yellow marks essential conditions; green lines collect equations. Follow each short example to see the model in use.')+'</p></div>'+
    list.map((l,i)=>'<section class="note-entry" id="note-'+l.id+'"><h2>'+esc(tr(l.title))+'</h2><p>'+formatNoteText(tr(l.body))+'</p>'+renderLessonEquation(l)+'<p class="note-key"><mark>'+formatNoteText(tr(l.note))+'</mark></p><p class="note-example"><b>'+L('예제','Example')+'</b> · '+formatNoteText(tr(l.example))+'</p>'+
      (l.img&&i%3===0?'<img loading="lazy" src="images/diagram-'+l.img+'.png" alt="'+esc(tr(l.title))+'">':'')+
      '<label class="note-check"><input type="checkbox" data-note-done="'+l.id+'" '+(state.done[l.id]?'checked':'')+'> '+L('설명할 수 있어요','I can explain this')+'</label></section>').join('')+
    '<details class="source-note"><summary>'+L('교재와 연결','Connections to your books')+'</summary><p>'+esc(BOOK_REFERENCES.theory)+' · '+L('교재 표시 쪽 ','printed pages ')+BOOK_REFERENCES.pages[state.unit-1]+'.</p><p>'+esc(BOOK_REFERENCES.workbook)+' · '+L('관련 단원의 그래프·비교·실험·유도 유형을 반영했어요.','The related chapters informed the graph, comparison, experimental and derivation tasks.')+'</p></details></div></div>';
}
function bindNotebook() {
  const practice=$('#notes-practice');
  if(practice)practice.onclick=()=>{state.pulleyOnly=false;state.search='';state.focusSkill='';nav('practice')};
  if($('#notes-lab'))$('#notes-lab').onclick=()=>nav('lab');
  $$('[data-note-done]').forEach(input=>input.onchange=()=>{state.done[input.dataset.noteDone]=input.checked;save()});
  $$('[data-unit-select]').forEach(input=>input.onchange=()=>{state.unit=Number(input.value);state.index=0;lab.t=0;render()});
}
