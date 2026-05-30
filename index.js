// ==========================================================================
// LOGIKA INTERAKTIF WATER TRACKER (PENCATAT MINUMAN HARIAN)
// ==========================================================================

// 1. Inisialisasi variabel awal
const TARGET_HARIAN = 2000; // Target minum dalam satuan mililiter (ml)
let jumlahAirSekarang = 0;   // Menyimpan data jumlah air yang sudah diminum

// 2. Mengambil elemen HTML berdasarkan ID
const btnAddWater = document.getElementById('btn-add-water');
const btnResetWater = document.getElementById('btn-reset-water');
const progressBar = document.getElementById('water-progress');
const waterStatusText = document.getElementById('water-status');

// 3. Fungsi utama untuk memperbarui tampilan visual tracker
function updateTrackerTampilan() {
    // Hitung persentase capaian dari target harian
    let persentase = (jumlahAirSekarang / TARGET_HARIAN) * 100;
    
    // Batasi persentase maksimal di angka 100% agar bar tidak keluar jalur
    if (persentase > 100) {
        persentase = 100;
    }

    // Perbarui panjang bar secara visual menggunakan properti lebar CSS
    progressBar.style.width = `${persentase}%`;

    // Perbarui teks keterangan status di bawah progress bar
    waterStatusText.innerHTML = `Tercatat: <strong>${jumlahAirSekarang} ml</strong> (${Math.round(persentase)}%)`;

    // Berikan efek visual interaktif jika target harian sudah tercapai
    if (jumlahAirSekarang >= TARGET_HARIAN) {
        waterStatusText.innerHTML = `🎉 <strong>Hebat!</strong> Target hidrasi harian Anda seimbang (${jumlahAirSekarang} ml).`;
        progressBar.style.background = 'linear-gradient(90deg, #2EC4B6 0%, #4ADE80 100%)'; // Berubah warna jadi hijau sukses
    } else {
        progressBar.style.background = 'linear-gradient(90deg, #2EC4B6 0%, #6EE7B7 100%)'; // Warna standar cyan/mint
    }
}

// 4. Event Listener untuk mendeteksi klik pada tombol "Tambah 1 Gelas"
btnAddWater.addEventListener('click', function() {
    // Tambah jumlah air sebanyak 250 ml (setara ukuran satu gelas standar)
    jumlahAirSekarang += 250;
    
    // Jalankan fungsi pembaruan tampilan
    updateTrackerTampilan();
});

// 5. Event Listener untuk mendeteksi klik pada tombol "Reset"
btnResetWater.addEventListener('click', function() {
    // Kembalikan jumlah air ke angka 0
    jumlahAirSekarang = 0;
    
    // Jalankan fungsi pembaruan tampilan
    updateTrackerTampilan();
});