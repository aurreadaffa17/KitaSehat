const $ = (id) => document.getElementById(id);
const esc = (s) => { 
    const d = document.createElement('div'); 
    d.textContent = s; 
    return d.innerHTML; 
};

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID');

const param = (k) => new URLSearchParams(location.search).get(k);

const store = {
    get(k, d) { 
        try { 
            const v = JSON.parse(localStorage.getItem(k)); 
            return v === null ? d : v; 
        } catch (e) { 
            return d;
        } 
    },
    set(k, v) {
        try { 
            localStorage.setItem(k, JSON.stringify(v));
        } catch (e) {} 
    }
};

function chipGroup(el, items, opsi = {}) {
    let pilih = opsi.awal || [];
    const gambar = () => {
        el.innerHTML = items
        .map((t) => {
            const aktif = pilih.includes(t);
            return `<button type="button" class="chip btn btn-outline-primary${aktif ? ' active' : ''}" aria-pressed="${aktif}">${esc(t)}</button>`;
        })
        .join('');
    };

    el.onclick = (e) => {
        const tombol = e.target.closest('.chip');
        if (!tombol) return;
        const teks = tombol.textContent;

        if (opsi.multi) {
            pilih = pilih.includes(teks) ? pilih.filter((x) => x !== teks) : [...pilih, teks];
        } else {
            pilih = [teks];
        }
        gambar();
        if (opsi.onChange) opsi.onChange(pilih);
    };

    gambar();
    return {
        set(v) {
            pilih = v;
            gambar();
        },
        get: () => pilih
    };
}

function accordion(id, items) {
    const isi = items
        .map(
            (x, i) => `
        <div class="accordion-item">
            <h3 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#${id}-${i}">${x[0]}</button>
            </h3>
            <div id="${id}-${i}" class="accordion-collapse collapse" data-bs-parent="#${id}">
                <div class="accordion-body">${x[1]}</div>
            </div>
        </div>`
        )
        .join('');
    return `<div class="accordion" id="${id}">${isi}</div>`;
}

function bukaMaps(q, ll) {
    const alamat = 'https://www.google.com/maps/search/' + encodeURIComponent(q);
    window.open(alamat + (ll ? '/@' + ll + ',15z' : ''), '_blank', 'noopener');
}

