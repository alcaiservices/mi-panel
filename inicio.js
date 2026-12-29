(function(){
var $=function(i){return document.getElementById(i);};
if(location.hash)history.replaceState(null,'',location.pathname);
function inv(){try{return localStorage.getItem('inv');}catch(e){return null;}}
var L=$('en'),P=L.querySelectorAll('.ol path'),quieto=matchMedia('(prefers-reduced-motion: reduce)').matches,tema=document.querySelector('meta[name=theme-color]'),raf=0;
// olas: cada una es [altura izquierda, altura derecha, amplitud, fase]
var OL={tapa:[[-150,-190,30,0],[-120,-160,30,.6],[-90,-130,30,1.2],[-60,-100,30,1.8],[-40,-70,20,2.4]],
 i:[[24,60,32,.3],[66,92,36,.7],[112,122,38,1.1],[156,152,36,1.5],[192,184,32,1.9]],
 c:[[-190,40,30,2.2],[-165,88,32,2.6],[-140,136,34,3],[-115,180,34,3.4],[-90,220,30,3.8]],
 abre:[[420,440,40,1],[440,460,40,1.4],[460,480,40,1.8],[480,500,40,2.2],[500,520,40,2.6]]},va=OL.tapa;
function traza(o){P.forEach(function(p,n){var d='M0 400L',q=o[n];for(var x=0;x<=400;x+=10){var t=x/400,s=t*t*(3-2*t);d+=x+' '+(q[0]+(q[1]-q[0])*s+q[2]*Math.sin(t*5.2+q[3])).toFixed(1)+' ';}p.setAttribute('d',d+'L400 400Z');});}
function olas(k,ms){cancelAnimationFrame(raf);var de=va,a=OL[k],t0=0;if(quieto||!ms){va=a;traza(a);return;}raf=requestAnimationFrame(function f(t){t0=t0||t;var fin=true;va=a.map(function(q,n){var u=Math.max(0,Math.min(1,(t-t0-n*45)/ms)),e=1-Math.pow(1-u,4);if(u<1)fin=false;return q.map(function(v,i){return de[n][i]+(v-de[n][i])*e;});});traza(va);if(!fin)raf=requestAnimationFrame(f);});}
function espera(ms){return new Promise(function(r){setTimeout(r,quieto?0:ms);});}
function color(){var h=SB.hay();tema.content=h?'#0a1f6b':'#1746d1';document.body.classList.toggle('ent',!h);document.body.classList.toggle('cas',h);}
function pinta(){var h=SB.hay();$('ap').hidden=!h;L.hidden=h;color();if(h)datos();}
// lo que se ve en la página principal: gastado del mes, lista de la compra y saldo con los demás
var MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
function eur(c){return (c<0?'−':'')+(Math.abs(c)/100).toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
function pon(i,t,c){$(i).textContent=t;$(i).className='su'+(c?' '+c:'');}
function dib(d){$('h').textContent=d.n?'Hola, '+d.n:'Hola';$('av').textContent=d.n?Array.from(d.n)[0].toUpperCase():'·';
 var e=eur(d.g).split(','),k=document.createElement('small');k.textContent=','+e[1]+' €';$('ng').textContent=e[0];$('ng').appendChild(k);pon('sg','Gastado en '+MES[d.m-1]);
 var b=$('bg');b.hidden=!d.l;b.textContent='';if(d.l){var i=document.createElement('i'),o=d.g>d.l;i.style.width=(o?100*d.l/d.g:100*Math.max(0,d.g)/d.l)+'%';b.appendChild(i);if(o)b.appendChild(document.createElement('i'));}
 if(d.s===null)pon('sc','Reparte gastos');else if(!d.s[0]&&!d.s[1])pon('sc','En paz');else if(d.s[0]&&d.s[1])pon('sc','Te deben '+eur(d.s[0])+' € y debes '+eur(d.s[1])+' €');else pon('sc',d.s[0]?'Te deben '+eur(d.s[0])+' €':'Debes '+eur(d.s[1])+' €',d.s[0]?'ve':'ro');}
function lista(){var n=0;try{n=JSON.parse(localStorage.getItem('sl')||'[]').length;}catch(e){}pon('ss',n?n+' en tu lista':'Compara precios');}
async function todo(q){var r=[],n;do{n=await SB.datos('GET',q+'&order=id&limit=1000&offset='+r.length);r=r.concat(n);}while(n.length===1000);return r;}
// mi parte de un gasto, con el mismo reparto de céntimos que en Compartidos
function parte(x,yo){var i=x.entre.indexOf(yo),c=Math.round(x.importe*100),n=x.entre.length,b,s;if(i<0)return 0;if(x.partes)return x.partes[i];b=Math.floor(c/n);s=c-b*n;return b+(((i-(x.id||0)%n)+n)%n<s?1:0);}
var pide=0;
async function datos(){var v=++pide,d,yo,H=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid'}).format(new Date()),y=+H.slice(0,4),m=+H.slice(5,7),f=m===12?(y+1)+'-01-01':y+'-'+String(m+1).padStart(2,'0')+'-01';lista();
 try{yo=await SB.yo();try{d=JSON.parse(sessionStorage.getItem('ini'));}catch(e){}if(d&&d.u===yo&&d.m===m)dib(d);
 await SB.datos('POST','rpc/poner_fijos',{}).catch(function(e){if(e.st===401)throw e;});
 var r=await Promise.all([SB.datos('GET','accesos?select=nombre'),todo('movimientos?select=id,tipo,importe&fecha=gte.'+H.slice(0,8)+'01&fecha=lt.'+f),SB.datos('GET','limites?select=limite'),todo('miembros?select=id,grupo,user_id'),todo('repartos?select=id,grupo,importe,paga,entre,partes')]);if(v!==pide||!SB.hay())return;
 var mi=r[3].filter(function(x){return x.user_id===yo;}),s=mi.length?[0,0]:null;mi.forEach(function(p){var t=0;r[4].forEach(function(x){if(x.grupo===p.grupo)t+=(x.paga===p.id?Math.round(x.importe*100):0)-parte(x,p.id);});if(t>0)s[0]+=t;else s[1]-=t;});
 d={u:yo,m:m,n:r[0].length?r[0][0].nombre:'',g:r[1].reduce(function(a,x){return a+(x.tipo==='Ingreso'?0:Math.round(x.importe*100));},0),l:r[2].reduce(function(a,x){return a+Math.round(x.limite*100);},0),s:s};dib(d);try{sessionStorage.setItem('ini',JSON.stringify(d));}catch(e){}['presupuesto','compartidos','super'].forEach(function(p){SB.prepara(p);});}
 catch(e){if(v!==pide)return;if(e.st===401){pinta();modo(false,true);return;}if(!$('ng').firstElementChild){$('ng').textContent='—';pon('sg',SB.dime(e));}}}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&SB.hay()&&L.hidden)datos();});
