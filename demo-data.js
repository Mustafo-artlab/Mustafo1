(function() {
  var STORE_KEY = "yr_pro_market_items_v10";
  var IMG_CACHE_KEY = "yr_phone_imgs_cache_v2";

  var DEMO_PRODUCTS = [
    // --- SMARTFONLAR (14 ta) ---
    {
      id: "d-ip16pm",
      name: "iPhone 16 Pro Max 256GB",
      brand: "Apple",
      priceNum: 17900000,
      specs: "6.9\" OLED 120Hz, A18 Pro, 48MP kamera, Titanium",
      perks: "Eng kuchli kamera va uzoq ishlovchi batareya",
      img: "https://images.unsplash.com/photo-1727093493751-73e913a3dd82?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-ip15pro",
      name: "iPhone 15 Pro 128GB",
      brand: "Apple",
      priceNum: 12800000,
      specs: "6.1\" Super Retina XDR, A17 Pro, USB-C, 3x zoom",
      perks: "Yengil titan korpus, o'yin va video uchun zo'r",
      img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-ip15",
      name: "iPhone 15 128GB",
      brand: "Apple",
      priceNum: 9600000,
      specs: "6.1\" OLED, A16 Bionic, Dynamic Island, 48MP",
      perks: "Kundalik foydalanish uchun eng muvozanatli iPhone",
      img: "https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-ip14",
      name: "iPhone 14 128GB",
      brand: "Apple",
      priceNum: 7800000,
      specs: "6.1\" OLED, A15 Bionic, Dual 12MP, Face ID",
      perks: "Hamyonbop narxda barqaror iOS tajribasi",
      img: "https://images.unsplash.com/photo-1678652197831-2d180705cd2c?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-ip13",
      name: "iPhone 13 128GB",
      brand: "Apple",
      priceNum: 6450000,
      specs: "6.1\" OLED, A15 Bionic, Cinematic rejim, 3240 mAh",
      perks: "Ommabop klassika, uzoq yillar aktual",
      img: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-s24u",
      name: "Samsung Galaxy S24 Ultra 256GB",
      brand: "Samsung",
      priceNum: 13900000,
      specs: "6.8\" Dynamic AMOLED 2X, Snapdragon 8 Gen 3, 200MP, S-Pen",
      perks: "Galaxy AI, 100x zoom va stilusli flagman",
      img: "https://images.unsplash.com/photo-1707227156488-886284d5239d?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-s24",
      name: "Samsung Galaxy S24 128GB",
      brand: "Samsung",
      priceNum: 8900000,
      specs: "6.2\" AMOLED 120Hz, 50MP, IP68, 4000 mAh",
      perks: "Ixcham, qo'lda qulay va juda tez ishlaydi",
      img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-a55",
      name: "Samsung Galaxy A55 5G 256GB",
      brand: "Samsung",
      priceNum: 4650000,
      specs: "6.6\" Super AMOLED 120Hz, Exynos 1480, 50MP, IP67",
      perks: "Suvdan himoya va metall romli hit model",
      img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-a35",
      name: "Samsung Galaxy A35 5G 128GB",
      brand: "Samsung",
      priceNum: 3450000,
      specs: "6.6\" AMOLED 120Hz, 5000 mAh, 50MP OIS",
      perks: "Yorqin ekran va uzoq zaryad saqlash",
      img: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-rn14p",
      name: "Redmi Note 14 Pro 256GB",
      brand: "Xiaomi",
      priceNum: 3650000,
      specs: "6.67\" AMOLED 120Hz, 200MP OIS, 5110 mAh, 67W",
      perks: "Narxiga nisbatan eng zo'r kamera va ekran",
      img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-rn13",
      name: "Redmi Note 13 128GB",
      brand: "Xiaomi",
      priceNum: 2290000,
      specs: "6.67\" AMOLED 120Hz, Snapdragon 685, 108MP, 5000 mAh",
      perks: "Talaba va kundalik ishlar uchun top byudjet",
      img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-xi14t",
      name: "Xiaomi 14T 256GB",
      brand: "Xiaomi",
      priceNum: 6200000,
      specs: "6.67\" 144Hz AMOLED, Leica kamera, Dimensity 8300-Ultra",
      perks: "Leica optikasi va tezkor 67W quvvatlash",
      img: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-pocox6p",
      name: "POCO X6 Pro 5G 256GB",
      brand: "Xiaomi",
      priceNum: 4100000,
      specs: "6.67\" 120Hz AMOLED, Dimensity 8300-Ultra, 64MP OIS",
      perks: "PUBG va og'ir o'yinlar uchun maksimal kuch",
      img: "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-px9",
      name: "Google Pixel 9 128GB",
      brand: "Google",
      priceNum: 9800000,
      specs: "6.3\" Actua OLED, Tensor G4, 50MP AI kamera",
      perks: "Toza Android va eng aqlli AI suratga olish",
      img: "https://images.unsplash.com/photo-1598965402089-897ce52e8355?auto=format&fit=crop&w=600&q=80"
    },

    // --- QULOQCHIN VA AUDIO (6 ta) ---
    {
      id: "d-app2",
      name: "AirPods Pro 2 (USB-C)",
      brand: "Apple",
      priceNum: 2850000,
      specs: "Faol shovqin bosish (ANC), H2 chip, MagSafe",
      perks: "Tiniq ovoz va atrof shovqinini to'liq yo'qotadi",
      img: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-ap4",
      name: "AirPods 4 ANC",
      brand: "Apple",
      priceNum: 2150000,
      specs: "H2 chip, 30 soatgacha ishlash, IP54",
      perks: "Yengil vkladish va qulay shovqin bosish",
      img: "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-buds3p",
      name: "Samsung Galaxy Buds 3 Pro",
      brand: "Samsung",
      priceNum: 2350000,
      specs: "Hi-Fi 24-bit audio, AI shovqin bosish, IP57",
      perks: "Samsung telefonlari bilan ideal moslik",
      img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-xm5",
      name: "Sony WH-1000XM5",
      brand: "Sony",
      priceNum: 4200000,
      specs: "30 soat zaryad, eng yaxshi ANC, Bluetooth 5.2",
      perks: "Sayohat va studiya uchun premium quloqchin",
      img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-jblf6",
      name: "JBL Flip 6 Kolonka",
      brand: "JBL",
      priceNum: 1450000,
      specs: "30W quvvat, IP67 suvdan himoya, 12 soat",
      perks: "Kuchli bas, tog' va sayohatlar uchun zo'r",
      img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-marsh",
      name: "Marshall Major IV",
      brand: "Marshall",
      priceNum: 1950000,
      specs: "80 soatgacha ishlash, simsiz zaryadlash",
      perks: "Retro dizayn va rekord batareya",
      img: "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=600&q=80"
    },

    // --- SMART SOATLAR VA BRASLETLAR (5 ta) ---
    {
      id: "d-aw10",
      name: "Apple Watch Series 10 46mm",
      brand: "Apple",
      priceNum: 5300000,
      specs: "Katta OLED ekran, ECG, qon kislorodi, WR50",
      perks: "Eng yupqa va qulay Apple Watch",
      img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-awu2",
      name: "Apple Watch Ultra 2 49mm",
      brand: "Apple",
      priceNum: 9900000,
      specs: "Titan korpus, 3000 nit ekran, 72 soat zaryad",
      perks: "Ekstremal sport va tog' yurishlari uchun",
      img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-gw7",
      name: "Samsung Galaxy Watch 7 44mm",
      brand: "Samsung",
      priceNum: 3400000,
      specs: "Sapphire oyna, GPS, yurak urish va uyqu nazorati",
      perks: "Aniq sog'liq sensorlari va zamonaviy dizayn",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-mb9",
      name: "Xiaomi Smart Band 9",
      brand: "Xiaomi",
      priceNum: 520000,
      specs: "1.62\" AMOLED 1200 nit, 21 kun zaryad, 5ATM",
      perks: "Mashg'ulot va BPM nazorati uchun eng arzon hit",
      img: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-hwgt4",
      name: "Huawei Watch GT 4 46mm",
      brand: "Huawei",
      priceNum: 2950000,
      specs: "14 kun zaryad, po'lat korpus, 100+ sport rejimi",
      perks: "Klassik soat ko'rinishi va uzoq batareya",
      img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80"
    },

    // --- NOUTBUK VA PLANSHETLAR (5 ta) ---
    {
      id: "d-mba3",
      name: "MacBook Air 13\" M3 256GB",
      brand: "Apple",
      priceNum: 13800000,
      specs: "Apple M3 chip, 8GB RAM, 18 soat batareya",
      perks: "Shovqinsiz, yengil va dasturlash uchun ideal",
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-asus",
      name: "ASUS VivoBook 15 i5",
      brand: "ASUS",
      priceNum: 6800000,
      specs: "15.6\" FHD, Core i5-1335U, 16GB RAM, 512GB SSD",
      perks: "Ofis, o'qish va montaj uchun zo'r variant",
      img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-hp15",
      name: "HP Pavilion 15 Ryzen 5",
      brand: "HP",
      priceNum: 6400000,
      specs: "15.6\" IPS, Ryzen 5 7530U, 8GB RAM, 512GB SSD",
      perks: "Silliq klaviatura va chiroyli metall korpus",
      img: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-ipad",
      name: "iPad Air 11\" M2 128GB",
      brand: "Apple",
      priceNum: 8200000,
      specs: "Apple M2, Liquid Retina, Apple Pencil Pro",
      perks: "Dizayn, o'qish va video ko'rish uchun qulay",
      img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-tabs9",
      name: "Samsung Galaxy Tab S9 FE",
      brand: "Samsung",
      priceNum: 5100000,
      specs: "10.9\" 90Hz, S-Pen bilan, IP68 suvdan himoya",
      perks: "Komplektda stilus, chizish va qaydlar uchun zo'r",
      img: "https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=600&q=80"
    },

    // --- AKSESSUARLAR VA GADJETLAR (6 ta) ---
    {
      id: "d-pb20",
      name: "Baseus Power Bank 20000mAh 22.5W",
      brand: "Baseus",
      priceNum: 390000,
      specs: "LED displey, USB-C + 2x USB-A, tezkor quvvat",
      perks: "Telefonni 4 martagacha to'liq quvvatlaydi",
      img: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-gan65",
      name: "Ugreen GaN 65W Zaryadlovchi",
      brand: "Ugreen",
      priceNum: 420000,
      specs: "2x USB-C + USB-A, noutbuk va telefon uchun",
      perks: "Bitta kichkina adapter hamma gadjetga yetadi",
      img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-ms15",
      name: "Apple MagSafe Simsiz Zaryad",
      brand: "Apple",
      priceNum: 580000,
      specs: "15W magnitli tezkor quvvatlash, USB-C",
      perks: "iPhone orqasiga magnit bilan mahkam yopishadi",
      img: "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-case",
      name: "Silikon MagSafe G'ilof (Chexol)",
      brand: "Aksessuar",
      priceNum: 120000,
      specs: "Yumshoq mikrofibra ichki qism, kamera himoyasi",
      perks: "Qo'ldan sirpanmaydi va zarbadan saqlaydi",
      img: "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-mouse",
      name: "Logitech MX Master 3S Sichqoncha",
      brand: "Logitech",
      priceNum: 1250000,
      specs: "8000 DPI, jim tugmalar, Bluetooth + USB-C",
      perks: "Kundalik ish va montaj uchun eng qulay sichqoncha",
      img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "d-kb",
      name: "Keychron K2 Mexanik Klaviatura",
      brand: "Keychron",
      priceNum: 1150000,
      specs: "Simsiz Bluetooth, RGB yoritish, Mac/Windows",
      perks: "Yumshoq bosilish va ixcham stol ko'rinishi",
      img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80"
    }
  ];

  function cleanModelKey(raw) {
    return String(raw || "")
      .replace(/\b\d+\s*\/\s*\d+\s*gb\b/gi, "")
      .replace(/\b(128|256|512)\s*gb\b/gi, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function seedDemoData() {
    var existing = [];
    try { existing = JSON.parse(localStorage.getItem(STORE_KEY) || "[]") || []; } catch (e) {}

    var hasIds = {};
    existing.forEach(function(it) { if (it && it.id) hasIds[it.id] = true; });

    var merged = existing.slice();
    DEMO_PRODUCTS.forEach(function(p) {
      if (!hasIds[p.id]) {
        merged.push({
          id: p.id,
          name: p.name,
          brand: p.brand,
          priceNum: p.priceNum,
          specs: p.specs,
          perks: p.perks
        });
      }
    });

    try { localStorage.setItem(STORE_KEY, JSON.stringify(merged)); } catch (e) {}

    var imgCache = {};
    try { imgCache = JSON.parse(localStorage.getItem(IMG_CACHE_KEY) || "{}") || {}; } catch (e) {}

    DEMO_PRODUCTS.forEach(function(p) {
      var key = cleanModelKey(p.name);
      if (p.img && (!imgCache[key] || !imgCache[key].length)) {
        imgCache[key] = [p.img];
      }
    });

    try { localStorage.setItem(IMG_CACHE_KEY, JSON.stringify(imgCache)); } catch (e) {}
  }

  seedDemoData();
})();
