function deepCopy(obj, hash = new WeakMap()) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (hash.has(obj)) return hash.get(obj); // 防止循环引用
  const copy = Array.isArray(obj) ? [] : {};
  hash.set(obj, copy);
  for (let key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      copy[key] = deepCopy(obj[key], hash);
    }
  }
  return copy;
}
