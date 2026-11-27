INSERT INTO legal_stories (title, theme, description)
VALUES
    (
        'Permasalahan dalam Transaksi Jual Beli',
        'jual-beli',
        'Kasus Jual Beli Tanah: Memahami legalitas sertifikat, PPJB, dan prosedur balik nama yang aman.'
    ),
    (
        'Permasalahan dalam Perjanjian Sewa Menyewa',
        'sewa-menyewa',
        'Kasus Sewa Menyewa: Memahami hak dan kewajiban penyewa serta pemilik properti dalam perjanjian sewa.'
    ),
    (
        'Memahami Hak dan Kewajiban dalam Kontrak',
        'kontrak-kerja',
        'Kasus Kontrak Kerja: Memahami klausul PKWT/PKWTT, upah, penahanan ijazah, dan hak pekerja.'
    )
ON CONFLICT (theme) DO NOTHING;
