// keranjang disimpan di browser (fazril), dipakai apotek, cek gejala, dan keranjang
const Cart = {
  // bentuknya { idProduk: jumlah }
  all() {
    return store.get("ks_cart", {});
  },
  count() {
    return Object.values(Cart.all()).reduce((a, b) => a + b, 0);
  },
  add(id) {
    const c = Cart.all();
    c[id] = (c[id] || 0) + 1;
    Cart.save(c);
  },
  dec(id) {
    const c = Cart.all();
    if (c[id] > 1) c[id]--;
    else delete c[id];
    Cart.save(c);
  },
  clear() {
    Cart.save({});
  },
  save(c) {
    store.set("ks_cart", c);
    document.dispatchEvent(new Event("cart:change"));
  },
};
