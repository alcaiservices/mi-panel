(function(){
var $=function(i){return document.getElementById(i);},MN=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
var IC={'Supermercado':'🛒','Restaurantes y bares':'🍽️','Transporte y vehículo':'🚗','Vivienda':'🏠','Suministros':'💡','Salud':'🩺','Ropa y cuidado personal':'👕','Tecnología y hogar':'🖥️','Ocio y entradas':'🎟️','Suscripciones y formación':'🎓','Gym':'🏋️','Regalos':'🎁','Lego y coleccionismo':'🧱','Viajes':'✈️','IRPF e impuestos':'🏛️','Otros':'📦','Sueldo':'💼','Otros ingresos':'➕'};
var M=[],L=[],F=[],nom='',hoy=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid'}).format(new Date()),cur=hoy.slice(0,7),fil='',busca='',todos=false,ed=null,tipo='Gasto';
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});}
function eur(n){return (n<0?'−':'')+Math.abs(n).toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' €';}
function gr(n){var p=eur(n).split(',');return p[0]+'<small>,'+p[1]+'</small>';}
function cap(s){return s[0].toUpperCase()+s.slice(1);}
function pn(k){return k.length===4?'Año '+k:cap(MN[+k.slice(5)-1])+' '+k.slice(0,4);}
function fe(f){return f.slice(8,10)+'/'+f.slice(5,7)+'/'+f.slice(0,4);}
function num(v){var s=String(v).replace(/[€\s]/g,'');if(s.indexOf(',')>=0)s=s.replace(/\./g,'').replace(',','.');return /^\d+(\.\d{1,2})?$/.test(s)?+s:NaN;}
function suma(per,tope){var r={i:0,g:0,c:{},f:[]};M.forEach(function(m){if(m.fecha.slice(0,per.length)!==per||(tope&&m.fecha.slice(8)>tope))return;r.f.push(m);if(m.tipo==='Ingreso')r.i+=m.importe;else{r.g+=m.importe;r.c[m.categoria]=(r.c[m.categoria]||0)+m.importe;}});return r;}
function antes(k){if(k.length===4)return String(k-1);var a=+k.slice(0,4),m=+k.slice(5)-1;if(!m){a--;m=12;}return a+'-'+('0'+m).slice(-2);}
function compara(){var enc=cur===hoy.slice(0,7),p=antes(cur);if(cur.length===4)return null;var s=suma(p,enc?hoy.slice(8):null);return s.f.length?{s:s,t:enc?'vs '+(+hoy.slice(8))+' de '+MN[+p.slice(5)-1]:'vs '+MN[+p.slice(5)-1]}:null;}
function dif(a,b,t,cl){var d=a-b;if(Math.abs(d)<.5)return '<span class="'+cl+'">Igual '+t+'</span>';return '<span class="'+cl+(cl==='pill'?'':d>0?' up':' dn')+'">'+(d>0?'▲ ':'▼ ')+eur(Math.abs(d))+' '+t+'</span>';}
function meses(){var o={};M.forEach(function(m){o[m.fecha.slice(0,7)]=1;});o[hoy.slice(0,7)]=1;return Object.keys(o).sort();}
function grafico(){var y=cur.slice(0,4),d=[],mx=1,s='';for(var j=1;j<=12;j++){var k=y+'-'+('0'+j).slice(-2),x=suma(k);d.push({k:k,i:x.i,g:x.g});mx=Math.max(mx,x.i,x.g);}
 d.forEach(function(o,j){var x=j*30+15,on=o.k===cur,hi=o.i/mx*120,hg=o.g/mx*120;s+='<g data-k="'+o.k+'" role="button" tabindex="0" aria-label="'+pn(o.k)+': ingresos '+eur(o.i)+', gastos '+eur(o.g)+'"><rect x="'+(x-14)+'" y="0" width="28" height="146" rx="8" fill="#fff" fill-opacity="'+(on?.16:0)+'"/><rect x="'+(x-9)+'" y="'+(126-hi)+'" width="8" height="'+hi+'" rx="2.5" fill="#8fb0ff"/><rect x="'+(x+1)+'" y="'+(126-hg)+'" width="8" height="'+hg+'" rx="2.5" fill="#fff"/><text x="'+x+'" y="141" text-anchor="middle" font-size="10" fill="#fff" fill-opacity="'+(on?1:.75)+'">'+cap(MN[j].slice(0,3))+'</text></g>';});
 return '<svg viewBox="0 0 360 148">'+s+'</svg>';}
