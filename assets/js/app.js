// Data cadangan apabila API belum terhubung
const FALLBACK_CATEGORIES = [
    { id_kategori: 1, nama_kategori: 'City Compact', deskripsi: 'Lincah untuk dalam kota, irit bahan bakar, dan mudah diparkir.' },
    { id_kategori: 2, nama_kategori: 'Executive Sedan', deskripsi: 'Nyaman, bertenaga, dan berkelas untuk perjalanan bisnis maupun acara penting.' },
    { id_kategori: 3, nama_kategori: 'Family SUV', deskripsi: 'Kabin lega untuk keluarga dan bagasi besar, tangguh untuk jarak jauh.' }
];

const FALLBACK_CARS = [
    { id_mobil: 1, id_kategori: 1, nama_kategori: 'City Compact', merek: 'Honda', model: 'Brio RS', tahun: 2024, plat_nomor: 'B 1011 CRC', kursi: 5, transmisi: 'CVT', bahan_bakar: 'Bensin', harga_per_hari: 350000, status: 'tersedia', gambar: 'honda brio.jpg' },
    { id_mobil: 2, id_kategori: 1, nama_kategori: 'City Compact', merek: 'Toyota', model: 'Agya GR Sport', tahun: 2024, plat_nomor: 'B 1012 CRC', kursi: 5, transmisi: 'CVT', bahan_bakar: 'Bensin', harga_per_hari: 360000, status: 'tersedia', gambar: 'toyota-agya-gr-sport.jpg' },
    { id_mobil: 3, id_kategori: 1, nama_kategori: 'City Compact', merek: 'Mazda', model: 'Mazda 2 Hatchback', tahun: 2024, plat_nomor: 'B 1013 CRC', kursi: 5, transmisi: 'Automatic', bahan_bakar: 'Bensin', harga_per_hari: 450000, status: 'tersedia', gambar: 'mazda-2-hatchback.jpg' },
    { id_mobil: 4, id_kategori: 1, nama_kategori: 'City Compact', merek: 'Suzuki', model: 'Baleno', tahun: 2024, plat_nomor: 'B 1014 CRC', kursi: 5, transmisi: 'Automatic', bahan_bakar: 'Bensin', harga_per_hari: 400000, status: 'tersedia', gambar: 'suzuki-baleno.jpg' },
    { id_mobil: 5, id_kategori: 2, nama_kategori: 'Executive Sedan', merek: 'Mercedes-Benz', model: 'E-Class E300', tahun: 2024, plat_nomor: 'B 2021 CRC', kursi: 5, transmisi: 'Automatic', bahan_bakar: 'Hybrid', harga_per_hari: 1350000, status: 'tersedia', gambar: 'mercedes-benz-e-class.jpg' },
    { id_mobil: 6, id_kategori: 2, nama_kategori: 'Executive Sedan', merek: 'BMW', model: 'i5 M60', tahun: 2024, plat_nomor: 'B 2022 CRC', kursi: 5, transmisi: 'Automatic', bahan_bakar: 'Listrik', harga_per_hari: 1450000, status: 'tersedia', gambar: 'bmw-i5.jpg' },
    { id_mobil: 7, id_kategori: 2, nama_kategori: 'Executive Sedan', merek: 'Audi', model: 'RS7 Sportback', tahun: 2024, plat_nomor: 'B 2023 CRC', kursi: 4, transmisi: 'Automatic', bahan_bakar: 'Bensin', harga_per_hari: 1650000, status: 'tersedia', gambar: 'audi-rs7.jpg' },
    { id_mobil: 8, id_kategori: 2, nama_kategori: 'Executive Sedan', merek: 'Genesis', model: 'G80 Electrified', tahun: 2024, plat_nomor: 'B 2024 CRC', kursi: 5, transmisi: 'Automatic', bahan_bakar: 'Listrik', harga_per_hari: 1400000, status: 'tersedia', gambar: 'genesis-g80.jpg' },
    { id_mobil: 9, id_kategori: 2, nama_kategori: 'Executive Sedan', merek: 'Nissan', model: 'Skyline GT-R R34', tahun: 2002, plat_nomor: 'B 2034 CRC', kursi: 4, transmisi: 'Manual', bahan_bakar: 'Bensin', harga_per_hari: 1800000, status: 'tersedia', gambar: 'nissan-skyline-gtr-r34.jpg' },
    { id_mobil: 10, id_kategori: 2, nama_kategori: 'Executive Sedan', merek: 'Nissan', model: 'Silvia S15 Spec-R', tahun: 2002, plat_nomor: 'B 2015 CRC', kursi: 4, transmisi: 'Manual', bahan_bakar: 'Bensin', harga_per_hari: 1500000, status: 'tersedia', gambar: 'nissan-silvia-s15.jpg' },
    { id_mobil: 11, id_kategori: 3, nama_kategori: 'Family SUV', merek: 'Toyota', model: 'Rush GR Sport', tahun: 2024, plat_nomor: 'B 3031 CRC', kursi: 7, transmisi: 'Automatic', bahan_bakar: 'Bensin', harga_per_hari: 550000, status: 'tersedia', gambar: 'toyota-rush-gr.jpg' },
    { id_mobil: 12, id_kategori: 3, nama_kategori: 'Family SUV', merek: 'Suzuki', model: 'XL7 Hybrid', tahun: 2024, plat_nomor: 'B 3032 CRC', kursi: 7, transmisi: 'Automatic', bahan_bakar: 'Hybrid', harga_per_hari: 520000, status: 'tersedia', gambar: 'suzuki-xl7.jpg.jpg' },
    { id_mobil: 13, id_kategori: 3, nama_kategori: 'Family SUV', merek: 'Mitsubishi', model: 'Xpander Cross', tahun: 2024, plat_nomor: 'B 3033 CRC', kursi: 7, transmisi: 'CVT', bahan_bakar: 'Bensin', harga_per_hari: 580000, status: 'tersedia', gambar: 'xpander-cross.jpg' },
    { id_mobil: 14, id_kategori: 3, nama_kategori: 'Family SUV', merek: 'Chery', model: 'Tiggo 8 Pro Max', tahun: 2024, plat_nomor: 'B 3034 CRC', kursi: 7, transmisi: 'Automatic', bahan_bakar: 'Bensin', harga_per_hari: 750000, status: 'tersedia', gambar: 'chery-tiggo-8-promax.jpg' },
    { id_mobil: 15, id_kategori: 3, nama_kategori: 'Family SUV', merek: 'Lexus', model: 'RZ 450e Luxury', tahun: 2024, plat_nomor: 'B 3035 CRC', kursi: 5, transmisi: 'Automatic', bahan_bakar: 'Listrik', harga_per_hari: 1550000, status: 'tersedia', gambar: 'lexus-rz.jpg' }
];

