DROP DATABASE IF EXISTS carrent_clasic;
CREATE DATABASE carrent_clasic CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE carrent_clasic;

-- 1. Tabel Users (Admin & Penyewa)
CREATE TABLE users (
    id_user INT AUTO_INCREMENT PRIMARY KEY,
    nama_lengkap VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    no_telepon VARCHAR(20) NOT NULL,
    no_sim VARCHAR(30) DEFAULT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('penyewa', 'admin') NOT NULL DEFAULT 'penyewa',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Tabel Kategori Mobil
CREATE TABLE kategori_mobil (
    id_kategori INT AUTO_INCREMENT PRIMARY KEY,
    nama_kategori VARCHAR(50) NOT NULL UNIQUE,
    deskripsi VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- 3. Tabel Armada Mobil (Sudah dilengkapi kolom gambar)
CREATE TABLE mobil (
    id_mobil INT AUTO_INCREMENT PRIMARY KEY,
    id_kategori INT NOT NULL,
    merek VARCHAR(50) NOT NULL,
    model VARCHAR(60) NOT NULL,
    tahun YEAR NOT NULL,
    plat_nomor VARCHAR(20) NOT NULL UNIQUE,
    kursi TINYINT NOT NULL DEFAULT 4,
    transmisi VARCHAR(30) NOT NULL,
    bahan_bakar VARCHAR(30) NOT NULL,
    harga_per_hari INT NOT NULL,
    status ENUM('tersedia', 'disewa', 'perawatan') NOT NULL DEFAULT 'tersedia',
    gambar VARCHAR(255) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_mobil_kategori FOREIGN KEY (id_kategori) 
        REFERENCES kategori_mobil(id_kategori) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 4. Tabel Transaksi Sewa
CREATE TABLE transaksi_sewa (
    id_transaksi INT AUTO_INCREMENT PRIMARY KEY,
    kode_booking VARCHAR(25) NOT NULL UNIQUE,
    id_user INT NOT NULL,
    id_mobil INT NOT NULL,
    lokasi_ambil VARCHAR(100) NOT NULL,
    tanggal_ambil DATE NOT NULL,
    tanggal_kembali DATE NOT NULL,
    durasi_hari INT NOT NULL,
    total_harga INT NOT NULL,
    metode_pembayaran VARCHAR(50) NOT NULL,
    status_sewa ENUM('menunggu', 'aktif', 'selesai', 'dibatalkan') NOT NULL DEFAULT 'aktif',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_transaksi_user FOREIGN KEY (id_user) 
        REFERENCES users(id_user) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_transaksi_mobil FOREIGN KEY (id_mobil) 
        REFERENCES mobil(id_mobil) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ================= DATA AKUN (Sandi: password) =================
INSERT INTO users (nama_lengkap, email, no_telepon, no_sim, password, role) VALUES
('Administrator CRC', 'admin@carrentclasic.id', '081234567890', 'ADMIN-001', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'),
('Budi Santoso', 'budi@email.com', '081298765432', '980412345678', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'penyewa');

-- ================= DATA 3 KATEGORI =================
INSERT INTO kategori_mobil (id_kategori, nama_kategori, deskripsi) VALUES
(1, 'City Compact', 'Lincah untuk dalam kota, irit bahan bakar, dan mudah diparkir.'),
(2, 'Executive Sedan', 'Nyaman, bertenaga, dan berkelas untuk perjalanan bisnis maupun acara penting.'),
(3, 'Family SUV', 'Kabin lega untuk keluarga dan bagasi besar, tangguh untuk jarak jauh.');

-- ================= DATA 15 ARMADA & FOTO =================
INSERT INTO mobil (id_kategori, merek, model, tahun, plat_nomor, kursi, transmisi, bahan_bakar, harga_per_hari, status, gambar) VALUES
-- Kategori 1: City Compact
(1, 'Honda', 'Brio RS', 2024, 'B 1011 CRC', 5, 'CVT', 'Bensin', 350000, 'tersedia', 'honda brio.jpg'),
(1, 'Toyota', 'Agya GR Sport', 2024, 'B 1012 CRC', 5, 'CVT', 'Bensin', 360000, 'tersedia', 'toyota-agya-gr-sport.jpg'),
(1, 'Mazda', 'Mazda 2 Hatchback', 2024, 'B 1013 CRC', 5, 'Automatic', 'Bensin', 450000, 'tersedia', 'mazda-2-hatchback.jpg'),
(1, 'Suzuki', 'Baleno', 2024, 'B 1014 CRC', 5, 'Automatic', 'Bensin', 400000, 'tersedia', 'suzuki-baleno.jpg'),

-- Kategori 2: Executive Sedan
(2, 'Mercedes-Benz', 'E-Class E300', 2024, 'B 2021 CRC', 5, 'Automatic', 'Hybrid', 1350000, 'tersedia', 'mercedes-benz-e-class.jpg'),
(2, 'BMW', 'i5 M60', 2024, 'B 2022 CRC', 5, 'Automatic', 'Listrik', 1450000, 'tersedia', 'bmw-i5.jpg'),
(2, 'Audi', 'RS7 Sportback', 2024, 'B 2023 CRC', 4, 'Automatic', 'Bensin', 1650000, 'tersedia', 'audi-rs7.jpg'),
(2, 'Genesis', 'G80 Electrified', 2024, 'B 2024 CRC', 5, 'Automatic', 'Listrik', 1400000, 'tersedia', 'genesis-g80.jpg'),
(2, 'Nissan', 'Skyline GT-R R34', 2002, 'B 2034 CRC', 4, 'Manual', 'Bensin', 1800000, 'tersedia', 'nissan-skyline-gtr-r34.jpg'),
(2, 'Nissan', 'Silvia S15 Spec-R', 2002, 'B 2015 CRC', 4, 'Manual', 'Bensin', 1500000, 'tersedia', 'nissan-silvia-s15.jpg'),

-- Kategori 3: Family SUV
(3, 'Toyota', 'Rush GR Sport', 2024, 'B 3031 CRC', 7, 'Automatic', 'Bensin', 550000, 'tersedia', 'toyota-rush-gr.jpg'),
(3, 'Suzuki', 'XL7 Hybrid', 2024, 'B 3032 CRC', 7, 'Automatic', 'Hybrid', 520000, 'tersedia', 'suzuki-xl7.jpg.jpg'),
(3, 'Mitsubishi', 'Xpander Cross', 2024, 'B 3033 CRC', 7, 'CVT', 'Bensin', 580000, 'tersedia', 'xpander-cross.jpg'),
(3, 'Chery', 'Tiggo 8 Pro Max', 2024, 'B 3034 CRC', 7, 'Automatic', 'Bensin', 750000, 'tersedia', 'chery-tiggo-8-promax.jpg'),
(3, 'Lexus', 'RZ 450e Luxury', 2024, 'B 3035 CRC', 5, 'Automatic', 'Listrik', 1550000, 'tersedia', 'lexus-rz.jpg');

-- Contoh 1 Transaksi Awal
INSERT INTO transaksi_sewa (kode_booking, id_user, id_mobil, lokasi_ambil, tanggal_ambil, tanggal_kembali, durasi_hari, total_harga, metode_pembayaran, status_sewa) VALUES
('CRC-20261207-001', 2, 1, 'Jakarta Selatan', '2026-12-07', '2026-12-09', 2, 700000, 'Transfer bank', 'selesai');