function lista(c){var q=busca.toLowerCase(),l=c.f.filter(function(m){return (!fil||(m.categoria===fil&&m.tipo==='Gasto'))&&(!q||(m.descripcion+' '+m.categoria).toLowerCase().indexOf(q)>=0);}).sort(function(a,b){return a.fecha<b.fecha?1:a.fecha>b.fecha?-1:b.id-a.id;}),v=todos||q||fil?l:l.slice(0,12);
 return (l.length?'':'<p class="mut">No hay movimientos aquí.</p>')+v.map(function(m){var g=m.tipo==='Gasto';return '<button class="mv" data-m="'+m.id+'"><i aria-hidden="true">'+(IC[m.categoria]||'📦')+'</i><div><div class="a">'+esc(m.descripcion)+'</div><div class="mut">'+(+m.fecha.slice(8))+' '+MN[+m.fecha.slice(5,7)-1].slice(0,3)+(fil?'':' · '+esc(m.categoria))+'</div></div><span class="c'+(g?'':' dn')+'">'+(g?'−':'+')+eur(m.importe)+'</span></button>';}).join('')+(v.length<l.length?'<button class="lk" id="vt">Ver los '+l.length+' movimientos</button>':'');}
function pinta(){
 var y=cur.length===4,c=suma(cur),p=compara(),ah=c.i-c.g,nm=y?meses().filter(function(k){return k.slice(0,4)===cur;}).length:1,tl=0,ks=meses(),lm={};
 L.forEach(function(x){lm[x.categoria]=x.limite*nm;tl+=x.limite*nm;});
 var pct=tl?Math.round(100*c.g/tl):0,ops='';ks.slice().reverse().forEach(function(k,i,a){var yy=k.slice(0,4);if(!i||a[i-1].slice(0,4)!==yy)ops+='<option value="'+yy+'"'+(cur===yy?' selected':'')+'>Todo '+yy+'</option>';ops+='<option value="'+k+'"'+(cur===k?' selected':'')+'>'+pn(k)+'</option>';});
 var i=ks.indexOf(cur),ns=L.map(function(x){return x.categoria;});Object.keys(c.c).forEach(function(k){if(ns.indexOf(k)<0)ns.push(k);});
 var nf=c.f.filter(function(m){return m.categoria===fil&&m.tipo==='Gasto';}).length;ns=ns.filter(function(n){return c.c[n];}).sort(function(a,b){return c.c[b]-c.c[a];});
 var h='<div class="top"><a class="ic" href="index.html" aria-label="Inicio">‹</a><span class="sp"></span><button class="btn" id="bi">Crear informe</button><button class="ic" id="ba" aria-label="Ajustes">⚙︎</button></div>'+
 '<div class="hd"><h1>Hola, '+esc(nom)+'</h1><div class="per"><button class="ic" id="pa" aria-label="Mes anterior"'+(y||i<1?' disabled style="opacity:.35"':'')+'>‹</button><select id="ps" aria-label="Periodo">'+ops+'</select><button class="ic" id="pp" aria-label="Mes siguiente"'+(y||i>=ks.length-1?' disabled style="opacity:.35"':'')+'>›</button></div></div>'+
 '<div class="g1"><div class="hero g1"><section class="card blue"><h2>Gastado</h2><div class="big">'+gr(c.g)+'</div>'+(p?dif(c.g,p.s.g,p.t,'pill'):'')+(tl?'<div class="bar"><i style="width:'+Math.min(100,pct)+'%"></i></div><p class="mut" style="margin:8px 0 0">'+pct+'% de tu límite de '+eur(tl)+'</p>':'')+
 '<div class="tw"><div><span class="mut">Ingresos</span><b>'+eur(c.i)+'</b></div><div><span class="mut">Ahorro</span><b>'+eur(ah)+'</b><span class="mut">'+(c.i>0?Math.round(100*ah/c.i)+'% de lo ingresado':'')+'</span></div></div></section>'+
 '<section class="card blue"><div class="rowt"><h2>'+cur.slice(0,4)+'</h2><span class="mut"><span style="color:#8fb0ff">■</span> Ingresos &nbsp;<span style="color:#fff">■</span> Gastos</span></div>'+grafico()+'</section></div>'+
 '<div class="mid g1"><section><div class="rowt"><h2>En qué gastas</h2>'+(fil?'<button class="lk" id="qf">Ver todas</button>':'')+'</div><div class="cats'+(fil?' una':'')+'">'+((fil?[fil]:ns).map(function(n){var g=c.c[n]||0,l=lm[n]||0,o=l&&g>l;return '<button class="card cat'+(fil===n?' on':'')+'" data-c="'+esc(n)+'" aria-pressed="'+(fil===n)+'"><span class="n"><span>'+esc(n)+'</span><span aria-hidden="true">'+(IC[n]||'📦')+'</span></span><div class="num">'+gr(g)+'</div><div class="x">'+(p?dif(g,p.s.c[n]||0,'','x'):'&nbsp;')+'</div>'+(l?'<div class="bar"><i style="width:'+Math.min(100,100*g/l)+'%'+(o?';background:var(--bad)':'')+'"></i></div><div class="x mut" style="margin-top:5px">'+(o?'Te pasas '+eur(g-l):'Quedan '+eur(l-g))+'</div>':'')+'</button>';}).join('')||'<p class="mut">Sin gastos en este periodo.</p>')+'</div></section>'+
 '<section class="card"><div class="rowt"><h2>'+(fil?(nf===1?'1 gasto':nf+' gastos'):'Movimientos')+'</h2></div>'+(fil?'':'<input class="in" id="bu" type="search" placeholder="Buscar" aria-label="Buscar movimientos" value="'+esc(busca)+'" style="margin-bottom:8px">')+'<div id="li">'+lista(c)+'</div></section></div></div>';
 $('pan').innerHTML=h;$('fab').hidden=false;
}
$('pan').addEventListener('click',function(e){var t=e.target.closest('button,g');if(!t)return;var ks=meses(),i=ks.indexOf(cur);
 if(t.dataset.k)ir(t.dataset.k);else if(t.dataset.c!==undefined)filtra(fil===t.dataset.c?'':t.dataset.c);
 else if(t.dataset.m)abre(M.find(function(m){return m.id===+t.dataset.m;}));
 else if(t.id==='pa')ir(ks[i-1]);else if(t.id==='pp')ir(ks[i+1]);else if(t.id==='qf')filtra('');else if(t.id==='vt'){todos=true;$('li').innerHTML=lista(suma(cur));}
 else if(t.id==='bi')informe();else if(t.id==='ba')ajustes();});