// Foto sampul utama untuk tiap kategori di Halaman Depan & Langkah 1
const CATEGORY_COVER = {
    1: 'honda brio.jpg',
    2: 'mercedes-benz-e-class.jpg',
    3: 'xpander-cross.jpg'
};

let allCars = [];
let allCategories = [];
let currentUser = null;
let selectedCar = null;

document.addEventListener('DOMContentLoaded', async () => {
    feather.replace();
    initDefaultDates();
    await checkSession();
    await loadCarsAndCategories();
});

function initDefaultDates() {
    const today = new Date();
    const afterTwoDays = new Date();
    afterTwoDays.setDate(today.getDate() + 2);

    document.getElementById('search-ambil').value = today.toISOString().split('T')[0];
    document.getElementById('search-kembali').value = afterTwoDays.toISOString().split('T')[0];
}

function buildImgTag(fileName, altText) {
    const encodedPath = `assets/img/mobil/${encodeURIComponent(fileName)}`;
    return `<img src="${encodedPath}" alt="${altText}" class="car-photo" onerror="this.outerHTML='<span class=\\'placeholder-txt\\'>${altText}</span>'">`;
}

// ================= NAVIGASI VIEW =================
function showView(viewName) {
    ['landing', 'step1', 'step2', 'step3', 'login', 'admin', 'history'].forEach(v => {
        const el = document.getElementById('view-' + v);
        if (el) el.classList.add('hidden');
    });
    document.getElementById('view-' + viewName).classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (viewName === 'admin') loadAdminDashboard();
    if (viewName === 'history') loadUserHistory();
}

