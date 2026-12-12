/* ==========================================================================
   AVERO INVITE PROJECT — event configuration
   Edit ONLY this file to create an invitation for another restaurant/event.
   index.html, styles.css and app.js do not need to be touched.
   Text fields written as {hy, ru, en} are shown in the guest's language.
   Strings in "i18n" marked HTML (iceTitle, heroTitle) may contain <br> and <em>;
   keep them trusted — never paste guest-supplied text there.
   ========================================================================== */
window.AVERO_CONFIG = {

  // ---- Brand (header, ice intro, footer) ----
  brand: { name: "AVERO", subtitle: "INVITE PROJECT", footerCredit: true },

  // ---- Restaurant / venue. Empty fields are simply not shown. ----
  restaurant: {
    name: {
    "hy": "ՁՄԵՌԱՅԻՆ ՌԵՍՏՈՐԱՆ",
    "ru": "ЗИМНИЙ РЕСТОРАН",
    "en": "WINTER RESTAURANT"
},
    address: { hy: "", ru: "", en: "" },       // e.g. { hy:"...", ru:"ул. Абовяна 1", en:"1 Abovyan St" }
    mapUrl: "",                                 // https://maps.google.com/...
    phone: "",                                  // +374 00 000000
    email: "",
    instagram: "",                              // https://instagram.com/...
    website: ""
  },

  // ---- Event date & time ----
  // start: ISO-8601 WITH the venue's UTC offset. timeZone: IANA name used to format the date/time chip.
  // countdownTo: moment the countdown runs to (midnight for New Year). Omit to count down to "start".
  event: {
    start: "2026-12-31T20:00:00+04:00",
    countdownTo: "2027-01-01T00:00:00+04:00",
    timeZone: "Asia/Yerevan"
  },

  // ---- Languages (code must exist in "i18n") ----
  languages: {
    default: "hy",
    enabled: [ { code: "hy", label: "Հայերեն" }, { code: "ru", label: "Русский" }, { code: "en", label: "English" } ]
  },

  // ---- Visual theme ----
  theme: {
    colors: { ink: "#071725", deep: "#0b2233", blue: "#173d54", ice: "#dff5fc", mist: "#a9c9d8", gold: "#e8c98e", mint: "#9ddbc9" },
    browserBarColor: "#071725",
    serifFont: '"Noto Serif Armenian","Noto Serif",Georgia,serif',
    sansFont: 'Manrope,Arial,sans-serif',
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Noto+Serif+Armenian:wght@400;500;600;700&family=Noto+Serif:wght@400;500;600;700&display=swap",
    snow: true, snowFlakes: 76
  },

  // ---- Ice intro ----
  intro: { enabled: true, image: "ice-texture.jpg", revealThreshold: 0.5 },

  // ---- Music. Put the file next to index.html. Set src:"" to hide the button. ----
  music: { src: "music.mp3", autoStartAfterIntro: true, title: "" },

  // ---- Data storage. "local" = this device only (demo). A shared backend is a later stage. ----
  storage: { mode: "local", prefix: "avero_winter2026", maxWishes: 200, showDemoGuests: true },

  // ---- Tables: id, seats. demoGuests are fictional placeholders (turn off with storage.showDemoGuests). ----
  tables: [{"id":1,"seats":4},
    {"id":2,"seats":6},
    {"id":3,"seats":4},
    {"id":4,"seats":4},
    {"id":5,"seats":6},
    {"id":6,"seats":4},
    {"id":7,"seats":6},
    {"id":8,"seats":4},
    {"id":9,"seats":4},
    {"id":10,"seats":6},
    {"id":11,"seats":4},
    {"id":12,"seats":4}],
  demoGuests: [
    { table: 2, name: "Անի և ընկերներ", count: 4 }, { table: 5, name: "Արման", count: 2 },
    { table: 7, name: "Մարիամի խումբ", count: 5 }, { table: 10, name: "Դավիթ և ընկերներ", count: 3 }
  ],

  // ---- "Night experience" cards ----
  experience: [
  {
    "icon": "✧",
    "title": {
      "hy": "Ձմեռային մուտք",
      "ru": "Зимняя встреча",
      "en": "Winter welcome"
    },
    "text": {
      "hy": "Փայլող լույսեր, ձյունե դեկորներ և ջերմ ընդունելություն՝ հենց առաջին րոպեից։",
      "ru": "Сияющие огни, снежный декор и тёплый приём с первой минуты.",
      "en": "Glowing lights, snowy decorations and a warm welcome from the very first minute."
    }
  },
  {
    "icon": "♬",
    "title": {
      "hy": "Երաժշտական գիշեր",
      "ru": "Музыкальная ночь",
      "en": "A musical night"
    },
    "text": {
      "hy": "DJ, սիրված երգեր, պարեր և մեղմ երաժշտություն՝ զրույցների համար։",
      "ru": "DJ, любимые песни, танцы и спокойная музыка для общения.",
      "en": "A DJ, favourite songs, dancing and softer music for conversations."
    }
  },
  {
    "icon": "❋",
    "title": {
      "hy": "Համեղ տոնական սեղան",
      "ru": "Праздничный стол",
      "en": "Festive dinner"
    },
    "text": {
      "hy": "Տոնական ուտեստներ, աղանդեր, տաք ըմպելիքներ և գեղեցիկ մատուցում։",
      "ru": "Праздничные блюда, десерты, горячие напитки и красивая подача.",
      "en": "Holiday dishes, desserts, warm drinks and beautiful presentation."
    }
  },
  {
    "icon": "🎁",
    "title": {
      "hy": "Անակնկալներ",
      "ru": "Сюрпризы",
      "en": "Surprises"
    },
    "text": {
      "hy": "Գաղտնի նվերներ, խաղեր, լուսանկարներ և պահեր, որոնք կուզենաս կրկնել։",
      "ru": "Тайные подарки, игры, фотографии и моменты, которые захочется повторить.",
      "en": "Secret gifts, games, photos and moments you will want to relive."
    }
  }
],

  // ---- Evening program ----
  program: [
  {
    "time": "20:00",
    "title": {
      "hy": "Բարի գալուստ",
      "ru": "Добро пожаловать",
      "en": "Welcome"
    },
    "text": {
      "hy": "Հյուրերի դիմավորում, լուսանկարներ, ողջույնի ըմպելիք։",
      "ru": "Встреча гостей, фотографии и приветственный напиток.",
      "en": "Guest reception, photos and a welcome drink."
    }
  },
  {
    "time": "21:00",
    "title": {
      "hy": "Ընթրիք և զրույցներ",
      "ru": "Ужин и общение",
      "en": "Dinner & conversations"
    },
    "text": {
      "hy": "Տոնական սեղան, համեղ ուտեստներ և հաճելի շփում։",
      "ru": "Праздничный стол, вкусные блюда и приятная компания.",
      "en": "Festive dinner, delicious food and good company."
    }
  },
  {
    "time": "22:00",
    "title": {
      "hy": "Խաղեր և Secret Santa",
      "ru": "Игры и Secret Santa",
      "en": "Games & Secret Santa"
    },
    "text": {
      "hy": "Թիմային խաղեր, նվերների փոխանակում և զվարճալի մրցույթներ։",
      "ru": "Командные игры, обмен подарками и весёлые конкурсы.",
      "en": "Team games, gift exchange and fun contests."
    }
  },
  {
    "time": "23:30",
    "title": {
      "hy": "Պարային ժամ",
      "ru": "Танцевальное время",
      "en": "Dance hour"
    },
    "text": {
      "hy": "DJ set, պարեր և տոնական տրամադրության բարձրացում։",
      "ru": "DJ set, танцы и праздничное настроение.",
      "en": "DJ set, dancing and festive energy."
    }
  },
  {
    "time": "23:55",
    "title": {
      "hy": "Մեծ հետհաշվարկ",
      "ru": "Большой обратный отсчёт",
      "en": "The big countdown"
    },
    "text": {
      "hy": "Մաղթանքներ, բաժակների զրնգոց և Նոր տարվա առաջին պահերը։",
      "ru": "Пожелания, звон бокалов и первые мгновения Нового года.",
      "en": "Wishes, clinking glasses and the first moments of the New Year."
    }
  },
  {
    "time": "00:15",
    "title": {
      "hy": "Շարունակում ենք տոնը",
      "ru": "Праздник продолжается",
      "en": "The celebration continues"
    },
    "text": {
      "hy": "Լուսանկարներ, քաղցրավենիք և գիշեր, որը դեռ չի ավարտվել։",
      "ru": "Фотографии, сладости и ночь, которая ещё не закончилась.",
      "en": "Photos, sweets and a night that is not over yet."
    }
  }
],

  // ---- Menu. price: "" hides the price; otherwise any string, e.g. "4 500 ֏". ----
  menu: [
  {
    "icon": "🥗",
    "price": "",
    "title": {
      "hy": "Թեթև նախուտեստներ",
      "ru": "Лёгкие закуски",
      "en": "Light starters"
    },
    "text": {
      "hy": "Թարմ աղցաններ, պանրի և մրգերի տեսականի։",
      "ru": "Свежие салаты, сырная и фруктовая тарелки.",
      "en": "Fresh salads, cheese and fruit selection."
    }
  },
  {
    "icon": "🍽️",
    "price": "",
    "title": {
      "hy": "Տաք ուտեստներ",
      "ru": "Горячие блюда",
      "en": "Hot dishes"
    },
    "text": {
      "hy": "Տոնական հիմնական ուտեստներ՝ գեղեցիկ մատուցմամբ։",
      "ru": "Праздничные основные блюда с красивой подачей.",
      "en": "Festive main courses with beautiful presentation."
    }
  },
  {
    "icon": "🍰",
    "price": "",
    "title": {
      "hy": "Քաղցր ավարտ",
      "ru": "Сладкий финал",
      "en": "A sweet finale"
    },
    "text": {
      "hy": "Ամանորյա աղանդեր, մրգեր և տաք ըմպելիքներ։",
      "ru": "Новогодние десерты, фрукты и горячие напитки.",
      "en": "New Year desserts, fruit and warm drinks."
    }
  }
],

  // ---- Gallery (5 tiles fit the layout). image: "photos/hall.jpg" replaces the moodboard tile with a photo. ----
  gallery: [
  {
    "icon": "❄",
    "text": {
      "hy": "Մեր ձմեռային աշխարհը",
      "ru": "Наш зимний мир",
      "en": "Our winter world"
    },
    "tag": "THE WINTER EDITION",
    "image": ""
  },
  {
    "icon": "✧",
    "text": {
      "hy": "Լույսեր և ջերմություն",
      "ru": "Огни и тепло",
      "en": "Lights & warmth"
    },
    "tag": "",
    "image": ""
  },
  {
    "icon": "♬",
    "text": {
      "hy": "Երաժշտություն",
      "ru": "Музыка",
      "en": "Music"
    },
    "tag": "",
    "image": ""
  },
  {
    "icon": "🥂",
    "text": {
      "hy": "Կեսգիշեր",
      "ru": "Полночь",
      "en": "Midnight"
    },
    "tag": "",
    "image": ""
  },
  {
    "icon": "🎁",
    "text": {
      "hy": "Անակնկալներ",
      "ru": "Сюрпризы",
      "en": "Surprises"
    },
    "tag": "",
    "image": ""
  }
],

  // ---- Interface & section texts per language ----
  i18n: {
  "hy": {
    "iceKicker": "A WINTER SECRET",
    "iceTitle": "Բացահայտիր<br>տոնական հրավերը",
    "iceText": "Մատով մաքրիր սառույցը։ Երբ բացվի մակերեսի կեսը, բաց թող մատդ և թող ձմեռը հալվի…",
    "iceHint": "ՍԱՀԵՑՐՈՒ ՄԱՏԴ ԷԿՐԱՆԻ ՎՐԱ",
    "iceSub": "Հպվիր սառույցին և բացիր անակնկալը",
    "skip": "Բացել անմիջապես",
    "heroEyebrow": "ՁՄԵՌԱՅԻՆ ՀՐԱՎԵՐ · 2026 → 2027",
    "heroTitle": "Մի գիշեր։<br><em>Հազար հիշողություն։</em>",
    "heroCopy": "Այս Նոր տարին եկեք դիմավորենք միասին՝ ձյան փայլի, ջերմ լույսերի, երաժշտության և այն մարդկանց հետ, որոնց ներկայությունը տոնն ավելի գեղեցիկ է դարձնում։",
    "dressChip": "✧ FESTIVE / WINTER CHIC",
    "heroCta": "Հաստատել մասնակցությունը ↗",
    "days": "ՕՐ",
    "hours": "ԺԱՄ",
    "minutes": "ՐՈՊԵ",
    "seconds": "ՎԱՅՐԿՅԱՆ",
    "scroll": "SCROLL TO DISCOVER ↓",
    "expEye": "THE NIGHT EXPERIENCE",
    "expTitle": "Մի երեկո՝ լի փոքրիկ հրաշքներով",
    "expText": "Մթնոլորտ, որը սկսվում է առաջին իսկ պահից և մնում հիշողություններում երկար ժամանակ։",
    "progEye": "THE EVENING FLOW",
    "progTitle": "Մեր գիշերվա պատմությունը",
    "progText": "Ժամանակացույցը նախնական է․ ամեն պահ իր փոքրիկ անակնկալն ունի։",
    "menuEye": "A TASTE OF THE NIGHT",
    "menuTitle": "Տոնական սեղանի տրամադրությունը",
    "menuText": "Ստորև ներկայացվածը մենյուի գաղափարային օրինակ է․ վերջնական ցանկը կհաստատվի կազմակերպչի կողմից։",
    "galleryEye": "WINTER MEMORIES",
    "galleryTitle": "Պահեր, որոնք կուզենանք հիշել",
    "galleryText": "Տոնական գիշերվա փոքրիկ moodboard-ը։ Հետագայում այստեղ կարող են հայտնվել ռեստորանի իրական լուսանկարները։",
    "seatEye": "FIND YOUR PLACE",
    "seatTitle": "Ընտրիր քո սեղանը",
    "seatText": "Ընտրիր ազատ սեղանը, նշիր հյուրերի քանակը և ուղարկիր մասնակցության հայտը։ Որոշ սեղաններ արդեն ամրագրված են։",
    "free": "Ազատ",
    "busy": "Զբաղված",
    "chosen": "Քո ընտրությունը",
    "dance": "✧ DJ / DANCE FLOOR ✧",
    "bookTitle": "Մասնակցության հայտ",
    "selectHint": "Նախ ընտրիր ազատ սեղան։",
    "nameLabel": "Անուն և ազգանուն",
    "guestCount": "Հյուրերի քանակը",
    "noteLabel": "Նշում կազմակերպչին (ըստ ցանկության)",
    "sendRsvp": "Ուղարկել հայտը ↗",
    "alreadyTitle": "Մեզ հետ արդեն կլինեն",
    "demoNotice": "Ցուցադրական հյուրեր՝ կայքի օրինակի համար։ Իրական ամրագրումները միացնելու համար անհրաժեշտ է ընդհանուր սերվեր։",
    "wishEye": "LEAVE A LITTLE MAGIC",
    "wishTitle": "Թող քո մաղթանքը",
    "wishText": "Գրիր մի փոքրիկ ցանկություն, որը կուզենաս քեզ հետ տանել նոր տարի։",
    "wishName": "Քո անունը",
    "wishLabel": "Մաղթանք",
    "wishSend": "Ավելացնել մաղթանքը ✧",
    "lastEye": "BEFORE YOU ARRIVE",
    "lastTitle": "Մի քանի կարևոր մանրուք",
    "dressTitle": "Հագուստի ոճ",
    "dressText": "Winter chic․ ընտրիր տոնական, հարմարավետ հագուստ՝ ձմեռային երանգներով։",
    "locationTitle": "Վայր և հասցե",
    "locationText": "Ռեստորանի անունն ու հասցեն ավելացրու մինչև հրավերը հրապարակելը։",
    "locationLink": "Ընտրել սեղանը ↗",
    "arrivalTitle": "Ժամանում",
    "arrivalText": "Խնդրում ենք ժամանել մի փոքր շուտ, որպեսզի հասցնենք ողջունել բոլորին։",
    "contactTitle": "Կապ կազմակերպչի հետ",
    "contactText": "Հարցերի կամ փոփոխությունների համար կապ հաստատիր հրավերն ուղարկած անձի հետ։",
    "footer": "Թող նոր տարին սկսվի գեղեցիկ հիշողությունից։",
    "table": "Սեղան",
    "seats": "տեղ",
    "freeTable": "Ազատ է",
    "occupiedBy": "Հյուրեր",
    "oneFree": "ազատ սեղան",
    "manyFree": "ազատ սեղան",
    "selectTable": "Ընտրված է",
    "enterName": "Խնդրում ենք գրել անունը։",
    "chooseTable": "Նախ ընտրիր սեղանը։",
    "tooMany": "Այս սեղանի տեղերը բավարար չեն։",
    "saved": "Հայտը պահվեց այս սարքում։",
    "wishSaved": "Մաղթանքդ ավելացվեց։",
    "emptyWish": "Գրիր մաղթանքդ։",
    "people": "հյուր",
    "musicOn": "Երաժշտությունը միացված է",
    "musicOff": "Երաժշտությունը անջատված է",
    "musicMissing": "Երաժշտական ֆայլը չի գտնվել (music.mp3)",
    "musicBlocked": "Սեղմիր կոճակը՝ երաժշտությունը միացնելու համար",
    "musicBtn": "Երաժշտություն",
    "localOnly": "Հայտը պահվում է միայն այս սարքում (դեմո տարբերակ)։",
    "iceKeep": "շարունակիր մինչև",
    "mapLink": "Քարտեզ ↗",
    "tableTaken": "Այս սեղանն արդեն զբաղված է",
    "storageFail": "Չհաջողվեց պահպանել (հիշողությունը անհասանելի է)"
  },
  "ru": {
    "iceKicker": "ЗИМНИЙ СЕКРЕТ",
    "iceTitle": "Открой<br>праздничное приглашение",
    "iceText": "Сотри лёд пальцем. Когда откроется примерно половина поверхности, отпусти палец — и пусть зима растает…",
    "iceHint": "ПРОВЕДИ ПАЛЬЦЕМ ПО ЭКРАНУ",
    "iceSub": "Коснись льда и открой сюрприз",
    "skip": "Открыть сразу",
    "heroEyebrow": "ЗИМНЕЕ ПРИГЛАШЕНИЕ · 2026 → 2027",
    "heroTitle": "Одна ночь.<br><em>Тысяча воспоминаний.</em>",
    "heroCopy": "Давайте встретим Новый год вместе — среди сияния снега, тёплых огней, музыки и людей, рядом с которыми праздник становится ещё прекраснее.",
    "dressChip": "✧ FESTIVE / WINTER CHIC",
    "heroCta": "Подтвердить участие ↗",
    "days": "ДНЕЙ",
    "hours": "ЧАСОВ",
    "minutes": "МИНУТ",
    "seconds": "СЕКУНД",
    "scroll": "ЛИСТАЙТЕ ВНИЗ ↓",
    "expEye": "АТМОСФЕРА ВЕЧЕРА",
    "expTitle": "Вечер, полный маленьких чудес",
    "expText": "Атмосфера, которая начинается с первой минуты и надолго остаётся в памяти.",
    "progEye": "ПРОГРАММА ВЕЧЕРА",
    "progTitle": "История нашей ночи",
    "progText": "Расписание предварительное — в каждом моменте будет свой сюрприз.",
    "menuEye": "ВКУС ЭТОЙ НОЧИ",
    "menuTitle": "Настроение праздничного стола",
    "menuText": "Ниже — пример концепции меню. Финальный список подтвердит организатор.",
    "galleryEye": "ЗИМНИЕ ВОСПОМИНАНИЯ",
    "galleryTitle": "Моменты, которые захочется помнить",
    "galleryText": "Небольшой moodboard праздничной ночи. Позже здесь можно разместить реальные фотографии ресторана.",
    "seatEye": "НАЙДИ СВОЁ МЕСТО",
    "seatTitle": "Выбери свой столик",
    "seatText": "Выбери свободный столик, укажи количество гостей и отправь заявку. Некоторые столики уже забронированы.",
    "free": "Свободно",
    "busy": "Занято",
    "chosen": "Твой выбор",
    "dance": "✧ DJ / ТАНЦПОЛ ✧",
    "bookTitle": "Заявка на участие",
    "selectHint": "Сначала выбери свободный столик.",
    "nameLabel": "Имя и фамилия",
    "guestCount": "Количество гостей",
    "noteLabel": "Примечание организатору (необязательно)",
    "sendRsvp": "Отправить заявку ↗",
    "alreadyTitle": "Кто уже будет с нами",
    "demoNotice": "Демонстрационные гости для примера. Для реальных общих бронирований нужен сервер.",
    "wishEye": "ОСТАВЬ НЕМНОГО ВОЛШЕБСТВА",
    "wishTitle": "Оставь своё пожелание",
    "wishText": "Напиши маленькое желание, которое хочешь забрать с собой в Новый год.",
    "wishName": "Твоё имя",
    "wishLabel": "Пожелание",
    "wishSend": "Добавить пожелание ✧",
    "lastEye": "ПЕРЕД ПРИХОДОМ",
    "lastTitle": "Несколько важных деталей",
    "dressTitle": "Стиль одежды",
    "dressText": "Winter chic: выбери праздничную и удобную одежду в зимних оттенках.",
    "locationTitle": "Место и адрес",
    "locationText": "Добавьте название и адрес ресторана перед публикацией приглашения.",
    "locationLink": "Выбрать столик ↗",
    "arrivalTitle": "Приход",
    "arrivalText": "Пожалуйста, приходи немного заранее, чтобы мы успели поприветствовать всех.",
    "contactTitle": "Связь с организатором",
    "contactText": "По вопросам и изменениям свяжись с человеком, который отправил приглашение.",
    "footer": "Пусть Новый год начнётся с красивого воспоминания.",
    "table": "Столик",
    "seats": "мест",
    "freeTable": "Свободен",
    "occupiedBy": "Гости",
    "oneFree": "свободный столик",
    "manyFree": "свободных столиков",
    "selectTable": "Выбрано",
    "enterName": "Пожалуйста, введи имя.",
    "chooseTable": "Сначала выбери столик.",
    "tooMany": "Для такого количества гостей не хватит мест.",
    "saved": "Заявка сохранена на этом устройстве.",
    "wishSaved": "Пожелание добавлено.",
    "emptyWish": "Напиши пожелание.",
    "people": "гостей",
    "musicOn": "Музыка включена",
    "musicOff": "Музыка выключена",
    "musicMissing": "Файл music.mp3 не найден",
    "musicBlocked": "Нажмите кнопку, чтобы включить музыку",
    "musicBtn": "Музыка",
    "localOnly": "Заявка сохраняется только на этом устройстве (демо-режим).",
    "iceKeep": "продолжай до",
    "mapLink": "На карте ↗",
    "tableTaken": "Этот стол уже занят",
    "storageFail": "Не удалось сохранить (память браузера недоступна)"
  },
  "en": {
    "iceKicker": "A WINTER SECRET",
    "iceTitle": "Reveal your<br>festive invitation",
    "iceText": "Wipe the ice with your finger. Once about half the surface is clear, lift your finger and let winter melt away…",
    "iceHint": "SWIPE YOUR FINGER ACROSS THE SCREEN",
    "iceSub": "Touch the ice and reveal the surprise",
    "skip": "Open instantly",
    "heroEyebrow": "WINTER INVITATION · 2026 → 2027",
    "heroTitle": "One night.<br><em>A thousand memories.</em>",
    "heroCopy": "Let’s welcome the New Year together — surrounded by sparkling snow, warm lights, music and people who make every celebration brighter.",
    "dressChip": "✧ FESTIVE / WINTER CHIC",
    "heroCta": "Confirm attendance ↗",
    "days": "DAYS",
    "hours": "HOURS",
    "minutes": "MINS",
    "seconds": "SECS",
    "scroll": "SCROLL TO DISCOVER ↓",
    "expEye": "THE NIGHT EXPERIENCE",
    "expTitle": "An evening full of little wonders",
    "expText": "An atmosphere that begins with the very first moment and stays in your memories.",
    "progEye": "THE EVENING FLOW",
    "progTitle": "The story of our night",
    "progText": "The schedule is preliminary — every moment has its own little surprise.",
    "menuEye": "A TASTE OF THE NIGHT",
    "menuTitle": "The festive table mood",
    "menuText": "This is a sample menu concept. The final selection will be confirmed by the organiser.",
    "galleryEye": "WINTER MEMORIES",
    "galleryTitle": "Moments worth remembering",
    "galleryText": "A little moodboard for the festive night. Real restaurant photos can be added here later.",
    "seatEye": "FIND YOUR PLACE",
    "seatTitle": "Choose your table",
    "seatText": "Choose an available table, select the number of guests and send your RSVP. Some tables are already reserved.",
    "free": "Available",
    "busy": "Occupied",
    "chosen": "Your choice",
    "dance": "✧ DJ / DANCE FLOOR ✧",
    "bookTitle": "Attendance request",
    "selectHint": "Choose an available table first.",
    "nameLabel": "Full name",
    "guestCount": "Number of guests",
    "noteLabel": "Note to organiser (optional)",
    "sendRsvp": "Send RSVP ↗",
    "alreadyTitle": "Who’s joining us",
    "demoNotice": "Sample guests for demonstration. Shared real-time reservations require a server.",
    "wishEye": "LEAVE A LITTLE MAGIC",
    "wishTitle": "Leave your wish",
    "wishText": "Write a little wish you would like to take with you into the New Year.",
    "wishName": "Your name",
    "wishLabel": "Your wish",
    "wishSend": "Add your wish ✧",
    "lastEye": "BEFORE YOU ARRIVE",
    "lastTitle": "A few important details",
    "dressTitle": "Dress code",
    "dressText": "Winter chic: choose festive, comfortable clothes in winter shades.",
    "locationTitle": "Venue & address",
    "locationText": "Add the restaurant name and address before publishing the invitation.",
    "locationLink": "Choose a table ↗",
    "arrivalTitle": "Arrival",
    "arrivalText": "Please arrive a little early so we can welcome everyone.",
    "contactTitle": "Contact the organiser",
    "contactText": "For questions or changes, contact the person who sent you this invitation.",
    "footer": "May the New Year begin with a beautiful memory.",
    "table": "Table",
    "seats": "seats",
    "freeTable": "Available",
    "occupiedBy": "Guests",
    "oneFree": "table available",
    "manyFree": "tables available",
    "selectTable": "Selected",
    "enterName": "Please enter your name.",
    "chooseTable": "Please choose a table first.",
    "tooMany": "There are not enough seats at this table.",
    "saved": "Your request is saved on this device.",
    "wishSaved": "Your wish has been added.",
    "emptyWish": "Write your wish first.",
    "people": "guests",
    "musicOn": "Music on",
    "musicOff": "Music off",
    "musicMissing": "music.mp3 not found",
    "musicBlocked": "Tap the button to start the music",
    "musicBtn": "Music",
    "localOnly": "Your request is saved on this device only (demo mode).",
    "iceKeep": "keep going to",
    "mapLink": "Open map ↗",
    "tableTaken": "This table is already taken",
    "storageFail": "Could not save (browser storage unavailable)"
  }
}
};
