// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

const ANAHTAR = "basvuracaklarim"; // localStorage anahtarı

let ilanlar = [];
let listem = listeyiOku(); // başvurulacak ilanların id'leri, örnek: [2, 7]

// localStorage'daki listeyi okur. Kayıt yoksa ya da bozuksa boş dizi döner.
function listeyiOku() {
  try {
    const kayit = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(kayit) ? kayit : [];
  } catch {
    return [];
  }
}

// Listeyi localStorage'a metin (JSON) olarak yazar ve sayacı günceller.
function listeyiYaz() {
  localStorage.setItem(ANAHTAR, JSON.stringify(listem));
  sayaciGuncelle();
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${listem.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const listede = listem.includes(ilan.id);
  li.classList.toggle("listede", listede);

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.dataset.id = ilan.id;
  dugme.textContent = listede ? "Listemden çıkar" : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Seçilen alana ve arama kutusuna göre ilanları süzer, sonucu çizer.
// İki koşul birlikte uygulanır: ikisine de uyan ilanlar kalır.
function suz() {
  const secilenAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) => {
    const alanUyuyor = secilenAlan === "" || ilan.alan === secilenAlan;
    const metin = (ilan.pozisyon + " " + ilan.firma).toLocaleLowerCase("tr");
    return alanUyuyor && metin.includes(aranan);
  });

  ciz(sonuc);
}

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

// Olay delegasyonu: kartlardaki bütün .basvur düğmeleri için #ilanlar üzerinde tek dinleyici.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return; // düğme dışında bir yere tıklandı

  // dataset ile okunan değer metindir ("2"); JSON'daki id ise sayıdır (2).
  const id = Number(dugme.dataset.id);

  if (listem.includes(id)) {
    listem = listem.filter((x) => x !== id); // listeden çıkar
  } else {
    listem.push(id); // listeye ekle
  }
  listeyiYaz();

  const listede = listem.includes(id);
  dugme.textContent = listede ? "Listemden çıkar" : "Listeme ekle";
  dugme.closest(".kart").classList.toggle("listede", listede);
});

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  sayaciGuncelle();
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    // Hata mesajında yanıtın durum kodu yazsın.
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }

    ilanlar = await yanit.json(); // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.

    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();
