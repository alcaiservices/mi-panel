(function(){
var $=function(i){return document.getElementById(i);};
function ver(i){['rec','nue','msg'].forEach(function(x){$(x).hidden=x!==i;});}
function msg(t,p){$('mt').textContent=t;$('mp').textContent=p;ver('msg');}
var h=new URLSearchParams(location.hash.slice(1)),tok=h.get('access_token');if(location.hash)history.replaceState(null,'',location.pathname);
if(h.get('error'))msg('El enlace no vale','Ha caducado o ya se usó. Pide otro desde «He olvidado mi contraseña».');
else if(tok&&h.get('type')==='recovery')ver('nue');else if(tok)msg('Cuenta confirmada','Ya puedes entrar con tu correo y tu contraseña.');else ver('rec');
function envia(f,fn){$(f).onsubmit=async function(ev){ev.preventDefault();var er=$(f).querySelector('.er'),b=$(f).querySelector('.btn');er.textContent='';b.disabled=true;try{await fn();}catch(e){er.textContent=typeof e==='string'?e:SB.dime(e);}b.disabled=false;};}
envia('rec',async function(){await SB.pide('POST','/auth/v1/recover'+SB.vuelta,{email:$('re').value.trim()});msg('Mira tu correo','Si esa cuenta existe, te llegará un enlace para poner una contraseña nueva.');});
envia('nue',async function(){if($('q1').value!==$('q2').value)throw 'Las contraseñas no coinciden.';var a={Authorization:'Bearer '+tok};await SB.pide('PUT','/auth/v1/user',{password:$('q1').value},a);
 try{await SB.pide('POST','/auth/v1/logout?scope=global',{},a);}catch(e){}await SB.sal();$('q1').value=$('q2').value='';msg('Contraseña guardada','Se ha cerrado la sesión en todos tus dispositivos. Entra con la nueva.');});
})();
