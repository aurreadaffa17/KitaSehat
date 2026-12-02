function obatUntuk() {
  const id = [];

  const tambahObat = (x) => {
    if (!id.includes(x)) id.push(x);
  };

  S.forEach((k) => {
    if (['Demam', 'Sakit kepala', 'Nyeri otot', 'Sakit tenggorokan'].includes(k)) {
      tambahObat('parasetamol');
    }

    if (k === 'Batuk') {
      tambahObat('sirup-batuk');
      tambahObat('Bromhexine');
      tambahObat('Guaifenesin');
    }

    if (k === 'Diare') {
      tambahObat('oralit');
      tambahObat('zinc');
      tambahObat('Attapulgite');
    }

    if ((k === 'Nyeri perut' || k === 'Mual') && !S.includes('Diare')) {
      tambahObat('antasida');
      tambahObat('Antasida DOEN Suspensi');
    }

    if (['Sakit kepala', 'Nyeri otot'].includes(k)) {
      tambahObat('Ibuprofen');
    }

    if (['Nyeri otot', 'Sulit tidur'].includes(k)) {
      tambahObat('vit-c');
      tambahObat('IPI B');
      tambahObat('IPI B12');
      tambahObat('IPI B1');
      tambahObat('IPI D');
      tambahObat('IPI E');
    }

    if (k === 'Nyeri perut') {
      tambahObat('Vermoran Mebendazole');
    }
  });

  if (S.includes('Demam')) {
    return id.filter((x) => x !== 'Ibuprofen');
  }

  return id;
}

function htmlObat() {
  let h = '<h2 class="h4 mt-4">Rekomendasi obat dari apotek</h2>';

  if (S.includes('Demam') && DUR >= 1) {
    h += `
      <div class="alert alert-danger my-3">
        <b>Demam sudah berlangsung 3 hari atau lebih?</b>
        Sebaiknya segera periksa ke dokter. Obat yang ditampilkan hanya
        merupakan informasi produk, bukan pengganti pemeriksaan.
        Hindari ibuprofen bila dicurigai DBD.
      </div>`;
  }

  if (AGE < 0) {
    return (
      h +
      '<p class="text-secondary">Pilih usiamu di atas, lalu tekan lagi "Lihat kemungkinan" ' +
      'untuk melihat informasi obat.</p>'
    );
  }

  const daftar = obatUntuk();

  if (!daftar.length) {
    return (
      h +
      '<p class="text-secondary">Belum ada rekomendasi produk untuk gejala ini. ' +
      'Kamu dapat berkonsultasi dengan tenaga kesehatan.</p>'
    );
  }

  const kartu = daftar
    .map((id) => {
      const o = obatById(id);
      const r = REKOMENDASI[id];

      if (!o || !r) return '';

      const aturan =
        AGE === 1
          ? 'Untuk anak dan remaja, penggunaan obat harus disesuaikan dengan usia, berat badan, dan jenis produk. Tanyakan kepada apoteker atau dokter.'
          : r.dewasa;

      return `
        <div class="card card-body my-3">
          <span class="badge ks-tag align-self-start">Rekomendasi apotek</span>

          <h3 class="h5 text-primary mt-2">${esc(o.nama)}</h3>

          <span class="text-secondary">
            ${esc(r.fungsi)} · ${esc(o.kemasan)}
          </span>

          <p class="mt-3 mb-1"><b>Informasi penggunaan</b></p>
          <p class="mb-1">${esc(aturan)}</p>

          <p class="text-secondary">${esc(r.catatan)}</p>

          <p class="small text-secondary mb-2">
            Harga: Rp${Number(o.harga).toLocaleString('id-ID')}
          </p>

          <button class="btn btn-outline-primary align-self-start" data-obat="${esc(id)}">
            Tambah ke keranjang
          </button>
        </div>`;
    })
    .join('');

  return (
    h +
    kartu +
    `<p class="text-secondary">
      Informasi obat pada halaman ini merupakan rekomendasi simulasi untuk proyek KitaSehat.
      Pemilihan obat yang tepat tetap perlu mempertimbangkan kondisi pengguna dan konsultasi
      dengan apoteker atau dokter. Jangan menggunakan beberapa obat dengan kandungan yang sama
      secara bersamaan.
    </p>`
  );
}
