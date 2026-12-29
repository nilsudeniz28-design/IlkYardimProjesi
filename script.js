
const menuItems = document.querySelectorAll(".menu-item");
const content = document.querySelector(".content");

menuItems.forEach(item => {
    item.addEventListener("click", event => {
        event.preventDefault();

        menuItems.forEach(menu => {
            menu.classList.remove("active");
        });

        item.classList.add("active");

        const baslik = item.textContent.trim();

        if (baslik === "Ana Sayfa") {
        ilkYardimGoster();
} else if (baslik === "Öğrenme Bölümü") {
    egitimleriGoster();

} else if (baslik === "İlk Yardım Bölümü") {
    ilkYardimGoster();


} else if (baslik === "Tedavi Süreci") {
    tedaviGoster();

} else if (baslik === "Profil") {


    content.innerHTML = `
        <h1>Profilim</h1>
        <p>Kişisel ve sağlık bilgilerim</p>

        <form class="profile-card" id="profileForm">

            <h2>Kişisel Bilgiler</h2>

            <div class="form-grid">

                <label>Ad
                    <input type="text" name="ad">
                </label>

                <label>Soyad
                    <input type="text" name="soyad">
                </label>

                <label>Cep Telefonu
                    <input type="tel" name="telefon">
                </label>

                <label>Yaş
                    <input type="number" name="yas" min="0">
                </label>

                <label>Cinsiyet
                    <select name="cinsiyet">
                        <option value="">Seçiniz</option>
                        <option>Kadın</option>
                        <option>Erkek</option>
                        <option>Belirtmek istemiyorum</option>
                    </select>
                </label>

                <label>Kan Grubu
                    <select name="kanGrubu">
                        <option value="">Bilinmiyor</option>
                        <option>A Rh+</option>
                        <option>A Rh-</option>
                        <option>B Rh+</option>
                        <option>B Rh-</option>
                        <option>AB Rh+</option>
                        <option>AB Rh-</option>
                        <option>0 Rh+</option>
                        <option>0 Rh-</option>
                    </select>
                </label>

                <label>Boy (cm)
                    <input type="number" name="boy" min="1">
                </label>

                <label>Kilo (kg)
                    <input type="number" name="kilo" min="1" step="0.1">
                </label>

                <label>Alerjiler
                    <textarea name="alerjiler"></textarea>
                </label>

                <label>Geçmiş Ameliyatlar
                    <textarea name="ameliyatlar"></textarea>
                </label>

                <label>Sürekli Kullanılan İlaçlar
                    <textarea name="ilaclar"></textarea>
                </label>

                <label>Mevcut Hastalıklar
                    <textarea name="hastaliklar"></textarea>
                </label>

            </div>

            <button type="submit" class="primary-btn">
                Bilgilerimi Kaydet
            </button>

        </form>

        <div class="profile-card">
            <h2>Aile Üyelerim</h2>
         <button class="primary-btn" id="addFamily">
    + Aile Üyesi Ekle
</button>

<div id="familyFormArea"></div>
<div id="familyList"></div>
           
    
        </div>

        <div class="profile-card">
            <h2>Eğitim Gelişimim</h2>

            <div class="stats-grid">
            
<div>
    Toplam Puan<br>
    <strong>${toplamPuanHesapla()}</strong>
</div>

<div>
    Tamamlanan Eğitim<br>
    <strong>${tamamlananEgitimSayisi()} / 10</strong>
</div>

<div>
    İlerleme<br>
    <strong>%${ilerlemeYuzdesi()}</strong>
</div>

               
            </div>
        </div>
    `;
} else {

            content.innerHTML = `
                <h1>${baslik}</h1>
                <p>Bu bölüm hazırlanıyor.</p>
            `;
        }
    });
});

// Profil bilgilerini kaydetme

document.addEventListener("submit", function(event) {

    if (event.target.id === "profileForm") {

        event.preventDefault();

        const formData = new FormData(event.target);

        const profil = Object.fromEntries(formData);

        localStorage.setItem(
            "profil",
            JSON.stringify(profil)
        );

        alert("Bilgileriniz başarıyla kaydedildi!");
    }
});

// Kaydedilen bilgileri geri yükleme

document.addEventListener("click", function() {

    const form = document.getElementById("profileForm");

    if (form && !form.dataset.loaded) {

        const kayit = localStorage.getItem("profil");

        if (kayit) {
            const profil = JSON.parse(kayit);

            Object.keys(profil).forEach(function(alan) {

                if (form.elements[alan]) {
                    form.elements[alan].value = profil[alan];
                }

            });
        }

        form.dataset.loaded = "true";
    }
});

// Aile üyesi ekleme formu

document.addEventListener("click", function(event) {

    if (event.target.id === "addFamily") {

        const alan = document.getElementById("familyFormArea");

        const form = document.getElementById("profileForm")
            .cloneNode(true);

        form.id = "familyForm";

        form.reset();

        form.querySelector("h2").textContent =
            "Yeni Aile Üyesi";

        form.querySelector("button").textContent =
            "Aile Üyesini Kaydet";

        const yakinlik = document.createElement("label");

        yakinlik.innerHTML = `
            Yakınlık Derecesi
            <select name="yakinlik">
                <option>Anne</option>
                <option>Baba</option>
                <option>Kardeş</option>
                <option>Eş</option>
                <option>Çocuk</option>
                <option>Diğer</option>
            </select>
        `;

        form.querySelector(".form-grid")
            .prepend(yakinlik);

        alan.replaceChildren(form);
    }
});

// Aile üyelerini tarayıcıdan yükleme

let aileUyeleri = JSON.parse(
    localStorage.getItem("aileUyeleri") || "[]"
);

// Aile üyesini kaydetme

document.addEventListener("submit", function(event) {

    if (event.target.id === "familyForm") {

        event.preventDefault();

        const formData = new FormData(event.target);
        const uye = Object.fromEntries(formData);

        if (!uye.ad.trim() || !uye.soyad.trim()) {
            alert("Lütfen ad ve soyad giriniz.");
            return;
        }

        const index = event.target.dataset.index;

        if (index !== undefined) {
            aileUyeleri[Number(index)] = uye;
        } else {
            aileUyeleri.push(uye);
        }

        localStorage.setItem(
            "aileUyeleri",
            JSON.stringify(aileUyeleri)
        );

        document.getElementById("familyFormArea")
            .replaceChildren();

        aileyiGoster();

        alert("Aile üyesi kaydedildi!");
    }
});

// Aile üyelerini listeleme

function aileyiGoster() {

    const liste = document.getElementById("familyList");

    if (!liste) return;

    liste.replaceChildren();

    aileUyeleri.forEach((uye, index) => {

        const kart = document.createElement("div");

        kart.className = "family-card";

        const isim = document.createElement("h3");
        isim.textContent = uye.ad + " " + uye.soyad;

        const bilgi = document.createElement("p");
        bilgi.textContent = uye.yakinlik +
            " | Kan grubu: " +
            (uye.kanGrubu || "Bilinmiyor");

        kart.append(isim, bilgi);

        kart.innerHTML += `
            <button class="family-btn"
                onclick="uyeDuzenle(${index})">
                Görüntüle / Düzenle
            </button>

            <button class="delete-btn"
                onclick="uyeSil(${index})">
                Sil
            </button>
        `;

        liste.appendChild(kart);
    });
}

// Profil açıldığında aile üyelerini göster