// ================= LOAD DATA ARMADA =================
async function loadCarsAndCategories() {
    try {
        const res = await fetch('api/mobil.php');
        const json = await res.json();
        if (json.status && json.data.mobil.length > 0) {
            allCars = json.data.mobil;
            allCategories = json.data.kategori;
        } else {
            allCars = FALLBACK_CARS;
            allCategories = FALLBACK_CATEGORIES;
        }
    } catch (err) {
        allCars = FALLBACK_CARS;
        allCategories = FALLBACK_CATEGORIES;
    }

    const availableCount = allCars.filter(c => c.status === 'tersedia').length;
    document.getElementById('hero-available-count').innerText = `${availableCount} Unit Siap Jalan`;

    renderCategoryCards('landing-category-grid', false);
    renderCategoryCards('step1-category-grid', true);
    populateCategorySelect();
}

function renderCategoryCards(containerId, isStep1) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    allCategories.forEach(cat => {
        const catId = parseInt(cat.id_kategori);
        const carsInCat = allCars.filter(c => parseInt(c.id_kategori) === catId);
        const minPrice = carsInCat.length > 0
            ? Math.min(...carsInCat.map(c => parseInt(c.harga_per_hari)))
            : 350000;

        const coverFile = CATEGORY_COVER[catId] || (carsInCat[0]?.gambar ?? '');
        const visualHtml = coverFile
            ? buildImgTag(coverFile, cat.nama_kategori)
            : `<span class="placeholder-txt">${cat.nama_kategori}</span>`;

        const btnHtml = isStep1
            ? `<button class="btn-primary-sm icon-inline" onclick="goToStep2(${catId}, '${cat.nama_kategori}')">Lihat Pilihan <i data-feather="arrow-right"></i></button>`
            : `<button class="link-btn icon-inline" onclick="goToStep2(${catId}, '${cat.nama_kategori}')">Sewa <i data-feather="arrow-right"></i></button>`;

        container.innerHTML += `
            <div class="car-card">
                <div class="car-img-box has-photo">
                    ${visualHtml}
                </div>
                <h3>${cat.nama_kategori}</h3>
                <p class="car-desc">${cat.deskripsi}</p>
                <div class="car-specs">
                    <span class="icon-inline"><i data-feather="layers"></i> ${carsInCat.length} Pilihan Unit</span>
                    <span class="icon-inline"><i data-feather="shield"></i> Terverifikasi</span>
                </div>
                <div class="car-footer">
                    <div class="price"><strong>Rp ${minPrice.toLocaleString('id-ID')}</strong> <span>/hari</span></div>
                    ${btnHtml}
                </div>
            </div>
        `;
    });
    feather.replace();
}

function handleSearchSubmit(e) {
    e.preventDefault();
    showView('step1');
}

