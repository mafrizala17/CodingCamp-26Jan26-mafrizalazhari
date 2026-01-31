// 1. FUNGSI WELCOME MESSAGE
// Meminta input nama user saat halaman dimuat
function replaceName() {
    let name = prompt("Halo! Siapakah nama Anda?", "");
    
    // Jika user mengisi nama, ganti teks di HTML
    if (name) {
        document.getElementById("user-name").innerText = name;
    } else {
        document.getElementById("user-name").innerText = "Pengunjung";
    }
}

// Jalankan fungsi
replaceName();


// 2. FUNGSI FORM VALIDATION & SUBMIT
const messageForm = document.getElementById('message-form');

messageForm.addEventListener('submit', function(event) {
    // Mencegah halaman refresh
    event.preventDefault(); 

    // Ambil value dari input
    const nama = document.getElementById('nama').value;
    const tglLahir = document.getElementById('tgl_lahir').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const pesan = document.getElementById('pesan').value;
    
    // Validasi input kosong (Backup, meski HTML required sudah ada)
    if (!nama || !tglLahir || !pesan) {
        alert("Mohon lengkapi semua data!");
        return;
    }

    // Ambil waktu saat ini
    const now = new Date();
    const currentTime = now.toString(); // Format standar waktu

    // Tampilkan hasil di kotak kanan (Result Box)
    const resultBox = document.getElementById('result-box');
    
    resultBox.innerHTML = `
        <p><strong>Current time :</strong> ${currentTime}</p>
        <br>
        <p><strong>Nama :</strong> ${nama}</p>
        <p><strong>Tanggal Lahir :</strong> ${tglLahir}</p>
        <p><strong>Jenis Kelamin :</strong> ${gender}</p>
        <p><strong>Pesan :</strong> ${pesan}</p>
    `;
});