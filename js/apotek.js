// halaman apotek. daftar obat dari DAFTAR_OBAT (ada di util.js)
const OBAT = DAFTAR_OBAT;
let kategori = "Semua";
const hitung = () => {
  $("link-keranjang").textContent = "Keranjang (" + Cart.count() + ")";
};
function tampil() {
  const q = $("cari").value.toLowerCase();
  const hasil = OBAT.filter((o) => {
    const cocokKategori = kategori === "Semua" || o.kategori === kategori;
    return cocokKategori && o.nama.toLowerCase().includes(q);
  });
  $("produk").innerHTML = hasil.length
    ? hasil
        .map(
          (o) => `	
    <div class="col-6 col-lg-4">	
      <article class="card h-100">	
        <div class="obat-img" style="background-image: url('${o.gambar}')"></div>	
        <div class="card-body d-flex flex-column">	
          <span class="badge ks-tag align-self-start">Obat bebas</span>	
          <h3 class="h6 text-primary mt-2 mb-0">${o.nama}</h3>	
          <span class="text-secondary small">${o.kemasan}</span>	
          <div class="d-flex justify-content-between align-items-center mt-auto pt-3">	
            <b>${rupiah(o.harga)}</b>	
            <button class="btn btn-primary btn-sm" data-id="${o.id}">Tambah</button>	
          </div>	
        </div>	
      </article>	
    </div>`,
        )
        .join("")
    : '<p class="text-secondary">Tidak ada produk yang cocok.</p>';
}
chipGroup($("kategori"), ["Semua", "Demam dan flu", "Pencernaan", "Vitamin"], {
  awal: ["Semua"],
  onChange: (v) => {
    kategori = v[0];
    tampil();
  },
});
$("cari").oninput = tampil;
$("produk").onclick = (e) => {
  const tombol = e.target.closest("button");
  if (tombol) Cart.add(tombol.dataset.id);
};
document.addEventListener("cart:change", hitung);
hitung();
tampil();
