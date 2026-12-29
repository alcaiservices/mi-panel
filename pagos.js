(function(){
// Atajo para iOS 27 (lleva la automatización dentro) y para iOS 26 o anterior (la automatización se crea a mano)
var ENL={n:'https://www.icloud.com/shortcuts/cea517311cfb4ee9ac4fa587d0290e89',v:'https://www.icloud.com/shortcuts/726936c598504dc5845d609e2410ddeb'};
var $=function(i){return document.getElementById(i);},E={hay:false},clave='',reloj=0,ver='',n=0,repaso=false,primera=true;
if(!SB.hay()){location.replace('index.html?entrar');return;}
var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);$('no').hidden=ios;
function guarda(k,v){try{localStorage.setItem(k,v);}catch(e){}}function saca(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}}
function falla(e){if(e.st===401){location.replace('index.html?entrar');return;}$($('tu').open?'te':'er').textContent=SB.dime(e);}
function cuando(t){return new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}).format(new Date(t));}
function ic(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';}
var VAR=ic('<path d="M4 20L14 10M17 3v4M15 5h4M7 4v3M5.5 5.5h3M20 12v3M18.5 13.5h3"/>'),TAR='<i style="color:#fff">'+ic('<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18"/>')+'</i>',AZ='<i style="color:#fff;background:#3f86f5">'+VAR+'</i>',CAN=ic('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),TEL=ic('<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/>'),LLA=ic('<circle cx="8" cy="15.5" r="4"/><path d="M11 12.5L19.5 4M16 7.5l2.5 2.5"/>'),SI=ic('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),ONDA=ic('<path d="M8.5 8.5a5 5 0 0 1 0 7M12 6a9 9 0 0 1 0 12M15.5 3.5a13 13 0 0 1 0 17M5 11v2"/>');
var SW='<b class="sw"></b>',ti='<div class="ti">'+VAR+'<b>Apuntar pago</b></div>';
function tel(h){return '<div class="tel">'+h+'</div>';}function gr(i,v){return '<div class="gz'+(v?' v':'')+'"><i>'+i+'</i></div>';}
var P={
 ver:{t:'¿Qué iPhone tienes?',d:gr(TEL),q:'Los pasos cambian según la versión. Mírala en <b>Ajustes → General → Información</b>, donde pone <b>Versión de iOS</b>.'},
 clave:{t:'Crea tu clave',d:gr(LLA),q:'Es lo que une tu iPhone con tu cuenta. Se copia sola y la pegarás dentro de un momento.',a:'No se la pases a nadie: sus gastos entrarían en tu cuenta.'},
 inst:{t:'Instala el atajo',d:tel(ti+'<div class="bt o">Añadir atajo</div>'),q:'Pulsa el botón de abajo. Si sale una página de Apple, toca <b>Obtener atajo</b>. Después toca <b>Añadir atajo</b>.'},
 pega:{t:'Pega tu clave',d:tel('<h3>Apuntar pago</h3><div class="ca"><b>Pega aquí tu clave</b><div class="hu"><span class="pe o">Pegar</span></div></div>'),q:'Al añadirlo te pedirá la clave. Deja el dedo sobre el hueco, toca <b>Pegar</b> y acepta. Luego vuelve aquí.',a:'¿No te la ha pedido? En Atajos, deja el dedo sobre Apuntar pago, toca Editar y pégala en el bloque amarillo Texto.'},
 prueba:{t:'Prueba la conexión',d:tel('<h3>Apuntar pago</h3><div class="ca">Este atajo quiere conectarse a internet<div class="bt o" style="margin:12px 0 0">Permitir siempre</div></div>'),q:'Se abrirá el atajo un momento. Si pregunta, elige <b>Permitir siempre</b> y vuelve aquí.'},
 enc:{t:'Ponla en verde',d:tel('<h3>Automatización</h3><div class="fi mal">'+TAR+'<span>Cuando acerco una tarjeta<small>Apuntar pago</small></span><b class="sw no"></b></div><p class="rot mal">En gris no apunta nada</p><div class="fi o">'+TAR+'<span>Cuando acerco una tarjeta<small>Apuntar pago</small></span>'+SW+'</div><p class="rot bien">Así, en verde</p>'),q:'En <b>Atajos</b>, toca la flecha <b>‹</b> hasta la primera pantalla y entra en <b>Automatización</b>. Busca la que pone debajo <b>Apuntar pago</b> y enciéndela.',a:'Apple la instala siempre apagada. Si no la enciendes, tus pagos no se apuntan.'},
 priv:{t:'Que funcione bloqueado',d:tel('<div class="ts">‹</div><h3>Privacidad</h3><div class="fi o"><i style="background:#3478f6;color:#fff">'+CAN+'</i><span>Permitir ejecución con el dispositivo bloqueado</span>'+SW+'</div><div class="inf o">i</div>'),q:'Deja el dedo sobre <b>Apuntar pago</b> y toca <b>Editar</b>. Toca la <b>ⓘ</b> de abajo, entra en <b>Privacidad</b> y enciende esta opción.'},
 v1:{t:'Crea la automatización',d:tel('<h3>Automatización</h3><div class="fi"><span>Nueva automatización</span><b class="o" style="width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:20px">+</b></div><div class="tab"><span>Atajos</span><span class="o">Automatización</span><span>Galería</span></div>'),q:'Abre <b>Atajos</b>, toca <b>Automatización</b>, abajo, y luego el <b>+</b>.'},
 v2:{t:'Elige «Cartera»',d:tel('<h3>Nueva automatización</h3><div class="fi o">'+TAR+'<span>Cartera<small>Al acercar una tarjeta</small></span></div>'),q:'Búscala en la lista. En algunos iPhone se llama <b>Transacción</b>.'},
 v3:{t:'Que no pregunte',d:tel('<h3>Al acercar</h3><div class="fi">'+TAR+'<span>Mis tarjetas</span><b style="color:#1746d1">✓</b></div><div class="fi o"><span>Ejecutar inmediatamente</span><b style="color:#1746d1">✓</b></div>'),q:'Marca tus tarjetas, elige <b>Ejecutar inmediatamente</b> y toca <b>Siguiente</b>.'},
 v4:{t:'Elige tu atajo',d:tel('<h3>Mis atajos</h3><div class="ti o" style="margin:4px 0 0 6px">'+VAR+'<b>Apuntar pago</b></div>'),q:'Toca <b>Apuntar pago</b> y ya está creada.'},
 pago:{t:'Haz tu primer pago',d:tel('<div class="lk2"><div class="fi">'+AZ+'<span>Vidaria<small>Apuntado: 4,20 € en Lidl</small></span></div></div>'),q:'Paga algo con el iPhone <b>desbloqueado</b>. Si pregunta, elige <b>Permitir siempre</b>. Te saldrá un aviso como este.',a:'¿Pagas y no sale nada? Casi siempre es que la automatización está apagada: en Atajos → Automatización, Apuntar pago tiene que estar en verde.'},
 fin:{t:'¡Listo!',d:gr(SI,true),q:'Tu primer pago ya está apuntado. A partir de ahora no tienes que hacer nada.'}};
function ruta(){return ['ver','clave','inst','pega','prueba'].concat(ver==='v'?['v1','v2','v3','v4']:['enc','priv'],['pago'],E.pago?['fin']:[]);}
function pinta(){var t=E.pago?['Conectado','Último pago apuntado: '+cuando(E.pago)]:E.probado?['Casi está','Mira que Apuntar pago esté en verde en Atajos → Automatización']:E.hay?['A medias','Sigue el tutorial donde lo dejaste']:['Sin conectar','Te guiamos paso a paso'];
 $('es').classList.toggle('ya',!!E.pago);$('et').textContent=t[0];$('es2').textContent=t[1];
 $('em').textContent=E.pago?'Ver el tutorial':E.hay?'Seguir el tutorial':'Empezar';$('em').className='btn f gra '+(E.pago?'g':'p');$('qu').hidden=!E.hay;}
function btn(txt,cl,fn,href){var b=document.createElement(href?'a':'button');b.className='btn f '+cl;b.textContent=txt;if(href)b.href=href;if(fn)b.addEventListener('click',fn);$('tc').appendChild(b);return b;}
function dib(foco){var r=ruta();n=Math.max(0,Math.min(n,r.length-1));var k=r[n],x=P[k],hecho=true,c=$('tc');c.textContent='';$('te').textContent='';
 $('td').innerHTML=x.d;$('tt').textContent=x.t;$('tq').innerHTML=x.q;$('ta').hidden=!x.a;$('ta').textContent=x.a||'';
 $('tn').textContent=(n+1)+' de '+r.length;$('tp').innerHTML=r.map(function(_,i){return '<i'+(i<=n?' class="y"':'')+'></i>';}).join('');$('tp').setAttribute('aria-valuenow',n+1);$('tp').setAttribute('aria-valuemax',r.length);
 if(k==='ver'){hecho=!!ver;var v=document.createElement('div');v.className='ver';c.appendChild(v);[['n','iOS 27 o posterior'],['v','iOS 26 o anterior']].forEach(function(o){var b=document.createElement('button');b.className='btn f';b.textContent=o[1];b.setAttribute('aria-pressed',ver===o[0]);b.onclick=function(){ver=o[0];guarda('ap_ver',ver);n=1;dib(true);};v.appendChild(b);});}
 if(k==='clave'){if(clave){$('tt').textContent='Clave creada';$('td').innerHTML=gr(SI,true);btn('Copiar otra vez','g',function(){copia(this);});}
  else if(E.hay){$('tq').innerHTML='Ya creaste una clave. Si el atajo está instalado, sigue adelante. Si no, crea otra: la anterior dejará de valer.';btn('Crear otra clave','g',crea);}
  else{hecho=false;btn('Crear y copiar mi clave','p',crea);}}
 if(k==='inst')btn('Instalar el atajo','p',function(){if(clave)copia();},ENL[ver||'n']);
 if(k==='prueba'){if(E.probado||E.pago){$('td').innerHTML=gr(SI,true);$('tt').textContent='Conexión correcta';$('tq').textContent='Tu iPhone ya habla con tu cuenta. Falta que se active solo al pagar.';}else{hecho=false;btn('Probar conexión','p',vigila,'shortcuts://run-shortcut?name=Apuntar%20pago');}}
 if(k==='enc'||k==='priv'||k==='v1')btn('Abrir Atajos',k==='enc'&&!saca('ap_verde')?'p':'g',null,'shortcuts://');
 // sin confirmarlo no se puede seguir: es lo que más se olvida
 if(k==='enc'&&!saca('ap_verde')){hecho=false;btn('Ya está en verde','g',function(){guarda('ap_verde','1');n++;dib(true);});}
 if(k==='pago'&&!E.pago)vigila();
 var fin=n===r.length-1;$('t1').style.visibility=n?'visible':'hidden';$('t2').hidden=k==='ver'&&!ver;$('t2').textContent=fin?(k==='pago'?'Cerrar':'Terminar'):hecho?'Siguiente':'Saltar';$('t2').className='btn '+(hecho&&k!=='inst'?'p':'g');$('t2').style.visibility=(k==='clave'||k==='enc')&&!hecho?'hidden':'visible';
 if(!repaso)guarda('ap_paso',k);if(foco){$('tz').scrollTop=0;$('tt').focus();}}
function abre(){repaso=!!E.pago;ver=saca('ap_ver');var k=saca('ap_paso');n=repaso||!E.hay?0:Math.max(0,ruta().indexOf(k));if(!repaso&&E.probado&&(n<5||(ver==='n'&&!saca('ap_verde'))))n=ver?5:0;if(!$('tu').open)$('tu').showModal();dib(true);}
async function mira(){try{var a=E;E=await SB.datos('POST','rpc/estado_pago',{});$('er').textContent='';pinta();
  if(primera){primera=false;if(!E.pago)abre();}
  else if($('tu').open&&!repaso){var k=ruta()[n];if(!a.pago&&E.pago){n=ruta().length-1;dib(true);}else if(!a.probado&&E.probado&&k==='prueba')dib(true);}
 }catch(e){falla(e);}}
// pregunta cada 3 segundos, dos minutos como mucho
function vigila(){clearInterval(reloj);var i=0,k=ruta()[n];reloj=setInterval(function(){if(++i>40||!$('tu').open||(k==='prueba'?E.probado:E.pago)){clearInterval(reloj);return;}if(!document.hidden)mira();},3000);}
async function copia(b){var ok=true;try{await navigator.clipboard.writeText(clave);}catch(e){ok=false;}if(b)b.textContent=ok?'Copiada ✓':'No se ha podido copiar';}
async function crea(){var b=this,pr=SB.datos('POST','rpc/crear_clave_pago',{}),ok=true;b.disabled=true;
 // Safari solo deja copiar si la copia empieza en el mismo toque
 var c;try{c=navigator.clipboard.write([new ClipboardItem({'text/plain':pr.then(function(x){return new Blob([x],{type:'text/plain'});})})]).catch(function(){ok=false;});}catch(e){ok=false;}
 try{clave=await pr;await c;E={hay:true};repaso=false;guarda('ap_verde','');pinta();dib(true);if(!ok)$('tc').firstChild.textContent='Copiar mi clave';else $('tq').textContent='Ya está copiada. Sigue y la pegarás al instalar el atajo.';}catch(e){falla(e);b.disabled=false;}}
$('em').onclick=abre;$('tx').onclick=function(){$('tu').close();};$('t1').onclick=function(){n--;dib(true);};
$('t2').onclick=function(){if(n>=ruta().length-1){$('tu').close();return;}n++;dib(true);};
document.addEventListener('visibilitychange',function(){if(!document.hidden)mira();});
$('qu').onclick=function(){$('dq').showModal();};$('qn').onclick=function(){$('dq').close();};
$('qs').onclick=async function(){this.disabled=true;try{await SB.datos('POST','rpc/quitar_clave_pago',{});clave='';guarda('ap_paso','');E={hay:false};$('dq').close();pinta();}catch(e){$('dq').close();falla(e);}this.disabled=false;};
mira();
})();