document.querySelectorAll(".menu-item")
    .forEach(item => {

        item.addEventListener("click", function() {
            aileyiGoster();
        });
    });

// Aile üyesini düzenleme

function uyeDuzenle(index) {

    document.getElementById("addFamily").click();

    const form = document.getElementById("familyForm");

    const uye = aileUyeleri[index];

    Object.keys(uye).forEach(alan => {

        if (form.elements[alan]) {
            form.elements[alan].value = uye[alan];
        }

    });

    form.dataset.index = index;

    form.querySelector("h2").textContent =
        "Aile Üyesini Düzenle";

    form.scrollIntoView({ behavior: "smooth" });
}

// Aile üyesini silme

function uyeSil(index) {

    if (confirm("Bu aile üyesini silmek istiyor musunuz?")) {

        aileUyeleri.splice(index, 1);

        localStorage.setItem(
            "aileUyeleri",
            JSON.stringify(aileUyeleri)
        );

        document.getElementById("familyFormArea")
            .replaceChildren();

        aileyiGoster();
    }
}

// İlk yardım eğitim kategorileri

const egitimler = [
{
    ad: "Kesilmeye Bağlı Yaralanmalar",
    ikon: "bandage",
    video: "https://www.youtube.com/embed/l_3D2ij9VTw",
    kaynak: "Türk Kızılay"
},
    { ad: "Yanmaya Bağlı Yaralanmalar", ikon: "flame" },
    { ad: "Bayılma", ikon: "activity" },
    { ad: "Solunum Yolu Tıkanıklığı", ikon: "wind" },
    { ad: "Kan Şekeri Düşmesi", ikon: "droplet" },
    { ad: "Epilepsi Krizi", ikon: "brain" },
    { ad: "Zehirlenme", ikon: "triangle-alert" },
    { ad: "Tansiyona Bağlı İlk Yardım", ikon: "heart-pulse" },
    { ad: "Gıda Alerjisi", ikon: "utensils" },
    { ad: "Elektrik Çarpması", ikon: "zap" },
{ ad: "Burun Kanamasına Bağlı İlk Yardım", ikon: "droplet" }
];
// Eğitim videoları

egitimler[1].video =
    "https://www.youtube.com/embed/2_RvVO6uHcY?start=1259&end=1535";
egitimler[1].kaynak = "Türk Kızılay";

egitimler[2].video =
    "https://www.youtube.com/embed/2_RvVO6uHcY?start=422&end=692";
egitimler[2].kaynak = "Türk Kızılay";

egitimler[3].video =
    "https://www.youtube.com/embed/2_RvVO6uHcY?start=233&end=422";
egitimler[3].kaynak = "Türk Kızılay - Solunum Yolu Tıkanıklığı";

egitimler[5].video =
    "https://www.youtube.com/embed/2_RvVO6uHcY?start=927&end=1073";
egitimler[5].kaynak = "Türk Kızılay";

egitimler[6].video =
    "https://www.youtube.com/embed/qCg8nJUCnUA";
egitimler[6].kaynak = "Türk Kızılay";
egitimler[8].video =
    "https://www.youtube.com/embed/sCihtqgl3b4";

egitimler[8].kaynak =
    "Türkiye Ulusal Alerji ve Klinik İmmünoloji Derneği";
    egitimler[4].video =
    "https://www.youtube.com/embed/D3fUQdFBpTg";
egitimler[4].kaynak = "Türk Kızılay";
egitimler[7].video =
    "https://www.youtube.com/embed/02JyXvb6FSw";

egitimler[7].kaynak = "Dr. Nevres Koylan";

egitimler[7].video2 =
    "https://www.youtube.com/embed/yw7rnqfXNlo";

egitimler[7].kaynak2 = "Prof. Dr. Serdar Akgün";
egitimler[7].video =
    "https://www.youtube.com/embed/02JyXvb6FSw";
    egitimler[9].video =
    "https://www.youtube.com/embed/kM7ofYXjWg8";

egitimler[9].kaynak =
    "Çalışma ve Sosyal Güvenlik Bakanlığı";
    egitimler[10].video =
    "https://www.youtube.com/embed/6MY-SjjnJRc";

egitimler[10].kaynak = "Türk Kızılay";
function egitimleriGoster() {

    content.innerHTML = `
        <h1>İlk Yardım Eğitimleri</h1>

        <p>Öğren, bilinçlen ve acil durumlara hazırlıklı ol.</p>

        
<div class="egitim-istatistikleri">

    <div class="istatistik-kart">
        <i data-lucide="trophy"></i>
      <h2>${toplamPuanHesapla()} / ${egitimler.length * 100}</h2>
        <p>Toplam Puan</p>
    </div>

    <div class="istatistik-kart">
        <i data-lucide="graduation-cap"></i>
    <h2>${tamamlananEgitimSayisi()} / ${egitimler.length}</h2>
        <p>Tamamlanan Eğitim</p>
    </div>

    <div class="istatistik-kart">
        <i data-lucide="chart-no-axes-combined"></i>
        <h2>%${ilerlemeYuzdesi()}</h2>
        <p>İlerleme</p>
    </div>

</div>

<div class="education-progress">
    <h3>Eğitim İlerlemen</h3>
    <progress value="${ilerlemeYuzdesi()}" max="100">
    </progress>
    <p>İlk yardım öğren, bilgini test et, puan kazan!</p>
</div>


        <div class="education-grid">

            ${egitimler.map((egitim, index) => `
                <div class="education-card">

                    <div class="education-icon">
                        <i data-lucide="${egitim.ikon}"></i>
                    </div>

                    <h3>${egitim.ad}</h3>

                    <p>Video • Anlatım • Test</p>

                    <button class="primary-btn"
                        onclick="egitimAc(${index})">
                        Eğitime Başla
                    </button>

                </div>
            `).join("")}

        </div>
    `;

    lucide.createIcons();
}

function egitimAc(index) {

    content.innerHTML = `
        <button class="family-btn"
            onclick="egitimleriGoster()">
            ← Eğitimlere Dön
        </button>

        <h1>${egitimler[index].ad}</h1>

        <div class="profile-card">
            <h2>Eğitim Videosu</h2>
            
${egitimler[index].video ? `
    ${index === 7 ? "<h3>Tansiyon Yükselmesi</h3>" : ""}
    <iframe
        class="education-video"
        src="${egitimler[index].video}"
        title="${egitimler[index].ad} eğitim videosu"
        allowfullscreen>
    </iframe>

    <p>Kaynak: ${egitimler[index].kaynak}</p>

    <a href="${egitimler[index].video.replace('/embed/', '/watch?v=').replace('?start=', '&t=')}"
        target="_blank" rel="noopener noreferrer">
        Videoyu YouTube'da izle
    </a>
` : `
    <p>Video daha sonra eklenecek.</p>
`}
${egitimler[index].video2 ? `
    <h3>Tansiyon Düşmesi</h3>

    <iframe
        class="education-video"
        src="${egitimler[index].video2}"
        title="Tansiyon düşmesi eğitim videosu"
        allowfullscreen>
    </iframe>

    <p>Kaynak: ${egitimler[index].kaynak2}</p>

` : ""}
        </div>

        <div class="profile-card">
            <h2>İlk Yardım Anlatımı</h2>
            


<ol id="egitimMetni" class="yardim-adimlari">

    ${(egitimAdimlari[index] || [
        "Bu eğitimin içeriği hazırlanıyor."
    ]).map(adim => `
        <li>${adim}</li>
    `).join("")}

</ol>



<button class="primary-btn" onclick="sesliOku()">
    <i data-lucide="volume-2"></i>
    Sesli Dinle
</button>

<button class="family-btn" onclick="sesiDurdur()">
    <i data-lucide="square"></i>
    Durdur
</button>

        </div>

        <div class="profile-card">
            <h2>Bilgini Test Et</h2>
            
<div id="testAlani">

    <button class="primary-btn"
        onclick="testBaslat(${index})">
        <i data-lucide="clipboard-list"></i>
        Teste Başla
    </button>

</div>

        </div>
    `;
lucide.createIcons();
    window.scrollTo(0, 0);
}
menuItems.forEach(item => {
    item.addEventListener("click", () => {
        window.scrollTo(0, 0);
        content.scrollTop = 0;
    });
});

