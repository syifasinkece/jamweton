function updateClock() {

    const now = new Date();

    // ⏱️ JAM REAL TIME
    let h = String(now.getHours()).padStart(2,'0');
    let m = String(now.getMinutes()).padStart(2,'0');
    let s = String(now.getSeconds()).padStart(2,'0');

    document.getElementById("clock").innerText =
        `${h}:${m}:${s}`;

    // 📅 TANGGAL INDONESIA
    const hari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
    const bulan = ["Januari","Februari","Maret","April","Mei","Juni",
                   "Juli","Agustus","September","Oktober","November","Desember"];

    let hri = hari[now.getDay()];
    let tgl = now.getDate();
    let bln = bulan[now.getMonth()];
    let thn = now.getFullYear();

    document.getElementById("date").innerText =
        `${hri}, ${tgl} ${bln} ${thn}`;



  // Daftar pasaran Jawa
  let pasaran = ["Wage","Kliwon","Legi","Pahing","Pon"];

  // Hitung jumlah hari sejak 1 Januari 1970
let epoch = new Date(1970, 0, 1);
let selisihHari = Math.floor((now - epoch) / (1000 * 60 * 60 * 24));

let indeksPasaran = selisihHari % 5;

    // 🌿 WETON (DISET MANUAL SESUAI CONTOH)
    document.getElementById("weton").innerText = pasaran[indeksPasaran];
}

setInterval(updateClock, 1000);
updateClock();