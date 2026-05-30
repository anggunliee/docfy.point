document.addEventListener('DOMContentLoaded', () => {
    fetch('kelas_online.json')
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById('kelas-container');
            container.innerHTML = ''; // Mengosongkan kontainer

            data.daftar_kelas.forEach((kelas, index) => {
                const card = document.createElement('div');
                card.className = 'kelas-card';
                
                // Memberikan efek animasi fade-up dengan delay bertahap
                card.setAttribute('data-aos', 'fade-up');
                card.setAttribute('data-aos-delay', index * 200);

                // Struktur kartu untuk gaya Editorial Magazine
                card.innerHTML = `
                    <img src="${kelas.gambar}" alt="${kelas.judul}" class="kelas-img">
                    <div class="card-inner">
                        <span class="kelas-tag">${kelas.kategori}</span>
                        <h3>${kelas.judul}</h3>
                        <p style="font-size: 1.1rem; color: #475569; margin-bottom: 1.5rem;">${kelas.deskripsi}</p>
                        <div class="kelas-harga">${kelas.harga}</div>
                        <a href="#" class="btn-beli">Lihat Detail →</a>
                    </div>
                `;

                container.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Error memuat data:', error);
            document.getElementById('kelas-container').innerHTML = 
                '<p style="text-align:center; padding: 2rem;">Gagal memuat kelas. Silakan periksa file JSON Anda.</p>';
        });
});