// presentación: el logo se monta, sale el nombre y las olas dejan sitio al formulario
async function intro(){var ya=quieto;try{ya=ya||sessionStorage.getItem('intro');sessionStorage.setItem('intro','1');}catch(e){}if(ya){olas('i',0);return;}
 L.classList.add('in0');traza(va=OL.tapa.map(function(q){return q.map(function(v,i){return i<2?v+700:v;});}));await espera(60);L.classList.add('in1');await espera(1250);L.classList.add('in2');olas('i',1300);await espera(1200);L.classList.remove('in0','in1','in2');}
var TX={i:['Hola de nuevo','Entra y sigue donde lo dejaste'],c:['Crea tu cuenta','Tus gastos, solo para ti']},cam=0;
async function modo(c,sin){var n=++cam,k=c?'c':'i',F=$(c?'fc':'fi');L.classList.add('sale');await espera(sin?0:170);if(n!==cam)return;$('fi').hidden=c;$('fc').hidden=!c;$('ok').hidden=true;$('t1').textContent=TX[k][0];$('t2').textContent=TX[k][1];L.dataset.m=k;L.classList.remove('sale');L.classList.add('entra');olas(k,sin?0:1000);await espera(700);if(n!==cam)return;L.classList.remove('entra');if(!sin)F.querySelector('input').focus({preventScroll:true});}
async function dentro(){var a=$('ap');if(!quieto){L.classList.add('fin');olas('abre',650);await espera(520);}pinta();L.classList.remove('fin');a.classList.add('nace');$('h').focus({preventScroll:true});scrollTo(0,0);await espera(900);a.classList.remove('nace');olas('i',0);}
L.addEventListener('click',function(e){var b=e.target.closest('[data-ve]');if(!b)return;var i=$(b.dataset.ve),v=i.type==='password';i.type=v?'text':'password';b.setAttribute('aria-pressed',v);b.setAttribute('aria-label',v?'Ocultar la contraseña':'Mostrar la contraseña');});
$('ti').onclick=$('oi').onclick=function(){modo(false);};$('tc').onclick=function(){modo(true);};
function envia(f,fn){$(f).onsubmit=async function(ev){ev.preventDefault();var er=$(f).querySelector('.er'),b=$(f).querySelector('.btn');er.textContent='';b.disabled=true;
 try{await fn();}catch(e){er.textContent=typeof e==='string'?e:SB.dime(e);var c=$(f);c.classList.remove('no');void c.offsetWidth;c.classList.add('no');}b.disabled=false;};}
envia('fi',async function(){await SB.entra($('m').value.trim(),$('p').value,$('rm').checked);$('p').value='';if(inv()){location.href='compartidos.html';return;}await dentro();});
envia('fc',async function(){if($('c1').value!==$('c2').value)throw 'Las contraseñas no coinciden.';if(await SB.filtrada($('c1').value))throw 'Esa contraseña aparece en filtraciones de internet. Elige otra que no uses en ningún sitio.';
 var j,u;try{j=await SB.pide('POST','/auth/v1/signup'+SB.vuelta,await SB.conH({email:$('cm').value.trim(),password:$('c1').value,data:{nombre:$('cn').value.trim()}}));}catch(e){if(/confirmation email/i.test(e.message||''))throw 'No se ha podido enviar el correo de confirmación. Avisa a quien te pasó el enlace.';if(e.c==='P0001'||e.c==='unexpected_failure')throw 'No se ha podido crear la cuenta. Espera un minuto y prueba otra vez.';throw e;}u=j.user||j;
 if(u.identities&&!u.identities.length)throw 'Ese correo ya tiene cuenta. Inicia sesión.';
 if(j.access_token){await SB.entra($('cm').value.trim(),$('c1').value,true);$('c1').value=$('c2').value='';if(inv()){location.href='compartidos.html';return;}await dentro();return;}
 $('c1').value=$('c2').value='';$('m').value=$('cm').value;$('fc').hidden=true;$('ok').hidden=false;$('t1').textContent='Ya casi está';$('t2').textContent='Falta confirmar tu correo';$('oi').focus();});
window.addEventListener('pageshow',function(e){if(e.persisted){pinta();olas(L.dataset.m,0);}});pinta();if(L.hidden)olas('i',0);else intro();
})();