function goToStep2(idKategori, namaKategori) {
    document.getElementById('step2-title').innerText = namaKategori;
    document.getElementById('step2-subtitle').innerText = `Pilih unit ${namaKategori.toLowerCase()} favoritmu (${allCars.filter(c => parseInt(c.id_kategori) === parseInt(idKategori)).length} unit tersedia).`;

    const listContainer = document.getElementById('step2-list');
    listContainer.innerHTML = '';

    const filtered = allCars.filter(c => parseInt(c.id_kategori) === parseInt(idKategori));

    filtered.forEach(car => {
        const isAvailable = car.status === 'tersedia';
        const statusBadge = isAvailable
            ? `<span class="status-badge badge-green">Tersedia</span>`
            : `<span class="status-badge badge-red">${car.status.toUpperCase()}</span>`;

        const actionBtn = isAvailable
            ? `<button class="btn-primary-sm icon-inline" onclick="goToStep3(${car.id_mobil})">Pesan <i data-feather="arrow-right"></i></button>`
            : `<button class="btn-disabled-sm" disabled>Tidak Tersedia</button>`;

        const carVisual = car.gambar
            ? buildImgTag(car.gambar, `${car.merek} ${car.model}`)
            : `<span class="placeholder-txt">${car.merek} ${car.model}</span>`;

        listContainer.innerHTML += `
            <div class="car-card">
                <div class="car-img-box has-photo" style="position:relative;">
                    ${statusBadge}
                    ${carVisual}
                </div>
                <h3>${car.merek} ${car.model}</h3>
                <p class="car-desc">Tahun ${car.tahun} • Plat ${car.plat_nomor}</p>
                <div class="car-specs">
                    <span class="icon-inline"><i data-feather="users"></i> ${car.kursi} Kursi</span>
                    <span class="icon-inline"><i data-feather="settings"></i> ${car.transmisi}</span>
                </div>
                <div class="car-footer">
                    <div class="price"><strong>Rp ${parseInt(car.harga_per_hari).toLocaleString('id-ID')}</strong> <span>/hari</span></div>
                    ${actionBtn}
                </div>
            </div>
        `;
    });

    feather.replace();
    showView('step2');
}

function goToStep3(idMobil) {
    selectedCar = allCars.find(c => parseInt(c.id_mobil) === parseInt(idMobil));
    if (!selectedCar) return;

    const lokasi = document.getElementById('search-lokasi').value || 'Jakarta Selatan';
    const tglAmbil = document.getElementById('search-ambil').value;
    const tglKembali = document.getElementById('search-kembali').value;

    const d1 = new Date(tglAmbil);
    const d2 = new Date(tglKembali);
    const diffDays = Math.max(1, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)));
    const total = diffDays * parseInt(selectedCar.harga_per_hari);

    document.getElementById('sum-car').innerText = `${selectedCar.merek} ${selectedCar.model} (${selectedCar.tahun})`;
    document.getElementById('sum-plat').innerText = selectedCar.plat_nomor;
    document.getElementById('sum-lokasi').innerText = lokasi;
    document.getElementById('sum-ambil').innerText = tglAmbil;
    document.getElementById('sum-kembali').innerText = tglKembali;
    document.getElementById('sum-durasi').innerText = `${diffDays} hari`;
    document.getElementById('sum-total').innerText = `Rp ${total.toLocaleString('id-ID')}`;

    if (currentUser) {
        document.getElementById('book-nama').value = currentUser.nama_lengkap || '';
        document.getElementById('book-email').value = currentUser.email || '';
        document.getElementById('book-telepon').value = currentUser.no_telepon || '';
        document.getElementById('book-sim').value = currentUser.no_sim || '';
    }

    showView('step3');
}

