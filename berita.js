// Fungsi sederhana saat tombol share ditekan
function shareAlert(platform) {
    alert("Anda akan membagikan artikel ini ke " + platform);
}

// Fungsi untuk interaksi tombol 'Lihat Semua Kasus'
document.querySelector('.btn-more').addEventListener('click', function() {
    alert("Memuat halaman daftar kasus lainnya...");
});