// Sesli anlatım



// Adım adım sesli anlatım

let seslendirmeNo = 0;

function sesliOku() {

    sesiDurdur();

    const oturum = seslendirmeNo;

    const adimlar = document.querySelectorAll(
        "#egitimMetni li"
    );

    let sira = 0;

    function sonrakiAdim() {

        if (oturum !== seslendirmeNo) return;

        adimlar.forEach(adim => {
            adim.classList.remove("okunuyor");
        });

        if (sira >= adimlar.length) return;

        const adim = adimlar[sira];

        adim.classList.add("okunuyor");

        adim.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        const ses = new SpeechSynthesisUtterance(
            (sira + 1) + ". Adım. " + adim.textContent
        );

        ses.lang = "tr-TR";
        const sesler = window.speechSynthesis.getVoices();

const turkceSes = sesler.find(s =>
    s.lang.startsWith("tr") &&
    /Yelda|Premium|Enhanced/i.test(s.name)
) || sesler.find(s => s.lang.startsWith("tr"));

if (turkceSes) {
    ses.voice = turkceSes;
}

ses.rate = 0.95;
ses.pitch = 1.0;
ses.volume = 1;

        ses.onend = function() {
            sira++;
            sonrakiAdim();
        };

        ses.onerror = function() {
            adim.classList.remove("okunuyor");
        };

        window.speechSynthesis.speak(ses);
    }

    sonrakiAdim();
}

function sesiDurdur() {

    seslendirmeNo++;

    window.speechSynthesis.cancel();

    document.querySelectorAll(".okunuyor")
        .forEach(adim => {
            adim.classList.remove("okunuyor");
        });
}

// Eğitimlere özel ilk yardım adımları

const egitimAdimlari = {

    0: [
        "Ortamın güvenli olduğundan emin olun.",
        "Yaraya temiz bir bezle doğrudan basınç uygulayın. Saplanmış cisim varsa çıkarmayın veya üzerine bastırmayın.",
        "Kanama şiddetliyse 112'yi arayın ve basıncı sürdürün.",
        "Sağlık ekiplerinin yönlendirmelerine uyun."
    ]

};
egitimAdimlari[10] = [
    "Kişiyi sakinleştirin ve oturmasını sağlayın.",
    "Başını hafifçe öne eğmesini sağlayın.",
    "Burnun yumuşak kısmını 10-15 dakika kesintisiz sıkın.",
    "Ağızdan nefes almasını sağlayın.",
    "Başını geriye yatırmayın.",
    "Kanama durduktan sonra burnunu sümkürmemesini sağlayın.",
    "Kanama durmazsa sağlık kuruluşuna başvurun.",
    "Şiddetli kanama veya nefes alma güçlüğü varsa 112'yi arayın."
];
// Eğitim ilerleme sistemi

let egitimSonuclari = JSON.parse(
    localStorage.getItem("egitimSonuclari") || "{}"
);

function toplamPuanHesapla() {
    return Object.values(egitimSonuclari)
        .reduce((toplam, puan) => toplam + puan, 0);
}

function tamamlananEgitimSayisi() {
    return Object.keys(egitimSonuclari).length;
}

function ilerlemeYuzdesi() {
    return Math.round(
        tamamlananEgitimSayisi() / egitimler.length * 100
    );
}

function puanKaydet(index, puan) {

    egitimSonuclari[index] = Math.max(
        egitimSonuclari[index] || 0,
        puan
    );

    localStorage.setItem(
        "egitimSonuclari",
        JSON.stringify(egitimSonuclari)
    );
}

// Eğitim testleri

const egitimTestleri = {
10: [
    {
        soru: "Burun kanamasında baş hangi yöne eğilmelidir?",
        secenekler: ["Geriye", "Öne", "Yana"],
        dogru: 1
    },
    {
        soru: "Burnun hangi kısmı sıkılmalıdır?",
        secenekler: ["Yumuşak kısmı", "Kemikli kısmı", "Burun kökü"],
        dogru: 0
    },
    {
        soru: "Burun kaç dakika kesintisiz sıkılmalıdır?",
        secenekler: ["1 dakika", "3 dakika", "10-15 dakika"],
        dogru: 2
    },
    {
        soru: "Kanama durduktan sonra ne yapılmamalıdır?",
        secenekler: ["Dinlenmek", "Burnu sümkürmek", "Sakin kalmak"],
        dogru: 1
    },
    {
        soru: "Şiddetli kanama veya nefes alma güçlüğünde hangi numara aranmalıdır?",
        secenekler: ["112", "110", "118"],
        dogru: 0
    }
],
    0: [
        {
            soru: "İlk yardımda öncelikle ne yapılmalıdır?",
            secenekler: [
                "Ortam güvenliği sağlanmalıdır.",
                "Yaralı ayağa kaldırılmalıdır.",
                "Yaralıya yemek verilmelidir."
            ],
            dogru: 0
        },
        {
            soru: "Kanayan yaraya ne uygulanmalıdır?",
            secenekler: [
                "Kolonya",
                "Temiz bezle doğrudan basınç",
                "Toprak"
            ],
            dogru: 1
        },
        {
            soru: "Şiddetli kanamada hangi numara aranmalıdır?",
            secenekler: ["110", "118", "112"],
            dogru: 2
        },
        {
            soru: "Yaraya saplanmış bir cisim varsa ne yapılmalıdır?",
            secenekler: [
                "Çıkarılmamalıdır.",
                "Hemen çıkarılmalıdır.",
                "Üzerine bastırılmalıdır."
            ],
            dogru: 0
        },
        {
            soru: "Sağlık ekipleri gelene kadar ne yapılmalıdır?",
            secenekler: [
                "Yaralı yalnız bırakılmalıdır.",
                "Kanamaya uygulanan basınç sürdürülmelidir.",
                "Yaralı koşturulmalıdır."
            ],
            dogru: 1
        }
    ]

};

// Test başlatma sistemi

function testBaslat(index) {

    sesiDurdur();

    const sorular = egitimTestleri[index];
    const alan = document.getElementById("testAlani");

    if (!sorular) {
        alan.innerHTML = "<p>Bu test hazırlanıyor.</p>";
        return;
    }

    alan.innerHTML = sorular.map((soru, i) => `

        <div class="test-soru">

            <h3>${i + 1}. ${soru.soru}</h3>

            ${soru.secenekler.map((secenek, j) => `

                <label class="test-secenek">

                    <input type="radio"
                        name="soru${i}"
                        value="${j}">

                    ${secenek}

                </label>

            `).join("")}

        </div>

    `).join("") + `

        <button class="primary-btn"
            onclick="testiBitir(${index})">
            Testi Bitir
        </button>

    `;
}