async function submitBooking(e) {
    e.preventDefault();
    if (!selectedCar) return;

    const payload = {
        action: 'create',
        id_mobil: selectedCar.id_mobil,
        nama_lengkap: document.getElementById('book-nama').value,
        email: document.getElementById('book-email').value,
        no_telepon: document.getElementById('book-telepon').value,
        no_sim: document.getElementById('book-sim').value,
        lokasi_ambil: document.getElementById('search-lokasi').value,
        tanggal_ambil: document.getElementById('search-ambil').value,
        tanggal_kembali: document.getElementById('search-kembali').value,
        metode_pembayaran: document.querySelector('input[name="payment"]:checked').value
    };

    const res = await fetch('api/transaksi.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    const json = await res.json();

    alert(json.message);
    if (json.status) {
        await loadCarsAndCategories();
        showView(currentUser ? (currentUser.role === 'admin' ? 'admin' : 'history') : 'landing');
    }
}

// ================= AUTHENTICATION =================
async function checkSession() {
    try {
        const res = await fetch('api/auth.php');
        const json = await res.json();
        currentUser = json.data?.user || null;
        updateNavbarAuth();
    } catch (e) {
        currentUser = null;
    }
}

function updateNavbarAuth() {
    const navArea = document.getElementById('nav-auth-area');
    if (!currentUser) {
        navArea.innerHTML = `
            <a href="#login" class="btn-outline-sm icon-inline" onclick="event.preventDefault(); showView('login');">
                <i data-feather="log-in"></i> Masuk
            </a>
        `;
    } else if (currentUser.role === 'admin') {
        navArea.innerHTML = `
            <button class="btn-primary-sm icon-inline" onclick="showView('admin')">
                <i data-feather="grid"></i> Dashboard Admin
            </button>
            <button class="btn-outline-sm icon-inline" onclick="handleLogout()">
                <i data-feather="log-out"></i> Keluar
            </button>
        `;
    } else {
        navArea.innerHTML = `
            <button class="btn-primary-sm icon-inline" onclick="showView('history')">
                <i data-feather="clock"></i> Pesanan (${currentUser.nama_lengkap.split(' ')[0]})
            </button>
            <button class="btn-outline-sm icon-inline" onclick="handleLogout()">
                <i data-feather="log-out"></i> Keluar
            </button>
        `;
    }
    feather.replace();
}

function switchAuthMode(mode) {
    const formLogin = document.getElementById('form-login');
    const formRegister = document.getElementById('form-register');
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');

    if (mode === 'login') {
        formLogin.classList.remove('hidden');
        formRegister.classList.add('hidden');
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
        document.getElementById('auth-title').innerText = 'Selamat datang kembali';
    } else {
        formLogin.classList.add('hidden');
        formRegister.classList.remove('hidden');
        tabLogin.classList.remove('active');
        tabRegister.classList.add('active');
        document.getElementById('auth-title').innerText = 'Buat akun baru';
    }
}

function togglePassword(inputId, btn) {
    const input = document.getElementById(inputId);
    input.type = input.type === 'password' ? 'text' : 'password';
    btn.innerHTML = input.type === 'password' ? '<i data-feather="eye"></i>' : '<i data-feather="eye-off"></i>';
    feather.replace();
}

async function handleLogin(e) {
    e.preventDefault();
    const payload = {
        action: 'login',
        email: document.getElementById('login-email').value,
        password: document.getElementById('login-pass').value,
        role: document.querySelector('input[name="role"]:checked').value
    };

    const res = await fetch('api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    const json = await res.json();

    if (!json.status) {
        alert(json.message);
        return;
    }

    currentUser = json.data.user;
    updateNavbarAuth();
    showView(currentUser.role === 'admin' ? 'admin' : 'landing');
}

async function handleRegister(e) {
    e.preventDefault();
    const payload = {
        action: 'register',
        nama_lengkap: document.getElementById('reg-nama').value,
        email: document.getElementById('reg-email').value,
        no_telepon: document.getElementById('reg-telepon').value,
        password: document.getElementById('reg-pass').value
    };

    const res = await fetch('api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    const json = await res.json();
    alert(json.message);
    if (json.status) switchAuthMode('login');
}

async function handleLogout() {
    await fetch('api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout' })
    });
    currentUser = null;
    updateNavbarAuth();
    showView('landing');
}

// ================= DASHBOARD ADMIN (CRUD FULL) =================
function populateCategorySelect() {
    const select = document.getElementById('crud-kategori');
    select.innerHTML = allCategories.map(c => `<option value="${c.id_kategori}">${c.nama_kategori}</option>`).join('');
}

