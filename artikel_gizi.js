document.addEventListener('DOMContentLoaded', () => {
    // Menggunakan nama file yang benar: artikel_gizi.json
    fetch('artikel_gizi.json')
        .then(response => {
            if (!response.ok) {
                throw new Error("File JSON tidak ditemukan");
            }
            return response.json();
        })
        .then(data => {
            const grid = document.querySelector('.article-grid');
            
            data.daftar_artikel.forEach((art, index) => {
                const card = document.createElement('article');
                card.className = 'article-card';
                
                card.style.opacity = '0';
                card.style.transition = `all 0.5s ease ${index * 0.2}s`;

                card.innerHTML = `
                    <div class="img-container">
                        <img src="${art.gambar}" alt="${art.judul}">
                        <span class="badge">${art.kategori}</span>
                    </div>
                    <div class="card-content">
                        <h3>${art.judul}</h3>
                        <p>${art.deskripsi}</p>
                        <a href="#" class="read-more">Baca Selengkapnya →</a>
                    </div>
                `;
                
                grid.appendChild(card);

                setTimeout(() => {
                    card.style.opacity = '1';
                }, 100);
            });
        })
        .catch(error => {
            console.error('Error:', error);
            document.querySelector('.article-grid').innerHTML = '<p>Maaf, artikel belum tersedia saat ini. Pastikan file JSON sudah benar.</p>';
        });
});