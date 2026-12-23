/* ===== Códigos de barras decorativos ===== */
function rnd(seed){return function(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};}
document.querySelectorAll('svg.bc').forEach(function(svg){
  var r=rnd(+svg.dataset.seed||7), w=360, h=40, x=0, d='';
  while(x<w-6){var bw=[2,2,3,4,6][Math.floor(r()*5)], gap=[2,3,4][Math.floor(r()*3)]; if(x+bw>w)break; d+='M'+x+' 0h'+bw+'v'+h+'h-'+bw+'z'; x+=bw+gap;}
  svg.setAttribute('viewBox','0 0 '+w+' '+h); svg.setAttribute('preserveAspectRatio','none');
  svg.innerHTML='<path d="'+d+'" fill="currentColor"/>';
});

/* ===== Vídeo: pega aquí el enlace de YouTube (o pon el ID en data-youtube del HTML) ===== */
var YOUTUBE = 'https://youtu.be/91VL6n9CPl4';
(function(){
  var box=document.getElementById('videoBox'); if(!box)return;
  var src=YOUTUBE||box.dataset.youtube||'';
  var m=src.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)||src.match(/^([\w-]{11})$/);
  if(m){
    var id=m[1];
    // portada del vídeo (miniatura de YouTube) con botón de play; al pulsar se carga el reproductor
    box.innerHTML='<button class="cover" type="button" aria-label="Reproducir el videocurrículum">'+
      '<img src="https://i.ytimg.com/vi/'+id+'/maxresdefault.jpg" alt="Portada del videocurrículum de Álvaro Ramón Puerta" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg\'">'+
      '<span class="play" aria-hidden="true">▶</span></button>';
    box.querySelector('.cover').addEventListener('click',function(){
      box.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?rel=0&autoplay=1" title="Videocurrículum de Álvaro Ramón Puerta" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
    });
  } else {
    box.innerHTML='<div class="ph"><div class="play" aria-hidden="true">▶</div><p class="k">VIDEOCURRÍCULUM · EN TRÁNSITO</p></div>';
  }
})();

