// riwayat pesanan. diambil dari localStorage, hanya milik akun yang login
function kartuPesanan(p) {
  const waktu = new Date(p.waktu).toLocaleString('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });
  const barang = p.items.map((i) => `<div>${esc(i.nama)} × ${i.qty}</div>`).join('');

  return `
    <div class="col-md-6">
      <article class="card card-body h-100">
        <div class="d-flex justify-content-between align-items-start gap-2">
          <div>
            <h3 class="h5 mb-0">${p.no}</h3>
            <span class="text-secondary small">${waktu}</span>
          </div>
          <span class="badge ks-tag">${esc(p.status)}</span>
        </div>
        <div class="py-2 my-2 border-top border-bottom">${barang}</div>
        <div class="small text-secondary">
          Dikirim ke ${esc(p.penerima)}, ${esc(p.alamat)}, ${esc(p.kota)} ${esc(p.pos)}<br />
          Pembayaran: ${esc(p.bayar)}
        </div>
        <div class="d-flex justify-content-between mt-2">
          <b>Total</b><b>${rupiah(p.total)}</b>
        </div>
      </article>
    </div>`;
}

function mulai() {
  if (!Auth._u) {
    $('daftar').innerHTML = `
      <div class="col-12">
        <div class="card card-body text-center">
          <p>Masuk dulu untuk melihat pesananmu.</p>
          <div><button class="btn btn-primary" id="btn-masuk">Log in</button></div>
        </div>
      </div>`;
    $('btn-masuk').onclick = () => Auth.need(() => location.reload());
    return;
  }

  const hasil = store.get('ks_orders', []).filter((o) => o.userId === Auth._u.id).reverse();

  $('daftar').innerHTML = hasil.length
    ? hasil.map(kartuPesanan).join('')
    : `<div class="col-12">
         <div class="card card-body text-center">
           <p>Belum ada pesanan.</p>
           <div><a class="btn btn-primary" href="apotek.html">Belanja di Apotek</a></div>
         </div>
       </div>`;
}

mulai();