async function loadAdminDashboard() {
    await loadCarsAndCategories();

    const tbodyMobil = document.getElementById('admin-mobil-tbody');
    tbodyMobil.innerHTML = allCars.map(car => {
        const thumbHtml = car.gambar
            ? `<img src="assets/img/mobil/${encodeURIComponent(car.gambar)}" class="admin-thumb" alt="Foto">`
            : `<span class="thumb-empty">No Foto</span>`;

        return `
            <tr>
                <td>
                    <div style="display:flex; align-items:center; gap:10px;">
                        ${thumbHtml}
                        <strong>${car.plat_nomor}</strong>
                    </div>
                </td>
                <td>${car.merek} ${car.model} (${car.tahun})</td>
                <td>${car.nama_kategori}</td>
                <td>${car.kursi} Kursi • ${car.transmisi}</td>
                <td>Rp ${parseInt(car.harga_per_hari).toLocaleString('id-ID')}</td>
                <td><span class="pill-status ${car.status}">${car.status}</span></td>
                <td class="action-cell">
                    <button class="btn-icon-edit" onclick="editCar(${car.id_mobil})" title="Edit"><i data-feather="edit-2"></i></button>
                    <button class="btn-icon-del" onclick="deleteCar(${car.id_mobil})" title="Hapus"><i data-feather="trash-2"></i></button>
                </td>
            </tr>
        `;
    }).join('');

    const resTrx = await fetch('api/transaksi.php');
    const jsonTrx = await resTrx.json();
    const tbodyTrx = document.getElementById('admin-transaksi-tbody');

    tbodyTrx.innerHTML = (jsonTrx.data?.transaksi || []).map(t => `
        <tr>
            <td><code>${t.kode_booking}</code></td>
            <td><strong>${t.nama_lengkap}</strong><br><small>${t.no_telepon} | SIM: ${t.no_sim || '-'}</small></td>
            <td>${t.merek} ${t.model}<br><small>${t.plat_nomor}</small></td>
            <td>${t.tanggal_ambil} s/d ${t.tanggal_kembali} (${t.durasi_hari} hr)</td>
            <td><strong>Rp ${parseInt(t.total_harga).toLocaleString('id-ID')}</strong></td>
            <td>
                <select class="status-select" onchange="updateBookingStatus(${t.id_transaksi}, this.value)">
                    <option value="menunggu" ${t.status_sewa === 'menunggu' ? 'selected' : ''}>Menunggu</option>
                    <option value="aktif" ${t.status_sewa === 'aktif' ? 'selected' : ''}>Aktif</option>
                    <option value="selesai" ${t.status_sewa === 'selesai' ? 'selected' : ''}>Selesai</option>
                    <option value="dibatalkan" ${t.status_sewa === 'dibatalkan' ? 'selected' : ''}>Dibatalkan</option>
                </select>
            </td>
            <td>
                <button class="btn-icon-del" onclick="deleteBooking(${t.id_transaksi})" title="Hapus"><i data-feather="trash-2"></i></button>
            </td>
        </tr>
    `).join('');

    feather.replace();
}

function openCarModal() {
    document.getElementById('modal-car-title').innerText = 'Tambah Unit Mobil Baru';
    document.getElementById('form-car-crud').reset();
    document.getElementById('crud-id-mobil').value = '';
    document.getElementById('car-modal').classList.remove('hidden');
}

