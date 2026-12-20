// veri.js: ilanları getirir. Sayfayla ilgili hiçbir şey bilmez.
export async function ilanlariGetir(adres) {
  const yanit = await fetch(adres);

  // Yanıt başarılı değilse (örneğin 404) hata fırlatılır; mesajda durum kodu yazar.
  if (!yanit.ok) {
    throw new Error("HTTP " + yanit.status);
  }

  // Gövde JSON olarak okunur ve çağırana döndürülür.
  return await yanit.json();
}
