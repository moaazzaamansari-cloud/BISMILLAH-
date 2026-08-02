// Data and renderer for Guide Detail Pages
const topicData = {
  'umrah-steps': {
    title: 'How to Perform Umrah',
    arabicSub: 'كيفية أداء العمرة',
    subtitle: 'Complete step-by-step guide with tips, duas, and common mistakes to avoid.',
    stats: [
      { icon: '⏱️', label: 'Duration', val: '2-4 hours' },
      { icon: '☑️', label: 'Total Steps', val: '5 Steps' },
      { icon: '👥', label: 'Can be performed', val: 'Any time of year' }
    ],
    sectionHeading: 'Step-by-Step Guide',
    steps: [
      {
        num: '1',
        arabic: 'الإحرام',
        title: 'Enter the State of Ihram',
        summary: 'Put on Ihram garments and make the intention (Niyyah) for Umrah at the Miqat.',
        desc: 'Before crossing the Miqat boundary, perform Ghusl (ritual bath), wear the Ihram garments (two white unstitched cloths for men, modest clothing for women), and make the intention: \'Labbayk Allahumma \'Umrah\' (Here I am O Allah, for Umrah). Begin reciting the Talbiyah.',
        tips: [
          'Perform Ghusl before reaching the Miqat',
          'Apply unscented soap and avoid perfume',
          'Men should wear Ihram garments; women wear modest regular clothing',
          'Make intention verbally or in your heart'
        ],
        mistakes: [
          'Crossing Miqat without Ihram',
          'Using scented products after Ihram',
          'Not knowing the prohibitions of Ihram'
        ]
      },
      {
        num: '2',
        arabic: 'الطواف',
        title: 'Perform Tawaf',
        summary: 'Circle the Kaaba seven times in an anti-clockwise direction, starting from the Black Stone.',
        desc: 'Begin at the Black Stone corner, making a gesture (Istilam) towards it. Walk around the Kaaba seven times anti-clockwise. Men may perform Raml (brisk walking) in the first three circuits. Make dua throughout and end at the Black Stone. Then pray two Rak\'ah behind Maqam Ibrahim if possible.',
        tips: [
          'Start from the Black Stone corner',
          'Keep the Kaaba on your left side',
          'Make personal duas during each circuit',
          'Pray 2 Rak\'ah after completing Tawaf'
        ],
        mistakes: [
          'Walking in the wrong direction',
          'Rushing and pushing others',
          'Not completing all 7 circuits'
        ]
      },
      {
        num: '3',
        arabic: 'ماء زمزم',
        title: 'Drink Zamzam Water',
        summary: 'After Tawaf, drink blessed Zamzam water and make dua.',
        desc: 'After completing Tawaf and the two Rak\'ah prayer, proceed to drink Zamzam water. Face the Qiblah, say \'Bismillah\', and drink in three sips. Make dua as the Prophet ﷺ said: \'Zamzam water is for whatever purpose it is drunk.\'',
        tips: [
          'Drink while standing, facing the Qiblah',
          'Make heartfelt dua while drinking',
          'You may pour some on your head and body'
        ],
        mistakes: [
          'Rushing through without making dua',
          'Forgetting this blessed Sunnah'
        ]
      },
      {
        num: '4',
        arabic: 'السعي',
        title: 'Perform Sa\'i',
        summary: 'Walk seven times between the hills of Safa and Marwah.',
        desc: 'Start at Safa by facing the Kaaba, raising hands and making dua. Walk to Marwah (this is one lap). Men should jog between the green markers. At Marwah, face Qiblah and make dua. Complete seven laps, ending at Marwah. Make dua and dhikr throughout.',
        tips: [
          'Start at Safa, end at Marwah (7 laps total)',
          'Men jog between the green markers',
          'Make dua at both Safa and Marwah',
          'Use the upper floor if crowded'
        ],
        mistakes: [
          'Starting from Marwah instead of Safa',
          'Not completing all 7 laps',
          'Miscounting the laps'
        ]
      },
      {
        num: '5',
        arabic: 'الحلق / التقصير',
        title: 'Halq or Taqseer (Shave or Trim Hair)',
        summary: 'Shave or trim hair to exit the state of Ihram.',
        desc: 'Men shave their head completely (Halq - recommended) or trim hair equally all around (Taqseer). Women trim a fingertip\'s length (about 1 inch) from the ends of their hair. With this step, your Umrah is complete Alhamdulillāh!',
        tips: [
          'Men: Halq (shaving) carries greater reward',
          'Women: Trim only at the ends, never shave',
          'Make sure all hair is trimmed evenly'
        ],
        mistakes: [
          'Cutting only a few strands of hair',
          'Exiting Ihram restrictions before hair is cut'
        ]
      }
    ]
  },
  'hajj-steps': {
    title: 'How to Perform Hajj',
    arabicSub: 'كيفية أداء الحج',
    subtitle: 'Comprehensive 5-day Hajj guide with all rituals explained clearly.',
    typesOfHajj: [
      { title: 'Hajj Tamattu', desc: 'Umrah first, then Hajj (most common for overseas pilgrims)' },
      { title: 'Hajj Qiran', desc: 'Umrah and Hajj combined in one Ihram' },
      { title: 'Hajj Ifrad', desc: 'Hajj only, without Umrah' }
    ],
    pillars: [
      { num: '1', title: 'Ihram with intention' },
      { num: '2', title: 'Standing at Arafah' },
      { num: '3', title: 'Tawaf al-Ifadah' },
      { num: '4', title: 'Sa\'i between Safa and Marwah' }
    ],
    days: [
      {
        dayTag: 'Day 1',
        title: 'Yawm al-Tarwiyah',
        meta: '8th Dhul Hijjah · 📍 Mina',
        steps: [
          {
            num: '1',
            arabic: 'الإحرام للحج',
            title: 'Enter Ihram for Hajj',
            summary: 'Put on Ihram and make intention for Hajj from your accommodation in Makkah.',
            desc: 'On the morning of 8th Dhul Hijjah, perform Ghusl, put on Ihram garments, and make the intention for Hajj: \'Labbayk Allahumma Hajj\'. Begin reciting Talbiyah continuously.',
            tips: [
              'Perform Ghusl before wearing Ihram',
              'Make clear intention for Hajj',
              'Continue Talbiyah throughout'
            ]
          },
          {
            num: '2',
            arabic: 'المبيت بمنى',
            title: 'Travel to Mina',
            summary: 'Travel to Mina and spend the night in worship and preparation.',
            desc: 'After Fajr prayer in Makkah, travel to Mina. Pray Dhuhr, Asr, Maghrib, Isha and Fajr at Mina, shortening the 4-unit prayers to 2. Spend the night in worship, dua, and spiritual preparation for the Day of Arafah.',
            tips: [
              'Shorten prayers (Qasr) but don\'t combine',
              'Rest well for Arafah the next day',
              'Make much dhikr and dua'
            ]
          }
        ]
      },
      {
        dayTag: 'Day 2',
        title: 'Day of Arafah',
        meta: '9th Dhul Hijjah · 📍 Arafat & Muzdalifah',
        steps: [
          {
            num: '3',
            arabic: 'الوقوف بعرفة',
            title: 'Stand at Arafah',
            summary: 'The most important pillar of Hajj - spend the day in supplication at Arafah.',
            desc: 'After Fajr prayer at Mina, travel to Arafat. This is the essential pillar of Hajj. Spend the afternoon (from Dhuhr until sunset) in intense supplication, repentance, and dhikr. Combine and shorten Dhuhr and Asr prayers. The Prophet ﷺ said: \'Hajj is Arafah.\'',
            tips: [
              'This is the most important day - maximize worship',
              'Make continuous heartfelt dua',
              'Face the Qiblah, not the mountain',
              'Stay hydrated and use shade'
            ],
            mistakes: [
              'Leaving Arafat before sunset',
              'Wasting time in idle talk',
              'Not knowing the boundaries of Arafat'
            ]
          },
          {
            num: '4',
            arabic: 'المبيت بمزدلفة',
            title: 'Night at Muzdalifah',
            summary: 'After sunset, travel to Muzdalifah to pray and collect pebbles.',
            desc: 'After sunset at Arafat, travel to Muzdalifah. Combine and shorten Maghrib and Isha prayers. Spend the night under the open sky in worship. Collect 49-70 pebbles (chickpea-sized) for the Jamarat. Leave for Mina after Fajr prayer.',
            tips: [
              'Combine Maghrib and Isha at Isha time',
              'Collect enough pebbles for all days',
              'Rest and pray, prepare for the next day'
            ]
          }
        ]
      },
      {
        dayTag: 'Day 3',
        title: 'Yawm al-Nahr (Eid)',
        meta: '10th Dhul Hijjah · 📍 Mina & Makkah',
        steps: [
          {
            num: '5',
            arabic: 'رمي الجمرات',
            title: 'Stone Jamrat al-Aqabah',
            summary: 'Throw seven pebbles at the largest pillar (Jamrat al-Aqabah).',
            desc: 'After Fajr at Muzdalifah, travel to Mina. Throw seven pebbles at Jamrat al-Aqabah (the largest pillar), saying \'Allahu Akbar\' with each throw. Stop reciting Talbiyah after the first throw.',
            tips: [
              'Only stone the large pillar today',
              'Say \'Allahu Akbar\' with each pebble',
              'Avoid peak crowded times if possible'
            ]
          },
          {
            num: '6',
            arabic: 'الهدي',
            title: 'Sacrifice (Qurbani)',
            summary: 'Offer an animal sacrifice (obligatory for Hajj Tamattu and Qiran).',
            desc: 'After stoning, offer the Hadi (sacrifice). Most pilgrims arrange this through official channels. The meat is distributed to the poor. This is obligatory for those performing Hajj Tamattu or Qiran.',
            tips: [
              'Arrange sacrifice through official services',
              'Keep your receipt as proof',
              'Can be done until 13th Dhul Hijjah'
            ]
          },
          {
            num: '7',
            arabic: 'الحلق أو التقصير',
            title: 'Shave or Trim Hair',
            summary: 'Men shave or trim their hair. Women cut a fingertip length.',
            desc: 'After the sacrifice, men should shave (Halq - preferred) or trim (Taqsir) their hair. Women cut a fingertip length. This marks partial exit from Ihram - all restrictions are lifted except marital relations.',
            tips: [
              'Shaving is more rewarding for men',
              'After this, you may wear regular clothes'
            ]
          },
          {
            num: '8',
            arabic: 'طواف الإفاضة والسعي',
            title: 'Tawaf al-Ifadah & Sa\'i',
            summary: 'Perform Tawaf and Sa\'i in Makkah - a pillar of Hajj.',
            desc: 'Travel to Makkah and perform Tawaf al-Ifadah (also called Tawaf al-Ziyarah). This is a pillar of Hajj. If you haven\'t done Sa\'i after Tawaf al-Qudum, perform Sa\'i now. After this, all Ihram restrictions are fully lifted.',
            tips: [
              'Can be done anytime during Eid days',
              'This completes the major pillars of Hajj',
              'Return to Mina afterwards'
            ]
          }
        ]
      },
      {
        dayTag: 'Day 4',
        title: 'Days of Tashreeq (Day 1)',
        meta: '11th Dhul Hijjah · 📍 Mina',
        steps: [
          {
            num: '9',
            arabic: 'رمي الجمرات الثلاث',
            title: 'Stone All Three Jamarat',
            summary: 'Throw seven pebbles at each of the three pillars after Dhuhr.',
            desc: 'After Dhuhr time begins, stone all three Jamarat in order: small (Jamrat al-Ula), medium (Jamrat al-Wusta), large (Jamrat al-Aqabah). Throw 7 pebbles at each, saying \'Allahu Akbar\'. Make dua after the first two, but not after the third.',
            tips: [
              'Wait until after Dhuhr to stone',
              'Stone in the correct order',
              'Make dua after first two pillars'
            ]
          }
        ]
      },
      {
        dayTag: 'Day 5',
        title: 'Days of Tashreeq (Day 2)',
        meta: '12th Dhul Hijjah · 📍 Mina',
        steps: [
          {
            num: '10',
            arabic: 'رمي الجمرات الثلاث',
            title: 'Stone All Three Jamarat',
            summary: 'Repeat stoning of all three pillars after Dhuhr.',
            desc: 'Same as Day 11 - stone all three Jamarat in order after Dhuhr time. Those who wish to leave early may depart Mina before sunset. Those staying for the 13th must remain until after stoning on day 13.',
            tips: [
              'If leaving early, depart before Maghrib',
              'Otherwise, stay for the 13th day',
              'Staying the extra day is more rewarding'
            ]
          }
        ]
      },
      {
        dayTag: 'Day 6',
        title: 'Days of Tashreeq (Day 3)',
        meta: '13th Dhul Hijjah · 📍 Mina & Makkah',
        steps: [
          {
            num: '11',
            arabic: 'آخر رمي',
            title: 'Final Stoning (Optional)',
            summary: 'Stone all three pillars one final time (for those who stayed).',
            desc: 'For those who remained in Mina, perform the final stoning of all three Jamarat after Dhuhr. This completes the rituals at Mina.',
            tips: [
              'This is only for those who stayed',
              'After this, you may leave Mina'
            ]
          },
          {
            num: '12',
            arabic: 'طواف الوداع',
            title: 'Tawaf al-Wada (Farewell)',
            summary: 'Perform the farewell Tawaf before leaving Makkah.',
            desc: 'Before departing Makkah, perform Tawaf al-Wada (Farewell Tawaf). This is obligatory (Wajib). Walk around the Kaaba 7 times, make dua, and leave the Haram walking backwards if possible, as a sign of love and longing.',
            tips: [
              'This should be your last act in Makkah',
              'Menstruating women are excused',
              'Make heartfelt dua for return'
            ]
          }
        ]
      }
    ],
    mabroor: {
      title: 'Hajj Mabroor!',
      sub: 'May Allah accept your Hajj and grant you the reward of a Hajj Mabroor - a Hajj accepted and free from sin.',
      arabic: 'حج مبرور وذنب مغفور',
      trans: '"An accepted Hajj and forgiven sins"'
    }
  },
  'umrah-duas': {
    title: 'Umrah Duas',
    arabicSub: 'أدعية العمرة',
    subtitle: 'Essential supplications for each step of Umrah with audio.',
    sunnahTipBottom: 'Tip: You can make any personal dua in any language during Umrah. These are recommended supplications from the Sunnah, but speaking to Allah from your heart in your own words is also beautiful.',
    duas: [
      {
        id: 'talbiyah',
        title: 'Talbiyah',
        subtext: 'Recited continuously from Ihram until stoning on Eid day',
        arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لاَ شَرِيكَ لَكَ',
        transliteration: 'Labbayk Allahumma labbayk, labbayka laa shareeka laka labbayk, innal-hamda wan-ni\'mata laka wal-mulk, laa shareeka lak',
        translation: 'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Indeed, all praise, blessings, and dominion are Yours. You have no partner.'
      },
      {
        id: 'masjid-harram',
        title: 'Entering Masjid al-Haram',
        subtext: 'When entering the Sacred Mosque',
        arabic: 'بِسْمِ اللَّهِ، وَالصَّلاَةُ وَالسَّلاَمُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
        transliteration: 'Bismillah, wassalatu wassalamu \'ala Rasulillah, Allahumma aftah lee abwaaba rahmatik',
        translation: 'In the name of Allah, and peace and blessings be upon the Messenger of Allah. O Allah, open the gates of Your mercy for me.'
      },
      {
        id: 'seeing-kaaba',
        title: 'Upon Seeing the Kaaba',
        subtext: 'The first moment you see the Holy Kaaba',
        arabic: 'اللَّهُمَّ زِدْ هَذَا الْبَيْتَ تَشْرِيفًا وَتَعْظِيمًا وَتَكْرِيمًا وَمَهَابَةً، وَزِدْ مَنْ شَرَّفَهُ وَكَرَّمَهُ مِمَّنْ حَجَّهُ أَوِ اعْتَمَرَهُ تَشْرِيفًا وَتَكْرِيمًا وَتَعْظِيمًا وَبِرًّا',
        transliteration: 'Allahumma zid hadhal-bayta tashreefan wa ta\'dheeman wa takreeman wa mahaabah, wa zid man sharrafahu wa karramahu mimman hajjahu aw \'tamarahu tashreefan wa takreeman wa ta\'dheeman wa birra',
        translation: 'O Allah, increase this House in honor, dignity, respect, and reverence. And increase those who honor and respect it among those who perform Hajj or Umrah in honor, respect, dignity, and righteousness.'
      },
      {
        id: 'black-stone',
        title: 'At the Black Stone (Istilam)',
        subtext: 'When touching or pointing to the Black Stone',
        arabic: 'بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ',
        transliteration: 'Bismillahi, Allahu Akbar',
        translation: 'In the name of Allah, Allah is the Greatest.'
      },
      {
        id: 'yamani-corner',
        title: 'Between Yamani Corner & Black Stone',
        subtext: 'During each circuit of Tawaf',
        arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
        transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan waqina \'adhaban-nar',
        translation: 'Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.'
      },
      {
        id: 'sai-safa',
        title: 'Starting Sa\'i at Safa',
        subtext: 'When beginning Sa\'i at Mount Safa',
        arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ، أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ',
        transliteration: 'Innas-Safa wal-Marwata min sha\'a\'irillah, abda\'u bima bada\'Allahu bih',
        translation: 'Indeed, Safa and Marwah are among the symbols of Allah. I begin with what Allah began with.'
      },
      {
        id: 'top-safa-marwah',
        title: 'At Safa and Marwah',
        subtext: 'While at the top of Safa and Marwah',
        arabic: 'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        transliteration: 'Allahu Akbar, Allahu Akbar, Allahu Akbar, laa ilaha illallahu wahdahu laa shareeka lah, lahul-mulku wa lahul-hamdu wa huwa \'ala kulli shay\'in qadeer',
        translation: 'Allah is the Greatest, Allah is the Greatest, Allah is the Greatest. There is no god but Allah alone, with no partner. To Him belongs the dominion, to Him belongs all praise, and He is over all things capable.'
      },
      {
        id: 'zamzam-water',
        title: 'Drinking Zamzam Water',
        subtext: 'When drinking Zamzam water',
        arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ',
        transliteration: 'Allahumma inni as\'aluka \'ilman nafi\'an, wa rizqan wasi\'an, wa shifa\'an min kulli da\'',
        translation: 'O Allah, I ask You for beneficial knowledge, abundant provision, and healing from every disease.'
      }
    ]
  },
  'hajj-duas': {
    title: 'Hajj Duas',
    arabicSub: 'أدعية الحج',
    subtitle: 'Complete collection of Hajj duas including the Day of Arafah.',
    topBannerArafah: {
      star: '⭐',
      title: 'Day of Arafah - Most Important',
      hadith: 'The Prophet ﷺ said: "The best dua is the dua on the Day of Arafah"'
    },
    pronunciationNote: '🔊 Tap the play button to hear correct pronunciation',
    duas: [
      {
        id: 'hajj-talbiyah',
        title: 'Talbiyah',
        subtext: 'Recited continuously from Ihram until stoning on Eid day',
        arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لاَ شَرِيكَ لَكَ',
        transliteration: 'Labbayk Allahumma labbayk, labbayka laa shareeka laka labbayk, innal-hamda wan-ni\'mata laka wal-mulk, laa shareeka lak',
        translation: 'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Indeed, all praise, blessings, and dominion are Yours. You have no partner.'
      },
      {
        id: 'hajj-masjid-haram',
        title: 'Entering Masjid al-Haram',
        subtext: 'When entering the Sacred Mosque',
        arabic: 'بِسْمِ اللَّهِ، وَالصَّلاَةُ وَالسَّلاَمُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
        transliteration: 'Bismillah, wassalatu wassalamu \'ala Rasulillah, Allahumma aftah lee abwaaba rahmatik',
        translation: 'In the name of Allah, and peace and blessings be upon the Messenger of Allah. O Allah, open the gates of Your mercy for me.'
      },
      {
        id: 'hajj-seeing-kaaba',
        title: 'Upon Seeing the Kaaba',
        subtext: 'The first moment you see the Holy Kaaba',
        arabic: 'اللَّهُمَّ زِدْ هَذَا الْبَيْتَ تَشْرِيفًا وَتَعْظِيمًا وَتَكْرِيمًا وَمَهَابَةً، وَزِدْ مَنْ شَرَّفَهُ وَكَرَّمَهُ مِمَّنْ حَجَّهُ أَوِ اعْتَمَرَهُ تَشْرِيفًا وَتَكْرِيمًا وَتَعْظِيمًا وَبِرًّا',
        transliteration: 'Allahumma zid hadhal-bayta tashreefan wa ta\'dheeman wa takreeman wa mahaabah, wa zid man sharrafahu wa karramahu mimman hajjahu aw \'tamarahu tashreefan wa takreeman wa ta\'dheeman wa birra',
        translation: 'O Allah, increase this House in honor, dignity, respect, and reverence. And increase those who honor and respect it among those who perform Hajj or Umrah in honor, respect, dignity, and righteousness.'
      },
      {
        id: 'hajj-black-stone',
        title: 'At the Black Stone (Istilam)',
        subtext: 'When touching or pointing to the Black Stone',
        arabic: 'بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ',
        transliteration: 'Bismillahi, Allahu Akbar',
        translation: 'In the name of Allah, Allah is the Greatest.'
      },
      {
        id: 'hajj-yamani',
        title: 'Between Yamani Corner & Black Stone',
        subtext: 'During each circuit of Tawaf',
        arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
        transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan waqina \'adhaban-nar',
        translation: 'Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.'
      },
      {
        id: 'hajj-day-arafah-dua',
        title: 'Day of Arafah',
        subtext: 'The most important dua, made on the Day of Arafah',
        arabic: 'لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        transliteration: 'Laa ilaaha illallahu wahdahu laa shareeka lah, lahul-mulku wa lahul-hamdu wa huwa \'ala kulli shay\'in qadeer',
        translation: 'There is no god but Allah alone, with no partner. To Him belongs the dominion, to Him belongs all praise, and He is over all things capable.'
      },
      {
        id: 'hajj-stoning-jamarat',
        title: 'While Stoning Jamarat',
        subtext: 'Said with each pebble thrown at the Jamarat',
        arabic: 'اللَّهُ أَكْبَرُ',
        transliteration: 'Allahu Akbar',
        translation: 'Allah is the Greatest.'
      },
      {
        id: 'hajj-farewell-tawaf',
        title: 'Farewell Tawaf (Tawaf al-Wada)',
        subtext: 'When performing the final Tawaf before leaving Makkah',
        arabic: 'اللَّهُمَّ إِنَّ الْبَيْتَ بَيْتُكَ، وَالْحَرَمَ حَرَمُكَ، وَالأَمْنَ أَمْنُكَ، وَهَذَا مَقَامُ الْعَائِذِ بِكَ مِنَ النَّارِ',
        transliteration: 'Allahumma innal-bayta baytuk, wal-harama haramuk, wal-amna amnuk, wa hadha maqamul-\'a\'idhi bika minan-nar',
        translation: 'O Allah, this House is Your House, the Sacred Precinct is Your Precinct, the security is Your security, and this is the station of one seeking Your protection from the Fire.'
      }
    ],
    rememberTipBottom: '🤲 Remember: On the Day of Arafah, make as much dua as possible. Ask for everything - for yourself, your family, the Ummah, and the world. This is the day when sins are forgiven and prayers are answered.'
  },
  'miqat-ihram': {
    title: 'Miqat & Ihram',
    arabicSub: 'الميقات والإحرام',
    subtitle: 'Learn about Miqat locations and how to properly enter Ihram with animated step-by-step guidance.',
    introText: 'Miqat are the designated boundaries that pilgrims must not cross without being in the state of Ihram. There are five Miqat locations established by the Prophet ﷺ.',
    locations: [
      { name: 'Dhul Hulayfah (Abyar \'Ali)', arabic: 'ذو الحليفة', dist: '450 km from Makkah', pilgrims: 'Pilgrims from Madinah' },
      { name: 'Al-Juhfah (Rabigh)', arabic: 'الجحفة', dist: '183 km from Makkah', pilgrims: 'Pilgrims from Syria, Egypt, Morocco' },
      { name: 'Qarn al-Manazil (As-Sayl)', arabic: 'قرن المنازل', dist: '94 km from Makkah', pilgrims: 'Pilgrims from Najd, Kuwait, UAE' },
      { name: 'Yalamlam', arabic: 'يلملم', dist: '54 km from Makkah', pilgrims: 'Pilgrims from Yemen, India, Pakistan' },
      { name: 'Dhat \'Irq', arabic: 'ذات عرق', dist: '94 km from Makkah', pilgrims: 'Pilgrims from Iraq' }
    ],
    enterStepsHeading: 'How to Enter Ihram',
    enterSteps: [
      { stepNum: '1', title: 'Perform Ghusl', icon: '🚿', desc: 'Take a full ritual bath (Ghusl) before putting on Ihram. This is Sunnah.' },
      { stepNum: '2', title: 'Wear Ihram Garments', icon: '👕', desc: 'Men: Two white unstitched cloths (Izar and Rida). Women: Normal modest clothing.' },
      { stepNum: '3', title: 'Pray Two Rak\'ah', icon: '🕌', desc: 'Pray two Rak\'ah of optional prayer before making intention (if not during prohibited times).' },
      { stepNum: '4', title: 'Make Intention (Niyyah)', icon: '📖', desc: 'At the Miqat, make your intention: "Labbayk Allahumma \'Umrah" for Umrah or "Labbayk Allahumma Hajj" for Hajj.' },
      { stepNum: '5', title: 'Begin Talbiyah', icon: '🔊', desc: 'Start reciting the Talbiyah and continue until you begin Tawaf (Umrah) or throw at Jamarat (Hajj).' }
    ],
    prohibitionsHeading: 'Prohibitions During Ihram',
    prohibitionsSub: 'Once in Ihram, the following actions become prohibited until you complete your pilgrimage.',
    prohibitions: [
      { icon: '✂️', text: 'Cutting or removing hair' },
      { icon: '💅', text: 'Trimming nails' },
      { icon: '🌸', text: 'Applying perfume or scented products' },
      { icon: '🦌', text: 'Hunting or killing animals' },
      { icon: '❌', text: 'Sexual relations' },
      { icon: '💍', text: 'Marriage proposals or contracts' },
      { icon: '🧢', text: 'Covering head (men only)' },
      { icon: '👔', text: 'Wearing stitched clothing (men only)' }
    ]
  },
  'tawaf-sai': {
    title: 'Tawaf & Sa\'i',
    arabicSub: 'الطواف والسعي',
    subtitle: 'Detailed step-by-step guide for Tawaf around the Kaaba and Sa\'i between Safa and Marwah.',
    tawafHeading: 'Tawaf',
    tawafArabic: 'الطواف',
    tawafDesc: 'Tawaf is the ritual of walking around the Kaaba seven times in an anti-clockwise direction. It is a pillar of both Umrah and Hajj.',
    tawafSteps: [
      { num: '1', title: 'Start at the Black Stone', arabic: 'الحجر الأسود', desc: 'Begin at the corner with the Black Stone. Face it, raise your right hand, point towards it and say "Bismillahi Allahu Akbar".', tip: 'If crowded, simply point from a distance' },
      { num: '2', title: 'Circle Anti-Clockwise', arabic: 'الطواف', desc: 'Walk around the Kaaba with it on your left side. Men may perform Raml (brisk walking) in the first three circuits.', tip: 'Keep the Kaaba on your left at all times' },
      { num: '3', title: 'Make Dua During Tawaf', arabic: 'الدعاء', desc: 'Make personal duas throughout. Between the Yamani corner and Black Stone, recite: "Rabbana atina fid-dunya hasanatan..."', tip: 'There are no fixed duas except between the two corners' },
      { num: '4', title: 'Complete Seven Circuits', arabic: 'سبعة أشواط', desc: 'Complete seven full circuits. Each circuit starts and ends at the Black Stone corner.', tip: 'Count each circuit carefully' },
      { num: '5', title: 'Pray Two Rak\'ah', arabic: 'صلاة ركعتين', desc: 'After completing Tawaf, pray two Rak\'ah behind Maqam Ibrahim if possible, or anywhere in the Haram.', tip: 'Recite Surah Al-Kafirun and Surah Al-Ikhlas' },
      { num: '6', title: 'Drink Zamzam', arabic: 'ماء زمزم', desc: 'Proceed to drink Zamzam water, face the Qiblah, and make dua.', tip: 'Zamzam water is for whatever purpose you drink it' }
    ],
    saiHeading: 'Sa\'i',
    saiArabic: 'السعي',
    saiDesc: 'Sa\'i is the ritual of walking seven times between the hills of Safa and Marwah, commemorating Hajar\'s search for water for her son Ismail.',
    saiSteps: [
      { num: '1', title: 'Start at Safa', arabic: 'الصفا', desc: 'Begin at Mount Safa. Recite: "Innas-Safa wal-Marwata min sha\'a\'irillah". Climb Safa, face the Kaaba, raise hands and make dua.', tip: 'This is the starting point - you cannot start from Marwah' },
      { num: '2', title: 'Walk to Marwah', arabic: 'السعي إلى المروة', desc: 'Walk towards Marwah. Men should jog/walk briskly between the two green markers. Make dhikr and dua while walking.', tip: 'Women do not need to jog' },
      { num: '3', title: 'At Marwah', arabic: 'المروة', desc: 'At Marwah, face the Qiblah, raise hands and make dua. This completes one lap.', tip: 'Safa to Marwah = 1 lap, Marwah to Safa = 2nd lap' },
      { num: '4', title: 'Complete Seven Laps', arabic: 'سبعة أشواط', desc: 'Continue walking between Safa and Marwah until you complete 7 laps, ending at Marwah.', tip: 'Count: Safa→Marwah (1), Marwah→Safa (2), etc.' }
    ],
    mistakesHeading: 'Common Mistakes to Avoid',
    mistakes: [
      { pill: 'Tawaf', text: 'Walking in the wrong direction (clockwise instead of anti-clockwise)' },
      { pill: 'Tawaf', text: 'Not starting from the Black Stone line' },
      { pill: 'Tawaf', text: 'Pushing or harming others to touch the Black Stone' },
      { pill: 'Tawaf', text: 'Raising voice excessively or making group duas loudly' },
      { pill: 'Sa\'i', text: 'Starting from Marwah instead of Safa' },
      { pill: 'Sa\'i', text: 'Miscounting the laps' },
      { pill: 'Sa\'i', text: 'Women jogging between the green markers (not required)' },
      { pill: 'Both', text: 'Not being in a state of Wudu for Tawaf' }
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const topicKey = urlParams.get('topic') || 'umrah-steps';
  const data = topicData[topicKey] || topicData['umrah-steps'];

  // Update Page Title
  document.title = `${data.title} | Bismillah Aafiya Tour & Travels`;

  // Update Header Elements
  document.getElementById('detail-title').textContent = data.title;
  document.getElementById('detail-arabic-sub').textContent = data.arabicSub;
  document.getElementById('detail-subtitle').textContent = data.subtitle;

  // Active Pill Button
  document.querySelectorAll('.detail-topic-pills .pill-btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.topic === topicKey);
  });

  const contentArea = document.getElementById('detail-content-area');

  if (topicKey === 'umrah-steps' && data.steps) {
    let html = `
      <div class="guide-top-stats-row">
        ${data.stats.map(s => `
          <div class="stat-pill-card">
            <span class="stat-icon">${s.icon}</span>
            <div>
              <span class="stat-lbl">${s.label}</span>
              <strong class="stat-val">${s.val}</strong>
            </div>
          </div>
        `).join('')}
      </div>

      <h2 class="step-guide-heading">${data.sectionHeading}</h2>

      <div class="accordion-timeline">
    `;

    data.steps.forEach((step, idx) => {
      html += `
        <div class="accordion-card ${idx === 0 ? 'is-open' : ''}">
          <div class="accordion-header" role="button" tabindex="0" aria-expanded="${idx === 0 ? 'true' : 'false'}">
            <div class="step-badge">${step.num}</div>
            <div class="step-header-text">
              <span class="step-arabic-label" lang="ar" dir="rtl">${step.arabic}</span>
              <h3 class="step-title">${step.title}</h3>
              <p class="step-summary">${step.summary}</p>
            </div>
            <button class="accordion-toggle-btn" aria-label="Toggle step details">
              <svg class="arrow-svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 9l-7 7-7-7"/></svg>
            </button>
          </div>

          <div class="accordion-body">
            <div class="accordion-body-inner">
              <p class="step-full-desc">${step.desc}</p>

              <div class="step-tips-box">
                <h4><span class="tip-icon">💡</span> Tips</h4>
                <ul>
                  ${step.tips.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
              </div>

              ${step.mistakes ? `
              <div class="step-mistakes-box">
                <h4><span class="mistake-icon">⚠️</span> Common Mistakes to Avoid</h4>
                <ul>
                  ${step.mistakes.map(m => `<li>${m}</li>`).join('')}
                </ul>
              </div>` : ''}
            </div>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    contentArea.innerHTML = html;

  } else if (topicKey === 'hajj-steps' && data.days) {
    let html = `
      <div class="hajj-types-wrapper">
        <h3 class="hajj-section-subtitle">Types of Hajj</h3>
        <div class="hajj-types-grid">
          ${data.typesOfHajj.map(t => `
            <div class="hajj-type-card">
              <h4>${t.title}</h4>
              <p>${t.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="hajj-pillars-wrapper">
        <h3 class="hajj-section-subtitle">Four Pillars of Hajj</h3>
        <div class="hajj-pillars-grid">
          ${data.pillars.map(p => `
            <div class="hajj-pillar-card">
              <span class="pillar-num">${p.num}</span>
              <span class="pillar-title">${p.title}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <h2 class="step-guide-heading">Day-by-Day Hajj Guide</h2>
    `;

    data.days.forEach(day => {
      html += `
        <div class="hajj-day-group">
          <div class="hajj-day-header-badge">
            <div class="day-badge-left">
              <span class="cal-icon">📅</span>
              <span class="day-tag">${day.dayTag}</span>
            </div>
            <div class="day-badge-right">
              <h3>${day.title}</h3>
              <span class="day-meta">${day.meta}</span>
            </div>
          </div>

          <div class="accordion-timeline">
            ${day.steps.map(step => `
              <div class="accordion-card">
                <div class="accordion-header" role="button" tabindex="0" aria-expanded="false">
                  <div class="step-badge">${step.num}</div>
                  <div class="step-header-text">
                    <span class="step-arabic-label" lang="ar" dir="rtl">${step.arabic}</span>
                    <h3 class="step-title">${step.title}</h3>
                    <p class="step-summary">${step.summary}</p>
                  </div>
                  <button class="accordion-toggle-btn" aria-label="Toggle step details">
                    <svg class="arrow-svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 9l-7 7-7-7"/></svg>
                  </button>
                </div>

                <div class="accordion-body">
                  <div class="accordion-body-inner">
                    <p class="step-full-desc">${step.desc}</p>

                    ${step.tips ? `
                    <div class="step-tips-box">
                      <h4><span class="tip-icon">💡</span> Tips</h4>
                      <ul>
                        ${step.tips.map(tip => `<li>${tip}</li>`).join('')}
                      </ul>
                    </div>` : ''}

                    ${step.mistakes ? `
                    <div class="step-mistakes-box">
                      <h4><span class="mistake-icon">⚠️</span> Common Mistakes to Avoid</h4>
                      <ul>
                        ${step.mistakes.map(m => `<li>${m}</li>`).join('')}
                      </ul>
                    </div>` : ''}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    });

    if (data.mabroor) {
      html += `
        <div class="hajj-mabroor-card text-center">
          <div class="mabroor-moon-icon">🌙</div>
          <h3>${data.mabroor.title}</h3>
          <p>${data.mabroor.sub}</p>
          <div class="mabroor-arabic-box">
            <p lang="ar" dir="rtl">${data.mabroor.arabic}</p>
            <span>${data.mabroor.trans}</span>
          </div>
        </div>
      `;
    }

    contentArea.innerHTML = html;

  } else if (topicKey === 'umrah-duas' && data.duas) {
    let html = `<div class="duas-cards-wrapper">`;

    data.duas.forEach(dua => {
      html += renderDuaCard(dua);
    });

    if (data.sunnahTipBottom) {
      html += `
        <div class="sunnah-tip-banner sunnah-tip-banner--bottom">
          <span class="tip-bulb-icon">💡</span>
          <p>${data.sunnahTipBottom}</p>
        </div>
      `;
    }

    html += `</div>`;
    contentArea.innerHTML = html;

    attachAudioListeners();

  } else if (topicKey === 'hajj-duas' && data.duas) {
    let html = `<div class="duas-cards-wrapper">`;

    if (data.topBannerArafah) {
      html += `
        <div class="arafah-top-badge">
          <div class="badge-star-row">
            <span>${data.topBannerArafah.star}</span>
            <strong>${data.topBannerArafah.title}</strong>
          </div>
          <p>${data.topBannerArafah.hadith}</p>
        </div>
      `;
    }

    if (data.pronunciationNote) {
      html += `
        <div class="pronunciation-bar">
          <p>${data.pronunciationNote}</p>
        </div>
      `;
    }

    data.duas.forEach(dua => {
      html += renderDuaCard(dua);
    });

    if (data.rememberTipBottom) {
      html += `
        <div class="hajj-remember-tip-banner">
          <p>${data.rememberTipBottom}</p>
        </div>
      `;
    }

    html += `</div>`;
    contentArea.innerHTML = html;

    attachAudioListeners();

  } else if (topicKey === 'miqat-ihram' && data.locations) {
    let html = `
      <div class="miqat-section animate-fade-in">
        <h2 class="miqat-main-heading">What is <span class="gold-text">Miqat</span>?</h2>
        <p class="miqat-intro-desc">${data.introText}</p>

        <div class="miqat-locations-grid">
          ${data.locations.map((loc, idx) => `
            <div class="miqat-loc-card anim-delay-${idx}">
              <div class="loc-card-header">
                <span class="loc-pin-icon">📍</span>
                <div>
                  <h4 class="loc-name">${loc.name}</h4>
                  <span class="loc-arabic" lang="ar" dir="rtl">${loc.arabic}</span>
                </div>
              </div>
              <div class="loc-card-footer">
                <span class="loc-dist">📏 ${loc.dist}</span>
                <span class="loc-pilgrims">✈️ ${loc.pilgrims}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="miqat-section animate-fade-in" style="margin-top: 60px;">
        <h2 class="miqat-main-heading">How to Enter <span class="gold-text">Ihram</span></h2>

        <div class="ihram-steps-stack">
          ${data.enterSteps.map((s, idx) => `
            <div class="ihram-step-row anim-delay-${idx}">
              <div class="ihram-step-badge">
                <span class="step-tag">Step ${s.stepNum}</span>
                <span class="step-icon-emoji">${s.icon}</span>
              </div>
              <div class="ihram-step-content">
                <h3 class="step-title">${s.title}</h3>
                <p class="step-desc">${s.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="miqat-section animate-fade-in" style="margin-top: 60px;">
        <div class="text-center" style="margin-bottom: 24px;">
          <span class="important-badge-pill">⚠️ Important</span>
          <h2 class="miqat-main-heading">Prohibitions During <span class="gold-text">Ihram</span></h2>
          <p class="miqat-intro-desc">${data.prohibitionsSub}</p>
        </div>

        <div class="prohibitions-grid">
          ${data.prohibitions.map((p, idx) => `
            <div class="prohibition-card anim-delay-${idx}">
              <span class="prohibit-icon">${p.icon}</span>
              <p class="prohibit-text">${p.text}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    contentArea.innerHTML = html;

  } else if (topicKey === 'tawaf-sai' && data.tawafSteps) {
    // Render Tawaf & Sa'i from the 3 Screenshots!
    let html = `
      <!-- Tawaf Section (Screenshot 3) -->
      <div class="tawaf-section animate-fade-in">
        <div class="section-title-with-icon">
          <span class="title-circle-icon">🔄</span>
          <div>
            <h2 class="tawaf-main-title">${data.tawafHeading} <span class="gold-arabic" lang="ar" dir="rtl">${data.tawafArabic}</span></h2>
          </div>
        </div>
        <p class="tawaf-intro-text">${data.tawafDesc}</p>

        <div class="tawaf-steps-list">
          ${data.tawafSteps.map(s => `
            <div class="step-detail-card">
              <div class="step-card-num-circle">${s.num}</div>
              <div class="step-card-body">
                <div class="step-card-header flex-between">
                  <h3 class="step-card-title">${s.title}</h3>
                  <span class="step-card-arabic" lang="ar" dir="rtl">${s.arabic}</span>
                </div>
                <p class="step-card-desc">${s.desc}</p>
                <div class="step-card-tip-line">
                  <span class="check-tip-icon">☑️</span> ${s.tip}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Sa'i Section (Screenshot 2) -->
      <div class="sai-section animate-fade-in" style="margin-top: 60px;">
        <div class="section-title-with-icon">
          <span class="title-circle-icon">👣</span>
          <div>
            <h2 class="tawaf-main-title">${data.saiHeading} <span class="gold-arabic" lang="ar" dir="rtl">${data.saiArabic}</span></h2>
          </div>
        </div>
        <p class="tawaf-intro-text">${data.saiDesc}</p>

        <div class="tawaf-steps-list">
          ${data.saiSteps.map(s => `
            <div class="step-detail-card">
              <div class="step-card-num-circle">${s.num}</div>
              <div class="step-card-body">
                <div class="step-card-header flex-between">
                  <h3 class="step-card-title">${s.title}</h3>
                  <span class="step-card-arabic" lang="ar" dir="rtl">${s.arabic}</span>
                </div>
                <p class="step-card-desc">${s.desc}</p>
                <div class="step-card-tip-line">
                  <span class="check-tip-icon">☑️</span> ${s.tip}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Common Mistakes to Avoid (Screenshot 1) -->
      <div class="mistakes-section animate-fade-in" style="margin-top: 60px;">
        <div class="text-center" style="margin-bottom: 28px;">
          <span class="important-badge-pill">⚠️ Important</span>
          <h2 class="tawaf-main-title">${data.mistakesHeading}</h2>
        </div>

        <div class="mistakes-pills-grid">
          ${data.mistakes.map(m => `
            <div class="mistake-pill-card">
              <span class="mistake-tag-pill mistake-tag--${m.pill.toLowerCase()}">${m.pill}</span>
              <p class="mistake-text-content">${m.text}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    contentArea.innerHTML = html;

  } else {
    contentArea.innerHTML = `
      <div class="placeholder-topic-box text-center">
        <p class="guide-arabic-kicker" lang="ar" dir="rtl">${data.arabicSub}</p>
        <h2>${data.title}</h2>
        <p>${data.subtitle}</p>
        <div class="placeholder-notice">
          <span>ℹ️</span>
          <p>${data.placeholderNote}</p>
        </div>
      </div>
    `;
  }

  // Attach Accordion Toggle Click Handlers
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const card = header.parentElement;
      const isOpen = card.classList.contains('is-open');
      
      card.classList.toggle('is-open');
      header.setAttribute('aria-expanded', String(!isOpen));
    });

    header.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        header.click();
      }
    });
  });
});

function attachAudioListeners() {
  document.querySelectorAll('.dua-audio-play-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isPlaying = btn.classList.contains('is-playing');
      document.querySelectorAll('.dua-audio-play-btn').forEach(b => b.classList.remove('is-playing'));
      if (!isPlaying) {
        btn.classList.add('is-playing');
      }
    });
  });
}

function renderDuaCard(dua) {
  return `
    <div class="dua-card-box">
      <div class="dua-card-top flex-between">
        <div>
          <h3 class="dua-card-title">${dua.title}</h3>
          <span class="dua-card-subtext">${dua.subtext}</span>
        </div>
        <button class="dua-audio-play-btn" aria-label="Play audio recitation">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
      </div>

      <div class="dua-arabic-block" lang="ar" dir="rtl">
        ${dua.arabic}
      </div>

      <div class="dua-text-group">
        <span class="dua-lbl">TRANSLITERATION</span>
        <p class="dua-trans-text">${dua.transliteration}</p>

        <span class="dua-lbl">TRANSLATION</span>
        <p class="dua-eng-text">${dua.translation}</p>
      </div>
    </div>
  `;
}

// Always-Visible Cursor Tracking Logic across all views
const cursorElement = document.querySelector('.cursor');
if (cursorElement) {
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('pointermove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  const animateCursor = () => {
    cursorX += (mouseX - cursorX) * 0.25;
    cursorY += (mouseY - cursorY) * 0.25;
    cursorElement.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
    requestAnimationFrame(animateCursor);
  };
  animateCursor();
}