function testiBitir(index) {

    const sorular = egitimTestleri[index];
    let dogruSayisi = 0;

    for (let i = 0; i < sorular.length; i++) {

        const cevap = document.querySelector(
            `input[name="soru${i}"]:checked`
        );

        if (!cevap) {
            alert("Lütfen bütün soruları cevaplayın.");
            return;
        }

        if (Number(cevap.value) === sorular[i].dogru) {
            dogruSayisi++;
        }
    }

    const puan = dogruSayisi * 20;

    puanKaydet(index, puan);

    document.getElementById("testAlani").innerHTML = `

        <div class="test-sonuc">

            <i data-lucide="trophy"></i>

            <h2>Test Tamamlandı!</h2>

            <h1>${puan} / 100</h1>

            <p>Doğru: ${dogruSayisi}</p>

            <p>Yanlış: ${sorular.length - dogruSayisi}</p>

            <button class="primary-btn"
                onclick="testBaslat(${index})">
                Tekrar Çöz
            </button>

            <button class="family-btn"
                onclick="egitimleriGoster()">
                Eğitimlere Dön
            </button>

        </div>

    `;

    lucide.createIcons();
}

egitimAdimlari[1] = [
    "Kişiyi yanığa neden olan tehlikeden uzaklaştırın.",
    "Isı kaynaklı yanığı 20 dakika serin akan suyla soğutun.",
    "Yanığa buz, diş macunu veya krem sürmeyin.",
    "Su kabarcıklarını patlatmayın.",
    "Yanığı temiz, yapışmayan bir örtüyle kapatın.",
    "Ciddi yanıklarda 112'yi arayın."
];

egitimAdimlari[2] = [
    "Ortam güvenliğini sağlayın.",
    "Kişinin bilincini ve normal solunumunu kontrol edin.",
    "Bilinci kapalıysa 112'yi arayın.",
    "Normal nefes alıyorsa yan pozisyona alın.",
    "Normal nefes almıyorsa 112 yönlendirmesiyle temel yaşam desteğine başlayın.",
    "Bilinci kapalı kişiye yiyecek veya içecek vermeyin."
];

egitimAdimlari[3] = [
    "Kendi güvenliğinizi tehlikeye atmayın.",
    "Boğulma durumunda acil yardım isteyin.",
    "112'yi arayın ve boğulmanın türünü açıklayın.",
    "Sağlık görevlisinin yönlendirmelerini uygulayın."
];

egitimAdimlari[4] = [
    "Kişinin bilincini kontrol edin.",
    "Bilinci açık ve güvenle yutabiliyorsa hızlı etkili şeker verin.",
    "Bilinci kapalıysa ağızdan hiçbir şey vermeyin.",
    "Bilinç kaybı veya ciddi belirtilerde 112'yi arayın."
];

egitimAdimlari[5] = [
    "Nöbetin başladığı zamanı not edin.",
    "Çevredeki tehlikeli eşyaları uzaklaştırın.",
    "Başını yumuşak bir malzemeyle koruyun.",
    "Kasılmaları zorla durdurmayın.",
    "Ağzına hiçbir cisim koymayın.",
    "Nöbet 5 dakikaya ulaşırsa, tekrarlarsa veya ilk nöbetiyse 112'yi arayın.",
    "Nöbet bitince normal nefes alıyorsa yan pozisyona alın."
];

egitimAdimlari[6] = [
    "Kendi güvenliğinizi sağlayın.",
    "Zehirlenmeye neden olan maddeyi belirlemeye çalışın.",
    "Kişiyi kusturmaya çalışmayın.",
    "Uzman önerisi olmadan yiyecek veya içecek vermeyin.",
    "Zehir danışmanlığı için 114'ü arayın.",
    "Ciddi belirtilerde hemen 112'yi arayın."
];

egitimAdimlari[7] = [
    "Kişinin güvenli bir yerde dinlenmesini sağlayın.",
    "Mümkünse tansiyonunu ölçün.",
    "Doktor önerisi olmadan ek ilaç vermeyin.",
    "Göğüs ağrısı, nefes darlığı veya felç belirtilerinde 112'yi arayın."
];

egitimAdimlari[8] = [
    "Alerjiye neden olan gıdanın tüketimini durdurun.",
    "Nefes darlığı veya boğazda şişme olup olmadığını kontrol edin.",
    "Ciddi alerjik reaksiyonda hemen 112'yi arayın.",
    "Varsa kişiye reçete edilmiş adrenalin otoenjektörünün kullanılmasına yardımcı olun.",
    "Kişiyi yalnız bırakmayın."
];

egitimAdimlari[9] = [
    "Elektrik akımı kesilmeden kişiye dokunmayın.",
    "Güvenli şekilde elektrik kaynağını kapatın.",
    "112'yi arayın.",
    "Güvenlik sağlandıktan sonra bilinci ve normal solunumu kontrol edin.",
    "Normal solunum yoksa 112 yönlendirmesiyle temel yaşam desteğine başlayın."
];

// Diğer eğitimlerin test soruları