$('pan').addEventListener('keydown',function(e){var g=e.target.closest('g');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();ir(g.dataset.k);}});
$('pan').addEventListener('change',function(e){if(e.target.id==='ps')ir(e.target.value);});
$('pan').addEventListener('input',function(e){if(e.target.id==='bu'){busca=e.target.value;$('li').innerHTML=lista(suma(cur));}});
// al marcar una categoría queda sola, con sus gastos debajo
function filtra(n){var a=n||fil;fil=n;busca='';todos=false;pinta();var m=document.querySelector('.mid'),b=[].find.call(document.querySelectorAll('[data-c]'),function(x){return x.dataset.c===a;});if(b)b.focus({preventScroll:true});if(n||m.getBoundingClientRect().top<0)m.scrollIntoView({block:'start'});}
function ir(k){cur=k;fil='';busca='';todos=false;pinta();}
// --- alta, edición y borrado
function cats(v){var l=tipo==='Gasto'?L.map(function(x){return x.categoria;}):['Sueldo','Otros ingresos'];if(v&&l.indexOf(v)<0)l.push(v);$('fc').innerHTML=(ed?'':'<option value="">Automática</option>')+l.map(function(n){return '<option'+(n===v?' selected':'')+'>'+esc(n)+'</option>';}).join('');regla();}
function regla(){var on=tipo==='Gasto'&&$('fc').value&&(!ed||$('fc').value!==ed.categoria);$('lr').hidden=!on;$('lr').style.display=on?'':'none';if(!on)$('fr').checked=false;}
function pon(t,v){tipo=t;$('tg').setAttribute('aria-selected',t==='Gasto');$('tn').setAttribute('aria-selected',t!=='Gasto');cats(v);}
function abre(m){ed=m||null;$('dt').textContent=m?'Editar movimiento':'Nuevo movimiento';$('fi').value=m?m.importe.toFixed(2).replace('.',','):'';$('ff').value=m?m.fecha:hoy;$('fd').value=m?m.descripcion:'';$('fe').textContent='';$('fr').checked=false;$('fx').style.display=m?'':'none';pon(m?m.tipo:'Gasto',m&&m.categoria);$('dm').showModal();if(!m)$('fi').focus();}
$('fab').onclick=function(){abre();};$('tg').onclick=function(){pon('Gasto');};$('tn').onclick=function(){pon('Ingreso');};$('fc').onchange=regla;$('fn').onclick=function(){$('dm').close();};$('fm').onsubmit=function(e){e.preventDefault();$('fg').click();};
function norma(r){return {id:r.id,fecha:r.fecha,tipo:r.tipo,importe:+r.importe,descripcion:r.descripcion,categoria:r.categoria};}
function falla(e,c){if(e.st===401){location.replace('index.html?entrar');return;}$(c).textContent=SB.dime(e);}
$('fg').onclick=async function(){var v=num($('fi').value),d=$('fd').value.trim(),b=this;if(!(v>0)){$('fe').textContent='Pon un importe, por ejemplo 12,50.';return;}if(!$('ff').value){$('fe').textContent='Pon la fecha.';return;}
 b.disabled=true;$('fe').textContent='';var o={fecha:$('ff').value,tipo:tipo,importe:v,descripcion:d||(tipo==='Gasto'?'Gasto manual':'Ingreso manual'),categoria:$('fc').value},q='select=id,fecha,tipo,importe,descripcion,categoria',R={Prefer:'return=representation'};
 try{var r=await SB.datos(ed?'PATCH':'POST','movimientos?'+(ed?'id=eq.'+ed.id+'&':'')+q,o,R);if(!r||!r.length)throw new Error('vacio');var n=norma(r[0]);M=M.filter(function(m){return m.id!==n.id;});M.push(n);
  if($('fr').checked&&d.length>1)await SB.datos('POST','reglas',{patron:d,categoria:o.categoria});$('dm').close();pinta();}catch(e){falla(e,'fe');}b.disabled=false;};
