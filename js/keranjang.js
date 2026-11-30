// halaman keranjang dan form pesan. pesanan disimpan di localStorage (ks_orders)
const ONGKIR = 8000; // contoh aja
const OBAT = DAFTAR_OBAT;
const BAYAR = [
  "Transfer bank (virtual account)",
  "E-wallet (GoPay, OVO, DANA)",
  "QRIS",
  "Bayar di tempat (COD)",
];
const obatById = (id) => OBAT.find((o) => o.id === id);
function gambar() {
  const isi = Cart.all();
  const ids = Object.keys(isi).filter((id) => obatById(id));
  let subtotal = 0;
  $("kosong").hidden = ids.length > 0;
  $("isi").hidden = ids.length === 0;
  $("daftar").innerHTML = ids
    .map((id) => {
      const o = obatById(id);
      const n = isi[id];
      subtotal += o.harga * n;
      return `
      <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
        <div>
          <b>${o.nama}</b>
          <div class="text-secondary small">${o.kemasan} · ${rupiah(o.harga)}</div>
        </div>
        <div class="d-flex align-items-center gap-2">
          <button class="btn btn-outline-primary btn-sm" data-id="${id}" data-d="-1"
            aria-label="Kurangi">−</button>
          <b>${n}</b>
          <button class="btn btn-outline-primary btn-sm" data-id="${id}" data-d="1"
            aria-label="Tambah">+</button>	
        </div>	
      </div>`;
    })
    .join("");
  $("sub").textContent = rupiah(subtotal);
  $("ongkir").textContent = ids.length ? rupiah(ONGKIR) : "-";
  $("total").textContent = rupiah(subtotal + (ids.length ? ONGKIR : 0));
}
$("daftar").onclick = (e) => {
  const tombol = e.target.closest("button");
  if (!tombol) return;
  if (Number(tombol.dataset.d) > 0) Cart.add(tombol.dataset.id);
  else Cart.dec(tombol.dataset.id);
  gambar();
};
function tampilkanSelesai(p) {
  const daftarObat = p.items
    .map((i) => `<div>${esc(i.nama)} × ${i.qty}</div>`)
    .join("");
  $("selesai").innerHTML = `	
    <div class="card card-body mx-auto" style="max-width: 560px">
      <h2 class="text-center">Pesanan diterima</h2>
      <p class="text-secondary text-center">
        Nomor pesanan: <b>${p.no}</b>. Pesananmu tersimpan di akun dan bisa dilihat di menu
        "Pesanan saya".
      </p>
      <div class="py-2 border-top">${daftarObat}</div>
      <div class="d-flex justify-content-between py-2 border-top">
        <span>Penerima</span>
        <span class="text-end">${esc(p.penerima)}<br />${esc(p.hp)}</span>
      </div>
      <div class="d-flex justify-content-between py-2 border-top">
        <span>Alamat</span>
        <span class="text-end">${esc(p.alamat)}, ${esc(p.kota)} ${esc(p.pos)}</span>
      </div>
      <div class="d-flex justify-content-between py-2 border-top">
        <span>Pembayaran</span><span class="text-end">${esc(p.bayar)}</span>
      </div>
      <div class="d-flex justify-content-between py-2 border-top">
        <b>Total</b><b>${rupiah(p.total)}</b>
      </div>
      <a class="btn btn-primary w-100 mt-2" href="pesanan.html">Lihat pesanan saya</a>
    </div>`;
  $("isi").hidden = true;
  $("kosong").hidden = true;
  $("selesai").hidden = false;
}
function pesan() {
  const bayar = document.querySelector("input[name=bayar]:checked");
  $("galat").hidden = true;
  try {
    // susun barang dari keranjang, harga diambil dari data obat
    const items = [];
    let subtotal = 0;
    const isi = Cart.all();
    Object.keys(isi).forEach((id) => {
      const o = obatById(id);
      if (!o) return;
      items.push({
        id: o.id,
        nama: o.nama,
        kemasan: o.kemasan,
        harga: o.harga,
        qty: isi[id],
      });
      subtotal += o.harga * isi[id];
    });
    if (!items.length) throw new Error("Keranjang masih kosong");
    const hp = $("hp").value.trim();
    const pos = $("pos").value.trim();
    if (!/^\+?[0-9]{8,15}$/.test(hp))
      throw new Error("Nomor HP tidak valid (8-15 angka)");
    if (!/^[0-9]{5}$/.test(pos)) throw new Error("Kode pos harus 5 angka");
    if (!bayar || !BAYAR.includes(bayar.value))
      throw new Error("Pilih metode pembayaran");
    const semua = store.get("ks_orders", []);
    const pesanan = {
      no: "KS-" + String(semua.length + 1).padStart(4, "0"),
      userId: Auth._u.id,
      items,
      subtotal,
      ongkir: ONGKIR,
      total: subtotal + ONGKIR,
      penerima: $("nama").value.trim(),
      hp,
      alamat: $("alamat").value.trim(),
      kota: $("kota").value.trim(),
      pos,
      catatan: $("catatan").value.trim(),
      bayar: bayar.value,
      status: "Diproses",
      waktu: new Date().toISOString(),
    };
    semua.push(pesanan);
    store.set("ks_orders", semua);
    Cart.clear();
    tampilkanSelesai(pesanan);
  } catch (e) {
    $("galat").textContent = e.message;
    $("galat").hidden = false;
  }
}
// login baru diminta pas checkout
$("form-pesan").onsubmit = (e) => {
  e.preventDefault();
  Auth.need(pesan);
};
gambar();
