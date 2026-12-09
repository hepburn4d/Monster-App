/* Shared, defensive localStorage access. Feature keys and stored data shapes remain unchanged. */
(function(){
  'use strict';
  const storage = (() => {
    try { const probe='__dm_storage_probe__'; window.localStorage.setItem(probe,'1'); window.localStorage.removeItem(probe); return window.localStorage; }
    catch(error) { return null; }
  })();
  const api = {
    get available(){ return !!storage; },
    readRaw(key){ if(!storage)return null; try{return storage.getItem(key);}catch(error){return null;} },
    writeRaw(key,value){ if(!storage)return false; try{storage.setItem(key,String(value));return true;}catch(error){return false;} },
    read(key,fallback){ const raw=api.readRaw(key); if(raw===null)return fallback; try{return JSON.parse(raw);}catch(error){return fallback;} },
    write(key,value){ try{return api.writeRaw(key,JSON.stringify(value));}catch(error){return false;} },
    remove(key){ if(!storage)return false; try{storage.removeItem(key);return true;}catch(error){return false;} }
  };
  Object.defineProperty(window,'DMStorage',{value:Object.freeze(api),configurable:false,enumerable:false,writable:false});
})();
