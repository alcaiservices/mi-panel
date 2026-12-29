// Conexión con Supabase. La clave pública no da acceso a nada: los permisos los aplica la base de datos (RLS).
// nadie puede meter esta página dentro de otra para engañar a quien la usa
if(window.top!==window.self){document.documentElement.style.display='none';throw new Error('marco');}
var SB=(function(){
var U='https://nogbwbhbwqjhsuymscwg.supabase.co',K='sb_publishable_huJMBkcTIf7OBwco99YXAA_c1-ErFlI',N='hub_s',vuelo=null;
try{['ph','pk','hub_u','hub_last'].forEach(function(x){localStorage.removeItem(x);});sessionStorage.removeItem('hub_u');}catch(e){}
function donde(){return localStorage.getItem(N)?localStorage:sessionStorage;}
function ses(){try{return JSON.parse(localStorage.getItem(N)||sessionStorage.getItem(N)||'null');}catch(e){return null;}}
function fin(){localStorage.removeItem(N);sessionStorage.removeItem(N);}
function guarda(j,st){st.setItem(N,JSON.stringify({a:j.access_token,r:j.refresh_token,x:Date.now()+(j.expires_in||3600)*1000}));}
async function pide(met,ruta,cuerpo,cab){// con mala cobertura no se queda esperando para siempre
 var ac=new AbortController(),lee=met==='GET',tm=setTimeout(function(){ac.abort();},lee?20000:45000);
 try{var r=await fetch(U+ruta,{signal:ac.signal,method:met,headers:Object.assign({apikey:K,'Content-Type':'application/json'},cab||{}),body:cuerpo===undefined?undefined:JSON.stringify(cuerpo),cache:'no-store',credentials:'omit'}),t=await r.text(),j=null;}
 catch(e){if(ac.signal.aborted)throw Object.assign(new Error('lento'),{c:lee?'lento':'lento_g'});throw e;}finally{clearTimeout(tm);}
 try{j=t?JSON.parse(t):null;}catch(e){}
 if(!r.ok){var er=new Error((j&&(j.msg||j.message))||'Error');er.st=r.status;er.c=(j&&(j.error_code||j.code))||'';throw er;}return j;}
async function renueva(viejo){var s=ses();if(!s)throw Object.assign(new Error('sesion'),{st:401});if(s.a!==viejo)return s.a;
 try{var j=await pide('POST','/auth/v1/token?grant_type=refresh_token',{refresh_token:s.r});guarda(j,donde());return j.access_token;}
 catch(e){if(e.st===400||e.st===401||e.st===403){fin();e.st=401;}throw e;}}
async function token(fuerza){var s=ses();if(!s)throw Object.assign(new Error('sesion'),{st:401});if(!fuerza&&s.x-Date.now()>60000)return s.a;
 if(!vuelo){var f=function(){return renueva(s.a);};vuelo=(navigator.locks?navigator.locks.request('hub_s',f):f()).finally(function(){vuelo=null;});}return vuelo;}
async function datos(met,ruta,cuerpo,cab){var t=await token();var h=function(t){return Object.assign({Authorization:'Bearer '+t},cab||{});};
 try{return await pide(met,'/rest/v1/'+ruta,cuerpo,h(t));}catch(e){if(e.st!==401)throw e;return pide(met,'/rest/v1/'+ruta,cuerpo,h(await token(true)));}}
// Control antirrobots de Cloudflare. Casi siempre se resuelve solo; si duda, pide un toque. Cada código vale una vez.
var TS=null;
function carga(){if(window.turnstile)return Promise.resolve();if(!TS)TS=new Promise(function(ok,no){var s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.async=true;s.onload=ok;s.onerror=function(){TS=null;s.remove();no(new Error('captcha'));};document.head.appendChild(s);});return TS;}
async function humano(){try{await Promise.race([carga(),new Promise(function(_,no){setTimeout(function(){no(new Error('captcha'));},9000);})]);}catch(e){return '';}
 var c=document.createElement('div');c.style.cssText='position:fixed;left:0;right:0;bottom:calc(20px + env(safe-area-inset-bottom));display:flex;justify-content:center;z-index:99';(document.querySelector('dialog[open]')||document.body).appendChild(c);var id,t;
 try{return await new Promise(function(ok){var ms=function(n){clearTimeout(t);t=setTimeout(function(){ok('');},n);};ms(20000);id=window.turnstile.render(c,{sitekey:'0x4AAAAAAHAAIhADeYj9F_JQ',language:'es',theme:'light',appearance:'interaction-only',callback:ok,'before-interactive-callback':function(){ms(120000);},'error-callback':function(){ok('');return true;},'timeout-callback':function(){ok('');}});});}
 catch(e){return '';}finally{clearTimeout(t);try{window.turnstile.remove(id);}catch(e){}c.remove();}}
async function conH(o){var t=await humano();if(t)o.gotrue_meta_security={captcha_token:t};return o;}
async function yo(){var t=await token(),p=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(atob(p)).sub;}
async function correo(){var t=await token(),p=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(atob(p)).email||'';}
// al salir, este dispositivo deja de recibir avisos de la cuenta
async function calla(todos){try{var r='serviceWorker' in navigator&&await navigator.serviceWorker.getRegistration(),s=r&&r.pushManager&&await r.pushManager.getSubscription();if(ses()&&(s||todos))await datos('POST','rpc/quitar_aviso',{endpoint:todos?null:s.endpoint});if(s)await s.unsubscribe();}catch(e){}}
return {conH:conH,callaAvisos:calla,hay:function(){return !!ses();},yo:yo,correo:correo,olvida:fin,
 confirma:async function(p){var j=await pide('POST','/auth/v1/token?grant_type=password',await conH({email:await correo(),password:p}));guarda(j,donde());},pide:pide,datos:datos,
 entra:async function(m,p,rec){var j=await pide('POST','/auth/v1/token?grant_type=password',await conH({email:m,password:p}));fin();guarda(j,rec?localStorage:sessionStorage);},
 // ¿sale esta contraseña en filtraciones conocidas? Se envían solo 5 letras de su huella, nunca la contraseña.
 filtrada:async function(p){try{var h=await crypto.subtle.digest('SHA-1',new TextEncoder().encode(p)),x=Array.from(new Uint8Array(h)).map(function(b){return b.toString(16).padStart(2,'0');}).join('').toUpperCase(),c=new AbortController(),t=setTimeout(function(){c.abort();},4000),r=await fetch('https://api.pwnedpasswords.com/range/'+x.slice(0,5),{headers:{'Add-Padding':'true'},credentials:'omit',referrerPolicy:'no-referrer',signal:c.signal});clearTimeout(t);if(!r.ok)return false;return (await r.text()).split('\n').some(function(l){var q=l.trim().split(':');return q[0]===x.slice(5)&&+q[1]>0;});}catch(e){return false;}},
 salTodos:async function(){await calla(true);await pide('POST','/auth/v1/logout?scope=global',{},{Authorization:'Bearer '+await token()});fin();},
 sal:async function(){await Promise.race([calla(),new Promise(function(o){setTimeout(o,4000);})]);var s=ses();fin();if(s)try{await pide('POST','/auth/v1/logout?scope=local',{},{Authorization:'Bearer '+s.a});}catch(e){}},
 vuelta:'?redirect_to='+encodeURIComponent('https://alcaiservices.github.io/mi-panel/cuenta.html'),
 dime:function(e){if(e instanceof TypeError)return 'Sin conexión. Prueba otra vez.';if(/limite_alcanzado/.test(e.message||''))return 'Has llegado al máximo permitido.';var m={lento:'La conexión va muy lenta. Prueba otra vez.',lento_g:'La conexión va muy lenta. Mira si se ha guardado antes de repetirlo.',captcha_failed:'No hemos podido comprobar que no eres un robot. Prueba otra vez o recarga la página.',email_not_confirmed:'Falta confirmar la cuenta desde el correo que te llegó.',invalid_credentials:'Correo o contraseña incorrectos.',user_already_exists:'Ese correo ya tiene cuenta. Inicia sesión.',email_exists:'Ese correo ya tiene cuenta. Inicia sesión.',email_address_invalid:'Revisa el correo, no parece válido.',weak_password:'Contraseña demasiado débil. Usa una más larga.',same_password:'Esa ya es tu contraseña actual.',email_address_not_authorized:'Ese correo todavía no está invitado.',P0001:'No se ha podido hacer. Revisa los datos.',unexpected_failure:'Ese correo todavía no está invitado.',over_email_send_rate_limit:'Demasiados correos seguidos. Espera una hora.'};
  return m[e.c]||(e.st===429?'Demasiados intentos. Espera un poco.':'No se pudo completar. Prueba más tarde.');}};
})();
// si hay una versión más nueva publicada, la carga sola (nunca con algo a medio escribir)
(function(){var u=0;
function vs(l){var o={};l.forEach(function(x){var m=/([\w.-]+)\?v=(\d+)/.exec(x||'');if(m)o[m[1]]=+m[2];});return o;}
function libre(){var a=document.activeElement;return !window.ocupado&&!document.querySelector('dialog[open]')&&!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))&&![].some.call(document.querySelectorAll('input[type=email],input[type=password],input[type=text],input[type=search]'),function(i){return i.value;});}
async function mira(){if(document.hidden||Date.now()-u<60000)return;u=Date.now();try{var r=await fetch(location.pathname,{cache:'no-store'});if(!r.ok)return;var n=vs((await r.text()).match(/[\w.-]+\?v=\d+/g)||[]),y=vs([].map.call(document.querySelectorAll('link[href],script[src]'),function(e){return e.getAttribute('href')||e.getAttribute('src');})),k=Object.keys(n).filter(function(f){return y[f]&&n[f]>y[f];});
 if(!k.length)return;var g=k.map(function(f){return f+n[f];}).join();if(sessionStorage.getItem('version')===g||!libre())return;sessionStorage.setItem('version',g);await fetch(location.pathname,{cache:'reload'});if(libre())location.reload();}catch(e){}}
