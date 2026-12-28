'use client'
import { useState } from 'react'

// DATA CONTOH (fiktif). Bagian inilah yang boleh diubah.
const data = {
  nama: 'Bu** Sa*****',
  jatuhTempo: '4 Januari 2027',
  angsuran: 1250000,
  sudahDibayar: 16, // jumlah angsuran yang sudah lunas
  tenor: 24,
  diperbarui: '28 Desember 2026',
}

const caraBayar = ['BRImo', 'ATM BRI', 'Teller', 'Autodebet', 'AgenBRILink']

export default function InfoAngsuran() {
  const [pesan, setPesan] = useState('')
  const [tanggalJanji, setTanggalJanji] = useState('')
  const kartu = 'bg-white rounded-2xl shadow p-5'
  const tombol = 'w-full rounded-xl bg-blue-700 text-white font-semibold py-3'

  return (
    <main className="max-w-md w-full mx-auto p-4 space-y-4 text-gray-900">
      <header>
        <h1 className="text-2xl font-bold text-blue-800">Info Angsuran Saya</h1>
        <p className="text-sm text-gray-600">Halo, {data.nama}. Prototipe mahasiswa dengan data fiktif.</p>
      </header>

      <section className={kartu}>
        <p>Jatuh tempo</p>
        <p className="text-3xl font-bold">{data.jatuhTempo}</p>
        <p className="mt-3">Jumlah angsuran</p>
        <p className="text-3xl font-bold">Rp{data.angsuran.toLocaleString('id-ID')}</p>
      </section>

      <section className={kartu}>
        <p className="font-semibold">Sisa {data.tenor - data.sudahDibayar} kali angsuran</p>
        <p className="text-sm">{data.sudahDibayar} dari {data.tenor} sudah dibayar</p>
        <progress className="w-full" value={data.sudahDibayar} max={data.tenor} />
        <p className="text-sm text-gray-600">Data diperbarui {data.diperbarui}</p>
      </section>

      <section className={kartu}>
        <p className="font-semibold">Cara bayar</p>
        <ul className="list-disc pl-5">
          {caraBayar.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <p className="text-sm text-gray-600">Pastikan kanal yang tersedia ke unit.</p>
      </section>

      <section className={`${kartu} space-y-3`}>
        <button className={tombol} onClick={() => setPesan('Laporan dicatat (simulasi). Status lunas menunggu data pembayaran.')}>
          Saya sudah bayar
        </button>
        <label className="block text-sm">
          Saya akan bayar tanggal
          <input type="date" value={tanggalJanji} onChange={(e) => setTanggalJanji(e.target.value)}
            className="block w-full border rounded-lg p-2 mt-1" />
        </label>
        <button className={tombol} onClick={() => setPesan(tanggalJanji
          ? 'Janji bayar dicatat (simulasi). Tanggal jatuh tempo tidak berubah.'
          : 'Pilih tanggal dulu.')}>
          Kirim janji bayar
        </button>
        <a className="block text-center text-blue-700 underline" target="_blank" rel="noreferrer"
          href={`https://wa.me/?text=${encodeURIComponent('Halo, saya ingin bertanya tentang angsuran saya.')}`}>
          Hubungi mantri saya
        </a>
        {pesan && <p role="status" className="rounded-lg bg-blue-50 p-3">{pesan}</p>}
      </section>
    </main>
  )
}
