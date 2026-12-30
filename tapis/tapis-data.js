// Sumber: https://www.inilampung.com/2021/02/mengenal-jenis-jenis-kain-tapis-lampung.html
// motif & makna: isi jika sudah ada sumber terverifikasi (kosong = tampil "belum tersedia").
const TAPIS = [
 {slug:"jung-sarat",nama:"Tapis Jung Sarat",ringkas:"Tapis yang lekat dengan perkawinan adat, karena dikenakan pengantin perempuan. Istri kerabat yang lebih tua juga dapat memakainya saat menghadiri pengambilan gelar, begitu pula gadis penari (muli cangget).",fungsi:"Dipakai pengantin perempuan pada perkawinan adat. Dapat juga dipakai istri kerabat yang lebih tua serta gadis penari (muli cangget) pada upacara adat."},
 {slug:"raja-tunggal",nama:"Tapis Raja Tunggal",ringkas:"Tapis untuk istri kerabat paling tua (tuho penyimbang) pada perkawinan adat serta pengambilan gelar pangeran dan sutan. Di daerah Abung, Lampung Utara, kain ini juga dipakai para gadis dalam upacara adat.",fungsi:"Dipakai istri kerabat paling tua (tuho penyimbang) pada perkawinan adat serta pengambilan gelar pangeran dan sutan. Di Abung, Lampung Utara, dipakai gadis saat menghadiri upacara adat."},
 {slug:"raja-medal",nama:"Tapis Raja Medal",ringkas:"Dikenakan istri kerabat paling tua (tuho penyimbang) saat mengawinkan anak atau pengambilan gelar pangeran dan sutan. Di Abung, Lampung Utara, tapis ini dipakai pengantin perempuan.",fungsi:"Dipakai kelompok istri kerabat paling tua pada acara mengawinkan anak serta pengambilan gelar pangeran dan sutan. Di Abung, Lampung Utara, dipakai pengantin perempuan."},
 {slug:"laut-andak",nama:"Tapis Laut Andak",ringkas:"Tapis yang dipakai gadis penari (muli cangget) pada acara adat cangget. Istri adik (anak benulung) sebagai pengiring dan menantu perempuan juga mengenakannya pada pengambilan gelar sutan.",fungsi:"Dipakai gadis penari (muli cangget) pada acara cangget, serta oleh anak benulung (istri adik) dan menantu perempuan pada pengambilan gelar sutan."},
 {slug:"balak",nama:"Tapis Balak",ringkas:"Dikenakan adik perempuan dan istri anak dari orang yang sedang mengambil gelar pangeran, baik pada pengambilan gelar maupun perkawinan anak. Gadis penari juga dapat memakainya pada upacara adat.",fungsi:"Dipakai adik perempuan dan istri anak dari orang yang mengambil gelar pangeran, pada pengambilan gelar atau perkawinan anak. Dapat dipakai pula oleh gadis penari."},
 {slug:"silung",nama:"Tapis Silung",ringkas:"Tapis bagi orang tua yang tergolong kerabat dekat. Dipakai saat mengawinkan anak, pengambilan gelar, khitanan, dan upacara adat lain, serta dapat dikenakan ketika mengarak pengantin.",fungsi:"Dipakai orang tua dari kerabat dekat pada perkawinan, pengambilan gelar, khitanan, dan acara adat lain. Dapat dipakai saat pengarakan pengantin."},
 {slug:"laut-linau",nama:"Tapis Laut Linau",ringkas:"Dipakai istri dari kerabat jauh saat menghadiri upacara adat. Gadis pengiring pada turun mandi pengantin dan pengambilan gelar pangeran, serta gadis penari, juga mengenakannya.",fungsi:"Dipakai kerabat istri yang tergolong jauh, gadis pengiring pada upacara turun mandi pengantin dan pengambilan gelar pangeran, serta gadis penari."},
 {slug:"pucuk-rebung",nama:"Tapis Pucuk Rebung",ringkas:"Tapis yang dikenakan kelompok ibu atau para istri saat menghadiri upacara adat. Di daerah Menggala, kain ini dikenal pula dengan sebutan Tapis Balak.",fungsi:"Dipakai kelompok ibu atau istri untuk menghadiri upacara adat. Di Menggala disebut juga Tapis Balak."},
 {slug:"cucuk-andak",nama:"Tapis Cucuk Andak",ringkas:"Dikenakan istri keluarga penyimbang (kepala adat) yang sudah bergelar sutan pada perkawinan dan pengambilan gelar. Di Lampung Utara dipakai pengantin perempuan, sedangkan di Abung juga dipakai ibu pengiring pengantin.",fungsi:"Dipakai istri keluarga penyimbang bergelar sutan pada perkawinan dan pengambilan gelar. Di Lampung Utara dipakai pengantin perempuan; di Abung juga oleh ibu pengiring pengantin."},
 {slug:"limar-sekebar",nama:"Tapis Limar Sekebar",ringkas:"Tapis yang dikenakan kelompok istri ketika menghadiri pesta adat. Kain ini juga dipakai para gadis yang mengiringi pengantin dalam upacara adat.",fungsi:"Dipakai kelompok istri saat pesta adat serta gadis pengiring pengantin dalam upacara adat."}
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
