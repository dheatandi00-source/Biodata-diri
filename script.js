javascript// 1. Hitung umur otomatis - contoh dari ketentuan
const tglLahir = new Date("2008-07-07");
function hitungUmur(tgl){
  const kini = new Date();
  let umur = kini.getFullYear() - tgl.getFullYear();
  const belumUlangTahun = kini < new Date(kini.getFullYear(), tgl.getMonth(), tgl.getDate());
  return belumUlangTahun ? umur - 1 : umur;
}
document.getElementById("umur").textContent = hitungUmur(tglLahir) + " tahun";

// 2. Jam / tanggal di header
function updateJam(){
  const sekarang = new Date();
  document.getElementById("tanggal-hari").textContent = sekarang.toLocaleDateString("id-ID", {weekday:'long', day:'numeric', month:'long', year:'numeric'});
  document.getElementById("jam").textContent = sekarang.toLocaleTimeString("id-ID");
}
updateJam(); setInterval(updateJam, 1000);

// 3. Mode gelap / terang lewat class di body
document.getElementById("tombol-mode").addEventListener("click", function(){
  document.body.classList.toggle("dark");
  this.textContent = document.body.classList.contains("dark") ? "☀️ Mode Terang" : "🌙 Mode Gelap";
});

// 4. Accordion riwayat pendidikan
document.querySelector(".tombol-accordion").addEventListener("click", function(){
  document.querySelector(".panel").classList.toggle("aktif");
  this.textContent = document.querySelector(".panel").classList.contains("aktif") ? "Sembunyikan Riwayat Pendidikan ▲" : "Lihat Riwayat Pendidikan ▼";
});

// 5. Keahlian dari array / objek
const keahlian = [
  {nama:"HTML", nilai:"85%"},
  {nama:"CSS", nilai:"80%"},
  {nama:"JavaScript", nilai:"65%"},
  {nama:"Jaringan Komputer", nilai:"70%"},
  {nama:"Desain Canva", nilai:"90%"},
  {nama:"Microsoft Word", nilai:"90%"},
  {nama:"Administrasi Kantor", nilai:"85%"},
  {nama:"Print & Fotokopi Dokumen", nilai:"95%"}
];
document.getElementById("daftar-keahlian").textContent = keahlian.map(k => k.nama + " (" + k.nilai + ")").join(", ");
document.getElementById("list-keahlian").innerHTML = keahlian.map(k => "<li>" + k.nama + " - " + k.nilai + "</li>").join("");

// 6. Validasi form
document.getElementById("form-kontak").addEventListener("submit", function(e){
  e.preventDefault();
  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const subjek = document.getElementById("subjek").value.trim();
  const pesan = document.getElementById("pesan").value.trim();
  const pesanForm = document.getElementById("pesan-form");
  if(nama === "" || email === "" || subjek === "" || pesan === ""){
    pesanForm.style.color = "red";
    pesanForm.textContent = "Semua kolom harus diisi!";
    return;
  }
  if(!email.includes("@") || !email.includes(".")){
    pesanForm.style.color = "red";
    pesanForm.textContent = "Format email tidak valid!";
    return;
  }
  pesanForm.style.color = "green";
  pesanForm.textContent = "Terima kasih " + nama + ", pesanmu berhasil dikirim!";
  this.reset();
});

// 7. Tombol kembali ke atas muncul saat scroll
const tombolAtas = document.getElementById("ke-atas");
window.addEventListener("scroll", function(){
  if(window.scrollY > 300){ tombolAtas.classList.add("muncul"); }
  else { tombolAtas.classList.remove("muncul"); }
});
tombolAtas.addEventListener("click", function(){
  window.scrollTo({top:0, behavior:"smooth"});
});