/* ===== Cronología (CV infográfico) ===== */
(function(){
  var el=document.getElementById('gantt'); if(!el)return;
  var NS='http://www.w3.org/2000/svg';
  var T0=2023, T1=2029;                // eje: ene 2023 → dic 2028
  var TODAY=2026+11.7/12;              // diciembre 2026
  var rows=[
    {l:'Limpieza de almacén', s:'Experiencia', seg:[[2023.42,2023.71,'done','Verano 2023','Mantenimiento, orden y limpieza del almacén.']]},
    {l:'Mozo de almacén', s:'Experiencia', seg:[[2024.42,2024.71,'done','Verano 2024','Preparación de pedidos, carga y descarga de camiones.']]},
    {l:'Repartidor', s:'Experiencia', seg:[[2025.42,2025.71,'done','Verano 2025','Reparto a clientes y trato directo con el cliente final.']]},
    {l:'Oficina · sistemas y facturación', s:'Experiencia', seg:[
      [2026.42,2026.71,'cur','Verano 2026 · actual','Implantación del TMS Nereid y digitalización del reparto: ~150 expediciones diarias.']]},
    {l:'Grado en Ingeniería y Sistemas de Datos', s:'Formación · ETSIT-UPM', seg:[
      [2024.70,2025.48,'done','1.º · 2024-25','Primer curso completado.'],
      [2025.70,2026.48,'done','2.º · 2025-26','Segundo curso completado.'],
      [2026.70,2027.48,'cur','3.º · 2026-27 · en curso','Aprendizaje automático, big data y cloud.'],
      [2027.70,2028.48,'plan','4.º · 2027-28 · previsto','Último curso y TFG.']]},
    {l:'EESTEC', s:'Comunidad internacional', seg:[[2025.0,TODAY,'cur','2025 – hoy','Eventos en Madrid, Milán, Cracovia y Suiza.']]},
    {l:'MOOC IA generativa (LLM)', s:'Formación complementaria · UPM', seg:[[2025.15,2025.35,'done','2025 · 50 h','Introducción a la IA generativa a través de los LLM.']]}
  ];
  var W=1100, LW=290, RH=46, TOP=26, H=TOP+rows.length*RH+30, PR=12;
  var x=function(t){return LW+(t-T0)/(T1-T0)*(W-LW-PR);};
  var svg=document.createElementNS(NS,'svg'); svg.setAttribute('viewBox','0 0 '+W+' '+H);
  var defs='<defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2.2" height="6" fill="#141414"/></pattern></defs>';
  var g='';
  for(var y=T0;y<=T1;y++){ g+='<line class="grid" x1="'+x(y)+'" x2="'+x(y)+'" y1="'+(TOP-6)+'" y2="'+(H-26)+'"/>'; if(y<T1) g+='<text class="axis" x="'+(x(y)+x(y+1))/2+'" y="'+(H-8)+'" text-anchor="middle">'+y+'</text>'; }
  g+='<line class="base" x1="'+LW+'" x2="'+(W-PR)+'" y1="'+(H-26)+'" y2="'+(H-26)+'"/>';
  rows.forEach(function(r,i){
    var cy=TOP+i*RH+RH/2;
    g+='<text class="lbl" x="0" y="'+(cy-3)+'">'+r.l+'</text><text class="sub" x="0" y="'+(cy+13)+'">'+r.s+'</text>';
    r.seg.forEach(function(s,j){
      var x0=x(s[0]), x1=x(s[1]), w=Math.max(x1-x0,6), fill=s[2]==='done'?'#141414':s[2]==='cur'?'#D3251C':'url(#hatch)';
      var stroke=s[2]==='plan'?' stroke="#141414" stroke-width="1.5"':'';
      g+='<g class="bar" data-i="'+i+'-'+j+'"><rect x="'+x0+'" y="'+(cy-11)+'" width="'+w+'" height="22" rx="4" fill="'+fill+'"'+stroke+'/>'+
         '<rect class="hit" x="'+(x0-6)+'" y="'+(cy-RH/2)+'" width="'+(w+12)+'" height="'+RH+'"/></g>';
    });
  });
  g+='<line class="today" x1="'+x(TODAY)+'" x2="'+x(TODAY)+'" y1="'+(TOP-14)+'" y2="'+(H-26)+'"/><text class="today-t" x="'+x(TODAY)+'" y="'+(TOP-18)+'" text-anchor="middle">HOY</text>';
  svg.innerHTML=defs+g; el.appendChild(svg);

  // tabla accesible
  var tb=document.getElementById('ganttTable');
  rows.forEach(function(r){r.seg.forEach(function(s){var tr=document.createElement('tr');tr.innerHTML='<td>'+r.l+'</td><td>'+r.s+'</td><td>'+s[3]+'</td>';tb.appendChild(tr);});});

  // tooltip
  var tip=document.getElementById('tip'), cell=el.parentNode;
  function show(e,b){
    var p=b.dataset.i.split('-'), r=rows[+p[0]], s=r.seg[+p[1]];
    tip.innerHTML='<span class="k">'+s[3]+'</span><b>'+r.l+'</b>'+s[4];
    var rect=b.querySelector('rect').getBoundingClientRect(), cr=cell.getBoundingClientRect();
    var left=rect.left+rect.width/2-cr.left; left=Math.max(140,Math.min(cr.width-140,left));
    tip.style.left=left+'px'; tip.style.top=(rect.top-cr.top-8)+'px'; tip.classList.add('show');
    svg.classList.add('dim'); b.classList.add('on');
  }
  function hide(){tip.classList.remove('show');svg.classList.remove('dim');svg.querySelectorAll('.bar.on').forEach(function(b){b.classList.remove('on');});}
  svg.querySelectorAll('.bar').forEach(function(b){
    b.addEventListener('mouseenter',function(e){show(e,b);});
    b.addEventListener('mouseleave',hide);
    b.addEventListener('click',function(e){hide();show(e,b);});
  });
  document.addEventListener('click',function(e){if(!el.contains(e.target))hide();});
})();

/* ===== Idiomas en la escala MCER ===== */
(function(){
  var el=document.getElementById('langs'); if(!el)return;
  var L=['A1','A2','B1','B2','C1','C2'];
  [{n:'Español',lv:'Nativo',i:6,note:'Lengua materna.'},{n:'Inglés',lv:'B2',i:4,note:'Acreditación oficial de la UPM. Trabajo en equipos internacionales con EESTEC.'}].forEach(function(x){
    var d=document.createElement('div'); d.className='lang-row';
    d.innerHTML='<div class="lang-hd"><b>'+x.n+'</b><span class="k">'+x.lv+'</span></div><div class="cefr" role="img" aria-label="'+x.n+': nivel '+x.lv+' en la escala A1 a C2">'+
      L.map(function(l,k){return '<span class="'+(k<x.i?'on':'')+(k===x.i-1?' last':'')+'">'+l+'</span>';}).join('')+'</div><p class="lang-note">'+x.note+'</p>';
    el.appendChild(d);
  });
})();