mira();document.addEventListener('visibilitychange',mira);window.addEventListener('pageshow',function(e){if(e.persisted)mira();});})();
// movimiento: las ventanas salen de donde se toca y las listas entran escalonadas la primera vez
(function(){var P=HTMLDialogElement.prototype,abre=P.showModal,x=null,y,t=0,quieto=matchMedia('(prefers-reduced-motion:reduce)');
document.addEventListener('pointerdown',function(e){x=e.clientX;y=e.clientY;t=Date.now();},{passive:true,capture:true});
document.addEventListener('touchstart',function(){},{passive:true}); // Safari solo marca lo pulsado si alguien escucha
P.showModal=function(){var s=this.style;s.removeProperty('--ox');s.removeProperty('--oy');abre.call(this);if(x===null||Date.now()-t>1500)return;var w=this.offsetWidth,h=this.offsetHeight;s.setProperty('--ox',(x-(innerWidth-w)/2)+'px');s.setProperty('--oy',(y-(innerHeight-h)/2)+'px');};
var c=document.querySelector('#pan,#app'),k='vista:'+location.pathname,q='.card,.gru,.pr';if(!c||quieto.matches)return;try{if(sessionStorage.getItem(k))return;}catch(e){return;}
var o=new MutationObserver(function(){var l=[].filter.call(c.querySelectorAll(q),function(e){var r=e.getBoundingClientRect();return r.height&&r.top<innerHeight&&!e.parentElement.closest(q);});if(!l.length)return;o.disconnect();try{sessionStorage.setItem(k,1);}catch(e){}
l.slice(0,12).forEach(function(e,i){e.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:260,delay:i*35,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'});});});o.observe(c,{childList:true,subtree:true});})();
