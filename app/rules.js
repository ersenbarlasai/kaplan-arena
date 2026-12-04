/* Kaplan Arena — yarışma kuralı kartları (tek kaynak).
   Sahne ekranı (StageView 'rules' ekranı), admin paneli (sunucu metni) ve /kurallar gösterisi (kurallar.html,
   sunucu ve ekran PDF'leri) aynı kartları buradan alır. Kart tasarımı 1920×1080 birimlik tuvaldir:
   .rc içinde 1em = 10 tasarım pikseli; boyut --rcu değişkeniyle ayarlanır (stil: app/rules.css).
   Kurallar: Kaplan Arenası Tahmin Yarışması · Oyun Kuralları (27.11.2026, tasarim/Kaplan_Arenasi_Yarisma_Kurallari.pdf);
   puan ve joker değerleri app/core.js RULES_V4 ile aynıdır (tests/rules.test.js denetler). */
(function (root) {
  'use strict';

  const ICON_QR = '<svg viewBox="0 0 64 64" fill="none" stroke="#e3b95b" stroke-width="3.5"><rect x="6" y="6" width="20" height="20" rx="2"/><rect x="38" y="6" width="20" height="20" rx="2"/><rect x="6" y="38" width="20" height="20" rx="2"/><rect x="13" y="13" width="6" height="6" fill="#e3b95b"/><rect x="45" y="13" width="6" height="6" fill="#e3b95b"/><rect x="13" y="45" width="6" height="6" fill="#e3b95b"/><path d="M38 38h8v8M54 38v20H38M46 54v-2"/></svg>';
  const ICON_KEY = '<svg viewBox="0 0 64 64" fill="none" stroke="#e3b95b" stroke-width="3.5"><circle cx="20" cy="32" r="11"/><circle cx="20" cy="32" r="3" fill="#e3b95b"/><path d="M31 32h26M49 32v9M57 32v7"/></svg>';
  const ICON_FLAG = '<svg viewBox="0 0 64 64" fill="none" stroke="#e3b95b" stroke-width="3.5"><path d="M14 8v50"/><path d="M14 10h34l-7 9 7 9H14" fill="rgba(227,185,91,.25)"/><path d="M30 46l6 6 12-14"/></svg>';
  const ICON_PHONE = '<svg viewBox="0 0 64 64" fill="none" stroke="#e3b95b" stroke-width="3.5"><rect x="18" y="4" width="28" height="56" rx="5"/><path d="M28 52h8"/><path d="M8 26l8 6-8 6M56 26l-8 6 8 6"/></svg>';
  const ICON_EYE = '<svg viewBox="0 0 64 64" fill="none" stroke="#e3b95b" stroke-width="3.5"><path d="M4 32s10-18 28-18 28 18 28 18-10 18-28 18S4 32 4 32z"/><circle cx="32" cy="32" r="8"/></svg>';
  const ICON_BAN = '<svg viewBox="0 0 64 64" fill="none" stroke="#e0604f" stroke-width="4"><circle cx="32" cy="32" r="26"/><path d="M14 14l36 36"/></svg>';

  const kick = (num, txt) => `<div class="rc-kick">${num ? `<span class="rc-num">${num}</span>` : ''}${txt}</div>`;

  /* key: kalıcı kimlik · title: panel listesindeki kısa ad · bg: assets/img/<bg>.webp · cls: ek sınıflar
     body: kart içeriği · say: sunucunun yüksek sesle okuyacağı metin · extra: sunucuya ek maddeler · tip: sunucu notu */
  const CARDS = [
    { key:'acilis', title:'Açılış', bg:'karsilama', cls:'rc-dim',
      body:`<div class="rc-in" style="justify-content:flex-end;padding-bottom:4em">
        ${kick('', 'Kaplan Okulları Yapay Zekâ Kulübü sunar')}
        <div class="rc-h" style="font-size:12em">Kaplan Arenası</div>
        <div class="rc-lead" style="color:var(--rc-gold2);font-size:5em">Tahmin Yarışması · Oyun Kuralları</div>
        <div class="rc-lead" style="margin-top:.6em">3 arena · 6 takım · 1 şampiyon</div></div>`,
      say:'Hoş geldiniz! Kaplan Arenası Tahmin Yarışması\'na başlıyoruz. Bilgi, tahmin gücü, strateji ve takım ruhunun buluştuğu bu mücadelede üç arena, altı takım ve tek bir şampiyon var. Başlamadan önce kuralları birlikte inceleyelim.' },

    { key:'arenalar', title:'01 · Arenalar ve eleme', bg:'orman',
      body:`<div class="rc-in">${kick('01', 'Arenalar ve eleme')}
        <div class="rc-h">Üç arena, <em>tek şampiyon</em></div>
        <div class="rc-grow"><div class="rc-row">
          <div class="rc-arena"><div class="rc-img" style="background-image:url('assets/img/orman.webp')"></div><div class="rc-b">
            <div class="rc-t">Orman Geçidi</div><div class="rc-d">1. tur · 6 takım · 10 soru</div><div class="rc-go">İlk 4 takım yükselir</div></div></div>
          <div class="rc-arrow">›</div>
          <div class="rc-arena"><div class="rc-img" style="background-image:url('assets/img/kale.webp')"></div><div class="rc-b">
            <div class="rc-t">Kadim Kale</div><div class="rc-d">2. tur · 4 takım · 10 soru</div><div class="rc-go">İlk 2 takım finale</div></div></div>
          <div class="rc-arrow">›</div>
          <div class="rc-arena"><div class="rc-img" style="background-image:url('assets/img/arena.webp')"></div><div class="rc-b">
            <div class="rc-t">Kaplan Arenası</div><div class="rc-d">Büyük Final · 2 takım · 10 soru</div><div class="rc-go">Galip şampiyon olur</div></div></div>
        </div></div></div>`,
      say:'Yarışma üç turdan oluşuyor. İlk tur Orman Geçidi: altı takım on soruyu yanıtlıyor ve en yüksek puanı alan dört takım Kadim Kale\'ye yükseliyor. Kadim Kale\'de dört takım yine on soru yanıtlıyor; en yüksek puanı alan iki takım Büyük Final\'e çıkıyor. Kaplan Arenası\'ndaki finalin galibi, Kaplan Arenası Şampiyonu oluyor.',
      extra:['Her turda bütün takımlar aynı soruları aynı anda yanıtlar.', 'Elenen takım sonraki turlarda yarışamaz.'] },

    { key:'sifirlama', title:'01 · Puanlar sıfırlanır', bg:'kale',
      body:`<div class="rc-in">${kick('01', 'Önemli')}
        <div class="rc-grow" style="gap:8em"><div class="rc-zero">0</div><div>
          <div class="rc-h" style="font-size:9em">Her turda puanlar <em>sıfırlanır</em></div>
          <div class="rc-lead">Önceki turun puanı sonraki tura aktarılmaz. Kadim Kale ve Büyük Final 0 puanla başlar; yükselmeyi yalnız <b>o turun puanı</b> belirler.</div>
        </div></div></div>`,
      say:'Çok önemli bir kural: her yeni turda puanlar sıfırlanıyor. Orman Geçidi\'nde kaç puan alırsanız alın, Kadim Kale\'ye sıfır puanla başlıyorsunuz. Finale çıkan iki takım da yeniden sıfırdan başlıyor. Yani her tur yepyeni bir mücadele!' },

    { key:'takim', title:'02 · Takım kuralları', bg:'orman',
      body:`<div class="rc-in">${kick('02', 'Takım kuralları')}
        <div class="rc-h">3 öğrenci, <em>1 kaptan</em></div>
        <div class="rc-grow"><div class="rc-row">
          <div class="rc-tile"><div class="rc-big">3</div><div class="rc-t">Öğrenci</div><div class="rc-d">Her takım 3 öğrenciden oluşur. Takım üyeleri soruları <b>birlikte</b> değerlendirebilir.</div></div>
          <div class="rc-tile"><div class="rc-big">1</div><div class="rc-t">Kaptan</div><div class="rc-d">Her takım 1 kaptan belirler. Cevapları sisteme <b>yalnız kaptan</b> gönderir.</div></div>
        </div></div></div>`,
      say:'Her takım üç öğrenciden oluşuyor ve bir kaptan belirliyor. Soruları takımca birlikte düşünebilirsiniz, ama cevabı sisteme yalnızca kaptan, kendi telefonundan gönderiyor.' },

    { key:'giris', title:'03 · Yarışmaya giriş', bg:'kale',
      body:`<div class="rc-in">${kick('03', 'Yarışmaya giriş')}
        <div class="rc-h">Kaptanlar <em>nasıl bağlanır?</em></div>
        <div class="rc-grow"><div class="rc-steps">
          <div class="rc-step">${ICON_QR}<div class="rc-n">1</div><div class="rc-t">QR kodu okut</div><div class="rc-d">Ekrandaki QR kodla yarışma sistemine ulaşın.</div></div>
          <div class="rc-step">${ICON_KEY}<div class="rc-n">2</div><div class="rc-t">Kaptan kodunu gir</div><div class="rc-d">Size özel 4 haneli kaptan giriş kodu. Kimseyle paylaşmayın.</div></div>
          <div class="rc-step">${ICON_FLAG}<div class="rc-n">3</div><div class="rc-t">Kendi takımına dokun</div><div class="rc-d">Takım seçim ekranında <b>mutlaka kendi takım adınıza</b> dokunun.</div></div>
        </div></div></div>`,
      say:'Kaptanlar önce ekrandaki QR kodu telefonlarıyla okutuyor. Sonra kendilerine verilen özel kaptan giriş kodunu giriyor. Son olarak takım seçim ekranında mutlaka kendi takımlarının adına dokunuyorlar. Kod başka bir takıma aitse sistem girişi kabul etmiyor.',
      extra:['Her takıma tek telefon bağlanır. Telefon bozulursa sunucu sıfırlar; yeni telefon aynı kodla bağlanır.', 'Kaptan kodları bu aşamada her kaptana ayrı ayrı verilir.'] },

    { key:'sure', title:'04 · Sorular ve süre', bg:'arena',
      body:`<div class="rc-in">${kick('04', 'Sorular ve süre')}
        <div class="rc-h">Her tur <em>10 soru</em>, her soru <em>45 saniye</em></div>
        <div class="rc-grow"><div class="rc-row" style="align-items:center">
          <div class="rc-tile" style="flex:1.1"><div class="rc-t" style="margin-top:0">Seçeneği işaretlemek yetmez!</div>
            <div class="rc-d" style="margin:.6em 0 1.2em">Süre bitmeden mutlaka bu düğmeye basın:</div><div class="rc-btn">CEVABI GÖNDER</div></div>
          <div class="rc-tile"><div class="rc-d"><b>Süre bitene kadar</b> cevabınızı değiştirip yeniden gönderebilirsiniz.</div>
            <div class="rc-d" style="margin-top:.8em">Geçerli olan, <b>son gönderdiğiniz</b> cevaptır.</div>
            <div class="rc-d" style="margin-top:.8em">Süre bitince cevaplar <b>kilitlenir</b>.</div></div>
        </div></div></div>`,
      say:'Her turda on soru var ve her soru için kırk beş saniyeniz olacak. Dikkat: cevabı işaretlemek yetmiyor! Süre bitmeden mutlaka "Cevabı Gönder" düğmesine basmalısınız. Süre bitene kadar fikrinizi değiştirip yeniden gönderebilirsiniz; geçerli olan son gönderdiğiniz cevap.',
      extra:['Soru büyük ekranda ve telefonlarda aynı anda açılır.', 'Ekranda “Gönderilemedi” yazarsa bağlantıyı kontrol edip yeniden gönderin.'] },

    { key:'puan', title:'04 · Puanlama', bg:'orman',
      body:`<div class="rc-in">${kick('04', 'Puanlama')}
        <div class="rc-h">Puanlar nasıl <em>kazanılır?</em></div>
        <div class="rc-grow"><div class="rc-row">
          <div class="rc-tile"><div class="rc-t" style="margin-top:0">Şıklı sorular</div>
            <div class="rc-d" style="margin-top:.8em">Doğru cevap <span class="rc-score rc-plus">+10</span></div>
            <div class="rc-d" style="margin-top:.4em">Yanlış cevap <span class="rc-score rc-zeroc">0</span></div>
            <div class="rc-d" style="margin-top:1em;font-size:3.2em">Joker kullanılan sorular hariç</div></div>
          <div class="rc-tile" style="flex:1.3"><div class="rc-t" style="margin-top:0">Sayısal tahmin soruları</div>
            <div class="rc-d" style="margin-top:.5em">Yıl, uzunluk, mesafe gibi sorularda tahmininizi sayı olarak girin.</div>
            <div class="rc-d" style="margin-top:.6em">Gerçek değere <b>en yakın</b> takım <span class="rc-score rc-plus">+10</span></div>
            <div class="rc-d" style="margin-top:.4em">Eşit yakın tahminlerin <b>her biri</b> <span class="rc-score rc-plus">+10</span></div>
            <div class="rc-d" style="margin-top:.4em">Diğer takımlar <span class="rc-score rc-zeroc">0</span></div></div>
        </div></div></div>`,
      say:'İki tür soru var. Şıklı sorularda doğru cevap on puan, yanlış cevap sıfır puan; yani joker kullanmadıysanız yanlış cevabın cezası yok. Sayısal tahmin sorularında yıl, uzunluk, mesafe gibi bir sayıyı tahmin ediyorsunuz. Gerçek değere en yakın tahmini yapan takım on puan kazanıyor. İki ya da daha fazla takım aynı ölçüde yakınsa her biri on puan alıyor.' },

    { key:'joker', title:'05 · Joker hakları', bg:'kale',
      body:`<div class="rc-in">${kick('05', 'Joker hakları')}
        <div class="rc-h">İki joker, <em>her turda yeniden</em></div>
        <div class="rc-grow"><div class="rc-row">
          <div class="rc-tile rc-jk"><img src="assets/joker/joker-cift-cevap.svg" alt=""><div>
            <div class="rc-t" style="margin-top:0">Çifte Cevap</div>
            <div class="rc-d">Yalnız şıklı soruda. Jokere dokunun, <b>iki cevap</b> işaretleyip gönderin.</div>
            <div class="rc-res"><div>Biri doğru <span class="rc-score rc-plus">+10</span></div><div>İkisi yanlış <span class="rc-score rc-minus">−10</span></div></div></div></div>
          <div class="rc-tile rc-jk"><img src="assets/joker/joker-cifte-puan.svg" alt=""><div>
            <div class="rc-t" style="margin-top:0">Çift Puan</div>
            <div class="rc-d">Cevabı göndermeden önce jokere dokunun, cevabınızı gönderin.</div>
            <div class="rc-res"><div>Doğru <span class="rc-score rc-plus">+20</span></div><div>Yanlış <span class="rc-score rc-zeroc">0</span></div></div></div></div>
        </div></div>
        <div class="rc-lead" style="font-size:3.6em;max-width:none">Jokerler <b>cevap gönderilmeden önce</b> seçilir · Bir soruda tek joker · Onaylanan joker geri alınamaz</div></div>`,
      say:'Her takımın iki jokeri var ve bu haklar her yeni turda yenileniyor. Çifte Cevap jokeri yalnızca şıklı sorularda: önce jokere dokunuyorsunuz, iki cevap işaretleyip gönderiyorsunuz. Biri doğruysa on puan, ikisi de yanlışsa eksi on puan. Çift Puan jokerinde ise cevabınız doğruysa yirmi puan alıyorsunuz; yanlışsa sıfır, yani puan kaybı yok. Unutmayın: joker, cevabı göndermeden önce seçilmeli.',
      extra:['Bir takım aynı soruda yalnız bir joker kullanabilir; joker yalnız süre işlerken kullanılır.', 'Jokerli soruda cevap gönderilmezse yanlış sayılır.', 'Joker kullanılınca ekranda kısa bir tanıtım olur; süre herkes için birkaç saniye durur.'] },

    { key:'risk', title:'06 · Risk Jokeri', bg:'arena',
      body:`<div class="rc-in">${kick('06', 'Yalnız Büyük Final\'de')}
        <div class="rc-h"><em>Risk Jokeri</em></div>
        <div class="rc-grow" style="gap:7em"><img src="assets/joker/joker-risk.svg" alt="" style="width:26em;height:26em;flex:none">
          <div><div class="rc-lead" style="color:var(--rc-cream);margin-bottom:.8em">Bir soru için kaç puan riske atacağınızı seçin:</div>
            <div class="rc-chips"><div class="rc-chip"><b>5</b><span>puan</span></div><div class="rc-chip"><b>10</b><span>puan</span></div><div class="rc-chip"><b>15</b><span>puan</span></div></div>
            <div class="rc-res" style="margin-top:2.4em"><div style="font-size:3.6em">Doğru: <span class="rc-score rc-plus">kazanırsınız</span></div><div style="font-size:3.6em">Yanlış: <span class="rc-score rc-minus">kaybedersiniz</span></div></div></div>
        </div></div>`,
      say:'Büyük Final\'e özel bir jokerimiz daha var: Risk Jokeri. Finalde bir soru için beş, on ya da on beş puanı riske atmayı seçebilirsiniz. Cevabınız doğruysa seçtiğiniz puanı kazanıyorsunuz, yanlışsa aynı puanı kaybediyorsunuz. Risk Jokeri finalde yalnızca bir kez kullanılabiliyor.',
      extra:['Finalde Çifte Cevap ve Çift Puan da kullanılabilir; bir soruda yine tek joker.', 'Risk kaybıyla puan sıfırın altına inebilir.'] },

    { key:'esitlik', title:'07 · Eşitlik durumu', bg:'kale',
      body:`<div class="rc-in">${kick('07', 'Eşitlik durumu')}
        <div class="rc-h">Puanlar eşitse: <em>yedek sorular</em></div>
        <div class="rc-grow"><div class="rc-row">
          <div class="rc-tile"><div class="rc-t" style="margin-top:0">Ne zaman?</div><div class="rc-d">Eşitlik, <b>üst tura yükselmeyi</b> ya da <b>şampiyonluğu</b> etkiliyorsa.</div></div>
          <div class="rc-tile"><div class="rc-t" style="margin-top:0">Kimler?</div><div class="rc-d">Yalnız <b>eşit puanlı takımlar</b> yedek tahmin sorusunu yanıtlar. En yakın tahmin kazanır.</div></div>
          <div class="rc-tile"><div class="rc-t" style="margin-top:0">Ne kadar?</div><div class="rc-d"><b>Eşitlik bozulana kadar</b> yedek sorularla devam edilir.</div></div>
        </div></div></div>`,
      say:'Puanlar eşit olursa ne olacak? Eşitlik üst tura yükselmeyi ya da şampiyonluğu etkiliyorsa yedek sorulara geçiyoruz. Yedek soruları yalnızca eşit puanlı takımlar yanıtlıyor ve gerçek değere en yakın tahmini yapan takım öne geçiyor. Eşitlik bozulana kadar yedek sorularla devam ediyoruz.',
      extra:['Yedek sorular puan değiştirmez, yalnız sıralamayı belirler; joker kullanılamaz.'] },

    { key:'kural08', title:'08 · Ekrandan ayrılmayın', bg:'arena', cls:'rc-danger',
      body:`<div class="rc-in">${kick('08', 'Önemli yarışma kuralı')}
        <div class="rc-h">Yarışma ekranından <em style="color:#ffb3a8">ayrılmayın!</em></div>
        <div class="rc-grow"><div class="rc-flow">
          <div class="rc-tile">${ICON_PHONE}<div class="rc-t">Başka uygulama, sekme ya da ekran</div><div class="rc-d">Yarışma sırasında geçmek yasaktır.</div></div>
          <div class="rc-arrow">›</div>
          <div class="rc-tile">${ICON_EYE}<div class="rc-t">Sistem algılar</div><div class="rc-d">Ekran değişikliği yönetime bildirilir.</div></div>
          <div class="rc-arrow">›</div>
          <div class="rc-tile rc-red">${ICON_BAN}<div class="rc-t">Takım elenir</div><div class="rc-d">O sorudan ve sonraki turlardan puan alamaz.</div></div>
        </div></div>
        <div class="rc-lead" style="font-size:3.6em;max-width:none">Kaptanlar: ekranı açık tutun · doğru takım hesabında olduğunuzu kontrol edin · cevabı 45 saniye dolmadan gönderin</div></div>`,
      say:'Ve en önemli kural: yarışma sırasında telefonda başka bir uygulamaya, sekmeye ya da ekrana geçmek yasak. Sistem ekran değişikliğini algılıyor ve yönetime bildiriyor; böyle bir durumda takım eleniyor. Kaptanlar, lütfen yarışma ekranını açık tutun, doğru takım hesabında olduğunuzu kontrol edin ve cevaplarınızı kırk beş saniye dolmadan gönderin.',
      tip:'Sistem ekran değişikliğini panelde uyarı olarak gösterir; takımı elemek için “Kural İhlali: Takımı Ele” düğmesine yönetici basar. Kilit ekranı ya da gelen arama gibi durumlarda son karar yönetimindir.' },

    { key:'kapanis', title:'Kapanış', bg:'arena', cls:'rc-dim',
      body:`<div class="rc-in" style="justify-content:center;align-items:center;text-align:center">
        ${kick('', 'Hazır mısınız?')}
        <div class="rc-h" style="font-size:7.6em;margin-top:.5em">Orman Geçidi'ni aş<br><em>Kadim Kale'yi fethet</em><br>Kaplan Arenası'nda şampiyon ol!</div>
        <div class="rc-lead" style="margin-top:.8em">Bütün takımlara başarılar.</div></div>`,
      say:'Kurallar bu kadar! Orman Geçidi\'ni aşın, Kadim Kale\'yi fethedin ve Kaplan Arenası\'nda şampiyon olun. Bütün takımlara başarılar diliyoruz. Kaptanlar, telefonlarınız hazırsa yolculuk başlıyor!' }
  ];

  const count = CARDS.length;
  const clamp = (i) => Math.max(0, Math.min(count - 1, Number(i) || 0));
  /* Kartın HTML'i (sabit içerik; kullanıcı verisi içermez). */
  function card(i){
    const c = CARDS[clamp(i)];
    return `<div class="rc ${c.cls || ''}" data-rule="${c.key}" style="background-image:url('assets/img/${c.bg}.webp')"><div class="rc-frame"></div>${c.body}</div>`;
  }
  /* Sunucu metni (admin paneli ve sunucu PDF'i). */
  function notes(i){
    const c = CARDS[clamp(i)];
    return `<p class="rc-say">“${c.say}”</p>`
      + (c.extra ? `<ul>${c.extra.map(x => `<li>${x}</li>`).join('')}</ul>` : '')
      + (c.tip ? `<p class="rc-tip">Sunucuya not: ${c.tip}</p>` : '');
  }

  const api = { CARDS, count, clamp, card, notes };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.RuleCards = api;
})(typeof window !== 'undefined' ? window : this);
