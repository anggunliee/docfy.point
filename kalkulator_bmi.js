document.addEventListener('DOMContentLoaded', function() {
    const bmiForm = document.getElementById('bmi-form');
    const placeholderContainer = document.getElementById('placeholder-container');
    const resultContainer = document.getElementById('result-container');

    // Element untuk menampilkan hasil data
    const bmiValueText = document.getElementById('bmi-value');
    const bmiStatusText = document.getElementById('bmi-status');
    const calorieValueText = document.getElementById('calorie-value');
    const bmiAdviceText = document.getElementById('bmi-advice');

    // Menangani aksi submit form kalkulator
    bmiForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Mencegah halaman reload saat tombol ditekan

        // 1. Mengambil data dari form input html
        const gender = document.querySelector('input[name="gender"]:checked').value;
        const berat = parseFloat(document.getElementById('berat').value);
        const tinggiCm = parseFloat(document.getElementById('tinggi').value);
        const usia = parseInt(document.getElementById('usia').value);
        const aktivitas = parseFloat(document.getElementById('aktivitas').value);

        // Konversi tinggi badan dari centimeter (cm) ke meter (m) untuk rumus BMI
        const tinggiMeter = tinggiCm / 100;

        // 2. Rumus hitung Indeks Massa Tubuh (BMI)
        const bmi = (berat / (tinggiMeter * tinggiMeter)).toFixed(1);

        // 3. Klasifikasi Kategori BMI & Menyusun Saran Medis Khusus
        let status = "";
        let saran = "";

        if (bmi < 18.5) {
            status = "Berat Badan Kurang";
            saran = "Indeks tubuh Anda menunjukkan kurangnya berat badan ideal. Sangat disarankan untuk meningkatkan asupan kalori sehat dengan fokus pada protein tinggi dan karbohidrat kompleks. Coba gunakan <strong>Docfy Lunch Box</strong> untuk membantu Anda mengatur porsi makan besar 3 kali sehari secara konsisten.";
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            status = "Berat Badan Ideal / Normal";
            saran = "Selamat! Kondisi berat badan Anda saat ini berada di zona sangat ideal dan sehat. Pertahankan pola makan gizi seimbang yang sudah Anda terapkan. Jangan lupa gunakan selalu <strong>Docfy Eco Tumbler</strong> untuk memastikan hidrasi cairan tubuh Anda tetap optimal setiap hari.";
        } else if (bmi >= 25 && bmi <= 29.9) {
            status = "Berat Badan Berlebih (Overweight)";
            saran = "Anda berada di kategori berat badan berlebih. Disarankan untuk mulai melakukan defisit kalori ringan secara sehat. Batasi makanan tinggi gula dan gorengan. Anda bisa memanfaatkan sekat porsi pada <strong>Docfy Lunch Box</strong> untuk menerapkan metode piring makan gizi seimbang (50% sayur/buah, 25% protein, 25% karbohidrat).";
        } else {
            status = "Obesitas (Sangat Berlebih)";
            saran = "Data tubuh Anda menunjukkan kategori Obesitas. Kondisi ini memerlukan perhatian khusus untuk mencegah risiko penyakit kronis. Disarankan untuk membatasi asupan kalori harian, melakukan olahraga kardio ringan rutin, serta berkonsultasi lebih lanjut dengan saya (dr. Anggun, Sp.GK) di menu Konsultasi Gizi.";
        }

        // 4. Rumus Hitung Kebutuhan Kalori Harian (Mifflin-St Jeor)
        // Menghitung BMR (Basal Metabolic Rate) terlebih dahulu berdasarkan gender
        let bmr = 0;
        if (gender === "laki-laki") {
            bmr = (10 * berat) + (6.25 * tinggiCm) - (5 * usia) + 5;
        } else {
            bmr = (10 * berat) + (6.25 * tinggiCm) - (5 * usia) - 161;
        }

        // TDEE (Total Daily Energy Expenditure) = Total Energi Kalori yang dibutuhkan per hari
        const totalKalori = Math.round(bmr * aktivitas);

        // 5. Inject/Masukkan Hasil ke Elemen HTML dan Atur Visibility Box
        bmiValueText.innerText = bmi;
        bmiStatusText.innerText = status;
        calorieValueText.innerText = totalKalori + " kkal";
        bmiAdviceText.innerHTML = saran; // Menggunakan innerHTML agar tag <strong> di dalam text saran terbaca tebal

        // Sembunyikan panel placeholder, lalu munculkan panel hasil perhitungan
        placeholderContainer.classList.add('hidden');
        resultContainer.classList.remove('hidden');

        // Berikan efek scroll otomatis langsung ke arah panel hasil jika dibuka di handphone
        resultContainer.scrollIntoView({ behavior: 'smooth' });
    });
});