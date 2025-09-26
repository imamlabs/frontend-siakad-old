document.addEventListener('DOMContentLoaded', function () {
    // Logika untuk Sidebar Toggle
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const overlay = document.querySelector('.sidebar-overlay');

    const toggleSidebar = () => {
        document.body.classList.toggle('sidebar-toggled');
    };

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }
    if (overlay) {
        overlay.addEventListener('click', toggleSidebar);
    }

    // Logika untuk Tombol Lihat/Tutup Kelas KRS
    const semuaTombolLihatKelas = document.querySelectorAll('.btn-lihat-kelas');

    semuaTombolLihatKelas.forEach(tombol => {
        tombol.addEventListener('click', function() {
            const matkulId = this.getAttribute('data-matkul-id');
            const barisKelas = document.getElementById('kelas-matkul-' + matkulId);

            if (barisKelas.style.display === 'table-row') {
                barisKelas.style.display = 'none';
                this.innerHTML = 'Lihat Kelas';
                this.classList.remove('btn-secondary');
                this.classList.add('btn-outline-primary');
            } else {
                barisKelas.style.display = 'table-row';
                this.innerHTML = 'Tutup Kelas';
                this.classList.remove('btn-outline-primary');
                this.classList.add('btn-secondary');
            }
        });
    });

    // Logika untuk Tombol Ambil Matkul & Modal
    const btnAmbilMatkul = document.getElementById('btn-ambil-matkul');
    const konfirmasiModalElement = document.getElementById('konfirmasiModal');
    const btnKonfirmasiFinal = document.getElementById('btn-konfirmasi-final');
    const notifikasiSukses = document.getElementById('notifikasi-sukses');

    const konfirmasiModal = new bootstrap.Modal(konfirmasiModalElement);

    if (btnAmbilMatkul) {
        btnAmbilMatkul.addEventListener('click', function() {
            konfirmasiModal.show();
        });
    }

    if (btnKonfirmasiFinal) {
        btnKonfirmasiFinal.addEventListener('click', function() {
            konfirmasiModal.hide();
            notifikasiSukses.classList.remove('d-none');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setTimeout(function() {
                notifikasiSukses.classList.add('d-none');
            }, 5000);
        });
    }
});