const yeniTestler = {

    // Yanık
    1: [
        ["Isı kaynaklı yanık neyle soğutulmalıdır?",
        ["Serin akan su", "Buz", "Kolonya"], 0],

        ["Yanık kaç dakika soğutulmalıdır?",
        ["2 dakika", "20 dakika", "1 dakika"], 1],

        ["Yanığa diş macunu sürülür mü?",
        ["Evet", "Her zaman", "Hayır"], 2],

        ["Su kabarcıkları patlatılmalı mı?",
        ["Hayır", "Evet", "Mutlaka"], 0],

        ["Ciddi yanıklarda hangi numara aranır?",
        ["114", "112", "118"], 1]
    ],

    // Bayılma
    2: [
        ["Öncelikle ne sağlanmalıdır?",
        ["Ortam güvenliği", "Yemek", "Egzersiz"], 0],

        ["Kişinin hangi durumu kontrol edilir?",
        ["Saç rengi", "Bilinç ve solunum", "Boy uzunluğu"], 1],

        ["Bilinci kapalı kişiye su verilir mi?",
        ["Evet", "Her zaman", "Hayır"], 2],

        ["Bilinci kapalı ve normal nefes alan kişi nasıl konumlandırılır?",
        ["Yan pozisyonda", "Ayakta", "Yürüyerek"], 0],

        ["Normal solunum yoksa ne yapılmalıdır?",
        ["Beklenmelidir", "112 aranıp temel yaşam desteğine başlanmalıdır", "Su verilmelidir"], 1]
    ],

    // Boğulma
    3: [
        ["İlk yardımcının önceliği nedir?",
        ["Kendi güvenliği", "Fotoğraf çekmek", "Eşyaları toplamak"], 0],

        ["Boğulmada hangi acil numara aranır?",
        ["118", "112", "110"], 1],

        ["Yüzme bilmeyen kişi kurtarmak için suya atlamalı mı?",
        ["Evet", "Mutlaka", "Hayır"], 2],

        ["Acil yardım ekibine ne açıklanmalıdır?",
        ["Olayın türü ve konumu", "Sevilen yemekler", "Hobiler"], 0],

        ["Acil durumda kimin yönlendirmelerine uyulmalıdır?",
        ["Rastgele kişilerin", "112 görevlisinin", "Sosyal medyanın"], 1]
    ],

    // Kan şekeri düşmesi
    4: [
        ["Öncelikle ne kontrol edilmelidir?",
        ["Bilinç durumu", "Boy", "Saç rengi"], 0],

        ["Bilinci açık ve güvenle yutabilen kişiye ne verilebilir?",
        ["Tuz", "Hızlı etkili şeker", "Kolonya"], 1],

        ["Bilinci kapalı kişiye şeker yedirilir mi?",
        ["Evet", "Mutlaka", "Hayır"], 2],

        ["Bilinç kaybında hangi numara aranır?",
        ["112", "118", "155"], 0],

        ["Bilinci kapalı kişiye içecek verilmeli mi?",
        ["Evet", "Hayır", "Her zaman"], 1]
    ],

    // Epilepsi
    5: [
        ["Nöbet başladığında ne not edilmelidir?",
        ["Başlangıç zamanı", "Hava sıcaklığı", "Kıyafet rengi"], 0],

        ["Kişinin başı nasıl korunmalıdır?",
        ["Sert cisimle", "Yumuşak malzemeyle", "Bastırarak"], 1],

        ["Nöbet sırasında ağza cisim konulur mu?",
        ["Evet", "Mutlaka", "Hayır"], 2],

        ["Kasılmalar zorla durdurulmalı mı?",
        ["Hayır", "Evet", "Her zaman"], 0],

        ["Nöbet 5 dakikaya ulaşırsa ne yapılmalıdır?",
        ["Beklenmelidir", "112 aranmalıdır", "Yemek verilmelidir"], 1]
    ],

    // Zehirlenme
    6: [
        ["Öncelikle ne sağlanmalıdır?",
        ["Ortam güvenliği", "Egzersiz", "Yemek"], 0],

        ["Zehirlenen kişi kusturulmalı mı?",
        ["Evet", "Hayır", "Her zaman"], 1],

        ["Zehir danışma hattının numarası nedir?",
        ["118", "110", "114"], 2],

        ["Ciddi zehirlenmede hangi numara aranır?",
        ["112", "118", "110"], 0],

        ["Uzman önerisi olmadan içecek verilmeli mi?",
        ["Evet", "Hayır", "Mutlaka"], 1]
    ],

    // Tansiyon
    7: [
        ["Kişinin ne yapması sağlanmalıdır?",
        ["Güvenli yerde dinlenmesi", "Koşması", "Ağır kaldırması"], 0],

        ["Mümkünse ne ölçülmelidir?",
        ["Boy", "Tansiyon", "Ayakkabı numarası"], 1],

        ["Doktor önerisi olmadan ek ilaç verilir mi?",
        ["Evet", "Her zaman", "Hayır"], 2],

        ["Göğüs ağrısı varsa hangi numara aranır?",
        ["112", "118", "110"], 0],

        ["Nefes darlığında ne yapılmalıdır?",
        ["Görmezden gelinmelidir", "112 aranmalıdır", "Koşması istenmelidir"], 1]
    ],

    // Gıda alerjisi
    8: [
        ["Alerjiye neden olan gıda için ne yapılmalıdır?",
        ["Tüketimi durdurulmalıdır", "Daha fazla yenmelidir", "Tekrar denenmelidir"], 0],

        ["Hangi belirti ciddi olabilir?",
        ["Saç uzaması", "Nefes darlığı", "Acıkma"], 1],

        ["Ciddi alerjik reaksiyonda hangi numara aranır?",
        ["118", "110", "112"], 2],

        ["Reçete edilmiş adrenalin otoenjektörü varsa ne yapılmalıdır?",
        ["Kullanılmasına yardımcı olunmalıdır", "Atılmalıdır", "Saklanmalıdır"], 0],

        ["Ciddi reaksiyon geçiren kişi yalnız bırakılmalı mı?",
        ["Evet", "Hayır", "Her zaman"], 1]
    ],

    // Elektrik çarpması
    9: [
        ["Öncelikle ne yapılmalıdır?",
        ["Elektrik kaynağı güvenle kapatılmalıdır", "Kişiye dokunulmalıdır", "Su dökülmelidir"], 0],

        ["Elektrik kesilmeden kişiye dokunulur mu?",
        ["Evet", "Hayır", "Her zaman"], 1],

        ["Hangi acil numara aranmalıdır?",
        ["118", "114", "112"], 2],

        ["Güvenlik sağlanınca ne kontrol edilir?",
        ["Bilinç ve solunum", "Kıyafet", "Boy"], 0],

        ["Normal solunum yoksa ne yapılmalıdır?",
        ["Beklenmelidir", "112 yönlendirmesiyle temel yaşam desteğine başlanmalıdır", "Su verilmelidir"], 1]
    ]

};

// Soruları mevcut test sistemine aktarma

Object.entries(yeniTestler).forEach(([index, sorular]) => {

    egitimTestleri[index] = sorular.map(
        ([soru, secenekler, dogru]) => ({
            soru,
            secenekler,
            dogru
        })
    );

});

// İlk yardım asistanı

function ilkYardimGoster() {

    sesiDurdur();

    content.innerHTML = `

        <h1>Nasıl yardımcı olabiliriz?</h1>

        <p>Yaşadığınız durumu sesli veya yazılı olarak anlatın.</p>

        <div class="acil-uyari">
            Acil durumlarda hemen 112'yi arayın.
            Bu uygulama bir eğitim demosudur.
        </div>

        <div class="asistan-kart">

            <button class="mikrofon-btn"
                onclick="mikrofonBaslat()"
                aria-label="Mikrofonu başlat">
                <i data-lucide="mic"></i>
            </button>

            <h2>Konuşmak için dokunun</h2>

            <p id="mikrofonDurum" role="status">
                Örneğin: Birinin eli kesildi.
            </p>

            <textarea id="acilDurumMetni"
                aria-label="Yaşadığınız durum"
                placeholder="Yaşadığınız durumu yazın...">
            </textarea>

            <button class="primary-btn"
                onclick="durumuGoster()">
                İlk Yardım Bilgilerini Göster
            </button>

        </div>

        <div class="acil-butonlar">

            <a href="tel:112" class="acil-ara">
                <i data-lucide="phone-call"></i>
                112'yi Ara
            </a>

            <button class="aile-haber"
               onclick="aileyeHaberVer()">
                <i data-lucide="message-circle"></i>
                Aileme Haber Ver
            </button>

        </div>

        <div id="acilSonuc"></div>

    `;

    document.getElementById("acilDurumMetni").value = "";
const acilButonlar = content.querySelector(".acil-butonlar");
const asistanKart = content.querySelector(".asistan-kart");

if (acilButonlar && asistanKart) {
    asistanKart.before(acilButonlar);
}
    lucide.createIcons();
}

// Ses tanıma sistemi

function mikrofonBaslat() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    const durum = document.getElementById("mikrofonDurum");

    if (!SpeechRecognition) {
        durum.textContent =
            "Tarayıcınız ses tanımayı desteklemiyor. Lütfen yazarak devam edin.";
        return;
    }

    const tanima = new SpeechRecognition();

    tanima.lang = "tr-TR";
    tanima.continuous = false;
    tanima.interimResults = false;

    tanima.onstart = function() {
        durum.textContent = "Dinleniyor...";
    };

    tanima.onresult = function(event) {

        const metin = event.results[0][0].transcript;
        const kutu = document.getElementById("acilDurumMetni");

        if (kutu) {
            kutu.value = metin;
            durum.textContent = "Konuşmanız algılandı.";
        }
    };

    tanima.onerror = function() {
        durum.textContent =
            "Ses algılanamadı. Tekrar deneyin veya yazarak devam edin.";
    };

    tanima.start();
}

