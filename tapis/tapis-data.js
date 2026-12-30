// Sumber: https://www.inilampung.com/2021/02/mengenal-jenis-jenis-kain-tapis-lampung.html
// motif & makna: isi jika sudah ada sumber terverifikasi (kosong = tampil "belum tersedia").
const TAPIS = [
 {slug:"jung-sarat",nama:"Tapis Jung Sarat",ringkas:"Dipakai pengantin perempuan pada upacara perkawinan adat.",fungsi:"Dipakai pengantin perempuan pada perkawinan adat. Dapat juga dipakai istri kerabat yang lebih tua serta gadis penari (muli cangget) pada upacara adat."},
 {slug:"raja-tunggal",nama:"Tapis Raja Tunggal",ringkas:"Dipakai istri kerabat paling tua (tuho penyimbang).",fungsi:"Dipakai istri kerabat paling tua (tuho penyimbang) pada perkawinan adat serta pengambilan gelar pangeran dan sutan. Di Abung, Lampung Utara, dipakai gadis saat menghadiri upacara adat."},
 {slug:"raja-medal",nama:"Tapis Raja Medal",ringkas:"Dikenakan pada perkawinan anak dan pengambilan gelar.",fungsi:"Dipakai kelompok istri kerabat paling tua pada acara mengawinkan anak serta pengambilan gelar pangeran dan sutan. Di Abung, Lampung Utara, dipakai pengantin perempuan."},
 {slug:"laut-andak",nama:"Tapis Laut Andak",ringkas:"Dikenakan gadis penari pada acara adat cangget.",fungsi:"Dipakai gadis penari (muli cangget) pada acara cangget, serta oleh anak benulung (istri adik) dan menantu perempuan pada pengambilan gelar sutan."},
 {slug:"balak",nama:"Tapis Balak",ringkas:"Dipakai keluarga perempuan pada upacara pengambilan gelar.",fungsi:"Dipakai adik perempuan dan istri anak dari orang yang mengambil gelar pangeran, pada pengambilan gelar atau perkawinan anak. Dapat dipakai pula oleh gadis penari."},
 {slug:"silung",nama:"Tapis Silung",ringkas:"Dikenakan orang tua dari kerabat dekat.",fungsi:"Dipakai orang tua dari kerabat dekat pada perkawinan, pengambilan gelar, khitanan, dan acara adat lain. Dapat dipakai saat pengarakan pengantin."},
 {slug:"laut-linau",nama:"Tapis Laut Linau",ringkas:"Dipakai kerabat jauh dan gadis pengiring pengantin.",fungsi:"Dipakai kerabat istri yang tergolong jauh, gadis pengiring pada upacara turun mandi pengantin dan pengambilan gelar pangeran, serta gadis penari."},
 {slug:"pucuk-rebung",nama:"Tapis Pucuk Rebung",ringkas:"Dipakai kelompok ibu atau istri pada upacara adat.",fungsi:"Dipakai kelompok ibu atau istri untuk menghadiri upacara adat. Di Menggala disebut juga Tapis Balak."},
 {slug:"cucuk-andak",nama:"Tapis Cucuk Andak",ringkas:"Dikenakan istri keluarga penyimbang bergelar sutan.",fungsi:"Dipakai istri keluarga penyimbang bergelar sutan pada perkawinan dan pengambilan gelar. Di Lampung Utara dipakai pengantin perempuan; di Abung juga oleh ibu pengiring pengantin."},
 {slug:"limar-sekebar",nama:"Tapis Limar Sekebar",ringkas:"Dipakai para istri dan pengiring pengantin.",fungsi:"Dipakai kelompok istri saat pesta adat serta gadis pengiring pengantin dalam upacara adat."}
];
// Placeholder. Foto muncul otomatis jika file ada (.jpg .jpeg .png .webp).
function slot(path, alt){
  return `<div class="tp-slot"><span>Slot foto<small>${path}.jpg</small></span><img data-base="${path}" data-i="0" src="${path}.jpg" alt="${alt}"></div>`;
}
document.addEventListener("error", e => {
  const im = e.target, ext = ["jpeg","png","webp"];
  if (!im.dataset || !im.dataset.base) return;
  const i = +im.dataset.i;
  if (i < ext.length) { im.dataset.i = i + 1; im.src = im.dataset.base + "." + ext[i]; } else im.remove();
}, true);
