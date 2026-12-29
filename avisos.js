// Avisos en este dispositivo cuando alguien añade un gasto a un grupo
var AV=(function(){var est='no',ios=/iPhone|iPad|iPod/.test(navigator.userAgent),hay='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
function bytes(s){return Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),function(c){return c.charCodeAt(0);});}
async function reg(){await navigator.serviceWorker.register('avisos-sw.js');return navigator.serviceWorker.ready;}
function manda(s){var j=s.toJSON();return SB.datos('POST','rpc/guardar_aviso',{endpoint:j.endpoint,p256dh:j.keys.p256dh.replace(/=+$/,''),auth:j.keys.auth.replace(/=+$/,'')});}
async function mira(){if(!hay){est=ios&&!navigator.standalone?'instala':'no';return est;}
 if(Notification.permission==='denied')return est='negado';var r=await navigator.serviceWorker.getRegistration(),s=r&&await r.pushManager.getSubscription();
 if(!s||Notification.permission!=='granted')return est='puede';await manda(s);return est='si';}
return {mira:mira,estado:function(){return est;},
 // el permiso se pide lo primero: el iPhone solo lo deja justo después de tocar
 pon:async function(){var p=await Notification.requestPermission();if(p!=='granted'){est=p==='denied'?'negado':'puede';return est;}
  var k=await SB.datos('POST','rpc/clave_avisos',{});if(!k)throw new Error('clave');var r=await reg(),s=await r.pushManager.getSubscription();if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes(k)});await manda(s);return est='si';},
 quita:async function(){await SB.callaAvisos();return est='puede';}};})();