function durumuGoster() {

    sesiDurdur();

    const metin = document
        .getElementById("acilDurumMetni")
        .value.toLocaleLowerCase("tr-TR").trim();

    const sonuc = document.getElementById("acilSonuc");

    const kelimeler = [
       ["kesildi", "yara kanaması", "yaram kanıyor", "kesik"],
        ["yanık", "yandı", "haşlandı"],
        ["bayıldı", "bayılma"],
        ["boğul", "boğazına"],
        ["kan şekeri", "hipoglisemi"],
        ["epilepsi", "nöbet", "havale"],
        ["zehir"],
        ["tansiyon"],
        ["alerji", "alerjik"],
        ["elektrik", "akım"],
["burnum kanıyor", "burun kanaması", "burnu kanıyor",
 "burnundan kan geliyor", "burnumdan kan geliyor"]
    ];

    if (!metin) {
        sonuc.textContent = "Lütfen durumu anlatın.";
        return;
    }

    const eslesenler = [];

    kelimeler.forEach((grup, index) => {

        if (grup.some(kelime => metin.includes(kelime))) {
            eslesenler.push(index);
            sonuc.scrollIntoView({
    behavior: "smooth",
    block: "center"
});
        }

    });

    if (eslesenler.length !== 1) {

        sonuc.textContent =
            "Durum güvenle eşleştirilemedi. Acil durumlarda 112'yi arayın.";

        return;
    }

    const index = eslesenler[0];

    sonuc.innerHTML = `

        <div class="profile-card">

            <h2>İlgili Eğitim Konusu</h2>

            <h3>${egitimler[index].ad}</h3>

            <p>
                Bu eşleşme tıbbi teşhis değildir.
                Acil durumlarda 112'yi arayın.
            </p>

            <button class="primary-btn"
                onclick="egitimAc(${index})">
                İlk Yardım Eğitimini Aç
            </button>

        </div>

    `;
}

// Aileye haber verme sistemi

