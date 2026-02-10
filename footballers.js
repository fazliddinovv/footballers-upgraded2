const players = [
  // --- ATTACKERS ---
  {
    id: 1,
    name: "Kylian Mbappé",
    country: "France",
    role: "Forward",
    market_value: "200 million yevro",
    image: "https://media.gettyimages.com/id/2243422338/photo/real-madrid-cf-v-fc-barcelona-laliga-ea-sports.jpg?s=594x594&w=gi&k=20&c=51PeJcr61qvOMCCpWVP5Kdi6Ihg7NcY8RcN-YrsvgXA=",
    description: "Kylian Mbappé Lottin dunyoning eng iste'dodli va mashhur futbolchilaridan biri bo‘lib, 1998-yil 20-dekabrda Fransiyaning Parij shahrida tug‘ilgan. Uning bo‘yi 1.80 metrni tashkil etadi va u hujumchi pozitsiyasida o‘ynaydi. Mbappéning asosiy o‘yin xususiyatlari ajoyib tezlik, yuqori darajadagi dribling mahorati va hujumlarni yakunlashdagi sovuqqonligi bilan ajralib turadi. Uning hozirgi vaqtda transfer bozoridagi taxminiy narxi 180 million yevroni tashkil etadi, bu esa uni dunyodagi eng qimmat futbolchilardan biriga aylantiradi. U faoliyati davomida Jahon chempioni bo‘lgan va ko‘plab individual sovrinlarni qo‘lga kiritgan.",
    stats: {
      speed: 97,
      shooting: 90,
      passing: 80,
      dribbling: 92
    }
  },
  {
    id: 2,
    name: "Vinícius Júnior",
    country: "Brazil",
    role: "Winger",
    stats: { speed: 95, shooting: 82, passing: 79, dribbling: 94 },
    market_value: "150 million yevro",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPGUjjXyUZ5CKgb0JB53IrKFgrdtikWtDFLQ&s",
    description: "Vinícius José Paixão de Oliveira Júnior Braziliyaning San-Gonsalu shahrida 2000-yil 12-iyulda dunyoga kelgan. Chap qanot hujumchisi sifatida harakat qiladigan ushbu futbolchi o‘zining portlovchi tezligi va raqib himoyachilarini dog‘da qoldiruvchi driblinglari bilan mashhur. U Real Madridning hujum chizig‘idagi eng muhim figuralardan biri hisoblanadi va muhim uchrashuvlarda hal qiluvchi gollarni urish qobiliyatiga ega. Bugungi kunda uning transfer narxi 200 million yevro atrofida baholanmoqda, bu esa uning jamoa uchun qanchalik qadrli ekanligini ko‘rsatadi."
  },
  {
    id: 3,
    name: "Rodrygo",
    country: "Brazil",
    role: "Winger",
    stats: { speed: 88, shooting: 84, passing: 81, dribbling: 89 },
    market_value: "110 million yevro",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9sU_gH4kdKQfHj4z07QKjraNHlX18e9NIIA&s",
    description: "Rodrygo Silva de Goes 2001-yil 9-yanvarda Braziliyada tug‘ilgan va hujumning istalgan nuqtasida o‘ynay oladigan universal futbolchi hisoblanadi. U ko‘proq o‘ng qanot vingeri sifatida tanilgan bo‘lsa-da, markaziy hujumda ham samarali harakat qiladi. Rodrygo o‘zining texnikasi, o‘yinni o‘qiy olish qobiliyati va ayniqsa Chempionlar Ligasidagi muhim gollari bilan muxlislar mehrini qozongan. Uning transfer bozoridagi narxi hozirda 110 million yevroni tashkil qiladi va u kelajakning eng porloq yulduzlaridan biri sifatida e'tirof etiladi."
  },
  {
    id: 4,
    name: "Gonzalo García",
    country: "Spain",
    role: "Forward",
    stats: { speed: 82, shooting: 78, passing: 70, dribbling: 75 },
    market_value: "5 million yevro",
    image: "https://media.gettyimages.com/id/2223144146/zh/%E7%85%A7%E7%89%87/miami-gardens-florida-gonzalo-garcia-of-real-madrid-c-f-celebrates-scoring-his-teams-first-goal.jpg?s=612x612&w=gi&k=20&c=f4m-oyBCMwc5fetqfCdr9Z77-_95n2DK4StNZWs9R7Q=",
    description: "Gonzalo García Torres 2004-yil 24-martda Ispaniyada tug‘ilgan yosh va umidli hujumchilardan biridir. U Real Madrid akademiyasining tarbiyalanuvchisi bo‘lib, o‘zining gol sezish qobiliyati va hujumda to‘g‘ri pozitsiya tanlashi bilan ajralib turadi. Asosiy jamoaga endigina qo‘shilib kelayotgan bu iqtidor egasi kelajakda klubning asosiy hujumchilaridan biriga aylanishi kutilmoqda. Hozirgi paytda uning transfer narxi taxminan 5 million yevro atrofida baholanmoqda, ammo uning salohiyati bu narxning tez orada oshishidan darak beradi."
  },
  {
    id: 5,
    name: "Brahim Díaz",
    country: "Marocco",
    role: "Attacking Midfielder / Winger",
    market_value: "40 million yevro",
    stats: { speed: 85, shooting: 79, passing: 83, dribbling: 88 },
    image: "https://media.gettyimages.com/id/2221569552/photo/charlotte-north-carolina-brahim-diaz-of-real-madrid-during-the-fifa-club-world-cup-2025-group.jpg?s=612x612&w=gi&k=20&c=py-8PQXNnX7QDLP6mTS7JdALHSfg3DBnTblONDqkMNE=",
    description: "Brahim Abdelkader Díaz Ispaniyaning Malaga shahrida 1999-yil 3-avgustda tug‘ilgan va Marokash terma jamoasi sharafini himoya qiladi. U hujumkor yarim himoyachi va qanot hujumchisi sifatida harakat qiladi. Ikki oyoqda ham birdek ajoyib o‘ynay olishi va to‘p bilan muomala qilishdagi nafisligi uning eng kuchli tomonlaridir. Milan klubidagi muvaffaqiyatli ijara davridan so‘ng Real Madridga qaytgan futbolchining transfer narxi hozirda 40 million yevroni tashkil etadi va u jamoaning kreativ o‘yinini kuchaytirishda muhim rol o‘ynaydi."
  },
  {
    id: 6,
    name: "Franco Mastantuono",
    country: "Argentina",
    role: "Attacking Midfielder",
    market_value: "45 million yevro",
    stats: { speed: 78, shooting: 81, passing: 85, dribbling: 84 },
    image: "https://media.gettyimages.com/id/2231007954/photo/real-madrid-cf-v-ca-osasuna-laliga-ea-sports.jpg?s=1024x1024&w=gi&k=20&c=4z-Lv_OedfQd2qt3KrGI5R-1pGgg531-VhTq_CNhOZg=",
    description: "Franco Mastantuono 2007-yil 14-avgustda Argentinada tug‘ilgan o‘ta iqtidorli hujumkor yarim himoyachidir. U o‘zining yoshiga nisbatan juda yetuk o‘yini, chap oyog‘idagi kuchli zarbalari va maydonni ko‘ra olish qobiliyati bilan Janubiy Amerika futbolida nom qozongan. Real Madridning kelajagi sifatida qaralayotgan ushbu yosh yulduzning transfer narxi taxminan 45 million yevro atrofida baholanmoqda. U o‘yin uslubi jihatidan klassik \"o‘nlik\"larga o‘xshab ketadi."
  },

  // --- MIDFIELDERS ---
  {
    id: 7,
    name: "Jude Bellingham",
    country: "England",
    role: "Midfielder",
    market_value: "180 million yevro",
    stats: { speed: 79, shooting: 86, passing: 88, dribbling: 87 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXExt2XC7_m6RyEKT87KbJ7XL3jICFX_DuIw&s",
    description: "Jude Victor William Bellingham 2003-yil 29-iyunda Angliyada tug‘ilgan va zamonaviy futbolning eng mukammal yarim himoyachilaridan biri hisoblanadi. U maydonning markazida harakat qilib, ham himoyada, ham hujumda birdek foydali o‘ynay oladi. Uning jismoniy quvvati, texnikasi va yetakchilik qobiliyati uni jamoaning ajralmas bo‘lagiga aylantirgan. Real Madridga kelishi bilanoq fenomenal o‘yin ko‘rsatgan Bellingemning transfer narxi 180 million yevroni tashkil etadi va u \"Oltin to‘p\"ga asosiy da'vogarlardan biridir."
  },
  {
    id: 8,
    name: "Federico Valverde",
    country: "Uruguay",
    role: "Midfielder",
    market_value: "130 million yevro",
    stats: { speed: 91, dribbling: 85, passing: 84, shooting: 82 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROw6xAkr93xzOnxIj_BAqDr9BGnIbfz6iPLA&s",
    description: "Federico Santiago Valverde Dipetta 1998-yil 22-iyulda Urugvayda tug‘ilgan va maydonda tinim bilmasligi sababli \"Lochin\" laqabini olgan. U markaziy yarim himoyachi bo‘lsa-da, o‘ng qanotda ham muvaffaqiyatli o‘ynay oladi. Uning eng ustun jihatlari bu aql bovar qilmas chidamlilik, uzoq masofadan yo‘llaydigan kuchli zarbalar va maydon bo‘ylab katta hajmdagi ishni bajarishidir. Hozirda uning transfer bozoridagi bahosi 130 million yevroni tashkil qiladi va u murabbiylar uchun eng ishonchli o‘yinchilardan biridir."
  },
  {
    id: 9,
    name: "Eduardo Camavinga",
    country: "France",
    role: "Midfielder",
    market_value: "100 million yevro",
    stats: { speed: 82, passing: 84, shooting: 85, dribbling: 80 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB_Q6kDwEC2WcgY2enSdOxSK0exRpWgtiZag&s",
    description: "Eduardo Celmi Camavinga 2002-yil 10-noyabrda Angolada tug‘ilgan, ammo Fransiya terma jamoasi sharafini himoya qiladi. U tayanch yarim himoyachisi sifatida o‘ynasa-da, chap qanot himoyasida ham o‘zini yaxshi his qiladi. Uning to‘pni olib qo‘yishdagi mahorati, pressingdan chiqib ketish qobiliyati va maydondagi dinamikasi tahsinga sazovordir. Yosh bo‘lishiga qaramay ulkan tajribaga ega bo‘lgan Kamavinganing transfer narxi 100 million yevro atrofida baholanmoqda."
  },
  {
    id: 10,
    name: "Aurélien Tchouaméni",
    country: "France",
    role: "Defensive Midfielder",
    market_value: "100 million yevro",
    stats: { speed: 72, passing: 81, shooting: 80, dribbling: 80 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1vH7FHxZNYgnThpr1tBYHkOfgst8ll5Pt9Q&s",
    description: "Aurélien Djani Tchouaméni 2000-yil 27-yanvarda Fransiyada tug‘ilgan baquvvat tayanch yarim himoyachisidir. U jamoaning o‘yinini nazorat qilish, raqib hujumlarini buzish va himoyachilarga yordam berishda katta hajmdagi ishni bajaradi. Uning jismoniy ustunligi, bosh bilan o‘ynash mahorati va uzoqdan aniq zarba berish qobiliyati uni o‘z pozitsiyasida dunyoning eng yaxshilaridan biriga aylantirgan. Hozirda uning transfer narxi 100 million yevroni tashkil etadi."
  },
  {
    id: 11,
    name: "Arda Güler",
    country: "Turkey",
    role: "Attacking Midfielder",
    market_value: "45 million yevro",
    stats: { speed: 74, shooting: 80, passing: 86, dribbling: 85 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMKej7_uGXimyXkhlEV-lH5WlqVS91eZgdcA&s",
    description: "Arda Güler 2005-yil 25-fevralda Turkiyada tug‘ilgan va o‘zining nozik did bilan o‘ynashi sababli ko‘pincha Mesut O‘zilga qiyoslanadi. U hujumkor yarim himoyachi bo‘lib, chap oyog‘idagi sehrli harakatlari va nostandart qarorlari bilan ajralib turadi. Garchi u yosh bo‘lsa-da, maydonda o‘zini katta futbolchilardek tutadi va jarima zarbalarini mohirona ijro etadi. Uning transfer bozoridagi narxi 45 million yevro atrofida bo‘lib, u turk futbolining eng yorqin umidi hisoblanadi."
  },

  // --- DEFENDERS ---
  {
    id: 12,
    name: "Trent Alexander-Arnold",
    country: "England",
    role: "Right-back",
    market_value: "70 million yevro",
    stats: { speed: 78, defense: 92, heading: 75, physical: 72 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAG1HS2iH4z7NhKhfdwHr7yqj37-z3eLN4Xw&s",
    description: "Trent John Alexander-Arnold 1998-yil 7-oktabrda Angliyaning Liverpul shahrida tug‘ilgan. U o‘ng qanot himoyachisi bo‘lishiga qaramay, pleymeykerlarga xos bo‘lgan o‘yinni ko‘ra olish va aniq uzatmalarni amalga oshirish qobiliyatiga ega. Uning jarima zarbalari va qanotdan oshirib beradigan to‘plari har qanday himoyani yorib o‘tishga qodir. Zamonaviy futbolning eng yaxshi assistent-himoyachilaridan biri bo‘lgan Trentning transfer narxi 70 million yevroni tashkil etadi."
  },
  {
    id: 13,
    name: "Dani Carvajal",
    country: "Spain",
    role: "Right-back",
    market_value: "12 million yevro",
    stats: { speed: 84, defense: 87, physical: 85, heading: 88 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5vk-rmvjOGlc8vk_5c1dBlTX6YpDUfuZosQ&s",
    description: "Daniel Carvajal Ramos 1992-yil 11-yanvarda Ispaniyada tug‘ilgan va Real Madrid akademiyasining faxri hisoblanadi. U o‘ng qanot himoyachisi sifatida ko‘p yillar davomida jamoaning o‘zgarmas o‘yinchisi bo‘lib kelmoqda. Uning jangovar ruhi, tajribasi va himoyadagi ishonchli o‘yini jamoa muvaffaqiyatlarida katta rol o‘ynagan. Garchi yoshi o‘tib borayotgan bo‘lsa-da, uning yetakchilik qobiliyati yuqori baholanadi va transfer narxi hozirda 12 million yevro atrofida."
  },
  {
    id: 14,
    name: "Éder Militão",
    country: "Brazil",
    role: "Centre-back",
    market_value: "60 million yevro",
    stats: { speed: 79, defense: 83, heading: 85, physical: 77 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmcuen9YjmO-VQx7L7d_K13H0Oe5O26FlQ6g&s",
    description: "Éder Gabriel Militão 1998-yil 18-yanvarda Braziliyada tug‘ilgan markaziy himoyachidir. U o‘zining tezligi, havodagi kurashlarda yutib chiqishi va yakkama-yakka vaziyatlarda raqibga imkoniyat bermasligi bilan tanilgan. Militão zamonaviy himoyachi sifatida hujumlarni boshlashda ham faol ishtirok etadi. Jarohatlardan so‘ng ham yuqori darajasini saqlab qolgan futbolchining transfer narxi 60 million yevroni tashkil etadi."
  },
  {
    id: 15,
    name: "David Alaba",
    country: "Austria",
    role: "Centre-back / Left-back",
    market_value: "20 million yevro",
    stats: { speed: 79, defense: 83, heading: 85, physical: 77 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlZDICJSK3T5vHH_IuFmTakpjmCJvK9tKslw&s",
    description: "David Olatukunbo Alaba 1992-yil 24-iyunda Avstriyada tug‘ilgan universal himoyachidir. U markaziy himoyachi, chap qanot himoyachisi va hatto yarim himoyada ham o‘ynay oladi. Alaba o‘zining yetakchilik qobiliyati, o‘yinni orqadan qurish mahorati va jarima zarbalarini ijro etishi bilan mashhur. Real Madrid himoya chizig‘ining yetakchilaridan biri bo‘lgan Alabaning transfer narxi yoshi va jarohatlari sababli hozirda 20 million yevro atrofida baholanmoqda."
  },
  {
    id: 16,
    name: "Antonio Rüdiger",
    country: "Germany",
    role: "Centre-back",
    market_value: "25 million yevro",
    stats: { speed: 82, defense: 88, physical: 90, heading: 85 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY0vDvEIsztAZiZlEu0vWh7Wxx55DAtRdCig&s",
    description: "Antonio Rüdiger 1993-yil 3-martda Germaniyada tug‘ilgan va jamoaning haqiqiy \"jangchisi\" hisoblanadi. Markaziy himoyachi sifatida u o‘zining agressiv o‘yin uslubi, jismoniy kuchi va raqib hujumchilarini qo‘rquvga soladigan xarakteri bilan ajralib turadi. Rüdiger nafaqat himoyada ishonchli, balki standart vaziyatlarda gol urish qobiliyatiga ham ega. Hozirgi kunda uning transfer bozoridagi bahosi 25 million yevroni tashkil etadi."
  },
  {
    id: 17,
    name: "Alvaro Carreras",
    country: "Spain",
    role: "Left-back",
    market_value: "10 million yevro",
    stats: { speed: 83, defense: 74, physical: 72, heading: 76 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYYE0zgGYJ-oJS_ZrHkI-wn3gd3tBZsU2vxA&s",
    description: "Alvaro Carreras Fernandez 2003-yil 23-martda Ispaniyada tug‘ilgan yosh chap qanot himoyachisidir. U Manchester Yunayted akademiyasida tahsil olgan va Benfika kabi klublarda tajriba orttirgan. Uning tezligi va hujumga qo‘shilish qobiliyati zamonaviy qanot himoyachilari talablariga to‘liq javob beradi. Real Madrid tarkibiga kelib qo‘shilgan ushbu yosh iqtidorning transfer narxi taxminan 10 million yevro atrofida baholanmoqda."
  },
  {
    id: 18,
    name: "Fran García",
    country: "Spain",
    role: "Left-back",
    market_value: "15 million yevro",
    stats: { speed: 89, defense: 76, physical: 70, heading: 74 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSCiPNPMVqJ0zcah3D1G-mQiHqF1roCs8pIQ&s",
    description: "Francisco José García Torres 1999-yil 14-avgustda Ispaniyada tug‘ilgan va Real Madrid akademiyasi tarbiyalanuvchisi hisoblanadi. Chap qanot himoyachisi bo‘lgan Fran o‘zining tinimsiz yugurishi va yuqori tezligi bilan tanilgan. U butun o‘yin davomida qanot bo‘ylab mekikdek qatnab, ham himoyaga, ham hujumga ulgura oladi. Jamoaning rotatsiya o‘yinchisi sifatida muhim o‘rin tutadigan Franning transfer narxi 15 million yevroni tashkil etadi."
  },

  // --- GOALKEEPERS ---
  {
    id: 19,
    name: "Thibaut Courtois",
    country: "Belgium",
    role: "Goalkeeper",
    market_value: "25 million yevro",
    stats: { reflexes: 90, diving: 88, kicking: 75, positioning: 89 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8r8zsCJDqEaM-RYvXjk9TsqnmtswvHmmacg&s",
    description: "Thibaut Nicolas Marc Courtois 1992-yil 11-mayda Belgiyada tug‘ilgan va dunyoning eng yaxshi darvozabonlaridan biri hisoblanadi. Uning bo‘yi 2 metr bo‘lib, bu unga havodagi to‘plarni osonlik bilan egallash va uzoq masofadan berilgan zarbalarni qaytarish imkonini beradi. Uning reaksiyasi va \"seyv\"lari ko‘p hollarda Real Madridni muqarrar gollardan saqlab qolgan. Hozirda uning transfer narxi 25 million yevro atrofida baholanmoqda."
  },
  {
    id: 20,
    name: "Andriy Lunin",
    country: "Ukraine",
    role: "Goalkeeper",
    market_value: "25 million yevro",
    stats: { reflexes: 86, diving: 83, kicking: 78, positioning: 81 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSckPLetrFNG-N-Fxqfwmgbcg60oQP-6El5Qg&s",
    description: "Andriy Oleksiyovych Lunin 1999-yil 11-fevralda Ukrainada tug‘ilgan iqtidorli darvozabondir. U uzoq vaqt davomida zaxirada o‘tirgan bo‘lsa-da, imkoniyat berilganda o‘zini yuqori darajada ko‘rsata olishini isbotladi. Uning sovuqqonligi, penaltilarni qaytarish mahorati va oyoqda o‘ynash qobiliyati uni ishonchli posbon qilib ko‘rsatadi. Hozirgi kunda uning transfer bozoridagi bahosi 25 million yevroni tashkil etadi."
  }
]

let barcelona = [
  // --- ATTACKERS ---
  {
    id: 1,
    name: "Lamine Yamal",
    country: "Spain",
    role: "Winger",
    market_value: "€200m",
    image: "https://media.lex.dk/media/208663/standard_compressed_20250512-180417-1-3200x4000ma.jpg",
    description: "Lamine Yamal — 2007-yil 13-iyulda Ispaniyada tug‘ilgan. La Masia akademiyasining eng yorqin va hayratlanarli iqtidorlaridan biri bo‘lib, u yosh bo‘lishiga qaramay, maydonda o‘ta sovuqqonlik bilan harakat qiladi. Uning driblingi, kutilmagan paslari va Evro-2024 turniridagi tarixiy ishtiroki uni dunyo futbolining eng yosh yulduziga aylantirdi. Yamal nafaqat qanotda raqiblarni aldab o‘tishda, balki hujumlarni yakunlashda ham fenomenal mahoratga ega bo‘lib, ko‘plab mutaxassislar uni Lionel Messining haqiqiy davomchisi deb hisoblashadi."
  },
  {
    id: 2,
    name: "Robert Lewandowski",
    country: "Poland",
    role: "Forward",
    market_value: "€15m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkdyNSBH8_GurkFSQXTYmQfVW9vBZy0O8WWQ&s",
    description: "Robert Lewandowski — 1988-yilda Polshada tug‘ilgan, zamonaviy futbol tarixidagi eng sermahsul va xavfli markaziy hujumchilardan biri sanaladi. U jarima maydonchasi ichida to‘pni qabul qilish, uni saqlab qolish va aniq zarba berish bo‘yicha tengsiz mahorat sohibidir. Uning professional yondashuvi, parhezi va o‘z ustida ishlashi tufayli u hamon yuqori darajadagi o‘yinni namoyish etib kelmoqda. Jamoaning asosiy to‘purari sifatida u yosh futbolchilarga nafaqat maydonda, balki kiyinish xonasida ham o‘zining boy tajribasi bilan o‘rnak bo‘lmoqda."
  },
  {
    id: 3,
    name: "Raphinha",
    country: "Brazil",
    role: "Winger",
    market_value: "€50m",
    image: "https://i.guim.co.uk/img/media/5f2de4002f7d5083c07dbf3ecef23b3b598cccfa/531_0_4029_3223/master/4029.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=fbbcb36a9480d0eef310d3d6e00d8f84",
    description: "Raphinha — 1996-yilda Braziliyada tug‘ilgan. U o‘zining ishchanligi, maydonning har bir nuqtasida kurashishi va kuchli pressing qobiliyati bilan ajralib turadi. Hansi Flick qo‘l ostida u yangi qirralarini ochib, jamoaning eng muhim yetakchilaridan biriga aylandi. Uning chap oyog‘idagi kuchli va aniq zarbalari, shuningdek, jamoadoshlariga yaratib beradigan qulay imkoniyatlari Barselona hujumlarining xavfliligini oshiradi. Raphinha nafaqat hujumda, balki himoyaga yordam berishda ham eng ko‘p mehnat qiladigan futbolchilardan biridir."
  },
  {
    id: 4,
    name: "Ferran Torres",
    country: "Spain",
    role: "Forward / Winger",
    market_value: "€30m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQro-z-ALmiTRTKDPNiw5OoFh489DJQuzE-lQ&s",
    description: "Ferran Torres — 2000-yil 29-fevralda Ispaniyada tug‘ilgan. U hujum chizig‘ining istalgan nuqtasida — markazda, o‘ng yoki chap qanotda birdek samarali o‘ynay oladigan universal futbolchidir. O‘zining 'Akula' (El Tiburón) laqabi bilan mashhur bo‘lgan Ferran, ruhiy jihatdan juda kuchli va har qanday vaziyatda gol urish uchun qulay vaziyatni qidira oladi. Uning tezkor qaror qabul qilishi va bo‘sh zonalarga aqlli yugurishlari jamoaning taktik sxemalarida muhim ahamiyatga ega."
  },

  // --- MIDFIELDERS ---
  {
    id: 5,
    name: "Pedri",
    country: "Spain",
    role: "Midfielder",
    market_value: "€80m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSovKBiN2pFPqnaLg5-kfXijejSXrlO6Fd-A&s",
    description: "Pedri — 2002-yilda Ispaniyada tug‘ilgan. U o‘yinni boshqarish, maydonni 360 darajada ko‘ra olish va pas berish madaniyati bo‘yicha jahonning eng iqtidorli yarim himoyachilaridan biri hisoblanadi. Pedrining to‘p bilan harakatlanishi go‘yoki raqsga o‘xshaydi — u raqib pressingi ostida ham xotirjamlikni yo‘qotmaydi. Uning o‘yin uslubi ko‘p jihatdan Andres Iniestani eslatib yuboradi. Jamoaning 'miyasi' sifatida u hujumlar ritmini belgilaydi va o‘yinning umumiy borishini nazorat qiladi."
  },
  {
    id: 6,
    name: "Gavi",
    country: "Spain",
    role: "Midfielder",
    market_value: "€70m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHhCNudojT8jUL4Mckqq9JhZfTlx26kkrgYw&s",
    description: "Gavi — 2004-yilda tug‘ilgan, Barselona ruhini maydonda aks ettiruvchi futbolchi. Uning agressiv o‘yin uslubi, har bir to‘p uchun oxirigacha kurashishi va jismoniy chidamliligi muxlislar tomonidan juda qadrlanadi. Gavi yosh bo‘lishiga qaramay, maydonda haqiqiy jangchi kabi harakat qiladi va jamoaning energetik markazi hisoblanadi. Uning texnik mahorati va maydonni ko‘ra bilishi unga nafaqat to‘pni olib qo‘yishda, balki hujumlarni samarali tashkil etishda ham yordam beradi."
  },
  {
    id: 7,
    name: "Dani Olmo",
    country: "Spain",
    role: "Attacking Midfielder",
    market_value: "€50m",
    image: "https://media.gettyimages.com/id/2168880672/photo/madrid-spain-dani-olmo-of-fc-barcelona-celebrates-scoring-his-sides-second-goal-during-the-la.jpg?s=612x612&w=gi&k=20&c=YlcS7KttQ8W3L_MHrCGv7oAIOiRWLetMjEc9jrrDqac=",
    description: "Dani Olmo — 1998-yilda Ispaniyada tug‘ilgan va La Masia tarbiyalanuvchisi sifatida o‘z uyiga qaytgan yulduz. U hujumkor yarim himoyada juda ijodkor futbolchi bo‘lib, tor zonalarda ham to‘p bilan ajoyib muomala qiladi. Olmoning asosiy kuchi uning kutilmagan zarbalari va himoyachilarni sarosimaga soladigan paslaridadir. Evro-2024 dagi muvaffaqiyatli ishtirokidan so‘ng, u Barselona hujumlariga yangi dinamika va samaradorlik olib kirdi."
  },
  {
    id: 8,
    name: "Frenkie de Jong",
    country: "Netherlands",
    role: "Midfielder",
    market_value: "€60m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSITp1qIUuDihf3DLMrfPE_Gpw864l38hN0Nw&s",
    description: "Frenkie de Jong — 1997-yilda Niderlandiyada tug‘ilgan. U o‘zining vertikal yugurishlari, to‘pni himoyadan hujumga yetkazib berishdagi mahorati va yuqori darajadagi futbol intellekti bilan mashhur. Frenkie raqib pressingidan dribling orqali chiqib ketish bo‘yicha dunyoning eng yaxshilaridan biridir. U jamoaning o‘yin tempini boshqaradi va markazda muvozanatni saqlab turadi. Uning universal xususiyatlari unga kerak bo‘lganda hatto himoya markazida ham ishonchli o‘ynash imkonini beradi."
  },
  {
    id: 9,
    name: "Fermín López",
    country: "Spain",
    role: "Attacking Midfielder",
    market_value: "€30m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC6f0XEVnwW36JpA_OqO7UNssbM0s-z6vO5g&s",
    description: "Fermín López — 2003-yilda tug‘ilgan, kutilmaganda jamoaning asosiy tarkibiga kirib kelgan va o‘z o‘rnini mustahkamlagan iqtidor. U o‘zining masofadan yo‘llaydigan aniq zarbalari va kutilmagan zonalarda paydo bo‘lib gol urishi bilan tanilgan. Fermín maydonda juda faol, doimiy harakatda va raqib darvozasiga xavf solishdan qo‘rqmaydi. Uning 2024-yilgi Olimpiada o‘yinlaridagi qahramonliklari uning iqtidori qanchalik yuqori ekanligini butun dunyoga isbotladi."
  },
  {
    id: 10,
    name: "Marc Casadó",
    country: "Spain",
    role: "Defensive Midfielder",
    market_value: "€15m",
    image: "https://i.pinimg.com/736x/ea/17/79/ea1779499b1e7e49059061a4f5dc2d79.jpg",
    description: "Marc Casadó — 2003-yilda tug‘ilgan, Barselonaning yangi avlod tayanch yarim himoyachisi. U maydonni o‘qish, raqib hujumlarini uzib qo‘yish va to‘pni jamoadoshlariga xavfsiz yetkazib berishda juda intizomli harakat qiladi. Ko‘pchilik uni o‘yin uslubi va taktik savodxonligi uchun Serxio Busketsning munosib davomchisi sifatida ko‘rmoqda. Casadó jamoaning o‘rta chizig‘ida barqarorlikni ta’minlovchi va o‘yin strukturasini ushlab turuvchi muhim bo‘g‘indir."
  },

  // --- DEFENDERS ---
  {
    id: 12,
    name: "Ronald Araújo",
    country: "Uruguay",
    role: "Centre-back",
    market_value: "€70m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJNmeqBn0maysOujcsy9IpOPn9qOBRAJgSAA&s",
    description: "Ronald Araújo — 1999-yilda Urugvayda tug‘ilgan, haqiqiy himoya devori. Uning ulkan jismoniy kuchi, yuqori tezligi va havodagi kurashlardagi mutlaq ustunligi uni dunyoning eng yaxshi markaziy himoyachilaridan biriga aylantirgan. Araújo maydonda haqiqiy yetakchi va sardorlik qobiliyatiga ega futbolchi bo‘lib, u doimo jamoadoshlarini ruhlantirib turadi. Birga-bir vaziyatlarda uni aldab o‘tish deyarli imkonsiz, uning fidoyiligi esa Barselona himoyasining poydevoridir."
  },
  {
    id: 13,
    name: "Jules Koundé",
    country: "France",
    role: "Right-back / Centre-back",
    market_value: "€45m",
    image: "https://www.blaugranagram.com/wp-content/uploads/2023/12/GAfPqlbXwAAdoL3-1.jpg",
    description: "Jules Koundé — 1998-yilda Fransiyada tug‘ilgan. U taktik jihatdan juda aqlli himoyachi bo‘lib, markazda ham, o‘ng qanotda ham birdek professional darajada o‘ynaydi. Koundé to‘p bilan hujumga qo‘shilishni yaxshi ko‘radi va uning aniq uzatmalari jamoa hujumlarining boshlanishiga xizmat qiladi. Himoyada esa u o‘zining tezligi va pozitsiyani to‘g‘ri tanlashi bilan ajralib turadi. U nafaqat maydondagi o‘yini, balki o‘ziga xos kiyinish uslubi va shaxsiyati bilan ham jamoaning yorqin vakili hisoblanadi."
  },
  {
    id: 14,
    name: "Pau Cubarsí",
    country: "Spain",
    role: "Centre-back",
    market_value: "€40m",
    image: "https://media.gettyimages.com/id/2129941549/photo/barcelona-spain-pau-cubarsi-of-fc-barcelona-runs-with-the-ball-during-the-laliga-ea-sports.jpg?s=612x612&w=gi&k=20&c=ijIIYYiTO5NQAoJ26BifyBselEyyFVfIxKArbKVtN70=",
    description: "Pau Cubarsí — 2007-yilda tug‘ilgan, futbol olamini o‘zining hayratlanarli xotirjamligi bilan lol qoldirayotgan yosh himoyachi. Uning markaziy himoyadan turib beradigan uzun va aniq paslari jamoaning hujumkor o‘yinida hal qiluvchi rol o‘ynaydi. Cubarsí raqib hujumchilarini to‘xtatishda jismoniy kuchdan ko‘ra ko‘proq aqlni ishlatadi, bu esa uni zamonaviy 'toza' himoyachilar qatoriga qo‘shadi. U yosh bo‘lishiga qaramay, klubning asosiy himoya chizig‘ida o‘rnini bemalol egalladi."
  },
  {
    id: 15,
    name: "Alejandro Balde",
    country: "Spain",
    role: "Left-back",
    market_value: "€40m",
    image: "https://i.pinimg.com/736x/17/85/4a/17854a771faeedb5de1abd7f92c47473.jpg",
    description: "Alejandro Balde — 2003-yilda Barselonada tug‘ilgan, portlovchi tezlik egasi bo‘lgan chap qanot himoyachisi. Uning hujumkorlik xususiyatlari jamoaning chap qanotini juda xavfli qiladi, u raqib himoyasini tezlikda yorib o‘tib, aniq uzatmalar yetkazib berishda mohir. Balde zamonaviy futbol talablariga to‘liq javob beradigan, ham himoyada ham hujumda faol harakat qiladigan universal qanot himoyachisidir. Uning tezkor reaksiyasi va chidamliligi o‘yin oxirigacha yuqori tempda harakat qilish imkonini beradi."
  },

  // --- GOALKEEPERS ---
  {
    id: 18,
    name: "Marc-André ter Stegen",
    country: "Germany",
    role: "Goalkeeper",
    market_value: "€20m",
    image: "https://statics.foxsports.com/www.foxsports.com/content/uploads/2023/12/Ter-Stegen-vertical.jpg",
    description: "Marc-André ter Stegen — 1992-yilda Germaniyada tug‘ilgan, jamoaning asosiy darvozaboni va sardori. U jahon futbolidagi eng yaxshi 'sweeper-keeper'lardan biri bo‘lib, oyog‘i bilan o‘ynashda yarim himoyachilardan qolishmaydi. Ter Stegenning ajoyib reflekslari va birga-bir vaziyatlardagi mahorati ko‘p bor Barselonani muqarrar gollardan qutqarib qolgan. U jamoada barqarorlik va intizom ramzi bo‘lib, darvozadan turib butun himoya chizig‘ini boshqarib boradi."
  },
  {
    id: 20,
    name: "Wojciech Szczęsny",
    country: "Poland",
    role: "Goalkeeper",
    market_value: "€4m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHMVFdsVH8zC4qFkj6gZefxrPveQ8sG-jrQw&s",
    description: "Wojciech Szczęsny — 1990-yilda Polshada tug‘ilgan, katta tajribaga ega darvozabon. U faoliyatini yakunlaganini e’lon qilgan bo‘lsa-da, Barselonadagi favqulodda vaziyat sababli jamoaga yordam berish uchun katta futbolga qaytdi. Szczęsny o‘zining sovuqqonligi, yuqori darajadagi tajribasi va penaltilarni qaytarishdagi mahorati bilan jamoaga ishonch bag‘ishlaydi. Uning kelishi klub darvozasi daxlsizligini ta’minlashda muhim qadam bo‘ldi."
  }
];
let manUnited = [
  // --- ATTACKERS ---
  {
    id: 1,
    name: "Benjamin Sesko",
    country: "Slovenia",
    role: "Centre-Forward",
    market_value: "€70m",
    image: "https://pbs.twimg.com/media/G2bLf0fW8AESSm_.jpg",
    description: "Benjamin Sesko — 2003-yilda Sloveniyada tug‘ilgan va kelajakning eng istiqbolli markaziy hujumchilaridan biri sifatida tanilgan. Uning bo‘yi baland bo‘lishiga qaramay, juda chaqqon va tezkor harakatlana oladi, bu esa uni raqiblar uchun o‘ngaysiz to‘purar qiladi. Sesko jarima maydoni ichida to‘g‘ri pozitsiya tanlash, bosim ostida sovuqqon qaror qabul qilish va chap hamda o‘ng oyog‘i bilan aniq zarba berish qobiliyatiga ega. U pressingda juda faol bo‘lib, raqib himoyasi xatolaridan tez foydalanadi. Yosh bo‘lishiga qaramay, jismoniy kurashlarda kuchli va havodagi duel-larda ustun. Tezlik + kuch + aniq yakunlash kombinatsiyasi uni zamonaviy hujumchi sifatida juda qimmat qilmoqda. Manchester United uni jamoaning uzoq muddatli asosiy gol mashinasi sifatida ko‘rmoqda. **Transfermarkt qiymati: €70m.**"
  },
  {
    id: 2,
    name: "Bryan Mbeumo",
    country: "Cameroon",
    role: "Right Winger",
    market_value: "€70m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUsD7wRDj85LgWGOZkIKVo2sWbfIyQ96biIg&s",
    description: "Bryan Mbeumo — 1999-yilda Kamerunda tug‘ilgan va zamonaviy o‘ng qanot wingersining yorqin namunasidir. U yuqori tezlik, eksploziv start va jamoa hujumini keskinlashtiruvchi driblingi bilan tanilgan. Mbeumo qarshi hujumlarda juda xavfli: bo‘sh zonalarni topish, to‘pni oldinga olib chiqish va yakuniy zarbani o‘ta sovuqqonlik bilan amalga oshirish unga xos fazilatlardir. U chap oyog‘i bilan ichkariga burilib zarba berishda ham ustunlikka ega. Pressingda faol, himoyaga qaytishda intizomli va taktik ko‘rsatmalarga sodiq. Uning universal o‘yin uslubi jamoaga hujumda kenglik yaratish imkonini beradi. Manchester United unga qanotdan doimiy tahdid yaratadigan asosiy motor sifatida qaramoqda. **Transfermarkt qiymati: €70m.**"
  },
  {
    id: 3,
    name: "Matheus Cunha",
    country: "Brazil",
    role: "Second Striker / Forward",
    market_value: "€70m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSX9GJZPlzDUzkayg5JdaA5WXZdA2qTJtIMQ&s",
    description: "Matheus Cunha — 1999-yilda Braziliyada tug‘ilgan va ko‘p vazifali hujumchi sifatida tanilgan. U pressingda yuqori energiyaga ega bo‘lib, raqib himoyachilarini doim bosim ostida ushlab turadi. Cunha to‘p bilan ishlashda ijodkor, tor zonalarda keskin fintlar va tezkor burilishlar qilishi bilan mashhur. U sheriklariga gol vaziyatlari yaratishda ko‘p yordam beradi, chunki to‘pni mohirona ushlab turadi va to‘g‘ri vaqtida uzatma bera oladi. Raqib jarima maydoniga tez kirib borish, kichik fazalarda o‘yin o‘qish va qarshi hujumlarni boshlashda juda samarali. O‘zi ham gol ura oladi, ham jamoaning hujum strukturasini bog‘lab turuvchi “connector” rolini bajara oladi. Manchester United unga ko‘p pozitsiyali, pressingga asoslangan hujum uchun muhim bo‘g‘in sifatida ishmoqda. **Transfermarkt qiymati: €70m.**"
  },
  {
    id: 4,
    name: "Amad Diallo",
    country: "Cote d'Ivoire",
    role: "Right Winger",
    market_value: "€40m",
    image: "https://preview.redd.it/amad-diallo-24-25-season-stats-quietly-becoming-one-of-our-v0-i502k3l9kqmf1.jpg?width=1080&crop=smart&auto=webp&s=9571acefc1c09563764b87fa6e736502d6245388",
    description: "Amad Diallo — 2002-yilda Kot-d’Ivuarda tug‘ilgan va yuqori texnikaga ega bo‘lgan yosh yulduz sifatida tanilgan. Uning to‘p bilan harakati juda yumshoq, qisqa masofalarda dribling tezligi ise himoyachilar uchun jiddiy muammo tug‘diradi. Amad chap oyog‘i bilan ichkariga kirib xavfli zarbalar berish, uzun burchakni nishonga olish va tor pozitsiyalarda noqulay burilishlar qilish qobiliyatiga ega. U kreativ futbolchi sifatida noan’anaviy yechim topishga moyil, bu esa jamoaga qo‘shimcha ijodkorlik olib kiradi. Pressingda ham faol bo‘lib, raqibning qurilish bosqichida xatolarni majburiy qiladi. Yosh bo‘lishiga qaramay, qaror qabul qilish darajasi yuqori va o‘yinni o‘qiy olishi uning asosiy ustunliklaridan biri. Manchester United uni katta salohiyatga ega bo‘lgan global yulduz sifatida ko‘rmoqda. **Transfermarkt qiymati: €40m.**"
  },
  {
    id: 5,
    name: "Joshua Zirkzee",
    country: "Netherlands",
    role: "Centre-Forward",
    market_value: "€28m",
    image: "https://media.gettyimages.com/id/2187703764/photo/manchester-united-fc-v-everton-fc-premier-league.jpg?s=612x612&w=gi&k=20&c=9WiFon-abi9OhFhecuwcfEQ5AuT2wkmgWbzwRfJ24u0=",
    description: "Joshua Zirkzee — 2001-yilda Niderlandiyada tug‘ilgan va noan’anaviy, kreativ markaziy hujumchi sifatida ajralib turadi. U klassik to‘purar emas — uning o‘yini kombinatsion futbolga asoslangan bo‘lib, sheriklar bilan devor paslari, texnik birinchi teginish va chuqurga tushib o‘ynash orqali jamoaning hujum ritmini boshqaradi. Zirkzee baland bo‘yli bo‘lsada, driblingda juda yengil, to‘pni yo‘qotmaslik bo‘yicha mahorati yuqori. Havodagi duel-larda barqaror, oyoq ishlarida esa juda nozik texnikaga ega. U jarima maydoni atrofida kreativ yechim topa oladi, masalan, to‘satdan pas, oraliq zonalarga kirish yoki noaniq burilishlar bilan himoyani chalkashtiradi. Manchester United uni kombinatsion o‘yin qurilishida markaziy figura sifatida ko‘rmoqda. **Transfermarkt qiymati: €28m.**"
  },

  // --- MIDFIELDERS ---
  {
    id: 6,
    name: "Bruno Fernandes",
    country: "Portugal",
    role: "Attacking Midfielder",
    market_value: "€45m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5maBc6-I0moVZZyiFatXd_ULIHLXN67BXbQ&s",
    description: "Bruno Fernandes — 1994-yilda Portugaliyada tug‘ilgan va Manchester Unitedning yuragi sifatida tanilgan. U o‘yin ritmini boshqarish, oxirgi pasni berish va maydonning istalgan nuqtasidan xavfli zarba yo‘llash qobiliyati bilan mashhur. Fernandesning ish hajmi nihoyatda katta — u butun o‘yin davomida pressing, kurash va hujumlarni uyushtirishga energiya sarflaydi. Sardor sifatida maydonda ham, kiyimxona ichida ham jamoani ruhlantira oladi. Uning o‘yin intellekti yuqori bo‘lib, to‘pni qabul qilishdan oldin vaziyatni o‘qib olishi ko‘plab hujumlarning asosiga aylanadi. Penaltilar va standart holatlardagi mahorati alohida kuchlidir. Fernandes o‘ziga katta mas’uliyat olishdan qo‘rqmaydi va muhim daqiqalarda sahnaga chiqadigan o‘yinchi hisoblanadi. **Transfermarkt qiymati: €45m.**"
  },
  {
    id: 7,
    name: "Kobbie Mainoo",
    country: "England",
    role: "Central Midfielder",
    market_value: "€45m",
    image: "https://media.gettyimages.com/id/2154968295/photo/manchester-city-v-manchester-united-emirates-fa-cup-final.jpg?s=1024x1024&w=gi&k=20&c=bPQYU_ofZDLmuGYD2jo1pMBjGlEv9frbzKDhEaY-PmQ=",
    description: "Kobbie Mainoo — 2005-yilda Angliyada tug‘ilgan va Manchester United akademiyasining eng yorqin bitiruvchilaridan biri. U yosh bo‘lishiga qaramay, yarim himoyada katta ishonch va xotirjamlik bilan o‘ynaydi. Mainoo bosim ostida to‘pni yo‘qotmaydi, har bir uzatmani o‘ylab beradi va o‘yin ritmini boshqarish salohiyatiga ega. Uning pressga chidamliligi yuqori bo‘lib, orqadan bosim qilayotgan himoyachilarni osongina aldab o‘tadi. Ko‘p holatlarda o‘yin qurg‘uchi va himoya bilan hujum o‘rtasidagi asosiy bog‘lovchi rolini bajaradi. Jismoniy jihatdan ham kuchli, to‘pni tortib olish va yakkama-yakka kurashlarda ham samarali qatnashadi. Uning vaziyatni tez o‘qish qobiliyati murabbiylar tomonidan juda qadrlanadi. Kelajakda Manchester Unitedning asosiy o‘yin yaratuvchisi bo‘lishi kutilmoqda. **Transfermarkt qiymati: €45m.**"
  },
  {
    id: 8,
    name: "Manuel Ugarte",
    country: "Uruguay",
    role: "Defensive Midfielder",
    market_value: "€35m",
    image: "https://pbs.twimg.com/media/Ge3DhybXkAAt-OZ.jpg",
    description: "Manuel Ugarte — 2001-yilda Urugvayda tug‘ilgan va tayanch yarim himoyachilar orasida o‘zining agressiv, energiyaga boy o‘yin uslubi bilan ajralib turadi. Ugarte raqibdan to‘pni qaytarib olishda juda faol, pressingni to‘g‘ri boshqaradi va jamoaning himoyaviy muvozanatini ushlab turadi. Maydonni keng qamrab olishi, har bir bo‘sh zonani tez yopib qo‘yishi uning eng katta qurolidir. To‘p bilan ham ishonchli — xavfsiz uzatmalar, qisqa paslar va hujum boshlovchi to‘g‘ri yechimlar berishga moyil. Ugarte raqibning asosiy playmakerini o‘chirib qo‘yishga qodir bo‘lgan “destroyer” tipdagi futbolchi. Jismonan kuchli bo‘lishi unga ko‘plab yakkama-yakka duel-larda ustunlik beradi. Manchester United uni himoya va yarim himoya o‘rtasidagi barqarorlikning markaziy o‘chog‘i sifatida ko‘rmoqda. **Transfermarkt qiymati: €35m.**"
  },
  {
    id: 9,
    name: "Mason Mount",
    country: "England",
    role: "Attacking Midfielder",
    market_value: "€28m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr7zXgvn9i32Hq8kvziisGgJzwb0g5h6-OJw&s",
    description: "Mason Mount — 1999-yilda Angliyada tug‘ilgan va yuqori intizomga ega, pressingni sevuvchi yarim himoyachi sifatida tanilgan. U o‘yin ritmini tezlashtirish, to‘pni oldinga tashish va bo‘sh zonalarga yugurib kirish bilan himoyachilar uchun katta bosim yaratadi. Mount kombinatsion futbolni yaxshi tushunadi va bir teginishda tez uzatma berishda juda foydali. U kichik fazalarda o‘yin o‘qiy oladi, ichkariga keskin kirib borish yoki uzoqdan zarba berish orqali hujumga rang kiritadi. Himoyaviy jihatdan ham faol — bosim ostida raqibdan to‘p tortib olishi va pressing triggerlarini ishga tushirishda murabbiylar uchun juda muhim. U intizom, harakat va o‘yin tushunish jihatidan mukammal professional. Formaga kirsa, jamoaning eng ko‘p yuguradigan va eng ko‘p pressing qiladigan futbolchilaridan biriga aylanadi. **Transfermarkt qiymati: €28m.**"
  },
  {
    id: 10,
    name: "Casemiro",
    country: "Brazil",
    role: "Defensive Midfielder",
    market_value: "€10m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg8AI_YtRcCXyI-LLOZMrEHXip4xpZWywOzQ&s",
    description: "Casemiro — 1992-yilda Braziliyada tug‘ilgan va o‘z avlodining eng kuchli tayanch yarim himoyachilaridan biri sifatida tarixga kirgan. U Real Madridda yillab o‘yin taqdirini belgilagan 3–5 finalda ishtirok etgan va katta tajribaga ega. Casemiro raqib hujumlarini o‘qish, pozitsiyani to‘g‘ri tanlash va xavfli zonalarni darhol yopib qo‘yish bo‘yicha ustadir. Jismonan kuchli, to‘p uchun kurashda hech qachon taslim bo‘lmaydi. Hujumga ham hissa qo‘shadi — uzoqdan kuchli zarbalari va jarima maydoni ichida to‘g‘ri joylashuvi bilan. Jamoa sardorlari orasida bo‘lib, yosh futbolchilarga namuna hisoblanadi. Uning liderligi va o‘yin intellekti Manchester United uchun bebaho. **Transfermarkt qiymati: €10m.**"
  },

  // --- DEFENDERS ---
  {
    id: 11,
    name: "Leny Yoro",
    country: "France",
    role: "Centre-Back",
    market_value: "€55m",
    image: "https://media.gettyimages.com/id/2162800058/photo/manchester-united-fc-v-glasgow-rangers.jpg?s=612x612&w=gi&k=20&c=JI6-bbvthc4cdnWtEFXHdV_91E2D9Q46yyM1_SkdB24=",
    description: "Leny Yoro — 2005-yilda Fransiyada tug‘ilgan va hozirgi futbol olamidagi eng iqtidorli yosh markaziy himoyachilardan biri sifatida baholanmoqda. U yoshiga nisbatan juda sovuqqon, bosim ostida to‘pni yo‘qotmaydi va o‘yinni orqadan boshlashda mohir. Yoro tezkor, jismonan kuchli va havodagi duel-larda doimo ustunlikka ega. Uning pozitsion o‘yinini murabbiylar baland baholaydi — to‘g‘ri joylashish, hujumlarni o‘qish va xavfli paslarni oldindan sezish qobiliyati bor. Yoro zamonaviy himoyachilarga xos tarzda to‘p bilan ishonchli harakat qiladi, qisqa va aniq uzatmalar bilan jamoaning qurilish bosqichiga yordam beradi. Uning sokin xarakteri ham murabbiylar uchun katta plius. Manchester United uni klub himoyasining kelajagi sifatida ko‘rmoqda. **Transfermarkt qiymati: €55m.**"
  },
  {
    id: 12,
    name: "Matthijs de Ligt",
    country: "Netherlands",
    role: "Centre-Back",
    market_value: "€38m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPhweM_GbhYNiODHjRhdCCXepeWIgKrs7kQQ&s",
    description: "Matthijs de Ligt — 1999-yilda Niderlandiyada tug‘ilgan va yoshligidan boshlab yevropaning eng istiqbolli himoyachilaridan biri sifatida tanilgan. De Ligt jismonan juda kuchli, havodagi kurashlarda deyarli mag‘lubiyat ko‘rmaydi va qarshi hujumlarni to‘xtatishda juda ishonchli. U o‘yin intellekti yuqori bo‘lgan himoyachi — to‘g‘ri vaqtida sakrash, blok qo‘yish, pressingni to‘g‘ri boshlash va zonani yopish kabi jihatlarda tajribasi katta. To‘p bilan ham ishonchli: qisqa paslar, diagonal uzatmalar va hujumni boshlashda muhim rol o‘ynaydi. De Ligtning yetakchilik fazilatlari va maydondagi qattiq xarakteri Manchester United himoyasiga barqarorlik qo‘shadi. **Transfermarkt qiymati: €38m.**"
  },
  {
    id: 13,
    name: "Lisandro Martinez",
    country: "Argentina",
    role: "Centre-Back",
    market_value: "€35m",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/ad/Lisandro_Mart%C3%ADnez_Manchester_United_v_Brighton_%26_Hove_Albion%2C_7_August_2022_%2805%29_%28cropped%29.jpg",
    description: "Lisandro Martinez — 1998-yilda Argentinada tug‘ilgan va ‘The Butcher’ taxallusi bilan mashhur. Uning agressivligi, kurashuvchanligi va o‘yin davomida hech qachon ortga chekinmasligi jamoa ruhiga katta ta’sir qiladi. Bo‘yi past bo‘lsa-da, havodagi duel-larda vaqtni to‘g‘ri tanlashi va sakrash texnikasi orqali ko‘p raqibni yengadi. Martinez chap oyoqli himoyachi bo‘lgani uchun jamoaning o‘yinni orqadan boshlashiga katta qulaylik yaratadi. U qisqa zonalarda tez qaror qabul qiladi, himoyadan hujumga o'tishda ishonchli paslar beradi. Raqib hujumchilariga qarshi juda qattiq o‘ynaydi va jismoniy duel-lardan qo‘rqmaydi. Jamoaga ruhiy energiya olib kiradigan himoyachi sifatida qadrlanadi. **Transfermarkt qiymati: €35m.**"
  },
  {
    id: 14,
    name: "Diogo Dalot",
    country: "Portugal",
    role: "Right-Back",
    market_value: "€28m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTND9wl6pi77YaGFfDtjPGUomVZB70l4pjhg&s",
    description: "Diogo Dalot — 1999-yilda Portugaliyada tug‘ilgan va zamonaviy o‘ng qanot himoyachilarining yorqin vakillaridan biri. U hujumga faol qo‘shiladi, aniq krosslar beradi va tezkor kontratakalarni boshlashda muhim rol o‘ynaydi. Dalotning jismoniy tayyorgarligi yuqori — 90 daqiqa davomida charchamasdan yuqoriga-pastga yuguradi. Himoyada ham ishonchli: 1x1 vaziyatlarda to‘g‘ri burchak tanlashi va vaqtida pressing qo‘llashi bilan ajralib turadi. To‘p nazoratida o‘zini yaxshi his qiladi, murabbiylar talab qilgan kombinatsion o‘yinlarda ham faol. Dalot taktik jihatdan ko‘p qirrali bo‘lib, qanotda bir nechta uslubda o‘ynay oladi. **Transfermarkt qiymati: €28m.**"
  },
  {
    id: 15,
    name: "Noussair Mazraoui",
    country: "Morocco",
    role: "Right-Back",
    market_value: "€25m",
    image: "https://c8.alamy.com/comp/2XTYC1T/manchester-uniteds-noussair-mazraoui-during-the-premier-league-match-at-old-trafford-manchester-picture-date-friday-august-16-2024-2XTYC1T.jpg",
    description: "Noussair Mazraoui — 1997-yilda Marokashda tug‘ilgan va texnik mahorati yuqori bo‘lgan o‘ng qanot himoyachisi. U to‘p bilan erkin harakatlanadi, tor zonalarda ham dribling qila oladi va hujumga intilishi bilan farq qiladi. Mazraoui kombinatsion futbolni juda yaxshi tushunadi, ichkariga kirib o‘ynash, markazga o‘tish va raqib pressingini yorib o‘tish kabi vazifalarni bajara oladi. Himoyada ham intizomli — burchakni to‘g‘ri tanlaydi va vaqtida to‘pga sakraydi. U o‘yin davomida juda ko‘p yuguradi va jamoaga kenglik yaratishga yordam beradi. Takroriy hujumlarda xavfli bo‘lgan futbolchi sifatida baholanadi. **Transfermarkt qiymati: €25m.**"
  },
  {
    id: 16,
    name: "Patrick Dorgu",
    country: "Denmark",
    role: "Left-Back",
    market_value: "€25m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpwGStz7x6baZ-T4D1G9nhEsMurYcWgmXJNg&s",
    description: "Patrick Dorgu — 2004-yilda Daniyada tug‘ilgan va juda tez o‘sib kelayotgan chap qanot himoyachisi. U juda chaqqon, bo‘sh zonalarda faol yuguradi va hujumga doim qo‘shilib turadi. Dorguning to‘pni olib o‘tish texnikasi juda yaxshi bo‘lib, 1x1 vaziyatlarda raqibni oson aldab o‘tadi. Yosh bo‘lishiga qaramay, o‘yin intizomi kuchli va murabbiy ko‘rsatmalarini aniq bajaradi. U kombinatsion paslar, keskin krosslar va xavfli uzatmalar berishda mahoratga ega. Himoyada ham faol — tezlik bilan orqaga qaytadi va qarshi hujumlarni to‘xtatishda yordam beradi. Manchester United uni chap qanotning kelajakdagi asosiy o‘yinchisi sifatida ko‘rmoqda. **Transfermarkt qiymati: €25m.**"
  },
  {
    id: 17,
    name: "Luke Shaw",
    country: "England",
    role: "Left-Back",
    market_value: "€12m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScwK3xTQlxWPjjH8mNM9DFBhxzi9JUk2C0Bg&s",
    description: "Luke Shaw — 1995-yilda Angliyada tug‘ilgan va uzoq yillar davomida Manchester Unitedning asosiy chap qanot himoyachisi bo‘lib kelmoqda. U jismonan kuchli, tezkor va himoyada ham, hujumda ham yuqori saviyaga ega. Shawning krosslari aniq, jarima maydoniga to‘g‘ri yetkaziladigan uzatmalari hujumchilar uchun qulay imkoniyat yaratadi. To‘p bilan harakatlanishda ishonchli, o‘yin qurilishida faol qatnashadi va markazga kirib ham o‘ynay oladi. U himoyada to‘g‘ri pozitsiya tanlaydi va zor raqiblarga qarshi ham bardosh bera oladi. Tajribasi va xotirjamligi jamoa uchun juda qadrli. **Transfermarkt qiymati: €12m.**"
  },

  // --- GOALKEEPERS ---
  {
    id: 18,
    name: "Senne Lammens",
    country: "Belgium",
    role: "Goalkeeper",
    market_value: "€20m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkN5O-sxIPyBialVC5eaFrrWU6EsY0S40lUg&s",
    description: "Senne Lammens — 2002-yilda Belgiyada tug‘ilgan va katta salohiyatga ega bo‘lgan yosh darvozabon. U uzun bo‘yli, qo‘l radiusi keng va havodagi to‘plarda juda ishonchli. Lammens reflekslari kuchli, yaqin masofadan berilgan zarbalarni qaytarishda tezkor reaktsiyaga ega. To‘p bilan o‘ynashni yaxshi biladi — qisqa paslar orqali o‘yinni boshlash va uzoqqa aniq uzatish bo‘yicha zamonaviy talablarni bajaradi. Murabbiylar uni kelajakda asosiy darvozabon bo‘lishi mumkin bo‘lgan istiqbolli futbolchi sifatida qadrlashmoqda. **Transfermarkt qiymati: €20m.**"
  },
  {
    id: 19,
    name: "Altay Bayindir",
    country: "Turkey",
    role: "Goalkeeper",
    market_value: "€8m",
    image: "https://c8.alamy.com/comp/2RW20C6/manchester-united-goalkeeper-altay-bayindir-warming-up-before-the-premier-league-match-at-old-trafford-manchester-picture-date-saturday-september-16-2023-2RW20C6.jpg",
    description: "Altay Bayindir — 1998-yilda Turkiyada tug‘ilgan va reflekslari kuchli, katta tajribaga ega bo‘lgan darvozabon. U penalti tepishlarda yaxshi natija ko‘rsatgan, o‘z vaqtida sakrash va zarbalarni bloklash qobiliyatiga ega. Altayning jismoniy ko‘rsatkichlari kuchli — baland bo‘yli, kuchli qo‘llarga ega va havodagi to‘plarni o‘z vaqtida egallay oladi. U o‘yin vaqtida jamoani boshqaradi, himoyachilar bilan faol aloqa qiladi va chiziqdagi ishonchliligi bilan tanilgan. **Transfermarkt qiymati: €8m.**"
  },
  {
    id: 20,
    name: "Tom Heaton",
    country: "England",
    role: "Goalkeeper",
    market_value: "€200k",
    image: "https://media.gettyimages.com/id/1596735651/photo/dublin-ireland-tom-heaton-of-manchester-united-in-action-during-the-pre-season-friendly-match.jpg?s=612x612&w=gi&k=20&c=XNXksZCs55ROrFTDmafJ6xgT4gImgA0pAx59p85iXu8=",
    description: "Tom Heaton — 1986-yilda Angliyada tug‘ilgan va katta tajribaga ega bo‘lgan professional darvozabon. U Manchester United akademiyasida ulg‘aygan va keyinchalik ko‘plab Premier League klublarida asosiy o‘yinchi bo‘lib xizmat qilgan. Heatonning o‘yin o‘qishi yuqori, zarbalarni qaytarishda to‘g‘ri pozitsiya tanlaydi va yosh darvozabonlarga murabbiy singari yordam beradi. U jismonan kuchli, havodagi to‘plarni yaxshi egallaydi va o‘yin davomida jamoaga xotirjamlik olib kiradi. **Transfermarkt qiymati: €200k.**"
  }
];

let manCity = [
  // --- ATTACKERS ---
  {
    id: 1,
    name: "Erling Haaland",
    country: "Norway",
    role: "Centre-Forward",
    market_value: "€200m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4xHtnIacygZhYxfWhpFvJKwovjXtkeScJfg&s",
    description: "Erling Haaland — zamonaviy futbolning eng kuchli markaziy hujumchilaridan biri bo‘lib, uning jismoniy kuchi, tezligi va to‘g‘ri joy tanlashi himoyachilar uchun doimiy xavf tug‘diradi. U jarima maydonidagi har bir bo‘shliqni maksimal samarali ishlatadi. Haaland o‘yin davomida raqibni bosim ostiga qo‘yib, himoyaning chalg‘ishiga sabab bo‘ladigan harakatlarni juda yaxshi bajaradi. U kechikkan pressingda ham faol bo‘lib, jamoaga yuqoridan bosimning muhim qismini beradi. Uning zarba kuchi va aniqligi deyarli barcha darvozabonlar uchun qiyinchilik tug‘diradi. Shuningdek, u jamoaning hujum strategiyasining markazida turadi va muhim o‘yinlarda natijani hal etadigan futbolchi sifatida tanilgan. Haaland jamoada motivatsiya manbai bo‘lib, yirik sahnadagi bosimni yaxshi ko‘taradi."
  },
  {
    id: 2,
    name: "Jeremy Doku",
    country: "Belgium",
    role: "Left Winger",
    market_value: "€65m",
    image: "https://media.gettyimages.com/id/2236250393/photo/manchester-city-v-ssc-napoli-uefa-champions-league-2025-26-league-phase-md1.jpg?s=612x612&w=gi&k=20&c=AmfRveLPRXpbpvmYCC20RWXanVFR-i8RAuOs9ewxYOs=",
    description: "Jeremy Doku — eksploziv tezlikka va yuqori texnikaga ega bo‘lgan qanot futbolchisi. U birga-bir vaziyatlarda deyarli to‘xtatib bo‘lmaydigan darajada chaqqon. Doku maydonning chap qanotida raqib himoyasini kengaytirib, ‘City’ning pozitsion o‘yinini kuchaytiradi. Uning to‘p bilan o‘tish harakatlari jamoaning ritmini oshiradi va ko‘plab gol imkoniyatlarini yaratadi. U nafaqat hujumda, balki orqaga qaytib pressinga ham faol hissa qo‘shadi. Tezkor qaror qabul qilishi unga yuqori tempdagi o‘yinlarda ustunlik beradi. Doku yosh bo‘lishiga qaramay, muhim o‘yinlarda o‘z o‘yinini ko‘tara oladi. Uning ijodkorligi Pep Guardiola tizimi uchun juda mos keladi."
  },
  {
    id: 3,
    name: "Bernardo Silva",
    country: "Portugal",
    role: "Attacking Midfielder / Winger",
    market_value: "€70m",
    image: "https://c8.alamy.com/comp/KX1T5F/manchester-uk-06th-jan-2018-bernardo-silva-of-manchester-city-celebrates-KX1T5F.jpg",
    description: "Bernardo Silva — jamoaning eng aqlli va universal futbolchilaridan biri. Uning press ostida to‘pni yo‘qotmaslik qobiliyati Manchester City o‘yinining markaziy tamoyillaridan biri hisoblanadi. U o‘yin ritmini boshqarish, bo‘sh zonalarni topish va nozik uzatmalar berish bo‘yicha juda yuqori darajada. Bernardo jismoniy jihatdan kichik bo‘lsa-da, kurashchanligi va chidamliligi uni jamoa uchun bebaho qiladi. U qanotda, markazda yoki chuqur yarim himoyada o‘ynab, Pepning taktik sxemalarini boyitadi. Uning pressingdagi faol ishtiroki jamoaning umumiy bosimini maksimal darajada ushlab turishga yordam beradi. Bernardo har doim muhim o‘yinlarda javobgarlikni o‘z zimmasiga oladi. Bu futbolchi yetakchilik va futbol IQ bo‘yicha jahon darajasida."
  },
  {
    id: 4,
    name: "Phil Foden",
    country: "England",
    role: "Attacking Midfielder / Winger",
    market_value: "€150m",
    image: "https://media.gettyimages.com/id/1359043363/photo/manchester-city-v-leeds-united-premier-league.jpg?s=612x612&w=gi&k=20&c=zdNAWyrUldV5wuePHznIJtq-GM9N6qevfcD886GIuP8=",
    description: "Phil Foden — City akademiyasining eng yirik iqtidorlaridan biri bo‘lib, hozirda jamoaning asosiy yulduzlaridan. U tor zonalarda ishlashda ajoyib bo‘lib, to‘pni o‘ziga yaqin tutgan holda raqiblarni aldab o‘tishda juda mahoratli. Foden pressing ostida hech qanday muammosiz o‘yin qurishda davom etishi mumkin. Uning chap oyog‘i texnik jihatdan mukammal bo‘lib, uzoqdan ham aniq zarba bera oladi. U pozitsion o‘yin davomida bo‘sh joylarni topishda juda kuchli futbol IQga ega. Foden o‘yinni tezlashtirish yoki sekinlashtirishni o‘zi belgilay oladigan darajada tajribaga ega bo‘lib qoldi. U jamoaning kelajagi sifatida ko‘rilmoqda va har mavsum o‘z o‘yinini yanada takomillashtirmoqda."
  },
  {
    id: 5,
    name: "Rayan Cherki",
    country: "France",
    role: "Attacking Midfielder",
    market_value: "€35m",
    image: "https://media.gettyimages.com/id/2221334049/photo/manchester-city-fc-v-wydad-ac-group-g-fifa-club-world-cup-2025.jpg?s=612x612&w=gi&k=20&c=YDaWUj-lP6AdIeQlO87aGWKxcEIM5qvjmNg_O0K9xnI=",
    description: "Rayan Cherki — Fransiyaning eng kreativ yosh futbolchilaridan biri bo‘lib, uning texnik arsenalida juda ko‘p noodatiy fintlar bor. U tor zonalarda ham to‘pni yo‘qotmasdan ijodkorlik bilan harakat qiladi. Cherki markaziy yarim himoyada yoki hujum ortida o‘ynab, jamoaning kombinatsion o‘yinini yanada boyitadi. Uning maydonni ko‘ra bilishi, nozik paslar berishi va keskin qarorlar qabul qilishi Manchester City kabi jamoa uchun juda mos. U yosh bo‘lsa-da, top-klublarda o‘ynay oladigan futbol IQga ega. Uning tezkor o‘yini va o‘ziga ishongani unga qarshi himoyachilarni qiynaydi. Cherki kelajakda jamoaning asosiy playmakerlaridan biriga aylanishi mumkin. U maydonning istalgan qismida xavf yaratadi."
  },
  {
    id: 6,
    name: "Tijjani Reijnders",
    country: "Netherlands",
    role: "Central Midfielder",
    market_value: "€45m",
    image: "https://media.gettyimages.com/id/2229852406/photo/wolverhampton-wanderers-v-manchester-city-premier-league.jpg?s=612x612&w=gi&k=20&c=YIe_lzHGI1Q8NHonZDjP6ZcMLYqyE8Hxb6Yw-TG36J4=",
    description: "Tijjani Reijnders — markazda balansi juda kuchli bo‘lgan futbolchi. U o‘yinni boshlash, orqa chiziqdan pas chiqarish va bosim ostida xotirjam o‘ynash bo‘yicha yuqori darajada. Reijndersning dribling qobiliyati ham jamoaga qo‘shimcha variantlar beradi. U ochiq zonalarda to‘p bilan tezlikni oshirib, hujumni o'tkirlashtira oladi. Uning pressingdagi intizomi jamoaning umumiy strukturasi uchun muhim. Reijnders juda ko‘p yuguradi va o‘yin davomida markazni to‘liq nazorat qila oladi. U aniq paslar, dinamik harakatlar va taktika tushunchasiga ega futbolchi. Manchester Cityning pozitsion o‘yiniga juda mos keladi."
  },
  {
    id: 7,
    name: "Savinho",
    country: "Brazil",
    role: "Right Winger",
    market_value: "€50m",
    image: "https://c8.alamy.com/comp/2XRJ743/manchester-city-savinho-26-during-the-manchester-city-fc-v-manchester-united-fc-fa-community-shield-final-match-at-wembley-stadium-london-england-united-kingdom-on-10-august-2024-credit-every-second-mediaalamy-live-news-2XRJ743.jpg",
    description: "Savinho — so‘nggi yillarda Braziliyadan chiqqan eng portlovchi qanot futbolchilaridan biri. Uning tezligi, driblingi va qarshi hujumlarda bo‘sh joylarni ajoyib topishi uni xavfli qiladi. Savinho birga-bir vaziyatlarda himoyachilarni oson ortda qoldiradi. U yosh bo‘lsa-da, qaror qabul qilish sifati yuqori. Hujumda ijodkorlik ko‘rsatib, o‘ng qanotdan chuqurlikka kirib borish harakatlari bilan mashhur. Jamoaviy o‘yinda ham yaxshi ishlaydi va kombinatsion epizodlarda to‘g‘ri joy egallaydi. Savinho Cityning yuqori pressing tizimiga to‘liq mos keladi. Uning kelajagi juda yorqin."
  },
  {
    id: 8,
    name: "Omar Marmoush",
    country: "Egypt",
    role: "Forward / Winger",
    market_value: "€40m",
    image: "https://c8.alamy.com/comp/2SBFD2N/london-uk-2nd-feb-2025-omar-marmoush-of-manchester-city-during-the-premier-league-match-at-the-emirates-stadium-london-picture-credit-should-read-david-kleinsportimage-credit-sportimage-ltdalamy-live-news-2SBFD2N.jpg",
    description: "Omar Marmoush — jismoniy kuchi, tezligi va mehnatkashligi bilan ajralib turadigan futbolchi. U qanotda ham, hujum markazida ham o‘ynay oladi. Marmoush raqib himoyasiga bosim berishda juda faol bo‘lib, Cityning pressing tizimiga juda mos. Uning to‘p bilan yurishlari hujumga chuqurlik olib kiradi. Marmoush o‘yin davomida juda ko‘p yugurib, jamoaga energiya beradi. U qarshi hujumlarda ham, pozitsion o‘yinda ham o‘ziga xos xavf yaratadi. Marmoushning tajribasi va moslashuvchanligi jamoaga katta foyda keltiradi."
  },
  {
    id: 9,
    name: "Nico Gonzalez",
    country: "Spain",
    role: "Central Midfielder",
    market_value: "€35m",
    image: "https://media.gettyimages.com/id/2245325713/photo/manchester-city-v-liverpool-premier-league.jpg?s=612x612&w=gi&k=20&c=aUGBIDIlJYpmal0l2-cG2nm2eB9_N1pr6gaT_20WuU8=",
    description: "Nico Gonzalez — texnikasi kuchli, aqlli markaziy yarim himoyachi. U to‘pni nazorat qilish, kombinatsion o‘yin va bosim ostida xotirjamlik bo‘yicha juda talantli. Nico o‘yinni orqa chiziqdan boshlashda tashabbus ko‘rsatib, jamoaning ritmini belgilaydi. Uning maydonni ko‘rishi yuqori bo‘lib, jamoaga chuqur playmaker sifatida katta yordam beradi. U pressingda ham intizomli va hujum bilan himoya o‘rtasida muvozanat yaratadi. Nico yosh bo‘lsa-da, taktika bo‘yicha yetuk futbolchi. Uning o‘sish salohiyati juda katta va City tizimiga moslashishi oson. Kelajakda asosiy futbolchiga aylanishi kutilmoqda."
  },

  // --- MIDFIELD / DEFENCE MIX ---
  {
    id: 10,
    name: "Josko Gvardiol",
    country: "Croatia",
    role: "Centre-Back / Left-Back",
    market_value: "€75m",
    image: "https://www.shutterstock.com/editorial/image-editorial/MaTdQ3x2O8DfMd58NzM3MTY=/josko-gvardiol-manchester-city-440nw-14055368dv.jpg",
    description: "Josko Gvardiol — jahon futbolining eng kuchli yosh himoyachilaridan biri. Uning jismoniy kuchi, to‘p bilan ishlash qobiliyati va tezligi uni universal himoyachiga aylantiradi. Gvardiol chap qanotdan quriladigan hujumlarda ham muhim rol o‘ynaydi. U pressingga qarshi o‘yinlarda to‘pni yo‘qotmasdan chiqib ketishi bilan mashhur. Havo duelida ham juda kuchli. Gvardiolning o‘yinni o‘qiy bilishi himoya chizig‘ida barqarorlik yaratadi. U doimo yuqori intensivlikda o‘ynay oladi. City tizimiga to‘liq mos keladigan, intellektual himoyachi."
  },
  {
    id: 11,
    name: "Abdukodir Khusanov",
    country: "Uzbekistan",
    role: "Centre-Back",
    market_value: "€15m",
    image: "https://storage.kun.uz/source/11/sphXCJan5QsTrslkJBxubxlbu80tzwpJ.jpg",
    description: "Abdukodir Khusanov — Osiyoning eng istiqbolli markaziy himoyachilaridan biri. Uning o‘yin o‘qish qobiliyati va to‘p bilan ishonchli harakatlari Pep Guardiola tizimi uchun juda muhim. Khusanov jismoniy kuch, bardoshlilik va sovuqqonlikni birlashtira oladi. U havo duelida ishonchli bo‘lib, to‘pni qabul qilgach xatarsiz tarzda hujumni boshlay oladi. Yosh bo‘lsa-da, himoya chizig‘idagi pozitsiya tanlashda katta tajriba ko‘rsatadi. U o‘yin davomida pressingga qarshi bosimni to‘g‘ri baholay oladi. Khusanovning futbol IQsi yuqori bo‘lib, Cityning kombinatsion o‘yiniga juda yaxshi moslashadi."
  },
  {
    id: 12,
    name: "Daniel O'Reilly",
    country: "England",
    role: "Right-Back / Centre-Back",
    market_value: "€5m",
    image: "https://media.gettyimages.com/id/1440784322/photo/manchester-city-v-sevilla-fc-group-g-uefa-youth-league.jpg?s=1024x1024&w=gi&k=20&c=e_yxI2IUf-rGStCgC119MnE26B8JZXRZcP2vyLbzHz8=",
    description: "Daniel O'Reilly — himoyada universal o‘yinchi bo‘lib, markazda ham, qanotda ham ishonchli o‘ynay oladi. U yuqori pressingga qarshi o‘yinlarda to‘pni xavfsiz ushlab turishi bilan ajralib turadi. O'Reilly kuchli jismoniy kurashchi bo‘lib, raqib qanot o‘yinchilariga qarshi faol kurashadi. Uning taktik intizomi City tizimi uchun juda muhim. U hujumga qo‘shilganda ham aniq paslar berib, kombinatsiyalarni davom ettira oladi. O'Reilly maydonni keng qamrab oladi va o‘yin davomida doimiy harakatda bo‘ladi."
  },
  {
    id: 13,
    name: "Matheus Nunes",
    country: "Portugal",
    role: "Box-to-Box Midfielder",
    market_value: "€50m",
    image: "https://media.gettyimages.com/id/2180592413/photo/manchester-england-matheus-nunes-of-manchester-city-celebrates-after-scoring-their-fifth-goal.jpg?s=612x612&w=gi&k=20&c=E6jLAECTEC__hF5BmNVTZc_aAUnSbNNN47f1oEKvXQw=",
    description: "Matheus Nunes — juda kuchli atletikaga ega bo‘lgan, ko‘p yuguradigan markaziy yarim himoyachi. U driblingda chiziqlarni yorib o‘tishda juda samarali. Matheus o‘yin intensivligini yuqori darajada ushlab turadi va har ikki yo‘nalishda ham jamoaga katta yordam beradi. Uning pressingga qarshi chidamliligi City tizimida muhim ahamiyatga ega. U maydonning katta qismini qamrab olib, himoyadan hujumgacha bo‘lgan fazoni birlashtira oladi. Matheus Nunes kuchli zarbalarga ega va uzoq masofadan xavf yaratadi. U mentallik jihatidan ham kuchli futbolchi."
  },

  // --- DEFENDERS ---
  {
    id: 14,
    name: "John Stones",
    country: "England",
    role: "Centre-Back / Hybrid Midfielder",
    market_value: "€38m",
    image: "https://c8.alamy.com/comp/2F5D47X/john-stones-5-of-manchester-city-in-action-during-the-game-2F5D47X.jpg",
    description: "John Stones — Pep Guardiolaga xos bo‘lgan 'inverted defender' rolini eng mukammal bajaradigan futbolchi. U himoyadan hujumga silliq o‘tishni ta'minlaydi. Stones to‘pni raqib pressingida ham yo‘qotmay, aniq paslar bilan o‘yin qurishni davom ettiradi. Uning texnikasi markaziy yarim himoyachiga xos darajada kuchli. Havo duelida ham ishonchli va pozitsion o‘yinda tajribali. Stones jamoaning taktik moslashuvchanligini oshiradi. Uning tajribasi yirik o‘yinlarda muhim omil hisoblanadi."
  },
  {
    id: 15,
    name: "Ruben Dias",
    country: "Portugal",
    role: "Centre-Back",
    market_value: "€80m",
    image: "https://media.gettyimages.com/id/2249336127/photo/manchester-city-v-leeds-united-premier-league.jpg?s=612x612&w=gi&k=20&c=Pu42aV1M6xjzVI_yjZTzQsSa2rdQTm6J0mU0_tvtzF4=",
    description: "Ruben Dias — Manchester City himoyasining sardori va tayanch toshi. U jismoniy kuch, tajriba va yetakchilik fazilatlarini birlashtiradi. Dias har doim to‘g‘ri joy tanlab, himoya chizig‘ini to‘g‘ri tashkil qiladi. Raqibning eng xavfli futbolchilarini zararsizlantirishda mahorat ko‘rsatadi. Uning o‘yin o‘qishi va qo‘mondon sifatidagi qobiliyati jamoa uchun juda zarur. Dias havo duelida ham ustun. U himoyadan aniq uzatmalar bilan hujumni boshlay oladi. Jamoada eng intizomli futbolchilardan biri."
  },
  {
    id: 16,
    name: "Rodri",
    country: "Spain",
    role: "Defensive Midfielder",
    market_value: "€130m",
    image: "https://media.gettyimages.com/id/2152963879/pt/foto/london-england-rodri-of-manchester-city-celebrates-victory-after-the-premier-league-match.jpg?s=612x612&w=gi&k=20&c=2LGYMVelgt0gSBdirnPpo2p83j9RhzkKJ-q-FLWCUGY=",
    description: "Rodri — dunyoning eng kuchli tayanch yarim himoyachisi sifatida keng e'tirof etilgan. U o‘yin ritmini boshqaradi, bosim ostida xotirjam o‘ynaydi va to‘pni yo‘qotmaslik bo‘yicha jahon darajasida. Rodri himoyadan to‘g‘ri chiqish, uzun paslar va o‘yin o‘qish borasida benazir. Uning jismoniy kuchi va pozitsion intellekti City tizimini ideal qiladi. Rodri yirik o‘yinlarda ham juda barqaror va sovuqqon. U hujumlarni boshlashda ham, himoyani mustahkamlashda ham hal qiluvchi rol o‘ynaydi. Jamoaning mental yetakchilaridan biri."
  },

  // --- GOALKEEPERS ---
  {
    id: 17,
    name: "Gianluigi Donnarumma",
    country: "Italy",
    role: "Goalkeeper",
    market_value: "€40m",
    image: "https://c8.alamy.com/comp/3CRM6AD/manchester-city-goalkeeper-gianluigi-donnarumma-during-the-uefa-champions-league-league-phase-matchday-2-football-match-between-as-monaco-and-manchester-city-fc-on-1-october-2025-at-louis-ii-stadium-in-principality-of-monaco-3CRM6AD.jpg",
    description: "Gianluigi Donnarumma — jismonan juda kuchli va reflekslari yuqori bo‘lgan darvozabon. U penalti qaytarishda ham jahon darajasida. Donnarumma jarima maydonida hukmronlik qiladi va uzoq uzatmalarni ushlashda ishonchli. To‘pni oyog‘ida yaxshi ushlab o‘ynashi uni Pep tizimiga mos qiladi. U yosh bo‘lsa-da, tajribasi juda katta. Donnarumma yirik o‘yinlarda ham bosimdan qo‘rqmaydi. U Cityning orqa chizig‘iga ishonch bag‘ishlaydi."
  },
  {
    id: 18,
    name: "Stefan Ortega",
    country: "Germany",
    role: "Goalkeeper",
    market_value: "€9m",
    image: "https://media.gettyimages.com/id/2152970741/photo/london-england-stefan-ortega-of-manchester-city-reacts-during-the-premier-league-match.jpg?s=612x612&w=gi&k=20&c=8XFJVbouFzXTlFGmtwgM4-W8BCtjJrdaZrONY58XL2U=",
    description: "Stefan Ortega — kuchli o‘yinni o‘qish qobiliyatiga ega, juda ishonchli zaxira darvozabon. U oyog‘ida to‘p bilan o‘ynash bo‘yicha juda kuchli bo‘lib, Cityning orqa chizig‘idan hujum boshlash strategiyasiga mos. Ortega reflekslari bilan ko‘p qiyin to‘plarni qaytaradi. U ajoyib pozitsion o‘ynaydi va ortiqcha xatolarga yo‘l qo‘ymaydi. Jamoaga barqarorlik olib keladi va kerakli o‘yinlarda yuqori darajada o‘ynay oladi."
  },
  {
    id: 19,
    name: "James Trafford",
    country: "England",
    role: "Goalkeeper",
    market_value: "€18m",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS50N09XlrLZE6QMpKLyoufp35cC7IyBbYKNQ&s",
    description: "James Trafford — juda istiqbolli yosh ingliz darvozaboni. U reflekslari, sakrovchanligi va penaltini qaytarish mahorati bilan ajralib turadi. Trafford oyog‘ida to‘p bilan o‘ynashda ham malakali. Uning mentaliteti kuchli bo‘lib, bosim ostida xotirjam o‘ynay oladi. Trafford jamoaning kelajak loyihasida muhim o‘rin tutadi. U yosh bo‘lsa-da, professional darajada juda pishiq. City unga uzoq muddatli investitsiya sifatida qaramoqda."
  }
];