function editCar(idMobil) {
    const car = allCars.find(c => parseInt(c.id_mobil) === parseInt(idMobil));
    if (!car) return;

    document.getElementById('modal-car-title').innerText = 'Edit Unit Mobil';
    document.getElementById('crud-id-mobil').value = car.id_mobil;
    document.getElementById('crud-kategori').value = car.id_kategori;
    document.getElementById('crud-plat').value = car.plat_nomor;
    document.getElementById('crud-merek').value = car.merek;
    document.getElementById('crud-model').value = car.model;
    document.getElementById('crud-tahun').value = car.tahun;
    document.getElementById('crud-kursi').value = car.kursi;
    document.getElementById('crud-transmisi').value = car.transmisi;
    document.getElementById('crud-bbm').value = car.bahan_bakar;
    document.getElementById('crud-harga').value = car.harga_per_hari;
    document.getElementById('crud-status').value = car.status;
    document.getElementById('crud-gambar').value = '';

    document.getElementById('car-modal').classList.remove('hidden');
}

function closeCarModal() {
    document.getElementById('car-modal').classList.add('hidden');
}

async function saveCarCRUD(e) {
    e.preventDefault();
    const idMobil = document.getElementById('crud-id-mobil').value;
    const fileInput = document.getElementById('crud-gambar');

    const formData = new FormData();
    formData.append('action', idMobil ? 'update' : 'create');
    formData.append('id_mobil', idMobil);
    formData.append('id_kategori', document.getElementById('crud-kategori').value);
    formData.append('plat_nomor', document.getElementById('crud-plat').value);
    formData.append('merek', document.getElementById('crud-merek').value);
    formData.append('model', document.getElementById('crud-model').value);
    formData.append('tahun', document.getElementById('crud-tahun').value);
    formData.append('kursi', document.getElementById('crud-kursi').value);
    formData.append('transmisi', document.getElementById('crud-transmisi').value);
    formData.append('bahan_bakar', document.getElementById('crud-bbm').value);
    formData.append('harga_per_hari', document.getElementById('crud-harga').value);
    formData.append('status', document.getElementById('crud-status').value);

    if (fileInput.files.length > 0) {
        formData.append('gambar', fileInput.files[0]);
    }

    const res = await fetch('api/mobil.php', {
        method: 'POST',
        body: formData
    });
    const json = await res.json();
    alert(json.message);

    if (json.status) {
        closeCarModal();
        loadAdminDashboard();
    }
}

async function deleteCar(idMobil) {
    if (!confirm('Yakin ingin menghapus unit mobil ini dari database?')) return;
    const res = await fetch('api/mobil.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', id_mobil: idMobil })
    });
    const json = await res.json();
    alert(json.message);
    if (json.status) loadAdminDashboard();
}

async function updateBookingStatus(idTransaksi, statusBaru) {
    const res = await fetch('api/transaksi.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'update_status', id_transaksi: idTransaksi, status_sewa: statusBaru })
    });
    const json = await res.json();
    if (json.status) loadAdminDashboard();
}

async function deleteBooking(idTransaksi) {
    if (!confirm('Hapus data transaksi ini?')) return;
    const res = await fetch('api/transaksi.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', id_transaksi: idTransaksi })
    });
    const json = await res.json();
    alert(json.message);
    if (json.status) loadAdminDashboard();
}

// ================= RIWAYAT PENYEWA =================
async function loadUserHistory() {
    const res = await fetch('api/transaksi.php');
    const json = await res.json();
    const tbody = document.getElementById('user-history-tbody');
    const list = json.data?.transaksi || [];

    if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;">Belum ada riwayat penyewaan.</td></tr>`;
        return;
    }

    tbody.innerHTML = list.map(t => `
        <tr>
            <td><code>${t.kode_booking}</code></td>
            <td><strong>${t.merek} ${t.model}</strong> (${t.plat_nomor})</td>
            <td>${t.lokasi_ambil}<br><small>${t.tanggal_ambil} s/d ${t.tanggal_kembali}</small></td>
            <td>${t.durasi_hari} hari</td>
            <td><strong>Rp ${parseInt(t.total_harga).toLocaleString('id-ID')}</strong></td>
            <td>${t.metode_pembayaran}</td>
            <td><span class="pill-status ${t.status_sewa}">${t.status_sewa}</span></td>
        </tr>
    `).join('');
}