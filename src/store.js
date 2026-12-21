// Un petit magasin clé/valeur sur IndexedDB.
let dbp;
const open = () => (dbp ??= new Promise((ok, ko) => {
  const r = indexedDB.open('fonte', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kv');
  r.onsuccess = () => ok(r.result);
  r.onerror = () => { dbp = null; ko(r.error); };
}));
export async function get(k) {
  const db = await open();
  return new Promise((ok, ko) => {
    const r = db.transaction('kv').objectStore('kv').get(k);
    r.onsuccess = () => ok(r.result);
    r.onerror = () => ko(r.error);
  });
}
export async function set(k, v) {
  const db = await open();
  return new Promise((ok, ko) => {
    const t = db.transaction('kv', 'readwrite');
    v === undefined ? t.objectStore('kv').delete(k) : t.objectStore('kv').put(v, k);
    t.oncomplete = () => ok();
    t.onerror = t.onabort = () => ko(t.error);
  });
}
