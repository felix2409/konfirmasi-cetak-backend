// File: api/getOrder.js

export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method === 'GET') {
        const { id } = req.query; // Mengambil ID dari URL, misal: /api/getOrder?id=ORD-XYZ

        if (!id) {
            return res.status(400).json({ success: false, message: 'ID Pesanan tidak ditemukan' });
        }

        // TODO: Tarik data dari Database berdasarkan ID pesanan
        // Di bawah ini adalah contoh data dummy untuk testing frontend

        const dummyData = [
            {
                category: "File Biasa",
                details: [
                    { label: "Bahan kertas apa", value: "Art Paper 260" },
                    { label: "Total cetak", value: "100 pcs" }
                ]
            }
        ];

        return res.status(200).json({
            success: true,
            orderId: id,
            status_konfirmasi: "pending",
            data: dummyData
        });
    }

    return res.status(405).json({ message: 'Method Not Allowed' });
}