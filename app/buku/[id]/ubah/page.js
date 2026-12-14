
 // app/buku/[id]/ubah/page.js — form ubah buku (UPDATE)
import { notFound } from "next/navigation";
import db from "@/lib/db";
import FormBuku from "@/components/FormBuku";

export default async function HalamanUbahBuku({ params }) {
    const { id } = await params;

    // Ambil data buku berdasarkan ID
    const [hasilBuku] = await db.query(
        "SELECT * FROM buku WHERE id = ?",
        [id]
    );

    const buku = hasilBuku[0];

    // Jika buku tidak ditemukan
    if (!buku) notFound();

    // Ambil semua kategori untuk combobox
    const [daftarKategori] = await db.query(
        "SELECT id, nama FROM kategori ORDER BY nama"
    );

    return (
        <div>
            <h1>Ubah Buku</h1>
            <FormBuku
                daftarKategori={daftarKategori}
                buku={buku}
            />
        </div>
    );
}
