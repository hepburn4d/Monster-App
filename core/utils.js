/* Shared, side-effect-free helpers used by feature modules. */
(function(){
  'use strict';
  const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,char=>({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
  }[char]));
  const pick=items=>items[Math.floor(Math.random()*items.length)];
  Object.defineProperty(window,'DMUtils',{
    value:Object.freeze({escapeHtml,pick}),
    configurable:false,
    enumerable:false,
    writable:false
  });
})();