function aileyeHaberVer() {

    sesiDurdur();

    const alan = document.getElementById("acilSonuc");

    alan.innerHTML = `

        <div class="profile-card">

            <h2>Aileme Haber Ver</h2>

            <p>Haber vermek istediğiniz kişiyi seçin.</p>

            <div id="acilAileListesi"></div>

            <h3>Mesajınız</h3>

            <textarea id="aileMesaji"
                class="aile-mesaj-kutusu"
                aria-label="Aileye gönderilecek mesaj">Acil bir durum yaşıyorum. Lütfen en kısa sürede benimle iletişime geç.</textarea>

        </div>

    `;

    const liste = document.getElementById("acilAileListesi");

    aileUyeleri.forEach((uye, index) => {

        if (!uye.telefon) return;

        const buton = document.createElement("button");

        buton.className = "aile-kisi";

        buton.textContent =
            uye.ad + " " + uye.soyad;

        buton.onclick = () => mesajHazirla(index);

        liste.appendChild(buton);

    });

    if (!liste.children.length) {
        liste.textContent =
            "Profilinize telefon numarası olan bir aile üyesi ekleyin.";
    }

    alan.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


function mesajHazirla(index) {

    const uye = aileUyeleri[index];

    const mesaj = document
        .getElementById("aileMesaji").value;

    if (!mesaj.trim()) {
        alert("Lütfen mesajınızı yazın.");
        return;
    }

    const onay = confirm(
        uye.ad + " " + uye.soyad +
        " adlı kişiye demo mesaj gönderilsin mi?"
    );

    if (!onay) return;

    const alan = document.getElementById("acilSonuc");

    alan.innerHTML = `

        <div class="test-sonuc">

            <i data-lucide="check-circle"></i>

            <h2>Demo Gönderim Başarılı!</h2>

            <p>SMS gönderme işlemi simüle edildi.</p>

            <p>Gerçek SMS gönderilmedi.</p>

            <button class="primary-btn"
                onclick="aileyeHaberVer()">
                Başka Bir Kişi Seç
            </button>

        </div>

    `;

    lucide.createIcons();

    alan.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// Tedavi süreci bölümü

function tedaviGoster() {

    sesiDurdur();

    content.innerHTML = `

        <h1>Tedavi Süreci</h1>

        <p>İlaçlarınızı ve tedavi sürecinizi kolayca takip edin.</p>

        <div class="asistan-kart">

            <i data-lucide="scan-line"
                class="tedavi-ikon"></i>

            <h2>İlacını Tanıt</h2>

            <p>İlaç kutusunun fotoğrafını çek veya yükle.</p>

            <label class="ilac-foto-btn">
                <i data-lucide="camera"></i>
                Fotoğraf Çek

                <input type="file"
                    accept="image/*"
                    capture="environment"
                    onchange="ilacFotoGoster(event)"
                    hidden>
            </label>

            <label class="ilac-foto-btn ikinci">
                <i data-lucide="image"></i>
                Galeriden Yükle

                <input type="file"
                    accept="image/*"
                    onchange="ilacFotoGoster(event)"
                    hidden>
            </label>

            <div id="ilacFotoAlani"></div>

<div class="profile-card">

    <h2>İlaç Bilgilerini Kaydet</h2>

    <form id="ilacForm">

        <label>İlaç Adı</label>
        <input id="ilacAdi" type="text" required>

        <label>Eczacının Kullanım Talimatı</label>
        <textarea id="ilacKullanim" required></textarea>

        <label>Açılma Tarihi</label>
        <input id="ilacAcilma" type="date">

        <label>Son Kullanma Tarihi</label>
        <input id="ilacSKT" type="date" required>

        <button class="ilac-foto-btn" type="submit">
            İlacı Kaydet
        </button>

    </form>

</div>

<div class="profile-card">

    <h2>Kayıtlı İlaçlarım</h2>

    <input id="ilacArama"
        placeholder="İlaç adıyla ara..."
        aria-label="İlaç ara"
        oninput="ilaclariListele()">

    <div id="ilacListesi"></div>

</div>


        </div>

        <div class="education-grid">

            ${[
                ["pill", "İlaçlarım"],
                ["history", "İlaç Geçmişim"],
                ["calendar-clock", "Tarih Takibi"],
                ["volume-2", "Sesli Bilgilendirme"]
            ].map(([ikon, ad]) => `

                <div class="education-card">
                    <i data-lucide="${ikon}"></i>
                    <h3>${ad}</h3>
                    ${ad === "İlaçlarım" ? `
    <p>Kayıtlı ilaçlarını görüntüle.</p>

    <button class="primary-btn"
        onclick="ilaclarimaGit()">
        İlaçlarımı Gör
    </button>
` : ad === "İlaç Geçmişim" ? `
    <p>Geçmiş ilaç kayıtlarını görüntüle.</p>

    <button class="primary-btn"
        onclick="ilacGecmisiniGoster()">
        Geçmişimi Gör
    </button>

` : ad === "Tarih Takibi" ? `
    <p>İlaçlarının kayıtlı tarihlerini takip et.</p>

    <button class="primary-btn"
        onclick="tarihTakibiGoster()">
        Tarihleri Gör
    </button>

` : ad === "Sesli Bilgilendirme" ? `
    <p>İlaç kullanım talimatlarını sesli dinle.</p>

    <button class="primary-btn"
        onclick="sesliBilgilendirmeGoster()">
        Sesli Dinle
    </button>

` : ""}
                </div>

            `).join("")}

        </div>

    `;

    lucide.createIcons();
   document.getElementById("ilacForm")
    .addEventListener("submit", ilacKaydet);

ilaclariListele(); 
}

function ilacFotoGoster(event) {

    const dosya = event.target.files[0];

    if (!dosya) return;

    const okuyucu = new FileReader();

    okuyucu.onload = function() {

        const alan = document.getElementById(
            "ilacFotoAlani"
        );

        if (!alan) return;

        alan.innerHTML = "";

        const resim = document.createElement("img");

        resim.src = okuyucu.result;
        resim.className = "ilac-onizleme";
        resim.alt = "Yüklenen ilaç kutusu";

        alan.appendChild(resim);

const buton = document.createElement("button");

buton.className = "ilac-foto-btn";
buton.textContent = "Yazıyı Algıla";

buton.onclick = () => ilacYazisiniOku(resim.src);

alan.appendChild(buton);

    };

    okuyucu.readAsDataURL(dosya);
}

async function ilacYazisiniOku(resim) {

    const alan = document.getElementById("ilacFotoAlani");

    alan.innerHTML = `
        <h3>Yazılar algılanıyor...</h3>
        <p id="taramaDurumu">Lütfen bekleyiniz.</p>
    `;

    try {

        const sonuc = await Tesseract.recognize(
            resim,
            "tur",
            {
                logger: m => {
                    const durum = document.getElementById("taramaDurumu");

                    if (durum && m.status === "recognizing text") {
                        durum.textContent =
                            "%" + Math.round(m.progress * 100);
                    }
                }
            }
        );

        if (!alan.isConnected) return;

        alan.innerHTML = `
            <h2>Algılanan Yazı</h2>

            <p>Eczacı notunu kontrol edin.
            Okunamayan bilgileri tahmin etmeyin.</p>

            <textarea id="ilacMetni"
                class="ilac-metin"></textarea>

            <label class="ilac-onay">
                <input type="checkbox" id="ilacDogrulandi">
                Yazı eczacı veya bir yakınım tarafından
                kontrol edildi.
            </label>

            <button class="ilac-foto-btn"
                onclick="ilacSeslendir()">
                🔊 Sesli Dinle
            </button>

<button class="ilac-foto-btn"
    onclick="ilacMetniniAktar()">
    Kullanım Talimatını Kayda Aktar
</button>

            <button class="ilac-foto-btn ikinci"
                onclick="sesiDurdur()">
                Sesi Durdur
            </button>
        `;

        document.getElementById("ilacMetni").value =
            sonuc.data.text.trim();

        document.getElementById("ilacMetni")
            .addEventListener("input", () => {
                document.getElementById("ilacDogrulandi")
                    .checked = false;
                sesiDurdur();
            });

    } catch (hata) {

        alan.textContent =
            "Yazı algılanamadı. İnternet bağlantınızı kontrol edin veya daha net bir fotoğraf yükleyin.";

    }
}

function ilacSeslendir() {

    const metin = document.getElementById("ilacMetni").value;

    const onay = document.getElementById("ilacDogrulandi").checked;

    if (!metin.trim() || !onay) {
        alert("Önce kullanım talimatını doğrulayın.");
        return;
    }

    sesiDurdur();

    const ses = new SpeechSynthesisUtterance(metin);

    ses.lang = "tr-TR";
    ses.rate = 0.85;

    speechSynthesis.speak(ses);
}

let ilaclar = JSON.parse(
    localStorage.getItem("ilaclar") || "[]"
);

function ilacKaydet(event) {

    event.preventDefault();

    const ilac = {
        ad: document.getElementById("ilacAdi").value,
        kullanim: document.getElementById("ilacKullanim").value,
        acilma: document.getElementById("ilacAcilma").value,
        skt: document.getElementById("ilacSKT").value
    };

    ilaclar.push(ilac);

    localStorage.setItem(
        "ilaclar",
        JSON.stringify(ilaclar)
    );

    event.target.reset();

    ilaclariListele();

    alert("İlaç başarıyla kaydedildi!");
}
function ilaclarimaGit() {

    const arama = document.getElementById("ilacArama");

    if (arama) {
        arama.value = "";
        ilaclariListele();

        arama.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        arama.focus({ preventScroll: true });
    }

}
function ilaclariListele() {

    const liste = document.getElementById("ilacListesi");

    const arama = document.getElementById("ilacArama")
        .value.toLocaleLowerCase("tr");

    liste.innerHTML = "";

  ilaclar.forEach((ilac, index) => {

        if (!ilac.ad.toLocaleLowerCase("tr")
            .includes(arama)) return;

        const kart = document.createElement("div");

        kart.className = "ilac-kayit";

        const baslik = document.createElement("h3");
        baslik.textContent = ilac.ad;

        const bilgi = document.createElement("p");

        bilgi.textContent =
            "Kullanım: " + ilac.kullanim +
            "\nAçılma tarihi: " + (ilac.acilma || "Belirtilmedi") +
            "\nSon kullanma tarihi: " + ilac.skt;

        kart.append(baslik, bilgi);

const tarih = new Date();
tarih.setHours(0, 0, 0, 0);

const skt = new Date(ilac.skt + "T00:00:00");

const kalanGun = Math.round(
    (skt - tarih) / 86400000
);

const uyari = document.createElement("p");

if (kalanGun < 0) {
    uyari.textContent = "Son kullanma tarihi geçmiş!";
    uyari.className = "ilac-tehlike";

} else {
    uyari.textContent =
        "Son kullanma tarihine " + kalanGun + " gün kaldı.";

    if (kalanGun <= 30) {
        uyari.className = "ilac-uyari";
    }
}

kart.appendChild(uyari);

const dinle = document.createElement("button");

dinle.className = "ilac-foto-btn";
dinle.textContent = "🔊 Kullanım Talimatını Dinle";
dinle.onclick = () => kayitliIlaciOku(index);

const sil = document.createElement("button");

sil.className = "ilac-sil";
sil.textContent = "İlacı Sil";
sil.onclick = () => ilacSil(index);

const gecmiseAktar = document.createElement("button");

gecmiseAktar.className = "ilac-gecmis";
gecmiseAktar.textContent = "Geçmişe Aktar";
gecmiseAktar.onclick = () => ilacGecmiseAktar(index);

kart.append(dinle, gecmiseAktar, sil);

        liste.appendChild(kart);
    });
}
function sesliBilgilendirmeGoster() {

    sesiDurdur();

    content.innerHTML = `
        <button class="primary-btn"
            onclick="sesiDurdur(); tedaviGoster()">
            ← Geri Dön
        </button>

        <h1>Sesli Bilgilendirme</h1>

        <p>Dinlemek istediğiniz ilacı seçin.</p>

        <p>Yalnızca kayıtlı kullanım talimatları okunur.</p>

        <button class="primary-btn"
            onclick="sesiDurdur()">
            ■ Seslendirmeyi Durdur
        </button>

        <div id="sesliIlacListesi"></div>
    `;

    const liste = document.getElementById("sesliIlacListesi");

    if (ilaclar.length === 0) {
        liste.textContent = "Henüz kayıtlı ilaç bulunmuyor.";
    }

    ilaclar.forEach((ilac, index) => {

        const kart = document.createElement("div");
        kart.className = "ilac-kayit";

        const baslik = document.createElement("h3");
        baslik.textContent = ilac.ad;

        const dinle = document.createElement("button");

        dinle.className = "ilac-foto-btn";
        dinle.textContent = "🔊 Kullanım Talimatını Dinle";

        dinle.onclick = () => kayitliIlaciOku(index);

        kart.append(baslik, dinle);
        liste.appendChild(kart);

    });

    window.scrollTo(0, 0);
}
function tarihTakibiGoster() {

    sesiDurdur();

    content.innerHTML = `
        <button class="primary-btn"
            onclick="tedaviGoster()">
            ← Geri Dön
        </button>

        <h1>Tarih Takibi</h1>
        <p>İlaçlarınızın kayıtlı tarihlerini takip edin.</p>

        <div id="tarihListesi"></div>
    `;

    const liste = document.getElementById("tarihListesi");

    if (ilaclar.length === 0) {
        liste.textContent = "Henüz kayıtlı ilaç bulunmuyor.";
    }

    ilaclar.forEach(ilac => {

        const kart = document.createElement("div");
        kart.className = "ilac-kayit";

        const baslik = document.createElement("h3");
        baslik.textContent = ilac.ad;

        const bilgi = document.createElement("p");

        bilgi.textContent =
            "Açılma tarihi: " + (ilac.acilma || "Belirtilmedi") +
            "\nSon kullanma tarihi: " + (ilac.skt || "Belirtilmedi");

        bilgi.style.whiteSpace = "pre-line";
        const uyari = document.createElement("p");
uyari.style.fontWeight = "bold";

if (ilac.skt) {

    const bugun = new Date();
    bugun.setHours(0, 0, 0, 0);

    const sonTarih = new Date(ilac.skt + "T00:00:00");

    const kalanGun = Math.round(
        (sonTarih - bugun) / 86400000
    );

    if (Number.isNaN(kalanGun)) {
        uyari.textContent = "Tarih kontrol edilmeli.";
    } else if (kalanGun < 0) {
        uyari.textContent = "Son kullanma tarihi geçmiş!";
        uyari.style.color = "#c62828";
    } else if (kalanGun <= 30) {
        uyari.textContent = "Kalan süre: " + kalanGun + " gün";
        uyari.style.color = "#b45309";
    } else {
        uyari.textContent = "Kalan süre: " + kalanGun + " gün";
        uyari.style.color = "#1976b5";
    }

} else {
    uyari.textContent = "Son kullanma tarihi belirtilmemiş.";
}

        kart.append(baslik, bilgi);
        liste.appendChild(kart);

    });

    window.scrollTo(0, 0);
}
function ilacGecmisiniGoster() {

    sesiDurdur();

    const gecmis = JSON.parse(
        localStorage.getItem("ilacGecmisi") || "[]"
    );

    content.innerHTML = `
        <button class="primary-btn"
            onclick="tedaviGoster()">
            ← Geri Dön
        </button>

        <h1>İlaç Geçmişim</h1>
        <p>Geçmişe aktardığınız ilaç kayıtları.</p>

        <div id="gecmisListesi"></div>
    `;

    const liste = document.getElementById("gecmisListesi");

    if (gecmis.length === 0) {
        liste.textContent = "Henüz ilaç geçmişiniz bulunmuyor.";
    }

    gecmis.forEach(ilac => {

        const kart = document.createElement("div");
        kart.className = "ilac-kayit";

        const baslik = document.createElement("h3");
        baslik.textContent = ilac.ad;

        const bilgi = document.createElement("p");

        bilgi.textContent =
            "Kayıtlı kullanım talimatı: " + ilac.kullanim +
            "\nAçılma tarihi: " + (ilac.acilma || "Belirtilmedi") +
            "\nSon kullanma tarihi: " + ilac.skt +
            "\nGeçmişe aktarılma tarihi: " + ilac.aktarilmaTarihi;

        bilgi.style.whiteSpace = "pre-line";

       kart.append(baslik, bilgi, uyari);
        liste.appendChild(kart);

    });

    window.scrollTo(0, 0);
}
function ilacGecmiseAktar(index) {

    if (!ilaclar[index]) return;

    if (!confirm("Bu ilaç geçmişe aktarılsın mı?")) return;

    sesiDurdur();

    const gecmis = JSON.parse(
        localStorage.getItem("ilacGecmisi") || "[]"
    );

    gecmis.push({
        ...ilaclar[index],
        aktarilmaTarihi: new Date().toLocaleDateString("tr-TR")
    });

    localStorage.setItem(
        "ilacGecmisi",
        JSON.stringify(gecmis)
    );

    ilaclar.splice(index, 1);

    localStorage.setItem(
        "ilaclar",
        JSON.stringify(ilaclar)
    );

    ilaclariListele();

    alert("İlaç geçmişe aktarıldı!");
}
function ilacSil(index) {

    if (!confirm("Bu ilaç kaydı silinsin mi?")) return;

    sesiDurdur();

    ilaclar.splice(index, 1);

    localStorage.setItem(
        "ilaclar",
        JSON.stringify(ilaclar)
    );

    ilaclariListele();
}

function kayitliIlaciOku(index) {

    if (!confirm(
        "Kayıtlı kullanım talimatının doğru ve güncel olduğunu kontrol ettiniz mi?"
    )) return;

    sesiDurdur();

    const ses = new SpeechSynthesisUtterance(
        ilaclar[index].ad + ". " +
        ilaclar[index].kullanim
    );

    ses.lang = "tr-TR";
    ses.rate = 0.85;

    speechSynthesis.speak(ses);
}
// ERİŞİLEBİLİRLİK AYARLARI

let yaziOlcegi = Number(
    localStorage.getItem("yaziOlcegi") || 1
);

let yuksekKontrast =
    localStorage.getItem("yuksekKontrast") === "true";

function erisilebilirlikAc() {
    const panel = document.getElementById(
        "erisilebilirlikPanel"
    );

    panel.hidden = !panel.hidden;

    document.getElementById("erisilebilirlikButon")
        .setAttribute("aria-expanded", String(!panel.hidden));
}

function yaziBoyutuDegistir(yon) {
    yaziOlcegi = Math.max(
        0.9,
        Math.min(1.5, yaziOlcegi + yon * 0.1)
    );

    erisilebilirlikUygula();
}

function kontrastDegistir() {
    yuksekKontrast = !yuksekKontrast;
    erisilebilirlikUygula();
}

function erisilebilirlikSifirla() {
    yaziOlcegi = 1;
    yuksekKontrast = false;

    erisilebilirlikUygula();
}

function erisilebilirlikUygula() {
    document.body.style.zoom = yaziOlcegi;

    document.body.classList.toggle(
        "yuksek-kontrast",
        yuksekKontrast
    );

    localStorage.setItem("yaziOlcegi", yaziOlcegi);

    localStorage.setItem(
        "yuksekKontrast",
        yuksekKontrast
    );
}

erisilebilirlikUygula();
ilkYardimGoster();
const mobilMenuBtn = document.getElementById("mobilMenuBtn");
const mobilMenu = document.getElementById("mobilMenu");

mobilMenuBtn.addEventListener("click", () => {
    const acik = mobilMenu.classList.toggle("acik");

    mobilMenuBtn.textContent = acik ? "✕ Kapat" : "☰ Menü";
    mobilMenuBtn.setAttribute("aria-expanded", String(acik));
});

mobilMenu.querySelectorAll(".menu-item").forEach(item => {
    item.addEventListener("click", () => {
        mobilMenu.classList.remove("acik");
        mobilMenuBtn.textContent = "☰ Menü";
        mobilMenuBtn.setAttribute("aria-expanded", "false");
    });
});