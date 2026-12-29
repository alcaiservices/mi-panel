// Enseña los avisos de gastos compartidos. No guarda ninguna página: la app siempre se carga de internet.
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
function mias(){return self.clients.matchAll({type:'window',includeUncontrolled:true});}
self.addEventListener('push',function(e){var d={};try{d=e.data.json();}catch(x){}
 e.waitUntil(Promise.all([self.registration.showNotification(String(d.t||'Vidaria'),{body:String(d.b||'Hay novedades en un grupo compartido.'),icon:'icono-192.png',lang:'es',tag:d.k||undefined,data:/^compartidos\.html(#g=[0-9a-f-]{36})?$/.test(d.u)?d.u:'compartidos.html'}),
  mias().then(function(l){l.forEach(function(c){c.postMessage('gasto');});})]));});
self.addEventListener('notificationclick',function(e){e.notification.close();var u=new URL(e.notification.data||'compartidos.html',self.registration.scope).href;
 e.waitUntil(mias().then(function(l){var c=l[0];if(!c)return self.clients.openWindow(u);return c.focus().then(function(w){return (w||c).navigate(u);}).catch(function(){return self.clients.openWindow(u);});}));});
