const listKonsultanContainer = document.getElementById('list-konsultan');
const chatHeaderActive = document.getElementById('chat-header-active');
const activeName = document.getElementById('active-name');
const activeStatus = document.getElementById('active-status');
const chatMessagesBox = document.getElementById('chat-messages-box');
const chatInputForm = document.getElementById('chat-input-form');
const inputMessage = document.getElementById('input-message');
const btnSend = document.getElementById('btn-send');

let dataDokterGlobal = []; 
let dokterTerpilih = null;  

// Ambil Data dari JSON
async function ambilDataKonsultan() {
    try {
        const respon = await fetch('konsultasi_gizi.json');
        const data = await respon.json();
        dataDokterGlobal = data.daftar_konsultan;
        tampilkanDaftarDokter(dataDokterGlobal);
    } catch (error) {
        console.error("Gagal memuat data JSON:", error);
        listKonsultanContainer.innerHTML = `<p class="loading-text" style="color: #EF4444;">Gagal memuat data konsultan.</p>`;
    }
}

// Render daftar dokter ke sidebar (Sisi Kiri)
function tampilkanDaftarDokter(daftarDokter) {
    listKonsultanContainer.innerHTML = '';

    daftarDokter.forEach(dokter => {
        const itemDokter = document.createElement('div');
        itemDokter.classList.add('dokter-item');
        itemDokter.setAttribute('data-id', dokter.id);

        // Cek apakah avatar berupa file gambar (mengandung ekstensi .png) atau sekadar emoji
        let isiAvatar = '';
        if (dokter.avatar.includes('.png') || dokter.avatar.includes('.jpg')) {
            isiAvatar = `<img src="${dokter.avatar}" style="width: 100%; height: 100%; border-radius: 14px; object-fit: cover;">`;
        } else {
            isiAvatar = dokter.avatar;
        }

        itemDokter.innerHTML = `
            <div class="avatar-circle">${isiAvatar}</div>
            <div class="dokter-info">
                <h4>${dokter.nama}</h4>
                <p>${dokter.spesialisasi}</p>
            </div>
        `;

        itemDokter.addEventListener('click', () => {
            document.querySelectorAll('.dokter-item').forEach(el => el.classList.remove('active'));
            itemDokter.classList.add('active');
            bukaRuangChat(dokter);
        });

        listKonsultanContainer.appendChild(itemDokter);
    });
}

