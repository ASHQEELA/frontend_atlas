/* Shared, dependency-free persistence and search helpers. Existing keys remain unchanged. */
(function(root){'use strict';
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
function read(key,fallback,valid=()=>true){try{const raw=root.localStorage.getItem(key);if(raw===null)return fallback;const v=JSON.parse(raw);return valid(v)?v:fallback}catch{return fallback}}
function write(key,value){try{root.localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
function matches(query,text){return String(query).trim().toLowerCase().split(/\s+/).every(w=>String(text).toLowerCase().includes(w))}
root.AtlasCore=Object.freeze({read,write,matches,object});
})(globalThis);