$('fx').onclick=function(){$('cd').textContent=ed.descripcion+' · '+eur(ed.importe);$('ce').textContent='';$('dc').showModal();};$('cn').onclick=function(){$('dc').close();};
$('cs').onclick=async function(){this.disabled=true;try{await SB.datos('DELETE','movimientos?id=eq.'+ed.id);M=M.filter(function(m){return m.id!==ed.id;});$('dc').close();$('dm').close();pinta();}catch(e){falla(e,'ce');}this.disabled=false;};
// --- ajustes
function ajustes(){$('ae').textContent='';$('ab').innerHTML='<p class="mut">Límite de gasto al mes</p>'+L.map(function(x,i){return '<div class="aj"><label for="l'+i+'">'+esc(x.categoria)+'</label><input class="in" id="l'+i+'" inputmode="decimal" value="'+String(x.limite).replace('.',',')+'"></div>';}).join('')+'<p class="mut" style="margin-top:18px">Se añaden solos cada mes (0 para pausarlos)</p>'+F.map(function(x,i){return '<div class="aj"><label for="x'+i+'">'+esc(x.concepto)+' · día '+x.dia+'</label><input class="in" id="x'+i+'" inputmode="decimal" value="'+(x.activo?x.importe.toFixed(2).replace('.',','):'0')+'"></div>';}).join('');$('da').showModal();}
$('an').onclick=function(){$('da').close();};
$('ag').onclick=async function(){var b=this,cl=[],cf=[],mal=false;L.forEach(function(x,i){var v=num($('l'+i).value);if(!(v>=0))mal=true;else if(v!==x.limite)cl.push([x,v]);});F.forEach(function(x,i){var v=num($('x'+i).value);if(!(v>=0))mal=true;else if(v!==(x.activo?x.importe:0))cf.push([x,v]);});
 if(mal){$('ae').textContent='Revisa los importes: solo números, por ejemplo 150 o 12,50.';return;}b.disabled=true;
 try{for(var a of cl){await SB.datos('PATCH','limites?categoria=eq.'+encodeURIComponent(a[0].categoria),{limite:a[1]});a[0].limite=a[1];}
  for(var f of cf){var o=f[1]?{importe:f[1],activo:true}:{activo:false};await SB.datos('PATCH','fijos?id=eq.'+f[0].id,o);Object.assign(f[0],o);}$('da').close();pinta();}catch(e){falla(e,'ae');}b.disabled=false;};
