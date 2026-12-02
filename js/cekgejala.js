let S = []; 
let DUR = -1; 
let AGE = -1; 
const OBAT = DAFTAR_OBAT; 

const DURASI = ['Kurang dari 3 hari', '3–7 hari', 'Lebih dari 7 hari'];

const obatById = (id) => OBAT.find((o) => o.id === id);

const huruf = (s) => s.trim().charAt(0).toUpperCase() + s.trim().slice(1);

function cari(q) {
  q = q.toLowerCase().trim();
  if (!q) return [];

  return Object.keys(PANDUAN).filter((k) => {
    if (k.toLowerCase().includes(q)) return true;
    return KATA_KUNCI[k].some((w) => w.includes(q) || (w.length > 3 && q.includes(w)));
  });
}

const cepat = chipGroup($('cepat'), Object.keys(PANDUAN), {
  multi: true,
  onChange: (v) => {
    S = [...S.filter((s) => !PANDUAN[s]), ...v].slice(0, 3);
    gambar();
  }
});

chipGroup($('usia'), ['18 tahun ke atas', 'Di bawah 18 tahun'], {
  onChange: (v) => {
    AGE = v[0].startsWith('Di bawah') ? 1 : 0;
  }
});

chipGroup($('durasi'), DURASI, {
  onChange: (v) => {
    DUR = DURASI.indexOf(v[0]);
  }
});

function gambar() {
  $('terpilih').innerHTML = S.length
    ? S.map(
        (s, i) => `<button type="button" class="chip btn btn-primary" aria-pressed="true"
          data-i="${i}" aria-label="Hapus ${esc(s)}">${esc(s)} ×</button>`
      ).join('')
    : '<span class="text-secondary">Belum ada gejala dipilih.</span>';

  cepat.set(S.filter((s) => PANDUAN[s]));
  sessionStorage.setItem('ks_gejala', JSON.stringify(S));
}

function tambah(nama) {
  if (!S.includes(nama) && S.length < 3) S.push(nama);
  gambar();
}

function dariTeks(q) {
  const cocok = cari(q);
  (cocok.length ? cocok : [huruf(q)]).forEach(tambah);
}

$('terpilih').onclick = (e) => {
  const tombol = e.target.closest('.chip');
  if (!tombol) return;
  S.splice(Number(tombol.dataset.i), 1);
  gambar();
};

$('q').oninput = () => {
  const cocok = cari($('q').value)
    .filter((k) => !S.includes(k))
    .slice(0, 5);

  $('saran').innerHTML = cocok
    .map(
      (k) => `<button type="button" class="chip btn btn-outline-primary" data-n="${k}">+ ${k}</button>`
    )
    .join('');
};

$('saran').onclick = (e) => {
  const tombol = e.target.closest('.chip');
  if (!tombol) return;
  tambah(tombol.dataset.n);
  $('q').value = '';
  $('saran').innerHTML = '';
};

$('form-gejala').onsubmit = (e) => {
  e.preventDefault();
  const q = $('q').value;
  if (q.trim()) dariTeks(q);
  $('q').value = '';
  $('saran').innerHTML = '';
};

if (param('q')) dariTeks(param('q'));
else gambar();

function skor(kondisi) {
  const dikenal = S.filter((x) => PANDUAN[x]);
  if (!dikenal.length) return 0;

  const cocok = dikenal.filter((x) => kondisi.gejala.includes(x)).length;
  if (!cocok) return 0;

  let nilai = (cocok / dikenal.length) * 0.6 + (cocok / kondisi.gejala.length) * 0.4;

  if (kondisi.wajib && !dikenal.some((x) => kondisi.wajib.includes(x))) nilai *= 0.5;
  if (kondisi.minDurasi && DUR < kondisi.minDurasi) nilai *= 0.3;
  if (kondisi.nama.startsWith('Flu') && DUR === 2) nilai *= 0.6;

  return nilai;
}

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

$('btn-hasil').onclick = () => {
  if (!S.length) {
    $('hasil').innerHTML = '<p class="text-secondary">Pilih minimal satu gejala dulu.</p>';
    return;
  }

  const urut = KONDISI.map((k) => [k, skor(k)])
    .filter((x) => x[1] >= 0.25)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  let h = '';
  if (S.includes('Demam') && DUR < 0) {
    h += '<p class="text-secondary">Tip: isi sudah berapa lama gejalamu ' +
      'supaya hasilnya lebih tepat.</p>';
  }

  h += `<h2 class="h4">Kemungkinan kondisi</h2>
    <p class="text-secondary">Ini hanya kemungkinan berdasarkan gejala yang kamu tulis, bukan
    diagnosis. Banyak penyakit punya gejala awal yang mirip.</p>`;

  if (urut.length) {
    h += urut
      .map(([k, nilai]) => {
        let label = 'Kurang kuat, tetap perlu diwaspadai';
        if (nilai >= 0.7) label = 'Cukup sesuai';
        else if (nilai >= 0.45) label = 'Mungkin';

        return `
        <div class="card card-body mb-3">
          <span class="badge ks-tag align-self-start">${label}</span>
          <h3 class="h5 text-primary mt-2">${k.nama}</h3>
          <p class="mb-2">${k.deskripsi}</p>
          <p class="text-secondary"><b>Ciri yang sering muncul:</b> ${k.ciri}</p>
          <div class="alert alert-danger mb-0">
            <b>Periksa ke tenaga kesehatan jika:</b> ${k.periksa}
          </div>
        </div>`;
      })
      .join('');
  } else {
    h += `<div class="card card-body"><p class="mb-0">Belum ada kondisi yang cocok. Coba
      tambahkan gejala lain atau konsultasi dengan dokter.</p></div>`;
  }

  h += htmlObat();

  const rawat = S.map((k) => [
    esc(k),
    `<ol class="mb-0">${(PANDUAN[k] || UMUM).map((x) => `<li>${x}</li>`).join('')}</ol>`
  ]);
  h += '<h2 class="h4 mt-4">Perawatan awal di rumah</h2>' + accordion('rawat', rawat);

  h += `
    <div class="d-flex flex-wrap gap-2 my-4">
      <a class="btn btn-primary" href="konsultasi.html">Konsultasi dokter</a>
      <a class="btn btn-outline-primary" href="apotek.html">Beli obat</a>
      <a class="btn btn-outline-primary" target="_blank" rel="noopener"
        href="https://www.google.com/maps/search/puskesmas+terdekat">Faskes terdekat</a>
    </div>
    <p class="text-secondary">Memastikan penyakit memerlukan pemeriksaan dokter dan, bila perlu,
    tes laboratorium. Sumber: [nama dokter atau lembaga], diperbarui [tanggal].</p>`;

  $('hasil').innerHTML = h;
};

$('hasil').onclick = (e) => {
  const tombol = e.target.closest('[data-obat]');
  if (!tombol) return;
  Cart.add(tombol.dataset.obat);
  tombol.textContent = 'Ditambahkan ✓';
};
