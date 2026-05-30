document.addEventListener('DOMContentLoaded', () => {
    const formKontak = document.getElementById('form-kontak');

    formKontak.addEventListener('submit', (e) => {
        e.preventDefault(); // Mencegah halaman reload saat tombol diklik

        // Mengambil nilai input dari form
        const nama = formKontak.querySelector('input[type="text"]').value;
        const email = formKontak.querySelector('input[type="email"]').value;
        const pesan = formKontak.querySelector('textarea').value;

        // Simulasi pengiriman data
        console.log('Pesan terkirim:', { nama, email, pesan });

        // Memberikan feedback ke pengguna
        alert(`Terima kasih, ${nama}! Pesan Anda telah berhasil terkirim. Kami akan segera menghubungi Anda.`);

        // Mereset form setelah sukses
        formKontak.reset();
    });
});