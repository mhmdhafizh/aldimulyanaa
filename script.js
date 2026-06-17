// Mengambil element button dan icon
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');

// Cek preferensi tema pengguna yang tersimpan sebelumnya
const currentTheme = localStorage.getItem('theme');

// Jika ada tema tersimpan, pasang tema tersebut
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // Sesuaikan icon di tombol navigasi
    if (currentTheme === 'dark') {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
}

// Fungsi untuk mengganti tema (Toggle)
themeToggleBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
});