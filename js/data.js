/* ============================================================
   ATLAS GUIDE — Mock Veri (Örnek Şehirler ve Gezi Noktaları)
   Metin alanları { en: "...", tr: "..." } nesneleridir.

   Dünya/Ülke düzeyinde sadece Şehirler listelenir (poligon sınırları ile).
   Şehir seçildiğinde o şehre bağlı "attractions" (gezilecek noktalar) haritada belirecektir.
   ============================================================ */

const DESTINATIONS = [
  {
    id: "izmir",
    name: { en: "Izmir", tr: "İzmir" },
    region: { en: "Aegean · Turkey", tr: "Ege · Türkiye" },
    category: "sehir",
    lat: 37.9411,
    lng: 27.3416,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?q=80&w=1200&auto=format&fit=crop",
    description: {
      en: "Izmir, the pearl of the Aegean, is home to Selçuk district which hosts some of the most famous ancient ruins in human history, alongside beautiful hillside villages.",
      tr: "Ege'nin incisi İzmir, insanlık tarihinin en önemli antik kentlerine ev sahipliği yapan Selçuk ilçesi ve yeşil yamaçlara kurulu tarihi köyleriyle eşsiz bir kültür durağıdır."
    },
    // Kaynak: OpenStreetMap katkıcıları (tr-geojson deposu), Douglas-Peucker ile sadeleştirildi
    boundaryGeoJSON: {
      type: "Feature",
      geometry: {
        type: "Polygon",
        coordinates: [[
          [27.471, 39.1719], [27.5054, 39.0199], [27.132, 38.8069], [27.28, 38.5722],
          [27.8536, 38.3338], [28.1175, 38.4028], [28.4335, 38.2951], [28.5599, 38.1087],
          [27.2783, 37.8915], [26.9835, 38.0743], [26.8643, 38.0285], [26.7574, 38.2221],
          [26.5915, 38.1026], [26.2315, 38.2663], [26.516, 38.4282], [26.3929, 38.4465],
          [26.4162, 38.681], [26.6251, 38.5313], [26.6738, 38.3121], [26.7074, 38.4346],
          [26.8085, 38.3554], [27.1707, 38.4412], [26.9485, 38.4318], [26.7224, 38.6515],
          [27.0662, 38.8771], [26.8013, 38.9507], [26.8876, 39.0754], [26.7646, 39.1732],
          [27.1768, 39.4215], [27.4077, 39.3815], [27.471, 39.1719]
        ]]
      }
    },
    attractions: [
      {
        id: "efes",
        name: { en: "Ephesus Ancient City", tr: "Efes Antik Kenti" },
        description: {
          en: "One of the grandest Roman metropolises of the ancient world, famous for its grand theatre and historical atmosphere.",
          tr: "Antik dünyanın en büyük Roma metropollerinden biri. Dev tiyatrosu ve tarihi atmosferiyle bölgenin kalbidir."
        },
        lat: 37.9390,
        lng: 27.3416,
        category: "antik"
      },
      {
        id: "celsus",
        name: { en: "Library of Celsus", tr: "Celsus Kütüphanesi" },
        description: {
          en: "The iconic two-storey facade of the Roman library, originally built to store 12,000 scrolls and serve as a monumental tomb.",
          tr: "Efes'in simgesi olan, 12.000 parşömeni barındıran ve anıt mezar olarak inşa edilen görkemli Roma kütüphanesi cephesi."
        },
        lat: 37.9408,
        lng: 27.3413,
        category: "antik"
      },
      {
        id: "meryem_ana",
        name: { en: "House of the Virgin Mary", tr: "Meryem Ana Evi" },
        description: {
          en: "A Catholic and Muslim shrine located on Mt. Koressos, discovered in the 19th century and believed to be Mary's final home.",
          tr: "Bülbül Dağı'nda yer alan, Meryem Ana'nın son günlerini geçirdiğine inanılan, Hristiyanlar ve Müslümanlarca kutsal sayılan şapel."
        },
        lat: 37.9122,
        lng: 27.3482,
        category: "cami"
      },
      {
        id: "artemis",
        name: { en: "Temple of Artemis", tr: "Artemis Tapınağı" },
        description: {
          en: "One of the Seven Wonders of the Ancient World, now remaining as a single columns monument near Selçuk.",
          tr: "Antik Dünyanın Yedi Harikasından biri olan, günümüzde Selçuk yakınlarında tek bir sütun kalıntısı kalmış olan efsanevi tapınak."
        },
        lat: 37.9493,
        lng: 27.3639,
        category: "antik"
      },
      {
        id: "st_john",
        name: { en: "Basilica of St. John", tr: "St. Jean Bazilikası" },
        description: {
          en: "A grand Byzantine basilica constructed by Emperor Justinian over the believed burial site of John the Apostle.",
          tr: "Bizans İmparatoru I. Justinian tarafından havari Yuhanna'nın mezarı üzerine inşa ettirilen devasa tarihi bazilika."
        },
        lat: 37.9525,
        lng: 27.3667,
        category: "cami"
      },
      {
        id: "sirince",
        name: { en: "Şirince Village", tr: "Şirince Köyü" },
        description: {
          en: "A charming historic Greek-Turkish village famous for its white-washed houses, olive oil, and fruit wines.",
          tr: "Tarihi Rum mimarisi taş evleri, zeytinyağı ve meşhur meyve şaraplarıyla tanınan, yemyeşil doğayla kaplı popüler köy."
        },
        lat: 37.9436,
        lng: 27.4261,
        category: "termal"
      }
    ],
    itinerary: [
      {
        day: { en: "Day 1", tr: "1. Gün" },
        text: {
          en: "Explore the ancient ruins of Ephesus and Celsus Library. Visit the Ephesus Museum in Selçuk afternoon.",
          tr: "Efes Antik Kenti ve Celsus Kütüphanesi kalıntılarını gezin. Öğleden sonra Selçuk merkezdeki Efes Müzesi'ni ziyaret edin."
        }
      },
      {
        day: { en: "Day 2", tr: "2. Gün" },
        text: {
          en: "Visit the peaceful House of Virgin Mary on the hills, then enjoy tasting local wines in Şirince village.",
          tr: "Tepelerdeki huzurlu Meryem Ana Evi'ni ziyaret edin, ardından Şirince köyünde yöresel lezzetlerin tadını çıkarın."
        }
      }
    ]
  },
  {
    id: "nevsehir",
    name: { en: "Nevsehir", tr: "Nevşehir" },
    region: { en: "Central Anatolia · Turkey", tr: "İç Anadolu · Türkiye" },
    category: "sehir",
    lat: 38.6431,
    lng: 34.8289,
    image: "https://images.unsplash.com/photo-1570939274717-7eda259b50ed?q=80&w=1200&auto=format&fit=crop",
    description: {
      en: "Famous for its unique fairy chimneys, hot air balloon flights, and massive underground cave cities carved out of soft volcanic ash.",
      tr: "Benzersiz peribacaları, gün doğumunda uçan sıcak hava balonları ve yumuşak volkanik tüflere oyulmuş devasa yeraltı şehirleriyle meşhur masalsı bölge."
    },
    // Kaynak: OpenStreetMap katkıcıları (tr-geojson deposu), Douglas-Peucker ile sadeleştirildi
    boundaryGeoJSON: {
      type: "Feature",
      geometry: {
        type: "Polygon",
        coordinates: [[
          [34.8561, 39.3643], [34.9219, 39.3354], [34.8959, 39.2275], [34.9961, 39.1408],
          [35.0374, 39.0381], [35.0008, 39.0103], [34.9532, 38.7983], [35.069, 38.7483],
          [35.0701, 38.6135], [35.018, 38.5654], [34.9249, 38.5361], [34.907, 38.4905],
          [34.9196, 38.3982], [34.8762, 38.3647], [34.7917, 38.3521], [34.6707, 38.4087],
          [34.5393, 38.3757], [34.458, 38.3997], [34.348, 38.4734], [34.2763, 38.6158],
          [34.2065, 38.6908], [34.2626, 38.7937], [34.303, 38.8159], [34.3145, 38.8675],
          [34.473, 38.8867], [34.5208, 38.9906], [34.5768, 39.0301], [34.5676, 39.0791],
          [34.6362, 39.0971], [34.6253, 39.1736], [34.6929, 39.2203], [34.6867, 39.2699],
          [34.7546, 39.3516], [34.7266, 39.3609], [34.6618, 39.3178], [34.6092, 39.3272],
          [34.6566, 39.4866], [34.7912, 39.4306], [34.7948, 39.3899], [34.8561, 39.3643]
        ]]
      }
    },
    attractions: [
      {
        id: "goreme",
        name: { en: "Göreme Open-Air Museum", tr: "Göreme Açık Hava Müzesi" },
        description: {
          en: "A UNESCO World Heritage site consisting of rock-cut churches adorned with beautiful Byzantine frescoes.",
          tr: "Kaya içine oyulmuş, içi muhteşem Bizans freskleriyle süslenmiş kiliseler barındıran UNESCO Dünya Mirası alanı."
        },
        lat: 38.6406,
        lng: 34.8447,
        category: "antik"
      },
      {
        id: "uchisar",
        name: { en: "Uçhisar Castle", tr: "Uçhisar Kalesi" },
        description: {
          en: "The highest point in Cappadocia, a giant natural rock fortress offering a panoramic view of the entire region.",
          tr: "Kapadokya'nın en yüksek noktası olan, tüm bölgenin panoramik manzarasını sunan devasa doğal kaya kalesi."
        },
        lat: 38.6304,
        lng: 34.8058,
        category: "kule"
      },
      {
        id: "derinkuyu",
        name: { en: "Derinkuyu Underground City", tr: "Derinkuyu Yeraltı Şehri" },
        description: {
          en: "An ancient multi-level underground city descending 85 meters, used by early Christians to hide from persecutors.",
          tr: "85 metre derinliğe inen, ilk Hristiyanların sığınak olarak kullandığı çok katlı devasa yeraltı şehri."
        },
        lat: 38.3736,
        lng: 34.7358,
        category: "antik"
      },
      {
        id: "ihlara",
        name: { en: "Ihlara Valley", tr: "Ihlara Vadisi" },
        description: {
          en: "A scenic 15km canyon containing rock-hewn churches and framed by a pleasant stream and lush greenery.",
          tr: "Melendiz Çayı'nın şekillendirdiği, içindeki kaya kiliseleriyle ünlü yeşil ve dik yamaçlı 15 kilometrelik dev kanyon."
        },
        lat: 38.2392,
        lng: 34.2989,
        category: "termal"
      },
      {
        id: "selime",
        name: { en: "Selime Monastery", tr: "Selime Manastırı" },
        description: {
          en: "The largest religious structure in Cappadocia, a giant rock-cut monastery dating back to Byzantine times.",
          tr: "Kapadokya'nın en büyük dini yapısı. Kanyonun çıkışında yer alan devasa kayaya oyulmuş katedral ve manastır."
        },
        lat: 38.3015,
        lng: 34.3220,
        category: "antik"
      },
      {
        id: "avanos",
        name: { en: "Avanos Pottery Workshop", tr: "Avanos Çömlek Atölyesi" },
        description: {
          en: "Located on the banks of Red River, famous for its clay art where you can try spinning the wheel.",
          tr: "Kızılırmak kenarında, nehrin kırmızı çamuruyla geleneksel çömlek yapım sanatını deneyimleyebileceğiniz atölyeler."
        },
        lat: 38.7185,
        lng: 34.8465,
        category: "balon"
      }
    ],
    itinerary: [
      {
        day: { en: "Day 1", tr: "1. Gün" },
        text: {
          en: "Sunrise balloon tour, then Göreme Open-Air Museum and Uçhisar Castle sunset.",
          tr: "Gün doğumu balon turu, ardından Göreme Açık Hava Müzesi ve akşamüstü Uçhisar Kalesi gün batımı."
        }
      }
    ]
  },
  {
    id: "istanbul",
    name: { en: "Istanbul", tr: "İstanbul" },
    region: { en: "Marmara · Turkey", tr: "Marmara · Türkiye" },
    category: "sehir",
    lat: 41.0054,
    lng: 28.9768,
    image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=1200&auto=format&fit=crop",
    description: {
      en: "The historic peninsula of Istanbul, bridging Europe and Asia, boasts Byzantine and Ottoman architecture in walking distances.",
      tr: "Asya ve Avrupa'yı birleştiren İstanbul'un Tarihi Yarımadası, Bizans ve Osmanlı imparatorluklarının en görkemli eserlerini bir arada sunar."
    },
    // Kaynak: OpenStreetMap katkıcıları (tr-geojson deposu), Douglas-Peucker ile sadeleştirildi.
    // İstanbul Boğaz ile ikiye bölündüğü için MultiPolygon: [0]=Avrupa yakası, [1]=Asya yakası.
    boundaryGeoJSON: {
      type: "Feature",
      geometry: {
        type: "MultiPolygon",
        coordinates: [
          [[
            [28.199, 41.546], [28.2729, 41.4957], [28.631, 41.3501], [28.966, 41.2532],
            [29.1118, 41.2382], [29.1096, 41.2101], [29.0374, 41.156], [29.0724, 41.1249],
            [29.0571, 41.0818], [28.976, 41.0215], [28.944, 41.0646], [28.9363, 41.0454],
            [28.9849, 41.0049], [28.8243, 40.954], [28.7643, 40.9815], [28.6201, 40.9604],
            [28.5951, 40.9735], [28.5885, 41.0176], [28.5412, 40.9843], [28.4071, 41.0454],
            [28.2335, 41.0776], [28.1233, 41.0599], [28.0573, 41.1508], [28.0876, 41.2111],
            [28.151, 41.2423], [28.1991, 41.3633], [28.2317, 41.4991], [28.1791, 41.5296],
            [28.199, 41.546]
          ]],
          [[
            [29.2565, 41.2354], [29.5882, 41.1699], [29.6096, 41.1824], [29.6746, 41.1615],
            [29.8621, 41.1437], [29.883, 41.0922], [29.8489, 41.0692], [29.7487, 41.0532],
            [29.6448, 41.0093], [29.4962, 41.0357], [29.4813, 41.0007], [29.4319, 40.9743],
            [29.42, 40.9205], [29.3485, 40.8911], [29.3221, 40.8588], [29.2615, 40.8551],
            [29.2476, 40.8721], [29.1446, 40.9007], [29.0971, 40.9501], [29.0315, 40.9663],
            [29.0376, 40.9796], [29.0218, 40.9782], [29.006, 41.0099], [29.0088, 41.026],
            [29.0515, 41.0482], [29.066, 41.1029], [29.0963, 41.1179], [29.071, 41.1432],
            [29.0871, 41.1787], [29.1654, 41.2246], [29.2565, 41.2354]
          ]]
        ]
      }
    },
    attractions: [
      {
        id: "ayasofya",
        name: { en: "Hagia Sophia", tr: "Ayasofya-i Kebir Camii" },
        description: {
          en: "A 1,500-year-old architectural marvel built as a cathedral by Justinian, later converted to a mosque.",
          tr: "Bizans İmparatoru Justinian tarafından yaptırılan, mimarlık tarihinin başyapıtı 1500 yıllık görkemli ibadethane."
        },
        lat: 41.0085,
        lng: 28.9799,
        category: "cami"
      },
      {
        id: "sultanahmet",
        name: { en: "Blue Mosque", tr: "Sultanahmet Camii" },
        description: {
          en: "An iconic Ottoman imperial mosque decorated with hand-painted blue tiles and framed by six minarets.",
          tr: "Mavi çinileri ve altı minaresiyle ünlü, Sultan I. Ahmed tarafından yaptırılan Osmanlı mimarisinin başeseri."
        },
        lat: 41.0054,
        lng: 28.9768,
        category: "cami"
      },
      {
        id: "topkapi",
        name: { en: "Topkapı Palace", tr: "Topkapı Sarayı" },
        description: {
          en: "The administrative center and court of Ottoman Sultans for 400 years, housing sacred relics and treasures.",
          tr: "Osmanlı padişahlarının 400 yıl boyunca yaşadığı, kutsal emanetler ve hazinelerle dolu görkemli saray kompleksi."
        },
        lat: 41.0115,
        lng: 28.9833,
        category: "kule"
      },
      {
        id: "yerebatan",
        name: { en: "Basilica Cistern", tr: "Yerebatan Sarnıcı" },
        description: {
          en: "An underground forest of columns built in the 6th century, famous for its Medusa head pillar bases.",
          tr: "6. yüzyılda inşa edilen, suyun içinden yükselen dikey sütunları ve Medusa heykelli kaideleriyle ünlü sarnıç."
        },
        lat: 41.0084,
        lng: 28.9779,
        category: "termal"
      },
      {
        id: "kapalicarsi",
        name: { en: "Grand Bazaar", tr: "Kapalıçarşı" },
        description: {
          en: "One of the largest and oldest covered markets in the world, with over 4,000 shops selling carpets and jewelry.",
          tr: "Dünyanın en büyük ve eski kapalı çarşılarından biri. 4000'den fazla otantik dükkanda baharat, halı ve kuyum bulunur."
        },
        lat: 41.0106,
        lng: 28.9680,
        category: "antik"
      }
    ],
    itinerary: [
      {
        day: { en: "Day 1", tr: "1. Gün" },
        text: {
          en: "Walk through Sultanahmet Square: Hagia Sophia, Blue Mosque, and Basilica Cistern.",
          tr: "Sultanahmet Meydanı'nda yürüyüş: Ayasofya, Sultanahmet Camii ve Yerebatan Sarnıcı."
        }
      }
    ]
  },
  {
    id: "denizli",
    name: { en: "Denizli", tr: "Denizli" },
    region: { en: "Aegean · Turkey", tr: "Ege · Türkiye" },
    category: "sehir",
    lat: 37.9203,
    lng: 29.1187,
    image: "https://images.unsplash.com/photo-1589561454226-796a8aa89b05?q=80&w=1200&auto=format&fit=crop",
    description: {
      en: "Denizli is home to Pamukkale's white travertine pools, formed by thermal springs, sitting below the ruins of Roman Hierapolis.",
      tr: "Denizli, termal suların oluşturduğu kar beyazı traverten basamakları ve hemen üstünde uzanan Hierapolis antik kentiyle bilinir."
    },
    // Kaynak: OpenStreetMap katkıcıları (tr-geojson deposu), Douglas-Peucker ile sadeleştirildi
    boundaryGeoJSON: {
      type: "Feature",
      geometry: {
        type: "Polygon",
        coordinates: [[
          [29.855, 38.4256], [29.929, 38.4069], [30.0417, 38.2337], [30.0203, 38.1762],
          [29.9245, 38.1035], [29.666, 37.9887], [29.6638, 37.8526], [29.8154, 37.8191],
          [29.8453, 37.7608], [29.5268, 37.5914], [29.531, 37.4626], [29.5792, 37.4102],
          [29.4117, 37.1897], [29.328, 36.9563], [29.262, 36.8814], [29.1909, 36.8872],
          [29.0818, 36.9915], [29.033, 37.1444], [28.7862, 37.2443], [28.744, 37.3553],
          [28.6144, 37.3935], [28.6116, 37.4729], [28.5505, 37.571], [28.6067, 37.6098],
          [28.7404, 37.6001], [28.8796, 37.697], [28.7642, 37.8431], [28.8664, 37.9933],
          [28.7047, 38.0876], [28.7894, 38.1419], [28.8016, 38.2189], [28.921, 38.2655],
          [29.2213, 38.1955], [29.4259, 38.2617], [29.5759, 38.1918], [29.6835, 38.431],
          [29.7554, 38.4541], [29.855, 38.4256]
        ]]
      }
    },
    attractions: [
      {
        id: "traverten",
        name: { en: "Travertine Terraces", tr: "Travertenler" },
        description: {
          en: "White calcium terraces filled with mineral-rich warm thermal waters, giving Pamukkale its 'cotton castle' name.",
          tr: "Pamuksu görünümlü kalsiyum traverten terasları. İçindeki şifalı ılık termal sularıyla doğa harikasıdır."
        },
        lat: 37.9180,
        lng: 29.1160,
        category: "termal"
      },
      {
        id: "kleopatra",
        name: { en: "Cleopatra Antique Pool", tr: "Cleopatra Antik Havuzu" },
        description: {
          en: "A warm thermal spring pool where you can swim among authentic fallen Roman columns.",
          tr: "Depremle çöken sütunların arasında 36 derece şifalı kaplıca suyunda yüzebileceğiniz eşsiz antik havuz."
        },
        lat: 37.9225,
        lng: 29.1245,
        category: "termal"
      },
      {
        id: "hierapolis_tiyatro",
        name: { en: "Hierapolis Theatre", tr: "Hierapolis Tiyatrosu" },
        description: {
          en: "A well-preserved Roman theatre overlooking the terraces, decorated with reliefs of mythological scenes.",
          tr: "Travertenlere tepeden bakan, sahne kabartmaları ve locaları mükemmel korunmuş görkemli Roma antik tiyatrosu."
        },
        lat: 37.9265,
        lng: 29.1275,
        category: "antik"
      },
      {
        id: "kaklik",
        name: { en: "Kaklık Cave", tr: "Kaklık Mağarası" },
        description: {
          en: "Known as the underground Pamukkale, containing similar travertine steps inside a subterranean cave.",
          tr: "Yeraltındaki Pamukkale olarak bilinen, içinde benzer beyaz traverten basamakları barındıran kükürtlü mağara."
        },
        lat: 37.8520,
        lng: 29.3840,
        category: "termal"
      },
      {
        id: "laodikeia",
        name: { en: "Laodicea Ancient City", tr: "Laodikya Antik Kenti" },
        description: {
          en: "An important ancient commercial city housing one of the Seven Churches of Asia mentioned in the Bible.",
          tr: "İncil'de adı geçen Asya'nın 7 kilisesinden birine ev sahipliği yapan, geniş caddeli büyük ticaret kenti."
        },
        lat: 37.8360,
        lng: 29.1080,
        category: "antik"
      }
    ],
    itinerary: [
      {
        day: { en: "Day 1", tr: "1. Gün" },
        text: {
          en: "Barefoot walk on travertine steps, Hierapolis ruins, and swim in Cleopatra's pool.",
          tr: "Travertenlerde çıplak ayak yürüyüş, Hierapolis kalıntıları ve Kleopatra havuzunda yüzme."
        }
      }
    ]
  },
  {
    id: "roma",
    name: { en: "Rome", tr: "Roma" },
    region: { en: "Lazio · Italy", tr: "Lazio · İtalya" },
    category: "sehir",
    lat: 41.8902,
    lng: 12.4922,
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1200&auto=format&fit=crop",
    description: {
      en: "The Eternal City, capital of Italy and Roman Empire, filled with thousands of years of art, ruins, and open-air monuments.",
      tr: "Ebedi Şehir Roma, binlerce yıllık tarihi binaları, antik tapınakları ve meydanlarıyla adeta yaşayan dev bir açık hava müzesidir."
    },
    // Kaynak: openpolis/geojson-italy (Lazio bölgesi), Douglas-Peucker ile sadeleştirildi
    boundaryGeoJSON: {
      type: "Feature",
      geometry: {
        type: "Polygon",
        coordinates: [[
          [11.8109, 42.8069], [11.9018, 42.8316], [11.9819, 42.7548], [11.9262, 42.7039],
          [12.03, 42.6432], [12.2043, 42.6605], [12.2906, 42.4915], [12.4214, 42.4925],
          [12.5261, 42.3642], [12.8896, 42.6135], [13.3189, 42.7227], [13.394, 42.5913],
          [13.1914, 42.5875], [13.1162, 42.4439], [13.3799, 42.1804], [13.2488, 42.1274],
          [13.0871, 42.1779], [13.0266, 42.05], [13.3644, 41.9248], [13.3795, 41.8175],
          [13.9193, 41.7179], [14.0276, 41.5241], [13.8612, 41.4176], [13.8897, 41.2975],
          [13.5756, 41.2039], [13.2916, 41.2975], [13.0683, 41.2217], [12.9033, 41.3908],
          [12.6224, 41.4447], [12.2252, 41.7448], [12.141, 41.9161], [11.833, 42.0309],
          [11.6637, 42.2692], [11.4511, 42.3772], [11.6177, 42.436], [11.5807, 42.5679],
          [11.8048, 42.644], [11.8187, 42.7458], [11.746, 42.7858], [11.8109, 42.8069]
        ]]
      }
    },
    attractions: [
      {
        id: "colosseum",
        name: { en: "Colosseum", tr: "Kolezyum" },
        description: {
          en: "The largest ancient amphitheatre ever built, completed in 80 AD, used for gladiatorial battles.",
          tr: "M.S. 80'de tamamlanan, gladyatör dövüşlerine sahne olmuş antik dünyanın en büyük taş amfitiyatrosu."
        },
        lat: 41.8902,
        lng: 12.4922,
        category: "antik"
      },
      {
        id: "forum",
        name: { en: "Roman Forum", tr: "Forum Romanum" },
        description: {
          en: "The plaza surrounded by ruins of ancient government buildings at the center of the Roman Empire.",
          tr: "Roma İmparatorluğu'nun siyasi ve ticari merkezi olan, tapınak ve sütun kalıntılarıyla çevrili antik forum alanı."
        },
        lat: 41.8922,
        lng: 12.4862,
        category: "antik"
      },
      {
        id: "vatican",
        name: { en: "St. Peter's Basilica", tr: "Aziz Petrus Bazilikası" },
        description: {
          en: "The largest church building in the world, the heart of the Vatican, designed partly by Michelangelo.",
          tr: "Vatikan'da bulunan, Michelangelo ve Bernini'nin tasarladığı dünyanın en büyük ve görkemli Hristiyan bazilikası."
        },
        lat: 41.9022,
        lng: 12.4539,
        category: "cami"
      },
      {
        id: "pantheon",
        name: { en: "Pantheon", tr: "Pantheon Tapınağı" },
        description: {
          en: "A former Roman temple, now a church, famous for its giant concrete dome and central open oculus.",
          tr: "M.S. 126 yılında tamamlanan, dünyanın en büyük desteksiz beton kubbesine sahip muazzam antik tapınak."
        },
        lat: 41.8986,
        lng: 12.4769,
        category: "antik"
      },
      {
        id: "trevi",
        name: { en: "Trevi Fountain", tr: "Trevi Çeşmesi" },
        description: {
          en: "A baroque masterpiece where tourists throw coins to ensure their return to the Eternal City.",
          tr: "Barok mimarinin en ünlü eseri. Roma'ya geri dönmek isteyenlerin bozuk para attığı meşhur aşk çeşmesi."
        },
        lat: 41.9009,
        lng: 12.4833,
        category: "termal"
      }
    ],
    itinerary: [
      {
        day: { en: "Day 1", tr: "1. Gün" },
        text: {
          en: "Colosseum, Roman Forum, and walk to Trevi Fountain in the evening.",
          tr: "Kolezyum, Forum Romanum gezisi ve akşamüstü Trevi Çeşmesi'ne yürüyüş."
        }
      }
    ]
  },
  {
    id: "paris",
    name: { en: "Paris", tr: "Paris" },
    region: { en: "Île-de-France · France", tr: "Île-de-France · Fransa" },
    category: "sehir",
    lat: 48.8584,
    lng: 2.2945,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200&auto=format&fit=crop",
    description: {
      en: "The City of Light, global center of art, fashion, gastronomy, and historic architecture along the Seine River.",
      tr: "Işık Şehir Paris, Seine Nehri boyunca uzanan gotik katedralleri, görkemli müzeleri ve saraylarıyla sanatın kalbidir."
    },
    // Kaynak: gregoiredavid/france-geojson (Île-de-France bölgesi), Douglas-Peucker ile sadeleştirildi
    boundaryGeoJSON: {
      type: "Feature",
      geometry: {
        type: "Polygon",
        coordinates: [[
          [2.5905, 49.0797], [3.1652, 49.0996], [3.1674, 49.0124], [3.4852, 48.8519],
          [3.3958, 48.7593], [3.4697, 48.7379], [3.4511, 48.6347], [3.5585, 48.6184],
          [3.4054, 48.528], [3.4148, 48.3903], [3.0495, 48.3601], [3.0148, 48.3062],
          [3.0476, 48.2497], [2.9363, 48.1634], [2.8209, 48.1297], [2.7364, 48.1663],
          [2.6648, 48.1205], [2.4428, 48.1254], [2.5165, 48.1662], [2.5183, 48.2276],
          [2.4235, 48.2604], [2.4027, 48.3207], [2.2452, 48.2984], [2.2022, 48.3446],
          [2.1637, 48.2984], [1.9727, 48.2882], [1.989, 48.3636], [1.9295, 48.457],
          [1.8014, 48.466], [1.7873, 48.5537], [1.6031, 48.6624], [1.5978, 48.8391],
          [1.4465, 49.0463], [1.6233, 49.0861], [1.7094, 49.2413], [1.7555, 49.1746],
          [2.3109, 49.1864], [2.5905, 49.0797]
        ]]
      }
    },
    attractions: [
      {
        id: "eiffel",
        name: { en: "Eiffel Tower", tr: "Eyfel Kulesi" },
        description: {
          en: "The 330m iron lattice tower, constructed in 1889, now the ultimate global symbol of France.",
          tr: "1889 Dünya Fuarı için inşa edilmiş, 330 metre yüksekliğiyle Fransa'nın dünyaca ünlü demir kule simgesi."
        },
        lat: 48.8584,
        lng: 2.2945,
        category: "kule"
      },
      {
        id: "louvre",
        name: { en: "Louvre Museum", tr: "Louvre Müzesi" },
        description: {
          en: "The world's largest art museum, home to the Mona Lisa and thousands of antiquities in a historic palace.",
          tr: "Mona Lisa dahil binlerce paha biçilmez esere ev sahipliği yapan dünyanın en büyük sanat müzesi sarayı."
        },
        lat: 48.8606,
        lng: 2.3376,
        category: "antik"
      },
      {
        id: "orsay",
        name: { en: "Orsay Museum", tr: "Orsay Müzesi" },
        description: {
          en: "Housed in a grand Beaux-Arts railway station, featuring the world's largest collection of impressionist masterpieces.",
          tr: "Eski bir görkemli tren garından dönüştürülen, empresyonist sanatçıların başyapıtlarını barındıran müze."
        },
        lat: 48.8598,
        lng: 2.3265,
        category: "antik"
      },
      {
        id: "sacre_coeur",
        name: { en: "Sacré-Cœur Basilica", tr: "Sacré-Cœur Bazilikası" },
        description: {
          en: "A white stone dome basilica perched on Montmartre hill, offering panoramic views of the Paris skyline.",
          tr: "Montmartre tepesinde yer alan, şehre yukarıdan bakan beyaz taşlı kubbeli kilise ve seyir noktası."
        },
        lat: 48.8867,
        lng: 2.3431,
        category: "cami"
      }
    ],
    itinerary: [
      {
        day: { en: "Day 1", tr: "1. Gün" },
        text: {
          en: "Visit the Eiffel Tower, take a Seine cruise, and tour the Louvre Museum.",
          tr: "Eyfel Kulesi'ne çıkın, Seine nehrinde tekne turu yapın ve Louvre Müzesi'ni gezin."
        }
      }
    ]
  }
];
