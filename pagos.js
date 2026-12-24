(function(){
var $=function(i){return document.getElementById(i);},E={hay:false},clave='',reloj=0;
if(!SB.hay()){location.replace('index.html?entrar');return;}
var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);$('no').hidden=ios;
function falla(e){if(e.st===401){location.replace('index.html?entrar');return;}$('er').textContent=SB.dime(e);}
function cuando(t){return new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}).format(new Date(t));}
function pinta(){var c=!!(E.probado||E.pago);$('es').classList.toggle('ya',c);
 $('et').textContent=E.pago?'Funciona. Último pago apuntado: '+cuando(E.pago)+'.':E.probado?'Conectado. Falta activarlo al pagar (pasos 3 y 4).':E.hay?'Clave creada. Instala el atajo y prueba la conexión.':'Sin conectar todavía.';
 $('p1').classList.toggle('ya',c);$('p2').classList.toggle('ya',c);$('p3').classList.toggle('ya',!!E.pago);$('p4').classList.toggle('ya',!!E.pago);
 $('cr').hidden=!!clave;$('cr').textContent=E.hay?'Crear otra clave':'Crear mi clave';$('cr').className='btn f '+(E.hay?'g':'p');$('tr').hidden=!clave;$('cl').textContent=clave;$('qu').hidden=!E.hay;}
async function mira(){try{E=await SB.datos('POST','rpc/estado_pago',{});$('er').textContent='';pinta();}catch(e){falla(e);}}
// tras pulsar «Probar» pregunta cada 3 segundos, dos minutos como mucho
function vigila(){clearInterval(reloj);var n=0;reloj=setInterval(function(){if(++n>40||E.probado||E.pago){clearInterval(reloj);return;}if(!document.hidden)mira();},3000);}
async function copia(){var ok=true;try{await navigator.clipboard.writeText(clave);}catch(e){ok=false;}$('cp').textContent=ok?'Clave copiada ✓':'Mantén pulsada la clave para copiarla';setTimeout(function(){$('cp').textContent='Copiar la clave otra vez';},4000);}
$('cr').onclick=async function(){var b=this;b.disabled=true;$('er').textContent='';try{clave=await SB.datos('POST','rpc/crear_clave_pago',{});E={hay:true};pinta();}catch(e){falla(e);}b.disabled=false;};
$('in').addEventListener('click',function(){copia();});$('cp').onclick=copia;$('pr').addEventListener('click',vigila);
document.addEventListener('visibilitychange',function(){if(!document.hidden)mira();});
$('qu').onclick=function(){$('dq').showModal();};$('qn').onclick=function(){$('dq').close();};
$('qs').onclick=async function(){this.disabled=true;try{await SB.datos('POST','rpc/quitar_clave_pago',{});clave='';E={hay:false};$('dq').close();pinta();}catch(e){$('dq').close();falla(e);}this.disabled=false;};
mira();
})();