//DATA OBAT 
const DAFTAR_OBAT = [
    { id: 'parasetamol', nama: 'Parasetamol 500 mg', kemasan: 'Strip 10 tablet', harga: 5000, kategori: 'Demam dan flu', gambar: 'assets/obat1.png' },
    { id: 'sirup-batuk', nama: 'Obat batuk sirup', kemasan: 'Botol 60 ml', harga: 15000, kategori: 'Demam dan flu', gambar: 'assets/obat2.png' },
    { id: 'oralit', nama: 'Oralit', kemasan: 'Sachet', harga: 3000, kategori: 'Pencernaan' , gambar: 'assets/obat3.png'},
    { id: 'antasida', nama: 'Antasida tablet kunyah', kemasan: 'Strip 10 tablet', harga: 8000, kategori: 'Pencernaan', gambar: 'assets/obat4.png' },
    { id: 'vit-c', nama: 'Vitamin C 500 mg', kemasan: 'Botol 30 tablet', harga: 25000, kategori: 'Vitamin', gambar: 'assets/obat5.png' },
    { id: 'zinc', nama: 'Zinc 20 mg', kemasan: 'Strip 10 tablet', harga: 20000, kategori: 'Vitamin', gambar: 'assets/obat6.png' },
    { id: 'Ibuprofen', nama: 'Ibuprofen 200 mg', kemasan: 'Strip 10 tablet', harga: 3500, kategori: 'Demam dan flu', gambar: 'assets/obat7.png' }, 
    { id: 'Bromhexine', nama: 'Bromhexine 8 mg', kemasan: 'Strip 10 tablet', harga: 1500, kategori: 'Demam dan flu', gambar: 'assets/obat8.png' },
    { id: 'Guaifenesin', nama: 'Guaifenesin 100 mg', kemasan: 'Strip 10 tablet', harga: 1300, kategori: 'Demam dan flu', gambar: 'assets/obat9.png' },
    { id: 'Attapulgite', nama: 'Attapulgite 600 mg', kemasan: 'Strip 10 tablet', harga: 4500, kategori: 'Pencernaan', gambar: 'assets/obat10.png' },
    { id: 'Vermoran Mebendazole', nama: 'Vermoran Mebendazole 500 mg', kemasan: 'Strip 10 tablet', harga: 9000, kategori: 'Pencernaan', gambar: 'assets/obat11.png' },
    { id: 'Antasida DOEN Suspensi', nama: 'Antasida DOEN Suspensi', kemasan: 'Botol 60 ml', harga: 7000, kategori: 'Pencernaan', gambar: 'assets/obat12.png' },
    { id: 'IPI B', nama: 'IPI Vitamin B Complex', kemasan: 'Botol 45 tablet', harga: 8000, kategori: 'Vitamin', gambar: 'assets/obat13.png' },
    { id: 'IPI B12', nama: 'IPI Vitamin B12', kemasan: 'Botol 45 tablet', harga: 7000, kategori: 'Vitamin', gambar: 'assets/obat14.png' },
    { id: 'IPI B1', nama: 'IPI Vitamin B1', kemasan: 'Botol 45 tablet', harga: 7700, kategori: 'Vitamin', gambar: 'assets/obat15.png' },
    { id: 'IPI D', nama: 'IPI Vitamin D3 1000 IU', kemasan: 'Botol 30 tablet', harga: 8000, kategori: 'Vitamin', gambar: 'assets/obat6.png' },
    { id: 'IPI E', nama: 'IPI Vitamin E', kemasan: 'Botol 30 tablet', harga: 12000, kategori: 'Vitamin', gambar: 'assets/obat17.png' },
    { id: 'IPI A', nama: 'IPI Vitamin A', kemasan: 'Botol 45 tablet', harga: 7000, kategori: 'Vitamin', gambar: 'assets/obat18.png' },
    { id: 'IPI D3', nama: 'IPI Vitamin D3 + K2', kemasan: 'Botol 25 tablet', harga: 13000, kategori: 'Vitamin', gambar: 'assets/obat19.png' },
    { id: 'hevit', nama: 'Hevit-C 1000 mg', kemasan: 'Strip 10 tablet', harga: 10000, kategori: 'Vitamin', gambar: 'assets/obat20.png' },
    { id: 'OBH', nama: 'OBH Combi Batuk Berdahak', kemasan: 'Botol 100 ml', harga: 20000, kategori: 'Demam dan flu', gambar: 'assets/obat21.png' }
];

//DATA DOKTER
const DAFTAR_DOKTER = [
    { id: 0, nama: 'dr. Bagas Pratama', spesialis: 'Dokter umum', level: 1, online: true },
    { id: 1, nama: 'dr. Amanda Putri', spesialis: 'Dokter umum', level: 1, online: false },
    { id: 2, nama: 'dr. Nadya Kusuma, Sp.KK', spesialis: 'Kulit dan kelamin', level: 2, online: true },
    { id: 3, nama: 'dr. Hendra Wijaya, Sp.KJ', spesialis: 'Kesehatan jiwa', level: 3, online: false },
    { id: 4, nama: 'dr. Clara Salsabila, S.Gz', spesialis: 'Gizi', level: 2, online: true },
    { id: 5, nama: 'dr. Reza Mahendra', spesialis: 'Dokter umum', level: 1, online: true },
    { id: 6, nama: 'dr. Maya Sari, Sp.DV', spesialis: 'Kulit dan kelamin', level: 2, online: false },
    { id: 7, nama: 'dr. Dimas Anggara, Sp.KJ', spesialis: 'Kesehatan jiwa', level: 3, online: true },
    { id: 8, nama: 'dr. Siti Rahmawati, Sp.GK', spesialis: 'Gizi', level: 2, online: true },
    { id: 9, nama: 'dr. Kevin Sanjaya, Sp.KK', spesialis: 'Kulit dan kelamin', level: 2, online: true }
];