---
title: Kritografi Nedir? 
description: Kriptografi'nin tanımı, tarihi, nasıl çalıştığı ve modern yaşamımızda yeri hakkında.
pubDate: 2026-12-01
category: Bilim
tags: [YapayZeka, Siber Güvenlik, Bilim]
draft: false
---

**Kriptografi**, dijitalleşen dünyada verinin gizliliğini ve güvenliğini ayakta tutan temel yapı taşıdır. Bugün internet bankacılığına girerken ya da bir mesaj gönderirken saniyeler içinde arka planda çalışan bu görünmez kalkan, aslında binlerce yıllık bir gizlenme ihtiyacının ürünüdür. Bilginin korunması ve güvenli şekilde iletilmesi, günümüzde olduğu gibi eskiden de hayati bir yer tutuyordu.

## İlk Şifreleme Yöntemleri

### Sezar Şifrelemesi
Bildiğimiz ilkel şifrelemelerin en meşhuru **Sezar şifreleme** yöntemidir. Bu yöntem, alfabedeki harflerin belirli bir sayı kadar kaydırılarak yerlerinin değiştirilmesi ile oluşur. Kendi dönemi için dahice bir fikir olsa da tek bir sabit anahtara dayandığı ve günümüzde güvenli bir iletişim sağlayamadığı için artık oldukça basit kalır.

![Sezar şifrelemesi](/images/sezar-sifreleme.png)

### Vigenère Yöntemi
Sezar'a benzer ama çok daha karmaşık bir yöntem olan **Vigenère şifrelemesi**, Blaise de Vigenère tarafından 1586 yılında geliştirildi. Bu yöntemde metindeki harfler sabit bir sayı yerine, seçilen bir anahtar kelimeye göre değişen bir sayı dizisiyle öteleniyordu. Bu değişken yapısı nedeniyle yüzyıllar boyunca "kırılamaz şifre" olarak anılsa da 1854 yılında Amerikan İç Savaşı sırasında matematiksel analizlerle çözüldü.

![Vigenère şifrelemesi](/images/vigenere-tablosu.png)

### Enigma ve Bombe
Tarih sahnesinde şifrelemenin kaderi belirlediği en kritik an ise II. Dünya Savaşı'nda yaşandı. Almanlar, askeri iletişim için mesajları radyo dalgaları ve Mors kodları üzerinden ileten **Enigma** adlı elektromekanik bir sistem geliştirdiler. Her tuş vuruşunda değişen karmaşık çark yapısıyla kırılması imkansız görünen bu şifrelemeyi, İngilizler Alan Turing öncülüğünde matematiksel modeller kullanarak geliştirdikleri **Bombe** isimli cihazla kırmayı başardılar.

![Enigma ve Bombe](/images/enigma-bombe.png)

## Günümüzde Kriptografi ve Kullanım Alanları

Bilgisayarların icadı ve internetin küresel ölçekte yaygınlaşması ile beraber kriptografi, mekanik dişlilerden sıyrılarak çok daha akıllı ve matematiksel bir hale gelmiştir.Bugün internette bankacılık işlemlerini, WhatsApp mesajlarını veya kredi kartı bilgilerini korumak için çok karmaşık matematik problemleri kullanıyoruz.
Günümüzde kriptografi ile yapay zeka sistemleri iki yönlü bir etkileşim içindedir. Bir yandan yapay zeka tabanlı siber saldırı araçları, geleneksel şifreleme ve kimlik doğrulama mekanizmalarındaki zafiyetleri çok daha hızlı tespit edebilmektedir. Diğer yandan savunma tarafında makine öğrenmesi modelleri; ağ trafiğindeki anormallikleri gerçek zamanlı analiz ederek kriptografik anahtar yönetimini güçlendirmekte ve otomasyon tabanlı güvenlik prosedürlerini desteklemektedir.

Günümüz bilgisayarları bu matematiksel problemleri çözebilmesi milyonlarca yıl sürer.Peki bir bilgisayarın yıllarını alan bir problemi saniyesinde çözen bir kuantum bilgisayarı bu problemleri çözemez mi?.Bu şuanlık için mümkün değil yada değildi?...

> [!TIP] Sıradaki Yazı: Yapay Zeka İnternetin Şifresini Kırabilir mi?
> Peki bugün tüm interneti koruyan RSA ve ECC gibi güçlü şifreleme algoritmaları, hızla gelişen kuantum bilgisayarlarları ve yapay zeka karşısında ne kadar dayanabilir? Bu sorunun cevabını  **[Yapay Zeka İnternetin Şifresini Kırabilir mi? ](/posts/posts/yapay-zeka-internetin-şifresini-kirabilir-mi)** yazımda ele aldım.