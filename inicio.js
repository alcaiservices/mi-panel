(function(){
var $=function(i){return document.getElementById(i);};
if(location.hash)history.replaceState(null,'',location.pathname);
function pinta(){var h=SB.hay();$('lk').textContent=h?'›':'🔒';$('so').hidden=!h;$('sp').textContent=h?'Tus ingresos y gastos':'Inicia sesión o crea tu cuenta';if(h)$('ac').hidden=true;}
function modo(c){$('ac').hidden=false;$('fi').hidden=c;$('fc').hidden=!c;$('ok').hidden=true;$('ti').setAttribute('aria-selected',!c);$('tc').setAttribute('aria-selected',c);$(c?'cn':'m').focus();}
$('bp').onclick=function(){if(SB.hay())location.href='presupuesto.html';else modo(false);};
$('ti').onclick=function(){modo(false);};$('tc').onclick=function(){modo(true);};
$('so').onclick=async function(){await SB.sal();pinta();};
function envia(f,fn){$(f).onsubmit=async function(ev){ev.preventDefault();var er=$(f).querySelector('.er'),b=$(f).querySelector('.btn');er.textContent='';b.disabled=true;
 try{await fn();}catch(e){er.textContent=typeof e==='string'?e:SB.dime(e);}b.disabled=false;};}
envia('fi',async function(){await SB.entra($('m').value.trim(),$('p').value,$('rm').checked);$('p').value='';location.href='presupuesto.html';});
envia('fc',async function(){if($('c1').value!==$('c2').value)throw 'Las contraseñas no coinciden.';
 var j=await SB.pide('POST','/auth/v1/signup'+SB.vuelta,{email:$('cm').value.trim(),password:$('c1').value,data:{nombre:$('cn').value.trim()}}),u=j.user||j;
 if(u.identities&&!u.identities.length)throw 'Ese correo ya tiene cuenta. Inicia sesión.';
 $('c1').value=$('c2').value='';$('m').value=$('cm').value;$('fc').hidden=true;$('ok').hidden=false;});
pinta();if(/[?&]entrar/.test(location.search)&&!SB.hay())modo(false);
})();
