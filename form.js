// form.js: başvuru formunu sayfa yenilenmeden "gönderir".
// Gerçekte bir yere gönderilmiyor; sunucumuz yok.
// Zorunlu alan, e-posta, URL ve telefon kurallarını tarayıcı HTML öznitelikleriyle
// (required, type, pattern) denetler. submit olayı ancak form geçerliyse çalışır.

const form = document.querySelector("#basvuru");
const ileti = document.querySelector("#basvuru-ileti");

form.addEventListener("submit", (olay) => {
  olay.preventDefault(); // sayfanın yenilenmesini engeller

  ileti.textContent = "Başvurunuz alındı.";
  form.reset(); // bütün alanları temizler
});

// Kullanıcı yeniden yazmaya başlayınca eski iletiyi siler.
form.addEventListener("input", () => {
  ileti.textContent = "";
});
