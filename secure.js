// Chiffrement du jeton GitHub avec le mot de passe admin (PBKDF2 + AES-GCM)
const ZSecure = (() => {
  const enc = new TextEncoder(), dec = new TextDecoder();
  const toB64 = u8 => btoa(String.fromCharCode(...u8));
  const fromB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function key(password, salt){
    const base = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({name:'PBKDF2', salt, iterations:250000, hash:'SHA-256'}, base,
      {name:'AES-GCM', length:256}, false, ['encrypt','decrypt']);
  }
  return {
    async encrypt(text, password){
      const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
      const data = new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM', iv}, await key(password, salt), enc.encode(text)));
      return {salt:toB64(salt), iv:toB64(iv), data:toB64(data)};
    },
    async decrypt(box, password){
      const out = await crypto.subtle.decrypt({name:'AES-GCM', iv:fromB64(box.iv)}, await key(password, fromB64(box.salt)), fromB64(box.data));
      return dec.decode(out);
    }
  };
})();
