// File: api/saveOrder.js

export default async function handler(req, res) {
    // 1. Konfigurasi CORS (Cross-Origin Resource Sharing)
    // Wajib ada agar frontend dari domain GitHub Pages bisa mengakses API ini
    res.setHeader('Access-Control-Allow-Origin', '*'); // Ganti '*' dengan URL GitHub Pages kamu untuk lebih aman
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Tangani preflight request dari browser
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    // 2. Logika Utama (Hanya menerima method POST)
    if (req.method === 'POST') {
        try {
            const orderData = req.body; // Data dari globalOrders di frontend

            // TODO: Di sinilah nantinya kamu menambahkan script untuk menyimpan 'orderData' ke Database (misal: MongoDB / Supabase)
            // Karena Vercel Serverless tidak bisa menyimpan file secara lokal.

            // Simulasi pembuatan ID Antrean Unik
            const uniqueId = 'ORD-' + Math.random().toString(36).substr(2, 6).toUpperCase();

            // Kirim respons sukses kembali ke frontend
            return res.status(200).json({
                success: true,
                message: 'Data berhasil diterima oleh server',
                orderId: uniqueId,
                data: orderData
            });

        } catch (error) {
            return res.status(500).json({ success: false, message: 'Terjadi kesalahan pada server' });
        }
    }

    // Tolak metode selain POST dan OPTIONS
    return res.status(405).json({ message: 'Method Not Allowed' });
}