// Buka ruang chat dokter yang di-klik (Sisi Kanan)
function bukaRuangChat(dokter) {
    dokterTerpilih = dokter;

    inputMessage.disabled = false;
    btnSend.disabled = false;
    inputMessage.focus();

    activeName.innerText = dokter.nama;
    activeStatus.innerText = `${dokter.spesialisasi} • Online`;

    // Pasang foto asli ke Chat Header Aktif di bagian atas
    const avatarHeader = document.querySelector('.profile-placeholder-avatar');
    if (dokter.avatar.includes('.png') || dokter.avatar.includes('.jpg')) {
        avatarHeader.innerHTML = `<img src="${dokter.avatar}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
    } else {
        avatarHeader.innerHTML = dokter.avatar;
    }

    chatMessagesBox.innerHTML = `
        <div class="msg-bubble msg-bot">
            <strong>${dokter.nama}:</strong><br>
            ${dokter.pesan_salam}
        </div>
    `;
    
    scrollChatKeBawah();
}

// Menangani submit chat & balasan kata kunci otomatis
chatInputForm.addEventListener('submit', function(e) {
    e.preventDefault(); 

    const teksPesan = inputMessage.value.trim();
    if (!teksPesan) return; 

    tampilkanPesanBaru(teksPesan, 'user');
    inputMessage.value = ''; 

    // Efek loading mengetik 0.8 detik
    setTimeout(() => {
        let jawabanDokter = `Terima kasih atas pertanyaannya. Sebagai Dokter Spesialis Gizi Klinik, saya menyarankan untuk memeriksa kondisi fisik secara menyeluruh terlebih dahulu. Boleh diinfokan berapa berat badan, tinggi badan, serta keluhan utama yang sedang Anda rasakan saat ini?`;
        
        const pesanKecil = teksPesan.toLowerCase();

        // Pencocokan kata kunci pintar
        if (pesanKecKecil = pesanKecil.includes('halo') || pesanKecil.includes('hai') || pesanKecil.includes('permisi')) {
            jawabanDokter = `Halo! Selamat datang di layanan konsultasi Docfy.point. Senang bisa terhubung dengan Anda. Ada keluhan atau target kesehatan apa yang ingin kita diskusikan hari ini?`;
        }
        else if (pesanKecil.includes('pagi') || pesanKecil.includes('siang') || pesanKecil.includes('malam')) {
            jawabanDokter = `Selamat ${pesanKecil.includes('pagi') ? 'pagi' : pesanKecil.includes('siang') ? 'siang' : 'malam'}! Terima kasih sudah menghubungi saya. Bagaimana kondisi kesehatan dan pola makan Anda hari ini? Ada yang bisa saya bantu?`;
        }
        else if (pesanKecil.includes('jerawat') || pesanKecil.includes('kulit') || pesanKecil.includes('muka')) {
            jawabanDokter = `Masalah jerawat erat kaitannya dengan peradangan dan produksi minyak. Dari sisi gizi klinik, saya sarankan kurangi makanan tinggi gula (skincare terbaik dimulai dari dalam), batasi gorengan, dan perbanyak konsumsi antioksidan dari sayuran hijau serta buah beri. Jangan lupa hidrasi yang cukup!`;
        }
        else if (pesanKecil.includes('diet') || pesanKecil.includes('kurus') || pesanKecil.includes('berat') || pesanKecil.includes('buncit')) {
            if (dokterTerpilih && dokterTerpilih.jawaban_otomatis.diet) {
                jawabanDokter = dokterTerpilih.jawaban_otomatis.diet;
            }
        } 
        else if (pesanKecil.includes('makan') || pesanKecil.includes('porsi') || pesanKecil.includes('lunch box') || pesanKecil.includes('bekal')) {
            if (dokterTerpilih && dokterTerpilih.jawaban_otomatis.produk_lunchbox) {
                jawabanDokter = dokterTerpilih.jawaban_otomatis.produk_lunchbox;
            }
        } 
        else if (pesanKecil.includes('minum') || pesanKecil.includes('air') || pesanKecil.includes('tumbler') || pesanKecil.includes('dehidrasi')) {
            if (dokterTerpilih && dokterTerpilih.jawaban_otomatis.produk_tumbler) {
                jawabanDokter = dokterTerpilih.jawaban_otomatis.produk_tumbler;
            }
        }
        else if (pesanKecil.includes('terima kasih') || pesanKecil.includes('makasih') || pesanKecil.includes('thanks')) {
            jawabanDokter = `Sama-sama! Senang bisa membantu Anda. Tetap jaga pola makan gizi seimbang dan jangan ragu untuk berkonsultasi lagi di Docfy.point jika ada hal lain yang ingin ditanyakan. Salam sehat!`;
        }

        tampilkanPesanBaru(jawabanDokter, 'bot');
    }, 800);
});

// Pembuat bubble pesan baru
function tampilkanPesanBaru(teks, pengirim) {
    const bubble = document.createElement('div');
    bubble.classList.add('msg-bubble');
    
    if (pengirim === 'user') {
        bubble.classList.add('msg-user');
        bubble.innerHTML = teks;
    } else {
        bubble.classList.add('msg-bot');
        bubble.innerHTML = `<strong>${dokterTerpilih.nama}:</strong><br>${teks}`;
    }

    chatMessagesBox.appendChild(bubble);
    scrollChatKeBawah();
}

function scrollChatKeBawah() {
    chatMessagesBox.scrollTop = chatMessagesBox.scrollHeight;
}

document.addEventListener('DOMContentLoaded', ambilDataKonsultan);