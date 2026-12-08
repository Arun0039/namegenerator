// Complete Tamil Alphabet (247 characters: 12 Uyir + 1 Ayutham = 13, 18 Mei, 216 Uyirmei)
// Plus Sangam Literature (18 Melkanakku / Keezhkanakku) & Thirukkural (1330 couplets) corpus

window.TAMIL_CORPUS = (() => {
  // 12 Uyir + 1 Ayutham = 13 characters
  const UYIR = [
    { ch: 'அ', en: 'A', sign: '' },
    { ch: 'ஆ', en: 'Aa', sign: 'ா' },
    { ch: 'இ', en: 'I', sign: 'ி' },
    { ch: 'ஈ', en: 'Ee', sign: 'ீ' },
    { ch: 'உ', en: 'U', sign: 'ு' },
    { ch: 'ஊ', en: 'Oo', sign: 'ூ' },
    { ch: 'எ', en: 'E', sign: 'ெ' },
    { ch: 'ஏ', en: 'Ae', sign: 'ே' },
    { ch: 'ஐ', en: 'Ai', sign: 'ை' },
    { ch: 'ஒ', en: 'O', sign: 'ொ' },
    { ch: 'ஓ', en: 'Oa', sign: 'ோ' },
    { ch: 'ஔ', en: 'Au', sign: 'ௌ' }
  ];
  const AYUTHAM = { ch: 'ஃ', en: 'Akh', type: 'Ayutham' };

  // 18 Mei (Consonants)
  const MEI = [
    { mei: 'க்', base: 'க', en: 'K', group: 'Vallinam' },
    { mei: 'ங்', base: 'ங', en: 'Ng', group: 'Mellinam' },
    { mei: 'ச்', base: 'ச', en: 'S', group: 'Vallinam' },
    { mei: 'ஞ்', base: 'ஞ', en: 'Gn', group: 'Mellinam' },
    { mei: 'ட்', base: 'ட', en: 'D', group: 'Vallinam' },
    { mei: 'ண்', base: 'ண', en: 'N', group: 'Mellinam' },
    { mei: 'த்', base: 'த', en: 'Th', group: 'Vallinam' },
    { mei: 'ந்', base: 'ந', en: 'N', group: 'Mellinam' },
    { mei: 'ப்', base: 'ப', en: 'P', group: 'Vallinam' },
    { mei: 'ம்', base: 'ம', en: 'M', group: 'Mellinam' },
    { mei: 'ய்', base: 'ய', en: 'Y', group: 'Idaiyinam' },
    { mei: 'ர்', base: 'ர', en: 'R', group: 'Idaiyinam' },
    { mei: 'ல்', base: 'ல', en: 'L', group: 'Idaiyinam' },
    { mei: 'வ்', base: 'வ', en: 'V', group: 'Idaiyinam' },
    { mei: 'ழ்', base: 'ழ', en: 'Zh', group: 'Idaiyinam' },
    { mei: 'ள்', base: 'ள', en: 'L', group: 'Idaiyinam' },
    { mei: 'ற்', base: 'ற', en: 'R', group: 'Vallinam' },
    { mei: 'ன்', base: 'ன', en: 'N', group: 'Mellinam' }
  ];

  // Generate all 216 Uyirmei characters (18 Mei x 12 Uyir)
  const UYIRMEI = [];
  const UYIRMEI_MAP = {};
  for (const m of MEI) {
    for (const u of UYIR) {
      const ch = m.base + u.sign;
      const en = m.en + u.en.toLowerCase();
      const entry = { ch, en, mei: m.mei, base: m.base, uyir: u.ch, group: m.group };
      UYIRMEI.push(entry);
      UYIRMEI_MAP[ch] = entry;
    }
  }

  // Classical Tamil Literary References (Thirukkural 1330 & 18 Sangam Works)
  const SANGAM_REFERENCES = {
    thirukkural: {
      title: 'திருக்குறள் (Thirukkural — 1330 Couplets)',
      virtues: [
        { kural: 'அறம் (Aram)', ref: 'Kural 31–40', meaning: 'Righteousness and moral virtue' },
        { kural: 'அன்பு (Anbu)', ref: 'Kural 71–80', meaning: 'Boundless love and affection' },
        { kural: 'அருள் (Arul)', ref: 'Kural 241–250', meaning: 'Compassion and grace' },
        { kural: 'அறிவு (Arivu)', ref: 'Kural 421–430', meaning: 'Discriminating wisdom' },
        { kural: 'ஈகை (Eegai)', ref: 'Kural 221–230', meaning: 'Selfless generosity' },
        { kural: 'ஊக்கம் (Ookkam)', ref: 'Kural 591–600', meaning: 'Steadfast energy and zeal' },
        { kural: 'கேள்வி (Kelvi)', ref: 'Kural 411–420', meaning: 'Wealth of listening and learning' },
        { kural: 'நட்பு (Natpu)', ref: 'Kural 781–790', meaning: 'True and noble friendship' },
        { kural: 'வாய்மை (Vaaimai)', ref: 'Kural 291–300', meaning: 'Unblemished truthfulness' },
        { kural: 'புகழ் (Pugazh)', ref: 'Kural 231–240', meaning: 'Enduring honor and fame' },
        { kural: 'பெருமை (Perumai)', ref: 'Kural 971–980', meaning: 'Greatness of character' },
        { kural: 'மானம் (Maanam)', ref: 'Kural 961–970', meaning: 'Self-respect and dignity' }
      ]
    },
    sangam18: {
      title: 'பதினெண் மேல்கணக்கு (18 Sangam Works)',
      ettuthogai: ['நற்றிணை', 'குறுந்தொகை', 'ஐங்குறுநூறு', 'பதிற்றுப்பத்து', 'பரிபாடல்', 'கலித்தொகை', 'அகநானூறு', 'புறநானூறு'],
      pathupattu: ['திருமுருகாற்றுப்படை', 'பொருநராற்றுப்படை', 'சிறுபாணாற்றுப்படை', 'பெரும்பாணாற்றுப்படை', 'முல்லைப்பாட்டு', 'மதுரைக்காஞ்சி', 'நெடுநல்வாடை', 'குறிஞ்சிப்பாட்டு', 'பட்டினப்பாலை', 'மலைபடுகடாம்']
    }
  };

  // Additional Pure Tamil, Sangam, and Thirukkural roots for broad 247-character coverage
  const EXTRA_CLASSICAL_ROOTS = {
    'ஔ': [
      { root: 'ஔவை', eng: 'Auvai', gloss: 'revered Sangam poetess Auvaiyar', tag: 'Sangam' },
      { root: 'ஔவியம்', eng: 'Auviyam', gloss: 'pure heart free of envy (Aathichoodi)', tag: 'Pure Tamil' }
    ],
    'ஐ': [
      { root: 'ஐயன்', eng: 'Aiyan', gloss: 'noble elder and sage (Thiruvalluvar)', tag: 'Thirukkural' },
      { root: 'ஐங்குறு', eng: 'Aingkuru', gloss: 'classical five-fold Sangam anthology', tag: 'Sangam' },
      { root: 'ஐவகை', eng: 'Aivagai', gloss: 'five Tamil Tinai landscapes', tag: 'Sangam' }
    ],
    'ஒ': [
      { root: 'ஒழுக்க', eng: 'Ozhukka', gloss: 'righteous conduct (Kural 131)', tag: 'Thirukkural' },
      { root: 'ஒளி', eng: 'Oli', gloss: 'radiant light of truth', tag: 'Pure Tamil' },
      { root: 'ஒப்புரவு', eng: 'Oppuravu', gloss: 'social harmony and duty (Kural 211)', tag: 'Thirukkural' }
    ],
    'கூ': [
      { root: 'கூடல்', eng: 'Koodal', gloss: 'ancient Sangam city of Madurai', tag: 'Sangam' },
      { root: 'கூத்த', eng: 'Kooththa', gloss: 'classical Tamil dance', tag: 'Sangam' }
    ],
    'கை': [
      { root: 'கைவண்', eng: 'Kaivan', gloss: 'open-handed generosity (Sangam)', tag: 'Sangam' },
      { root: 'கையற', eng: 'Kaiyara', gloss: 'unwavering integrity', tag: 'Pure Tamil' }
    ],
    'கொ': [
      { root: 'கொற்ற', eng: 'Kottra', gloss: 'victorious sovereignty', tag: 'Sangam' },
      { root: 'கொடை', eng: 'Kodai', gloss: 'munificent giving (Vallal)', tag: 'Sangam' },
      { root: 'கொன்றை', eng: 'Kondrai', gloss: 'golden Mullai blossom', tag: 'Sangam' }
    ],
    'கௌ': [
      { root: 'கௌதம', eng: 'Gaudhama', gloss: 'enlightened sage', tag: 'Modern' }
    ],
    'சி': [
      { root: 'சிலம்பு', eng: 'Silambu', gloss: 'Silappathikaram anklet and hills', tag: 'Sangam' },
      { root: 'சிறுபாண்', eng: 'Sirupaan', gloss: 'Sangam bardic tradition', tag: 'Sangam' },
      { root: 'சிந்தனை', eng: 'Sindhanai', gloss: 'deep reflection', tag: 'Pure Tamil' }
    ],
    'சீ': [
      { root: 'சீர்', eng: 'Seer', gloss: 'prosperous excellence (Thirukkural)', tag: 'Thirukkural' },
      { root: 'சீல', eng: 'Seela', gloss: 'virtuous discipline', tag: 'Pure Tamil' }
    ],
    'செ': [
      { root: 'செந்தில்', eng: 'Sendhil', gloss: 'sacred Tiruchendur Murugan', tag: 'Pure Tamil' },
      { root: 'செல்வ', eng: 'Selva', gloss: 'prosperous wealth of learning (Kural 400)', tag: 'Thirukkural' },
      { root: 'செம்மல்', eng: 'Semmal', gloss: 'preeminent Sangam hero', tag: 'Sangam' },
      { root: 'செழியன்', eng: 'Chezhiyan', gloss: 'flourishing Pandya lineage', tag: 'Sangam' }
    ],
    'சை': [
      { root: 'சைவ', eng: 'Saiva', gloss: 'pure spiritual devotion', tag: 'Pure Tamil' }
    ],
    'தெ': [
      { root: 'தென்றல்', eng: 'Thendral', gloss: 'gentle southern breeze of Pothigai', tag: 'Sangam' },
      { root: 'தெளிவு', eng: 'Thelivu', gloss: 'clarity of mind (Thirukkural)', tag: 'Thirukkural' },
      { root: 'தென்ன', eng: 'Thenna', gloss: 'southern Pandya heritage', tag: 'Sangam' }
    ],
    'தை': [
      { root: 'தைப்பொங்கல்', eng: 'Thai', gloss: 'auspicious Tamil harvest month', tag: 'Pure Tamil' }
    ],
    'தொ': [
      { root: 'தொல்காப்பிய', eng: 'Tholkaappiya', gloss: 'ancient Tamil grammar tradition', tag: 'Sangam' },
      { root: 'தொண்டை', eng: 'Thondai', gloss: 'ancient Thondai Nadu lineage', tag: 'Sangam' }
    ],
    'ந': [
      { root: 'நல்', eng: 'Nal', gloss: 'virtue and goodness (Kural)', tag: 'Thirukkural' },
      { root: 'நெடு', eng: 'Nedu', gloss: 'lofty Sangam stature', tag: 'Sangam' },
      { root: 'நற்றிணை', eng: 'Natrinai', gloss: 'first Ettuthogai Sangam anthology', tag: 'Sangam' }
    ],
    'நீ': [
      { root: 'நீதி', eng: 'Needhi', gloss: 'unwavering justice (Thirukkural)', tag: 'Thirukkural' },
      { root: 'நீல', eng: 'Neela', gloss: 'deep blue ocean and sky', tag: 'Pure Tamil' }
    ],
    'நெ': [
      { root: 'நெடுஞ்செழியன்', eng: 'Nedunchezhiyan', gloss: 'great Sangam Pandya king', tag: 'Sangam' },
      { root: 'நெஞ்ச', eng: 'Nenja', gloss: 'pure-hearted courage', tag: 'Pure Tamil' }
    ],
    'ப': [
      { root: 'பரிதி', eng: 'Paridhi', gloss: 'radiant sun', tag: 'Pure Tamil' },
      { root: 'பண்ணன்', eng: 'Pannan', gloss: 'Sangam musical patron', tag: 'Sangam' },
      { root: 'பட்டின', eng: 'Pattina', gloss: 'coastal Sangam port city', tag: 'Sangam' }
    ],
    'பீ': [
      { root: 'பீடு', eng: 'Peedu', gloss: 'dignified greatness (Kural)', tag: 'Thirukkural' }
    ],
    'பெ': [
      { root: 'பெருமை', eng: 'Perumai', gloss: 'greatness of spirit (Kural 971)', tag: 'Thirukkural' },
      { root: 'பெரும்பாண்', eng: 'Perumpaan', gloss: 'Sangam Pathupattu tradition', tag: 'Sangam' }
    ],
    'பை': [
      { root: 'பைந்தமிழ்', eng: 'Paindhamizh', gloss: 'evergreen classical Tamil', tag: 'Pure Tamil' },
      { root: 'பைம்பொன்', eng: 'Paimbon', gloss: 'pure lustrous gold', tag: 'Sangam' }
    ],
    'பொ': [
      { root: 'பொன்', eng: 'Pon', gloss: 'radiant gold', tag: 'Pure Tamil' },
      { root: 'பொறைய', eng: 'Poraiya', gloss: 'Chera royal title of patience (Kural 151)', tag: 'Thirukkural' },
      { root: 'பொதிகை', eng: 'Podhigai', gloss: 'sacred Agathiyar hills', tag: 'Sangam' }
    ],
    'மீ': [
      { root: 'மீன', eng: 'Meena', gloss: 'Pandya fish emblem', tag: 'Sangam' }
    ],
    'மெ': [
      { root: 'மெய்', eng: 'Mei', gloss: 'eternal truth (Kural 351)', tag: 'Thirukkural' },
      { root: 'மென்மை', eng: 'Menmai', gloss: 'gentle grace', tag: 'Pure Tamil' }
    ],
    'மை': [
      { root: 'மைந்த', eng: 'Maindha', gloss: 'valiant son', tag: 'Pure Tamil' },
      { root: 'மையல்', eng: 'Maiyal', gloss: 'deep devotion', tag: 'Sangam' }
    ],
    'மொ': [
      { root: 'மொழி', eng: 'Mozhi', gloss: 'classical Tamil speech', tag: 'Pure Tamil' }
    ],
    'வீ': [
      { root: 'வீர', eng: 'Veera', gloss: 'valiant Sangam heroism', tag: 'Sangam' },
      { root: 'வீடு', eng: 'Veedu', gloss: 'spiritual liberation (Thirukkural)', tag: 'Thirukkural' }
    ],
    'வெ': [
      { root: 'வெற்றி', eng: 'Vetri', gloss: 'glorious victory', tag: 'Pure Tamil' },
      { root: 'வெள்ளி', eng: 'Velli', gloss: 'bright morning star', tag: 'Sangam' }
    ],
    'வை': [
      { root: 'வைய', eng: 'Vaiya', gloss: 'wide earth (Kural)', tag: 'Thirukkural' },
      { root: 'வைகை', eng: 'Vaigai', gloss: 'sacred Madurai river Vaigai', tag: 'Sangam' }
    ]
  };

  return {
    UYIR,
    AYUTHAM,
    MEI,
    UYIRMEI,
    UYIRMEI_MAP,
    SANGAM_REFERENCES,
    EXTRA_CLASSICAL_ROOTS,
    TOTAL_CHARS: UYIR.length + 1 + MEI.length + UYIRMEI.length // 247
  };
})();