// --- informe
function informe(){var c=suma(cur),y=cur.length===4,ah=c.i-c.g,lm={},nm=y?meses().filter(function(k){return k.slice(0,4)===cur;}).length:1;L.forEach(function(x){lm[x.categoria]=x.limite*nm;});
 var cs=Object.keys(c.c).sort(function(a,b){return c.c[b]-c.c[a];}),t=function(h,f){return '<table><thead><tr>'+h.map(function(x,i){return '<th scope="col"'+(x[1]?' class="r"':'')+'>'+x[0]+'</th>';}).join('')+'</tr></thead><tbody>'+f.map(function(r){return '<tr>'+r.map(function(v,i){return '<td'+(h[i][1]?' class="r"':'')+'>'+v+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table>';};
 var h='<div class="top no"><button class="ic" id="iv" aria-label="Volver">‹</button><span class="sp"></span><button class="btn p" id="ip">Guardar PDF</button></div><article class="inf"><h1>Informe de '+(y?cur:pn(cur).toLowerCase())+'</h1><p class="mut">'+esc(nom)+' · Creado el '+fe(hoy)+(cur===hoy.slice(0,cur.length)?' · Periodo sin cerrar':'')+'</p><div class="k"><div><span class="mut">Ingresos</span><b>'+eur(c.i)+'</b></div><div><span class="mut">Gastos</span><b>'+eur(c.g)+'</b></div><div><span class="mut">Ahorro</span><b>'+eur(ah)+'</b></div><div><span class="mut">Ahorro sobre ingresos</span><b>'+(c.i>0?Math.round(100*ah/c.i)+' %':'—')+'</b></div></div>';
 h+='<h2>Gastos por categoría</h2>'+t([['Categoría'],['Gastado',1],['% del gasto',1],['Límite',1],['Diferencia',1]],cs.map(function(n){var l=lm[n]||0;return [esc(n),eur(c.c[n]),Math.round(100*c.c[n]/c.g)+' %',l?eur(l):'—',l?eur(l-c.c[n]):'—'];}));
 if(y)h+='<h2>Mes a mes</h2>'+t([['Mes'],['Ingresos',1],['Gastos',1],['Ahorro',1]],meses().filter(function(k){return k.slice(0,4)===cur;}).map(function(k){var s=suma(k);return [cap(MN[+k.slice(5)-1]),eur(s.i),eur(s.g),eur(s.i-s.g)];}));
 var g=c.f.filter(function(m){return m.tipo==='Gasto';}).sort(function(a,b){return b.importe-a.importe;}).slice(0,10),fila=function(m){return [fe(m.fecha),esc(m.descripcion),esc(m.categoria),(m.tipo==='Gasto'?'−':'+')+eur(m.importe)];},H=[['Fecha'],['Concepto'],['Categoría'],['Importe',1]];
 h+='<h2>Los gastos más altos</h2>'+t(H,g.map(fila));if(!y)h+='<h2>Todos los movimientos</h2>'+t(H,c.f.slice().sort(function(a,b){return a.fecha<b.fecha?-1:a.fecha>b.fecha?1:a.id-b.id;}).map(fila));
 $('inf').innerHTML=h+'</article>';document.body.className='i';document.title='Informe '+cur;scrollTo(0,0);}
$('inf').addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;if(t.id==='iv'){document.body.className='';document.title='Presupuesto';$('inf').innerHTML='';}else print();});
// --- carga
async function todo(){var r=[],n;do{n=await SB.datos('GET','movimientos?select=id,fecha,tipo,importe,descripcion,categoria&order=id&limit=1000&offset='+r.length);r=r.concat(n);}while(n.length===1000);return r;}
async function carga(){if(!SB.hay()){location.replace('index.html?entrar');return;}
 try{await SB.datos('POST','rpc/poner_fijos',{});var r=await Promise.all([todo(),SB.datos('GET','limites?select=categoria,limite&order=orden,categoria'),SB.datos('GET','fijos?select=id,concepto,tipo,importe,dia,categoria,activo&order=dia,id'),SB.datos('GET','accesos?select=nombre')]);
  M=r[0].map(norma);L=r[1].map(function(x){return {categoria:x.categoria,limite:+x.limite};});F=r[2].map(function(x){x.importe=+x.importe;return x;});nom=r[3].length?r[3][0].nombre:'';
  hoy=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid'}).format(new Date());pinta();}
 catch(e){if(e.st===401){location.replace('index.html?entrar');return;}if(!M.length){$('pan').innerHTML='<p>'+esc(SB.dime(e))+'</p><button class="btn p" id="rt">Reintentar</button>';$('rt').onclick=function(){location.reload();};}}}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&M.length&&!document.querySelector('dialog[open]')&&!document.body.className&&!busca)carga();});
carga();
})();
