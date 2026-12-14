// lib/format.js
// Fungsi bantu untuk menampilkan angka dalam format Rupiah

// MySQL mengirim DECIMAL sebagai teks, misalnya "85000.00".
// Number() mengubah teks menjadi angka.
// toLocaleString() menambahkan titik ribuan dan dua angka desimal.

export function formatRupiah(harga) {
    return "Rp" + Number(harga).toLocaleString("id-ID", {
        minimumFractionDigits: 2
    });
}