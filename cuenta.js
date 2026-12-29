(function(){
var $=function(i){return document.getElementById(i);};
function ver(i){['rec','nue','msg','mia'].forEach(function(x){$(x).hidden=x!==i;});}
function msg(t,p){$('mt').textContent=t;$('mp').textContent=p;ver('msg');}
var h=new URLSearchParams(location.hash.slice(1)),tok=h.get('access_token');if(location.hash)history.replaceState(null,'',location.pathname);
var mal=function(){msg('El enlace no vale','Ha caducado o ya se usó. Si ya confirmaste la cuenta, entra sin más. Si no, pide otro desde «¿La has olvidado?».');};
// los correos traen un código de un solo uso que se cambia aquí por la confirmación
if(h.get('token_hash')){var ti=h.get('type')==='recovery'?'recovery':'email';msg('Un momento…',ti==='email'?'Estamos confirmando tu cuenta.':'Estamos comprobando el enlace.');SB.pide('POST','/auth/v1/verify',{type:ti,token_hash:h.get('token_hash')}).then(function(j){if(ti==='recovery'&&j&&j.access_token){tok=j.access_token;ver('nue');}else msg('Cuenta confirmada','Ya puedes entrar con tu correo y tu contraseña.');}).catch(function(e){if(e instanceof TypeError||e.st===429)msg('No se ha podido comprobar',SB.dime(e)+' Vuelve a abrir el enlace del correo.');else mal();});}
else if(h.get('error'))mal();
else if(tok&&h.get('type')==='recovery')ver('nue');else if(tok)msg('Cuenta confirmada','Ya puedes entrar con tu correo y tu contraseña.');else if(SB.hay()&&location.search!=='?olvidada'){ver('mia');SB.correo().then(function(c){$('ml').textContent=c;}).catch(function(){});mia();}else ver('rec');
function envia(f,fn){$(f).onsubmit=async function(ev){ev.preventDefault();var er=$(f).querySelector('.er'),b=$(f).querySelector('.btn');er.textContent='';b.disabled=true;try{await fn();}catch(e){er.textContent=typeof e==='string'?e:SB.dime(e);}b.disabled=false;};}
// estado de cada fila de Mi cuenta
function avi(){var e=AV.estado();$('avs').setAttribute('aria-checked',e==='si');}
function mia(){SB.datos('GET','accesos?select=nombre').then(function(r){var n=r.length&&r[0].nombre;if(n){$('cn').textContent=n;$('ci').textContent=Array.from(n)[0].toUpperCase();}}).catch(function(e){if(e.st===401)location.replace('index.html?entrar');});
 SB.datos('POST','rpc/estado_pago',{}).then(function(e){$('ea').textContent=e.pago?'Conectado':e.probado?'Casi está':e.hay?'A medias':'Sin conectar';}).catch(function(){});AV.mira().then(avi).catch(function(){});}
$('avs').onclick=async function(){var e=AV.estado(),m='',b=this;$('de').textContent='';if(e==='instala')m='Para recibir avisos, abre Vidaria desde el icono de la pantalla de inicio.';else if(e==='no')m='Este dispositivo no admite avisos.';
 else{b.disabled=true;try{if(e==='si')await AV.quita();else{e=await AV.pon();if(e==='negado')m='Los avisos están bloqueados. Actívalos en los ajustes del móvil, en Notificaciones, Vidaria.';else if(e!=='si')m='No has dado permiso. Puedes intentarlo otra vez.';}}catch(x){m='No he podido cambiar los avisos. Prueba otra vez.';}b.disabled=false;}$('de').textContent=m;avi();};
$('lb').onclick=function(){$('dl').showModal();};document.addEventListener('click',function(e){if(e.target.closest('[data-x]'))e.target.closest('dialog').close();});
$('so').onclick=async function(){this.disabled=true;await SB.sal();try{sessionStorage.removeItem('ini');}catch(e){}location.replace('index.html');};
envia('rec',async function(){await SB.pide('POST','/auth/v1/recover'+SB.vuelta,await SB.conH({email:$('re').value.trim()}));msg('Mira tu correo','Si esa cuenta existe, te llegará un enlace para poner una contraseña nueva.');});
envia('nue',async function(){if($('q1').value!==$('q2').value)throw 'Las contraseñas no coinciden.';if(await SB.filtrada($('q1').value))throw 'Esa contraseña aparece en filtraciones de internet. Elige otra que no uses en ningún sitio.';var a={Authorization:'Bearer '+tok};await SB.pide('PUT','/auth/v1/user',{password:$('q1').value},a);
 try{await SB.pide('POST','/rest/v1/rpc/quitar_aviso',{endpoint:null},a);}catch(e){}try{await SB.pide('POST','/auth/v1/logout?scope=global',{},a);}catch(e){}await SB.sal();$('q1').value=$('q2').value='';msg('Contraseña guardada','Se ha cerrado la sesión en todos tus dispositivos. Entra con la nueva.');});
// todo lo que las reglas de la base de datos me dejan ver, por páginas
async function baja(t,ord,n){var a=[],p;do{p=await SB.datos('GET',t+'?select=*&order='+ord+'&limit='+n+'&offset='+a.length);a=a.concat(p);}while(p.length===n);return a;}
$('db').onclick=async function(){var b=this,o={creado:new Date().toISOString()},T=[['movimientos','id',1000],['limites','categoria',1000],['fijos','id',1000],['reglas','id',1000],['recurrentes','id',1000],['ajustes','user_id',10],['grupos','id',1000],['miembros','id',1000],['repartos','id',1000],['fotos','producto',20],['fotos_mov','movimiento',20],['fotos_gasto','reparto',20]];$('de').textContent='';b.disabled=true;
 try{for(var i=0;i<T.length;i++){$('dp').textContent=Math.round(100*i/T.length)+' %';o[T[i][0]]=await baja(T[i][0],T[i][1],T[i][2]);}(o.grupos||[]).forEach(function(g){delete g.codigo;});
 var u=URL.createObjectURL(new Blob([JSON.stringify(o,null,1)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='mis-datos-'+o.creado.slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},60000);}catch(e){$('de').textContent=SB.dime(e);}b.disabled=false;$('dp').textContent='';};
$('tb').onclick=function(){$('te').textContent='';$('ds').showModal();};
$('ts').onclick=async function(){this.disabled=true;$('te').textContent='';try{await SB.salTodos();try{sessionStorage.removeItem('ini');}catch(e){}$('ds').close();msg('Sesiones cerradas','Se ha cerrado la sesión en todos tus dispositivos. En alguno puede tardar hasta una hora.');}catch(e){$('te').textContent=SB.dime(e);}this.disabled=false;};
$('bb').onclick=function(){$('bp').value='';$('dc').querySelector('.er').textContent='';$('dc').showModal();};$('bn').onclick=function(){$('dc').close();};
envia('bo',async function(){await SB.confirma($('bp').value);$('bp').value='';await SB.datos('POST','rpc/borrar_cuenta',{});SB.olvida();try{localStorage.clear();sessionStorage.clear();}catch(e){}$('dc').close();msg('Cuenta borrada','Se han borrado tu cuenta y tus datos. Gracias por haberla usado.');});
})();
