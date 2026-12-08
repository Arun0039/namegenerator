// 27 Nakshatras mapped to traditional Tamil starting syllables
const NAKSHATRAS = [
  { id: 'ashwini', tamil: 'அசுவினி', english: 'Ashwini', syllables: ['சு', 'சே', 'சோ', 'ல'] },
  { id: 'bharani', tamil: 'பரணி', english: 'Bharani', syllables: ['லி', 'லு', 'லே', 'லோ'] },
  { id: 'krittika', tamil: 'கார்த்திகை', english: 'Krittika', syllables: ['அ', 'ஆ', 'இ', 'ஈ', 'உ', 'எ'] },
  { id: 'rohini', tamil: 'ரோகிணி', english: 'Rohini', syllables: ['ஓ', 'வ', 'வா', 'வி', 'வு'] },
  { id: 'mrigashira', tamil: 'மிருகசீரிடம்', english: 'Mrigashira', syllables: ['வே', 'வோ', 'க', 'கா', 'கி'] },
  { id: 'ardra', tamil: 'திருவாதிரை', english: 'Ardra', syllables: ['கு', 'கூ', 'ச', 'ஞ'] },
  { id: 'punarvasu', tamil: 'புனர்பூசம்', english: 'Punarvasu', syllables: ['கே', 'கோ', 'க', 'கி'] },
  { id: 'pushya', tamil: 'பூசம்', english: 'Pushya', syllables: ['உ', 'எ', 'ஓ', 'ட'] },
  { id: 'ashlesha', tamil: 'ஆயில்யம்', english: 'Ashlesha', syllables: ['டி', 'டு', 'டே', 'டோ'] },
  { id: 'magha', tamil: 'மகம்', english: 'Magha', syllables: ['ம', 'மா', 'மி', 'மு', 'மே'] },
  { id: 'purva_phalguni', tamil: 'பூரம்', english: 'Purva Phalguni', syllables: ['மோ', 'ட', 'தி', 'து'] },
  { id: 'uttara_phalguni', tamil: 'உத்திரம்', english: 'Uttara Phalguni', syllables: ['தே', 'தோ', 'ப', 'பா', 'பி'] },
  { id: 'hasta', tamil: 'அஸ்தம்', english: 'Hasta', syllables: ['பூ', 'ஷ', 'ண', 'த'] },
  { id: 'chitra', tamil: 'சித்திரை', english: 'Chitra', syllables: ['பே', 'போ', 'ர', 'ரி'] },
  { id: 'swati', tamil: 'சுவாதி', english: 'Swati', syllables: ['ரு', 'ரே', 'ரோ', 'தா'] },
  { id: 'vishakha', tamil: 'விசாகம்', english: 'Vishakha', syllables: ['தி', 'து', 'தே', 'தோ'] },
  { id: 'anuradha', tamil: 'அனுஷம்', english: 'Anuradha', syllables: ['ந', 'நா', 'நி', 'நு', 'நே'] },
  { id: 'jyeshtha', tamil: 'கேட்டை', english: 'Jyeshtha', syllables: ['நோ', 'ய', 'யா', 'யி', 'யு'] },
  { id: 'mula', tamil: 'மூலம்', english: 'Mula', syllables: ['யே', 'யோ', 'ப', 'பா', 'பி'] },
  { id: 'purva_ashadha', tamil: 'பூராடம்', english: 'Purva Ashadha', syllables: ['பு', 'பூ', 'த', 'தா'] },
  { id: 'uttara_ashadha', tamil: 'உத்திராடம்', english: 'Uttara Ashadha', syllables: ['பே', 'போ', 'ச', 'சி'] },
  { id: 'shravana', tamil: 'திருவோணம்', english: 'Shravana', syllables: ['கீ', 'கூ', 'கே', 'கோ'] },
  { id: 'dhanishta', tamil: 'அவிட்டம்', english: 'Dhanishta', syllables: ['க', 'கா', 'கி', 'கு'] },
  { id: 'shatabhisha', tamil: 'சதயம்', english: 'Shatabhisha', syllables: ['கோ', 'ச', 'சா', 'சி', 'சு'] },
  { id: 'purva_bhadrapada', tamil: 'பூரட்டாதி', english: 'Purva Bhadrapada', syllables: ['சே', 'சோ', 'த', 'தா'] },
  { id: 'uttara_bhadrapada', tamil: 'உத்திரட்டாதி', english: 'Uttara Bhadrapada', syllables: ['து', 'ஞ', 'த', 'தி'] },
  { id: 'revati', tamil: 'ரேவதி', english: 'Revati', syllables: ['தே', 'தோ', 'ச', 'சா', 'சி'] }
];

// Curated authentic Tamil & Sangam names (exact starting character match)
const CURATED_NAMES = [
  // தா - Male (Sangam & Pure Tamil)
  { tamil: 'தாமன்', english: 'Thaaman', gender: 'Male', meaning: 'One adorned with a garland; a Sangam-era chieftain', origin_tag: 'Sangam' },
  { tamil: 'தாயங்கண்ணன்', english: 'Thaayankannan', gender: 'Male', meaning: 'Compassionate-eyed one; name of a Sangam-era poet', origin_tag: 'Sangam' },
  { tamil: 'தாயன்', english: 'Thaayan', gender: 'Male', meaning: 'Nurturing and protective one', origin_tag: 'Pure Tamil' },
  { tamil: 'தாயவன்', english: 'Thaayavan', gender: 'Male', meaning: 'Compassionate and benevolent person', origin_tag: 'Pure Tamil' },
  { tamil: 'தாயப்பன்', english: 'Thaayappan', gender: 'Male', meaning: 'One who embodies both motherly care and fatherly strength', origin_tag: 'Pure Tamil' },
  { tamil: 'தாளன்', english: 'Thaalan', gender: 'Male', meaning: 'Persevering and industrious one', origin_tag: 'Pure Tamil' },
  { tamil: 'தாள்வளவன்', english: 'Thaalvalavan', gender: 'Male', meaning: 'Prosperous leader who excels through tireless effort', origin_tag: 'Pure Tamil' },
  { tamil: 'தாள்வேந்தன்', english: 'Thaalvendhan', gender: 'Male', meaning: 'Sovereign known for steadfast perseverance', origin_tag: 'Pure Tamil' },
  { tamil: 'தாள்மன்னன்', english: 'Thaalmannan', gender: 'Male', meaning: 'Ruler who stands firm in effort and duty', origin_tag: 'Pure Tamil' },
  { tamil: 'தாதையன்', english: 'Thaadhaiyan', gender: 'Male', meaning: 'Respected elder or paternal figure', origin_tag: 'Sangam' },
  // தா - Female & Unisex
  { tamil: 'தாமரை', english: 'Thaamarai', gender: 'Female', meaning: 'Sacred lotus flower; symbol of purity', origin_tag: 'Pure Tamil' },
  { tamil: 'தாமரைச்செல்வி', english: 'Thaamaraichelvi', gender: 'Female', meaning: 'Graceful daughter likened to the lotus', origin_tag: 'Pure Tamil' },
  { tamil: 'தாமரைக்கண்ணி', english: 'Thaamaraikkanni', gender: 'Female', meaning: 'One with eyes as serene as a lotus', origin_tag: 'Pure Tamil' },
  { tamil: 'தாமரைமலர்', english: 'Thaamaraimalar', gender: 'Female', meaning: 'Blooming lotus blossom', origin_tag: 'Pure Tamil' },
  { tamil: 'தாழம்பூ', english: 'Thaazhampoo', gender: 'Female', meaning: 'Fragrant coastal Pandanus flower', origin_tag: 'Pure Tamil' },
  { tamil: 'தாரகை', english: 'Thaaragai', gender: 'Female', meaning: 'Shining star in the night sky', origin_tag: 'Pure Tamil' },
  { tamil: 'தாயொளி', english: 'Thaayoli', gender: 'Unisex', meaning: 'Nurturing light and warmth', origin_tag: 'Pure Tamil' },

  // அ
  { tamil: 'அருள்மொழி', english: 'Arulmozhi', gender: 'Unisex', meaning: 'Gracious and benevolent speech; royal Chola title', origin_tag: 'Sangam' },
  { tamil: 'அன்பழகன்', english: 'Anbazhagan', gender: 'Male', meaning: 'One who is handsome through love and kindness', origin_tag: 'Pure Tamil' },
  { tamil: 'அறிவழகன்', english: 'Arivazhagan', gender: 'Male', meaning: 'One graced with wisdom and beauty', origin_tag: 'Pure Tamil' },
  { tamil: 'அமுதன்', english: 'Amudhan', gender: 'Male', meaning: 'Sweet and immortal like nectar', origin_tag: 'Pure Tamil' },
  { tamil: 'அகிலன்', english: 'Agilan', gender: 'Male', meaning: 'Lord of the universe; wide-reaching', origin_tag: 'Pure Tamil' },
  { tamil: 'அதியமான்', english: 'Adhiyamaan', gender: 'Male', meaning: 'Renowned Sangam-era chieftain and patron of poets', origin_tag: 'Sangam' },
  { tamil: 'அருண்மொழிவர்மன்', english: 'Arunmozhivarman', gender: 'Male', meaning: 'Gracious-spoken protector; Chola emperor title', origin_tag: 'Sangam' },
  { tamil: 'அமுதா', english: 'Amudhaa', gender: 'Female', meaning: 'Nectar-like, gentle and pure', origin_tag: 'Pure Tamil' },
  { tamil: 'அருட்செல்வி', english: 'Arutchelvi', gender: 'Female', meaning: 'Blessed and gracious daughter', origin_tag: 'Pure Tamil' },
  { tamil: 'அன்பரசி', english: 'Anbarasi', gender: 'Female', meaning: 'Queen of love and compassion', origin_tag: 'Pure Tamil' },
  { tamil: 'அறிவுச்செல்வி', english: 'Arivuchelvi', gender: 'Female', meaning: 'Wealth of wisdom', origin_tag: 'Pure Tamil' },
  { tamil: 'அல்லி', english: 'Alli', gender: 'Female', meaning: 'Water lily; celebrated in Sangam poetry', origin_tag: 'Sangam' },

  // ஆ
  { tamil: 'ஆதவன்', english: 'Aadhavan', gender: 'Male', meaning: 'The radiant sun', origin_tag: 'Pure Tamil' },
  { tamil: 'ஆழிவேந்தன்', english: 'Aazhivendhan', gender: 'Male', meaning: 'Sovereign of the ocean', origin_tag: 'Sangam' },
  { tamil: 'ஆற்றலரசன்', english: 'Aatralarasan', gender: 'Male', meaning: 'King of strength and capability', origin_tag: 'Pure Tamil' },
  { tamil: 'ஆய்வன்', english: 'Aaivan', gender: 'Male', meaning: 'Thoughtful scholar and seeker', origin_tag: 'Pure Tamil' },
  { tamil: 'ஆனந்தி', english: 'Aanandhi', gender: 'Female', meaning: 'Joyful and serene one', origin_tag: 'Modern' },
  { tamil: 'ஆழிமதி', english: 'Aazhimadhi', gender: 'Female', meaning: 'Moonlight shimmering over the ocean', origin_tag: 'Pure Tamil' },

  // இ
  { tamil: 'இளங்கோ', english: 'Ilango', gender: 'Male', meaning: 'Young prince; author of Silappathikaram', origin_tag: 'Sangam' },
  { tamil: 'இனியன்', english: 'Iniyan', gender: 'Male', meaning: 'Sweet-natured and pleasant person', origin_tag: 'Pure Tamil' },
  { tamil: 'இளவரசன்', english: 'Ilavarasan', gender: 'Male', meaning: 'Young crown prince', origin_tag: 'Pure Tamil' },
  { tamil: 'இளமாறன்', english: 'Ilamaaran', gender: 'Male', meaning: 'Youthful Pandya-style hero', origin_tag: 'Sangam' },
  { tamil: 'இசைச்செல்வன்', english: 'Isaichelvan', gender: 'Male', meaning: 'Master of music and harmony', origin_tag: 'Pure Tamil' },
  { tamil: 'இலக்கியன்', english: 'Ilakkiyan', gender: 'Male', meaning: 'Scholar of classic literature', origin_tag: 'Pure Tamil' },
  { tamil: 'இனியா', english: 'Iniyaa', gender: 'Female', meaning: 'Sweet and gentle', origin_tag: 'Pure Tamil' },
  { tamil: 'இசைமொழி', english: 'Isaimozhi', gender: 'Female', meaning: 'One whose speech is like music', origin_tag: 'Pure Tamil' },
  { tamil: 'இளவேனில்', english: 'Ilavenil', gender: 'Unisex', meaning: 'Early spring season in Tamil poetry', origin_tag: 'Sangam' },

  // உ
  { tamil: 'உதயன்', english: 'Udhayan', gender: 'Male', meaning: 'Rising sun; Sangam Chera king', origin_tag: 'Sangam' },
  { tamil: 'உயிரன்', english: 'Uyiran', gender: 'Male', meaning: 'Full of life and vitality', origin_tag: 'Pure Tamil' },
  { tamil: 'உழவன்', english: 'Uzhavan', gender: 'Male', meaning: 'Cultivator; pillar of Sangam agrarian society', origin_tag: 'Sangam' },
  { tamil: 'உமையாள்', english: 'Umaiyaal', gender: 'Female', meaning: 'Gracious mother goddess', origin_tag: 'Pure Tamil' },

  // க
  { tamil: 'கபிலன்', english: 'Kabilan', gender: 'Male', meaning: 'Renowned Sangam poet Kapilar', origin_tag: 'Sangam' },
  { tamil: 'கதிரவன்', english: 'Kadhiravan', gender: 'Male', meaning: 'The radiant sun', origin_tag: 'Pure Tamil' },
  { tamil: 'கரிகாலன்', english: 'Karikaalan', gender: 'Male', meaning: 'Great Chola emperor of the Sangam age', origin_tag: 'Sangam' },
  { tamil: 'கண்ணன்', english: 'Kannan', gender: 'Male', meaning: 'Beloved one; dear as the eyes', origin_tag: 'Pure Tamil' },
  { tamil: 'கயல்விழி', english: 'Kayalvizhi', gender: 'Female', meaning: 'One with eyes graceful like the Kayal fish', origin_tag: 'Sangam' },
  { tamil: 'கலைச்செல்வி', english: 'Kalaichelvi', gender: 'Female', meaning: 'Wealth of arts and learning', origin_tag: 'Pure Tamil' },
  { tamil: 'கனிமொழி', english: 'Kanimozhi', gender: 'Female', meaning: 'One whose words are sweet as ripe fruit', origin_tag: 'Pure Tamil' },
  { tamil: 'கவிதா', english: 'Kavithaa', gender: 'Female', meaning: 'Poetry and rhythm', origin_tag: 'Modern' },

  // கா
  { tamil: 'காவலன்', english: 'Kaavalan', gender: 'Male', meaning: 'Protector and guardian', origin_tag: 'Pure Tamil' },
  { tamil: 'கார்முகில்', english: 'Kaarmugil', gender: 'Male', meaning: 'Dark rain-bearing cloud; symbol of generosity', origin_tag: 'Sangam' },
  { tamil: 'கார்வேந்தன்', english: 'Kaarvendhan', gender: 'Male', meaning: 'Generous king likened to rain clouds', origin_tag: 'Sangam' },
  { tamil: 'காவிரி', english: 'Kaaviri', gender: 'Female', meaning: 'Sacred river Kaveri; lifeline of Chola land', origin_tag: 'Sangam' },
  { tamil: 'காதம்பரி', english: 'Kaadhambari', gender: 'Female', meaning: 'Melodious songbird', origin_tag: 'Modern' },

  // கி
  { tamil: 'கிள்ளிவளவன்', english: 'Killivalavan', gender: 'Male', meaning: 'Celebrated Sangam Chola king', origin_tag: 'Sangam' },
  { tamil: 'கிள்ளை', english: 'Killai', gender: 'Female', meaning: 'Sweet-voiced parakeet', origin_tag: 'Sangam' },
  { tamil: 'கிருத்திகன்', english: 'Kiruththigan', gender: 'Male', meaning: 'Born under the Krittika star', origin_tag: 'Modern' },

  // கு
  { tamil: 'குமரன்', english: 'Kumaran', gender: 'Male', meaning: 'Youthful prince; Lord Murugan', origin_tag: 'Pure Tamil' },
  { tamil: 'குறளரசன்', english: 'Kuralarasan', gender: 'Male', meaning: 'Sovereign of Thirukkural wisdom', origin_tag: 'Pure Tamil' },
  { tamil: 'குறிஞ்சி', english: 'Kurinji', gender: 'Female', meaning: 'Mountain blossom that blooms once in twelve years', origin_tag: 'Sangam' },
  { tamil: 'குழலி', english: 'Kuzhali', gender: 'Female', meaning: 'One with beautiful tresses; melodious flute', origin_tag: 'Pure Tamil' },

  // ச, சி, சு
  { tamil: 'சங்கரன்', english: 'Sankaran', gender: 'Male', meaning: 'Auspicious and benevolent', origin_tag: 'Modern' },
  { tamil: 'சந்தனன்', english: 'Sandhanan', gender: 'Male', meaning: 'Fragrant as sandalwood', origin_tag: 'Pure Tamil' },
  { tamil: 'சிலம்பன்', english: 'Silamban', gender: 'Male', meaning: 'Chieftain of the hills (Kurinji)', origin_tag: 'Sangam' },
  { tamil: 'சிந்தனை', english: 'Sindhanai', gender: 'Unisex', meaning: 'Deep thought and reflection', origin_tag: 'Pure Tamil' },
  { tamil: 'சுடரொளி', english: 'Sudaroli', gender: 'Unisex', meaning: 'Radiant flame of light', origin_tag: 'Pure Tamil' },
  { tamil: 'சுடர்விழி', english: 'Sudarvizhi', gender: 'Female', meaning: 'One with bright, luminous eyes', origin_tag: 'Pure Tamil' },

  // த, தி, து
  { tamil: 'தமிழ்ச்செல்வன்', english: 'Thamizhchelvan', gender: 'Male', meaning: 'Prosperous son of the Tamil language', origin_tag: 'Pure Tamil' },
  { tamil: 'தென்றல்', english: 'Thendral', gender: 'Unisex', meaning: 'Gentle southern breeze', origin_tag: 'Sangam' },
  { tamil: 'திருமாறன்', english: 'Thirumaaran', gender: 'Male', meaning: 'Noble and auspicious Pandya hero', origin_tag: 'Sangam' },
  { tamil: 'திருவள்ளுவன்', english: 'Thiruvalluvan', gender: 'Male', meaning: 'Revered sage-poet of Thirukkural', origin_tag: 'Sangam' },
  { tamil: 'திங்களொளி', english: 'Thingaloli', gender: 'Unisex', meaning: 'Gentle glow of the moon', origin_tag: 'Pure Tamil' },
  { tamil: 'துளசி', english: 'Thulasi', gender: 'Female', meaning: 'Sacred basil plant', origin_tag: 'Pure Tamil' },
  { tamil: 'துரைவேந்தன்', english: 'Thuraivendhan', gender: 'Male', meaning: 'Lord of the river port or haven', origin_tag: 'Pure Tamil' },

  // ந, நி
  { tamil: 'நக்கீரன்', english: 'Nakkeeran', gender: 'Male', meaning: 'Fearless Sangam poet Nakkeerar', origin_tag: 'Sangam' },
  { tamil: 'நம்பியாரூரன்', english: 'Nambiyaarooran', gender: 'Male', meaning: 'Virtuous devotee of Aaroor', origin_tag: 'Pure Tamil' },
  { tamil: 'நிலவன்', english: 'Nilavan', gender: 'Male', meaning: 'Radiant like the moon', origin_tag: 'Pure Tamil' },
  { tamil: 'நிலா', english: 'Nilaa', gender: 'Female', meaning: 'The serene moon', origin_tag: 'Pure Tamil' },
  { tamil: 'நித்திலன்', english: 'Niththilan', gender: 'Male', meaning: 'Precious pearl', origin_tag: 'Pure Tamil' },
  { tamil: 'நித்திலா', english: 'Niththilaa', gender: 'Female', meaning: 'Pure pearl', origin_tag: 'Pure Tamil' },

  // ப, பா, பு, பூ
  { tamil: 'பாரி', english: 'Paari', gender: 'Male', meaning: 'Legendary Sangam philanthropist Vel Paari', origin_tag: 'Sangam' },
  { tamil: 'பரிதி', english: 'Paridhi', gender: 'Male', meaning: 'The bright sun', origin_tag: 'Pure Tamil' },
  { tamil: 'பாவேந்தன்', english: 'Paavendhan', gender: 'Male', meaning: 'Sovereign of Tamil poetry', origin_tag: 'Pure Tamil' },
  { tamil: 'பாவை', english: 'Paavai', gender: 'Female', meaning: 'Graceful maiden', origin_tag: 'Sangam' },
  { tamil: 'புகழேந்தி', english: 'Pugazhendhi', gender: 'Male', meaning: 'Bearer of fame and honor', origin_tag: 'Pure Tamil' },
  { tamil: 'பூங்குழலி', english: 'Poonguzhali', gender: 'Female', meaning: 'Maiden with flower-adorned tresses', origin_tag: 'Pure Tamil' },

  // ம, மா, மி, மு
  { tamil: 'மதியழகன்', english: 'Madhiyazhagan', gender: 'Male', meaning: 'Handsome as the moon; wise and graceful', origin_tag: 'Pure Tamil' },
  { tamil: 'மணிமாறன்', english: 'Manimaaran', gender: 'Male', meaning: 'Gem-like valiant hero', origin_tag: 'Sangam' },
  { tamil: 'மலர்விழி', english: 'Malarvizhi', gender: 'Female', meaning: 'One with blossom-like eyes', origin_tag: 'Pure Tamil' },
  { tamil: 'மாறன்', english: 'Maaran', gender: 'Male', meaning: 'Valiant Pandya title', origin_tag: 'Sangam' },
  { tamil: 'மாதவி', english: 'Maadhavi', gender: 'Female', meaning: 'Fragrant creeper; celebrated in Silappathikaram', origin_tag: 'Sangam' },
  { tamil: 'மிளிரன்', english: 'Miliran', gender: 'Male', meaning: 'Shining and radiant one', origin_tag: 'Pure Tamil' },
  { tamil: 'முருகன்', english: 'Murugan', gender: 'Male', meaning: 'Eternal beauty and youth; Kurinji deity', origin_tag: 'Sangam' },
  { tamil: 'முல்லை', english: 'Mullai', gender: 'Female', meaning: 'Jasmine flower; symbol of forest landscape', origin_tag: 'Sangam' },

  // வ, வா, வி, வே
  { tamil: 'வள்ளுவன்', english: 'Valluvan', gender: 'Male', meaning: 'Wise sage and poet', origin_tag: 'Sangam' },
  { tamil: 'வளவன்', english: 'Valavan', gender: 'Male', meaning: 'Prosperous Chola ruler', origin_tag: 'Sangam' },
  { tamil: 'வானவன்', english: 'Vaanavan', gender: 'Male', meaning: 'Celestial Chera title', origin_tag: 'Sangam' },
  { tamil: 'வாணி', english: 'Vaani', gender: 'Female', meaning: 'Goddess of speech and learning', origin_tag: 'Modern' },
  { tamil: 'விழியன்', english: 'Vizhiyan', gender: 'Male', meaning: 'Perceptive and watchful one', origin_tag: 'Pure Tamil' },
  { tamil: 'வேந்தன்', english: 'Vendhan', gender: 'Male', meaning: 'Crowned king or sovereign', origin_tag: 'Sangam' },
  { tamil: 'வேல்முருகன்', english: 'Velmurugan', gender: 'Male', meaning: 'Spear-wielding Lord Murugan', origin_tag: 'Pure Tamil' },
  { tamil: 'வேணி', english: 'Veni', gender: 'Female', meaning: 'Braided tresses; flowing river', origin_tag: 'Modern' },

  // ரு, ரே, ரோ, ர, ரி (Modern options)
  { tamil: 'ருத்ரன்', english: 'Rudhran', gender: 'Male', meaning: 'Fierce and protective form of Shiva', origin_tag: 'Modern' },
  { tamil: 'ருத்ரேஷ்', english: 'Rudhresh', gender: 'Male', meaning: 'Lord Shiva, compassionate protector', origin_tag: 'Modern' },
  { tamil: 'ருத்ரவேல்', english: 'Rudhravel', gender: 'Male', meaning: 'Sacred spear of auspicious strength', origin_tag: 'Modern' },
  { tamil: 'ருக்மன்', english: 'Rukman', gender: 'Male', meaning: 'Radiant and golden', origin_tag: 'Modern' },
  { tamil: 'ருத்ரா', english: 'Rudhraa', gender: 'Female', meaning: 'Radiant and powerful', origin_tag: 'Modern' },
  { tamil: 'ருக்மணி', english: 'Rukmani', gender: 'Female', meaning: 'Adorned with gold; radiant', origin_tag: 'Modern' },
  { tamil: 'ரேவந்த்', english: 'Revanth', gender: 'Male', meaning: 'Brilliant and swift', origin_tag: 'Modern' },
  { tamil: 'ரேணுகன்', english: 'Renugan', gender: 'Male', meaning: 'Devoted and noble', origin_tag: 'Modern' },
  { tamil: 'ரேவதி', english: 'Revathi', gender: 'Female', meaning: 'Wealthy and prosperous; 27th Nakshatra', origin_tag: 'Modern' },
  { tamil: 'ரேணுகா', english: 'Renugaa', gender: 'Female', meaning: 'Born of sacred earth', origin_tag: 'Modern' },
  { tamil: 'ரோகித்', english: 'Rohith', gender: 'Male', meaning: 'Reddish glow of the rising sun', origin_tag: 'Modern' },
  { tamil: 'ரோஷன்', english: 'Roshan', gender: 'Male', meaning: 'Bright, shining light', origin_tag: 'Modern' },
  { tamil: 'ரோஹன்', english: 'Rohan', gender: 'Male', meaning: 'Ascending and growing', origin_tag: 'Modern' },
  { tamil: 'ரோமன்', english: 'Roman', gender: 'Male', meaning: 'Strong and steadfast', origin_tag: 'Modern' },
  { tamil: 'ரோகிணி', english: 'Rohini', gender: 'Female', meaning: 'Ascending star; 4th Nakshatra', origin_tag: 'Modern' },
  { tamil: 'ரோஷினி', english: 'Roshini', gender: 'Female', meaning: 'Radiant light', origin_tag: 'Modern' },
  { tamil: 'ரவி', english: 'Ravi', gender: 'Male', meaning: 'The radiant sun', origin_tag: 'Modern' },
  { tamil: 'ரமணன்', english: 'Ramanan', gender: 'Male', meaning: 'Pleasing and serene', origin_tag: 'Modern' },
  { tamil: 'ரிஷி', english: 'Rishi', gender: 'Male', meaning: 'Wise sage', origin_tag: 'Modern' },
  { tamil: 'ரித்விக்', english: 'Rithvik', gender: 'Male', meaning: 'Auspicious scholar', origin_tag: 'Modern' },

  // ல, லி, லு, லே, லோ (Modern options)
  { tamil: 'லக்ஷ்மன்', english: 'Lakshman', gender: 'Male', meaning: 'Auspicious and fortunate', origin_tag: 'Modern' },
  { tamil: 'லலிதா', english: 'Lalithaa', gender: 'Female', meaning: 'Graceful and charming', origin_tag: 'Modern' },
  { tamil: 'லிங்கேஷ்', english: 'Lingesh', gender: 'Male', meaning: 'Lord Shiva', origin_tag: 'Modern' },
  { tamil: 'லிபிகா', english: 'Libikaa', gender: 'Female', meaning: 'Graceful script', origin_tag: 'Modern' },
  { tamil: 'லோகேஷ்', english: 'Lokesh', gender: 'Male', meaning: 'Lord of the world', origin_tag: 'Modern' },
  { tamil: 'லோகித்', english: 'Lohith', gender: 'Male', meaning: 'Radiant red glow', origin_tag: 'Modern' },
  { tamil: 'லோகநாயகி', english: 'Loganaayagi', gender: 'Female', meaning: 'Queen of the universe', origin_tag: 'Modern' },

  // 2020s Stylish Modern Names across popular Tamil letters
  { tamil: 'அத்வைத்', english: 'Adhvaith', gender: 'Male', meaning: 'Unique and non-dual; peerless', origin_tag: 'Modern' },
  { tamil: 'அர்ஜுன்', english: 'Arjun', gender: 'Male', meaning: 'Bright, radiant, and courageous', origin_tag: 'Modern' },
  { tamil: 'அயன்', english: 'Ayaan', gender: 'Male', meaning: 'Auspicious path and gift', origin_tag: 'Modern' },
  { tamil: 'அன்விகா', english: 'Anvikaa', gender: 'Female', meaning: 'Powerful and graceful', origin_tag: 'Modern' },
  { tamil: 'ஆர்யன்', english: 'Aaryan', gender: 'Male', meaning: 'Noble and honorable', origin_tag: 'Modern' },
  { tamil: 'ஆதித்', english: 'Aadhith', gender: 'Male', meaning: 'Radiant sun', origin_tag: 'Modern' },
  { tamil: 'ஆத்யா', english: 'Aadhyaa', gender: 'Female', meaning: 'First power and beginning', origin_tag: 'Modern' },
  { tamil: 'இஷான்', english: 'Ishaan', gender: 'Male', meaning: 'Lord Shiva; northeast radiance', origin_tag: 'Modern' },
  { tamil: 'கவிஷ்', english: 'Kavish', gender: 'Male', meaning: 'King of poets', origin_tag: 'Modern' },
  { tamil: 'கிரிஷ்', english: 'Krish', gender: 'Male', meaning: 'Attractive and joyful', origin_tag: 'Modern' },
  { tamil: 'கிஷான்', english: 'Kishaan', gender: 'Male', meaning: 'Prosperous and bright', origin_tag: 'Modern' },
  { tamil: 'சாய்', english: 'Sai', gender: 'Unisex', meaning: 'Divine grace', origin_tag: 'Modern' },
  { tamil: 'சித்தார்த்', english: 'Siddharth', gender: 'Male', meaning: 'One who has attained his goal', origin_tag: 'Modern' },
  { tamil: 'தனுஷ்', english: 'Dhanush', gender: 'Male', meaning: 'Victorious bow', origin_tag: 'Modern' },
  { tamil: 'தாருண்', english: 'Thaarun', gender: 'Male', meaning: 'Youthful and tender', origin_tag: 'Modern' },
  { tamil: 'தார்ஷன்', english: 'Tharshan', gender: 'Male', meaning: 'Clear vision and insight', origin_tag: 'Modern' },
  { tamil: 'தாரிக்', english: 'Thaarik', gender: 'Male', meaning: 'Morning star; bright pioneer', origin_tag: 'Modern' },
  { tamil: 'தாரா', english: 'Thaaraa', gender: 'Female', meaning: 'Shining star', origin_tag: 'Modern' },
  { tamil: 'தினேஷ்', english: 'Dhinesh', gender: 'Male', meaning: 'Lord of the day; the sun', origin_tag: 'Modern' },
  { tamil: 'திவ்யா', english: 'Dhivyaa', gender: 'Female', meaning: 'Divine radiance', origin_tag: 'Modern' },
  { tamil: 'துருவ்', english: 'Dhruv', gender: 'Male', meaning: 'Steadfast pole star', origin_tag: 'Modern' },
  { tamil: 'நிதின்', english: 'Nithin', gender: 'Male', meaning: 'Master of the right path', origin_tag: 'Modern' },
  { tamil: 'நிகில்', english: 'Nikhil', gender: 'Male', meaning: 'Complete and universal', origin_tag: 'Modern' },
  { tamil: 'பிரணவ்', english: 'Pranav', gender: 'Male', meaning: 'Sacred syllable Om', origin_tag: 'Modern' },
  { tamil: 'மிதுன்', english: 'Mithun', gender: 'Male', meaning: 'Harmonious union', origin_tag: 'Modern' },
  { tamil: 'விஹான்', english: 'Vihaan', gender: 'Male', meaning: 'First ray of dawn', origin_tag: 'Modern' },
  { tamil: 'விவான்', english: 'Vivaan', gender: 'Male', meaning: 'Full of life and morning light', origin_tag: 'Modern' },
  { tamil: 'வேதாந்த்', english: 'Vedhaanth', gender: 'Male', meaning: 'Ultimate wisdom', origin_tag: 'Modern' },
  { tamil: 'யுவன்', english: 'Yuvan', gender: 'Male', meaning: 'Youthful and vibrant', origin_tag: 'Modern' },

  // Stylish (Unique 2020s Trend)
  { tamil: 'அயான்ஷ்', english: 'Ayaansh', gender: 'Male', meaning: 'First ray of light; gift of dawn', origin_tag: 'Stylish' },
  { tamil: 'அத்விக்', english: 'Adhvik', gender: 'Male', meaning: 'Unique and one of a kind', origin_tag: 'Stylish' },
  { tamil: 'ஆரவ்', english: 'Aarav', gender: 'Male', meaning: 'Peaceful and melodious', origin_tag: 'Stylish' },
  { tamil: 'ஆர்யவீர்', english: 'Aaryaveer', gender: 'Male', meaning: 'Noble and brave', origin_tag: 'Stylish' },
  { tamil: 'இவான்', english: 'Ivaan', gender: 'Male', meaning: 'Gracious gift of light', origin_tag: 'Stylish' },
  { tamil: 'கயான்', english: 'Kayaan', gender: 'Male', meaning: 'Royal star and celestial grace', origin_tag: 'Stylish' },
  { tamil: 'கியாஷ்', english: 'Kiyaash', gender: 'Male', meaning: 'Radiant and charismatic', origin_tag: 'Stylish' },
  { tamil: 'கிரிஷிவ்', english: 'Krishiv', gender: 'Male', meaning: 'Harmonious blend of grace and strength', origin_tag: 'Stylish' },
  { tamil: 'சயான்', english: 'Sayaan', gender: 'Male', meaning: 'Kind-hearted companion', origin_tag: 'Stylish' },
  { tamil: 'சியான்', english: 'Siyaan', gender: 'Male', meaning: 'Serene and graceful', origin_tag: 'Stylish' },
  { tamil: 'தக்ஷ்', english: 'Daksh', gender: 'Male', meaning: 'Capable, brilliant, and skilled', origin_tag: 'Stylish' },
  { tamil: 'தாவிஷ்', english: 'Thaavish', gender: 'Male', meaning: 'Luminous and courageous', origin_tag: 'Stylish' },
  { tamil: 'தாருக்', english: 'Thaaruk', gender: 'Male', meaning: 'Star-like and steadfast', origin_tag: 'Stylish' },
  { tamil: 'தாரன்ஷ்', english: 'Thaaransh', gender: 'Male', meaning: 'Part of a shining star', origin_tag: 'Stylish' },
  { tamil: 'தியான்ஷ்', english: 'Dhiyaansh', gender: 'Male', meaning: 'Part of divine radiance', origin_tag: 'Stylish' },
  { tamil: 'நியான்', english: 'Niyaan', gender: 'Male', meaning: 'Guided by light', origin_tag: 'Stylish' },
  { tamil: 'பிரான்ஷ்', english: 'Praansh', gender: 'Male', meaning: 'Full of life and vitality', origin_tag: 'Stylish' },
  { tamil: 'யுவான்ஷ்', english: 'Yuvaansh', gender: 'Male', meaning: 'Youthful energy', origin_tag: 'Stylish' },
  { tamil: 'ரிவான்', english: 'Rivaan', gender: 'Male', meaning: 'Ambitious and self-reliant', origin_tag: 'Stylish' },
  { tamil: 'ரேயான்ஷ்', english: 'Reyaansh', gender: 'Male', meaning: 'Ray of morning sunlight', origin_tag: 'Stylish' },
  { tamil: 'ருத்ரான்ஷ்', english: 'Rudhraansh', gender: 'Male', meaning: 'Part of auspicious strength', origin_tag: 'Stylish' },
  { tamil: 'ரோஹிவ்', english: 'Rohiv', gender: 'Male', meaning: 'Rising and radiant', origin_tag: 'Stylish' },
  { tamil: 'லியான்', english: 'Liyaan', gender: 'Male', meaning: 'Soft glow and serenity', origin_tag: 'Stylish' },
  { tamil: 'வியான்', english: 'Viyaan', gender: 'Male', meaning: 'Full of life and creative energy', origin_tag: 'Stylish' },
  { tamil: 'விவான்ஷ்', english: 'Vivaansh', gender: 'Male', meaning: 'Part of morning sunbeams', origin_tag: 'Stylish' },
  { tamil: 'வேதான்ஷ்', english: 'Vedhaansh', gender: 'Male', meaning: 'Essence of wisdom', origin_tag: 'Stylish' },
  { tamil: 'அனாயா', english: 'Anaayaa', gender: 'Female', meaning: 'Caring and graceful', origin_tag: 'Stylish' },
  { tamil: 'ஆத்விகா', english: 'Aadhvikaa', gender: 'Female', meaning: 'Unique and peerless', origin_tag: 'Stylish' },
  { tamil: 'இனாயா', english: 'Inaayaa', gender: 'Female', meaning: 'Empathetic and kind', origin_tag: 'Stylish' },
  { tamil: 'கியாரா', english: 'Kiyaaraa', gender: 'Female', meaning: 'Bright and clear', origin_tag: 'Stylish' },
  { tamil: 'சனாயா', english: 'Sanaayaa', gender: 'Female', meaning: 'First ray of the sun', origin_tag: 'Stylish' },
  { tamil: 'தாரிகா', english: 'Thaarikaa', gender: 'Female', meaning: 'Little shining star', origin_tag: 'Stylish' },
  { tamil: 'தியாரா', english: 'Dhiyaaraa', gender: 'Female', meaning: 'Crowned with light', origin_tag: 'Stylish' },
  { tamil: 'நியாரா', english: 'Niyaaraa', gender: 'Female', meaning: 'Unique and radiant', origin_tag: 'Stylish' },
  { tamil: 'மிரா', english: 'Miraa', gender: 'Female', meaning: 'Prosperous and serene', origin_tag: 'Stylish' },
  { tamil: 'ரையா', english: 'Raiyaa', gender: 'Female', meaning: 'Flowing melody', origin_tag: 'Stylish' },
  { tamil: 'வியானா', english: 'Viyaanaa', gender: 'Female', meaning: 'Creative and vibrant', origin_tag: 'Stylish' },

  // Murugan & Spiritual Names (முருகன் பெயர்கள்)
  { tamil: 'அறுமுகன்', english: 'Arumugan', gender: 'Male', meaning: 'Six-faced Lord Murugan', origin_tag: 'Murugan' },
  { tamil: 'அருணகிரி', english: 'Arunagiri', gender: 'Male', meaning: 'Devotee-poet of Thiruppugazh on Murugan', origin_tag: 'Murugan' },
  { tamil: 'ஆறுமுகம்', english: 'Aarumugam', gender: 'Male', meaning: 'Six-faced Lord Murugan', origin_tag: 'Murugan' },
  { tamil: 'ஆறுபடைவேலன்', english: 'Aarupadaivelan', gender: 'Male', meaning: 'Lord of the six sacred abodes of Murugan', origin_tag: 'Murugan' },
  { tamil: 'இளமுருகன்', english: 'Ilamurugan', gender: 'Male', meaning: 'Ever-youthful Lord Murugan', origin_tag: 'Murugan' },
  { tamil: 'கந்தன்', english: 'Kandhan', gender: 'Male', meaning: 'Lord Murugan (Skanda)', origin_tag: 'Murugan' },
  { tamil: 'கந்தவேல்', english: 'Kandhavel', gender: 'Male', meaning: 'Sacred spear of Lord Kandhan', origin_tag: 'Murugan' },
  { tamil: 'கதிர்வேல்', english: 'Kadhirvel', gender: 'Male', meaning: 'Radiant spear of Murugan', origin_tag: 'Murugan' },
  { tamil: 'கதிர்வேலன்', english: 'Kadhirvelan', gender: 'Male', meaning: 'Bearer of the radiant Vel', origin_tag: 'Murugan' },
  { tamil: 'கடம்பன்', english: 'Kadamban', gender: 'Male', meaning: 'Lord Murugan adorned with Kadamba garlands', origin_tag: 'Murugan' },
  { tamil: 'கார்த்திக்', english: 'Karthik', gender: 'Male', meaning: 'Son of the Krittika stars; Murugan', origin_tag: 'Murugan' },
  { tamil: 'கார்த்திகேயன்', english: 'Karthikeyan', gender: 'Male', meaning: 'Lord Murugan raised by the Krittikas', origin_tag: 'Murugan' },
  { tamil: 'காவடிவேலன்', english: 'Kaavadivelan', gender: 'Male', meaning: 'Murugan worshipped with Kavadi devotion', origin_tag: 'Murugan' },
  { tamil: 'குமரவேல்', english: 'Kumaravel', gender: 'Male', meaning: 'Youthful spear-bearer Murugan', origin_tag: 'Murugan' },
  { tamil: 'குகன்', english: 'Guhan', gender: 'Male', meaning: 'Dweller in the heart; Lord Murugan', origin_tag: 'Murugan' },
  { tamil: 'குறிஞ்சிக்கோ', english: 'Kurinjikko', gender: 'Male', meaning: 'Sovereign of the Kurinji hills (Murugan)', origin_tag: 'Murugan' },
  { tamil: 'குறிஞ்சிவேலன்', english: 'Kurinjivelan', gender: 'Male', meaning: 'Hill-lord Murugan wielding the Vel', origin_tag: 'Murugan' },
  { tamil: 'சரவணன்', english: 'Saravanan', gender: 'Male', meaning: 'Born in the sacred Saravana reed pond', origin_tag: 'Murugan' },
  { tamil: 'சரவணபவன்', english: 'Saravanabhavan', gender: 'Male', meaning: 'Six-syllabled Lord Saravanabhava', origin_tag: 'Murugan' },
  { tamil: 'சண்முகன்', english: 'Shanmugan', gender: 'Male', meaning: 'Six-faced Lord Murugan', origin_tag: 'Murugan' },
  { tamil: 'சக்திவேல்', english: 'Sakthivel', gender: 'Male', meaning: 'Divine Vel bestowed by Goddess Sakthi', origin_tag: 'Murugan' },
  { tamil: 'சாமிநாதன்', english: 'Saaminaadhan', gender: 'Male', meaning: 'Preceptor-lord of Swamimalai', origin_tag: 'Murugan' },
  { tamil: 'சிவகுமரன்', english: 'Sivakumaran', gender: 'Male', meaning: 'Beloved son of Lord Shiva', origin_tag: 'Murugan' },
  { tamil: 'சிங்காரவேலன்', english: 'Singaaravelan', gender: 'Male', meaning: 'Graceful and handsome Vel-bearer', origin_tag: 'Murugan' },
  { tamil: 'சுப்பிரமணியன்', english: 'Subramaniyan', gender: 'Male', meaning: 'Supreme spiritual radiance; Murugan', origin_tag: 'Murugan' },
  { tamil: 'செந்தில்', english: 'Sendhil', gender: 'Male', meaning: 'Lord Murugan of Tiruchendur', origin_tag: 'Murugan' },
  { tamil: 'செந்தில்நாதன்', english: 'Sendhilnaadhan', gender: 'Male', meaning: 'Lord of Tiruchendur', origin_tag: 'Murugan' },
  { tamil: 'செந்தில்வேல்', english: 'Sendhilvel', gender: 'Male', meaning: 'Sacred Vel of Tiruchendur', origin_tag: 'Murugan' },
  { tamil: 'செவ்வேள்', english: 'Sevvel', gender: 'Male', meaning: 'Sangam-era name of Lord Murugan', origin_tag: 'Murugan' },
  { tamil: 'சேயோன்', english: 'Seyon', gender: 'Male', meaning: 'Tolkappiyam name for Murugan of the hills', origin_tag: 'Murugan' },
  { tamil: 'சேனாதிபதி', english: 'Senaadhibadhi', gender: 'Male', meaning: 'Commander of the celestial hosts', origin_tag: 'Murugan' },
  { tamil: 'தண்டபாணி', english: 'Dhandapaani', gender: 'Male', meaning: 'Palani Murugan holding the sacred staff', origin_tag: 'Murugan' },
  { tamil: 'தணிகைவேலன்', english: 'Thanigaivelan', gender: 'Male', meaning: 'Lord Murugan of Thiruthani', origin_tag: 'Murugan' },
  { tamil: 'தாரகாரி', english: 'Thaarakaari', gender: 'Male', meaning: 'Vanquisher of demon Thaaraka; Murugan', origin_tag: 'Murugan' },
  { tamil: 'தாமரைவேலன்', english: 'Thaamaraivelan', gender: 'Male', meaning: 'Lotus-pure Murugan wielding the Vel', origin_tag: 'Murugan' },
  { tamil: 'திருமுருகன்', english: 'Thirumurugan', gender: 'Male', meaning: 'Auspicious Lord Murugan', origin_tag: 'Murugan' },
  { tamil: 'தெய்வானை', english: 'Dheivaanai', gender: 'Female', meaning: 'Consort of Lord Murugan', origin_tag: 'Murugan' },
  { tamil: 'தேவசேனாபதி', english: 'Devasenaabadhi', gender: 'Male', meaning: 'Commander of the Devas; Murugan', origin_tag: 'Murugan' },
  { tamil: 'பழனிவேல்', english: 'Pazhanivel', gender: 'Male', meaning: 'Sacred Vel of Palani hills', origin_tag: 'Murugan' },
  { tamil: 'பழனியப்பன்', english: 'Pazhaniyappan', gender: 'Male', meaning: 'Father-lord of Palani', origin_tag: 'Murugan' },
  { tamil: 'பாலமுருகன்', english: 'Baalamurugan', gender: 'Male', meaning: 'Child-form of Lord Murugan', origin_tag: 'Murugan' },
  { tamil: 'பாலசுப்பிரமணியன்', english: 'Baalasubramaniyan', gender: 'Male', meaning: 'Youthful Lord Subramaniya', origin_tag: 'Murugan' },
  { tamil: 'மயில்வாகனன்', english: 'Mayilvaaganan', gender: 'Male', meaning: 'One who rides the sacred peacock', origin_tag: 'Murugan' },
  { tamil: 'மயிலன்', english: 'Mayilan', gender: 'Male', meaning: 'Lord of the peacock mount', origin_tag: 'Murugan' },
  { tamil: 'மால்மருகன்', english: 'Maalmarugan', gender: 'Male', meaning: 'Nephew of Thirumal; Murugan', origin_tag: 'Murugan' },
  { tamil: 'முருகவேல்', english: 'Murugavel', gender: 'Male', meaning: 'Lord Murugan holding the Vel', origin_tag: 'Murugan' },
  { tamil: 'முருகு', english: 'Murugu', gender: 'Unisex', meaning: 'Eternal beauty, fragrance, and youth', origin_tag: 'Murugan' },
  { tamil: 'முருகேசன்', english: 'Murugesan', gender: 'Male', meaning: 'Supreme Lord Murugan', origin_tag: 'Murugan' },
  { tamil: 'முத்துக்குமரன்', english: 'Muththukumaran', gender: 'Male', meaning: 'Pearl-like youthful Murugan', origin_tag: 'Murugan' },
  { tamil: 'வடிவேல்', english: 'Vadivel', gender: 'Male', meaning: 'Sharp and radiant Vel of Murugan', origin_tag: 'Murugan' },
  { tamil: 'வடிவேலன்', english: 'Vadivelan', gender: 'Male', meaning: 'Wielder of the radiant Vel', origin_tag: 'Murugan' },
  { tamil: 'வள்ளி', english: 'Valli', gender: 'Female', meaning: 'Beloved Kurinji consort of Murugan', origin_tag: 'Murugan' },
  { tamil: 'வள்ளிமணாளன்', english: 'Vallimanaalan', gender: 'Male', meaning: 'Beloved spouse of Valli; Murugan', origin_tag: 'Murugan' },
  { tamil: 'விசாகன்', english: 'Visaagan', gender: 'Male', meaning: 'Born under Vishakha star; Murugan', origin_tag: 'Murugan' },
  { tamil: 'வேல்', english: 'Vel', gender: 'Unisex', meaning: 'Sacred victorious spear of Murugan', origin_tag: 'Murugan' },
  { tamil: 'வேலப்பன்', english: 'Velappan', gender: 'Male', meaning: 'Father-lord wielding the Vel', origin_tag: 'Murugan' },
  { tamil: 'ஷண்முகன்', english: 'Shanmugan', gender: 'Male', meaning: 'Six-faced Lord Murugan', origin_tag: 'Murugan' },

  // Additional curated names for new quick-pick characters
  { tamil: 'எழிலன்', english: 'Ezhilan', gender: 'Male', meaning: 'Graceful and handsome', origin_tag: 'Pure Tamil' },
  { tamil: 'எழிலரசி', english: 'Ezhilarasi', gender: 'Female', meaning: 'Queen of beauty and grace', origin_tag: 'Pure Tamil' },
  { tamil: 'ஏந்தல்', english: 'Endhal', gender: 'Male', meaning: 'Noble eminence; Sangam title', origin_tag: 'Sangam' },
  { tamil: 'ஐயப்பன்', english: 'Aiyappan', gender: 'Male', meaning: 'Revered lord of harmony', origin_tag: 'Pure Tamil' },
  { tamil: 'ஓவியன்', english: 'Oviyan', gender: 'Male', meaning: 'Master artist', origin_tag: 'Pure Tamil' },
  { tamil: 'ஓவியா', english: 'Oviyaa', gender: 'Female', meaning: 'Living work of art', origin_tag: 'Pure Tamil' },
  { tamil: 'கீர்த்திவாசன்', english: 'Keerththivaasan', gender: 'Male', meaning: 'Dweller in lasting fame', origin_tag: 'Modern' },
  { tamil: 'கேசவன்', english: 'Kesavan', gender: 'Male', meaning: 'Radiant and auspicious', origin_tag: 'Modern' },
  { tamil: 'கோகுல்', english: 'Gokul', gender: 'Male', meaning: 'Joyful and serene abode', origin_tag: 'Modern' },
  { tamil: 'கோதை', english: 'Kodhai', gender: 'Female', meaning: 'Garlanded poetess Andal', origin_tag: 'Sangam' },
  { tamil: 'சாதனா', english: 'Saadhanaa', gender: 'Female', meaning: 'Dedicated achievement', origin_tag: 'Modern' },
  { tamil: 'சேரன்', english: 'Cheran', gender: 'Male', meaning: 'Sovereign of the Chera dynasty', origin_tag: 'Sangam' },
  { tamil: 'சோழன்', english: 'Chozhan', gender: 'Male', meaning: 'Sovereign of the Chola dynasty', origin_tag: 'Sangam' },
  { tamil: 'தேவன்', english: 'Devan', gender: 'Male', meaning: 'Divine and noble', origin_tag: 'Pure Tamil' },
  { tamil: 'தோழன்', english: 'Thozhan', gender: 'Male', meaning: 'True and loyal friend', origin_tag: 'Pure Tamil' },
  { tamil: 'நாவலன்', english: 'Naavalan', gender: 'Male', meaning: 'Eloquent Tamil scholar', origin_tag: 'Sangam' },
  { tamil: 'மேகன்', english: 'Megan', gender: 'Male', meaning: 'Generous like the rain cloud', origin_tag: 'Pure Tamil' },
  { tamil: 'மோகன்', english: 'Mohan', gender: 'Male', meaning: 'Charming and graceful', origin_tag: 'Modern' },
  { tamil: 'யாழினி', english: 'Yaazhini', gender: 'Female', meaning: 'Sweet melody of the ancient Yaazh harp', origin_tag: 'Pure Tamil' },
  { tamil: 'யாழன்', english: 'Yaazhan', gender: 'Male', meaning: 'Master of the Yaazh harp', origin_tag: 'Sangam' },
  { tamil: 'யுவராஜ்', english: 'Yuvaraj', gender: 'Male', meaning: 'Young crown prince', origin_tag: 'Modern' }
];

// Combinatorial Pure Tamil / Sangam prefixes mapped by exact starting character
const PREFIX_ROOTS = {
  'அ': [
    { root: 'அருள்', eng: 'Arul', gloss: 'grace and compassion', tag: 'Pure Tamil' },
    { root: 'அன்பு', eng: 'Anbu', gloss: 'love and kindness', tag: 'Pure Tamil' },
    { root: 'அறிவு', eng: 'Arivu', gloss: 'wisdom and intellect', tag: 'Pure Tamil' },
    { root: 'அமுத', eng: 'Amudha', gloss: 'immortal nectar', tag: 'Pure Tamil' },
    { root: 'அழக', eng: 'Azhaga', gloss: 'beauty and grace', tag: 'Pure Tamil' }
  ],
  'ஆ': [
    { root: 'ஆழி', eng: 'Aazhi', gloss: 'vast ocean', tag: 'Sangam' },
    { root: 'ஆற்றல்', eng: 'Aatral', gloss: 'strength and vigor', tag: 'Pure Tamil' },
    { root: 'ஆதவ', eng: 'Aadhava', gloss: 'radiant sun', tag: 'Pure Tamil' }
  ],
  'இ': [
    { root: 'இள', eng: 'Ila', gloss: 'youthful vitality', tag: 'Sangam' },
    { root: 'இசை', eng: 'Isai', gloss: 'melody and harmony', tag: 'Pure Tamil' },
    { root: 'இனிய', eng: 'Iniya', gloss: 'sweetness and warmth', tag: 'Pure Tamil' }
  ],
  'உ': [
    { root: 'உதய', eng: 'Udhaya', gloss: 'rising dawn', tag: 'Pure Tamil' },
    { root: 'உயிர்', eng: 'Uyir', gloss: 'life and spirit', tag: 'Pure Tamil' }
  ],
  'க': [
    { root: 'கதிர்', eng: 'Kadhir', gloss: 'sunbeam', tag: 'Pure Tamil' },
    { root: 'கலை', eng: 'Kalai', gloss: 'arts and learning', tag: 'Pure Tamil' },
    { root: 'கவி', eng: 'Kavi', gloss: 'poetry', tag: 'Pure Tamil' },
    { root: 'கனி', eng: 'Kani', gloss: 'sweet fruit', tag: 'Pure Tamil' }
  ],
  'கா': [
    { root: 'கார்', eng: 'Kaar', gloss: 'rain-bearing cloud', tag: 'Sangam' },
    { root: 'காவிரி', eng: 'Kaaviri', gloss: 'sacred river Kaveri', tag: 'Sangam' }
  ],
  'கி': [
    { root: 'கிள்ளி', eng: 'Killi', gloss: 'Chola royal lineage', tag: 'Sangam' }
  ],
  'கு': [
    { root: 'குமர', eng: 'Kumara', gloss: 'youthful nobility', tag: 'Pure Tamil' },
    { root: 'குறிஞ்சி', eng: 'Kurinji', gloss: 'mountain blossom', tag: 'Sangam' },
    { root: 'குறள்', eng: 'Kural', gloss: 'classical wisdom', tag: 'Pure Tamil' }
  ],
  'ச': [
    { root: 'சந்தன', eng: 'Sandhana', gloss: 'fragrant sandalwood', tag: 'Pure Tamil' }
  ],
  'சி': [
    { root: 'சிலம்பு', eng: 'Silambu', gloss: 'anklet and hill', tag: 'Sangam' },
    { root: 'சிந்தனை', eng: 'Sindhanai', gloss: 'noble thought', tag: 'Pure Tamil' }
  ],
  'சு': [
    { root: 'சுடர்', eng: 'Sudar', gloss: 'radiant flame', tag: 'Pure Tamil' }
  ],
  'த': [
    { root: 'தமிழ்', eng: 'Thamizh', gloss: 'classical Tamil', tag: 'Pure Tamil' },
    { root: 'தவ', eng: 'Thava', gloss: 'spiritual penance', tag: 'Pure Tamil' }
  ],
  'தா': [
    { root: 'தாமரை', eng: 'Thaamarai', gloss: 'sacred lotus', tag: 'Pure Tamil' },
    { root: 'தார்', eng: 'Thaar', gloss: 'victory garland and vanguard', tag: 'Sangam' },
    { root: 'தானை', eng: 'Thaanai', gloss: 'mighty warrior host', tag: 'Sangam' },
    { root: 'தாழை', eng: 'Thaazhai', gloss: 'coastal screw-pine bloom', tag: 'Pure Tamil' }
  ],
  'தி': [
    { root: 'திரு', eng: 'Thiru', gloss: 'auspicious grace', tag: 'Sangam' },
    { root: 'திங்கள்', eng: 'Thingal', gloss: 'crescent moon', tag: 'Sangam' }
  ],
  'து': [
    { root: 'துரை', eng: 'Thurai', gloss: 'river haven', tag: 'Pure Tamil' },
    { root: 'துளசி', eng: 'Thulasi', gloss: 'sacred basil', tag: 'Pure Tamil' }
  ],
  'ந': [
    { root: 'நல்', eng: 'Nal', gloss: 'virtue and goodness', tag: 'Sangam' },
    { root: 'நெடு', eng: 'Nedu', gloss: 'lofty stature', tag: 'Sangam' }
  ],
  'நி': [
    { root: 'நிலா', eng: 'Nilaa', gloss: 'serene moon', tag: 'Pure Tamil' },
    { root: 'நித்தில', eng: 'Niththila', gloss: 'pure pearl', tag: 'Pure Tamil' }
  ],
  'ப': [
    { root: 'பரிதி', eng: 'Paridhi', gloss: 'bright sun', tag: 'Pure Tamil' },
    { root: 'பண்ணன்', eng: 'Pannan', gloss: 'musical patron', tag: 'Sangam' }
  ],
  'பா': [
    { root: 'பா', eng: 'Paa', gloss: 'classical verse', tag: 'Pure Tamil' }
  ],
  'பு': [
    { root: 'புகழ்', eng: 'Pugazh', gloss: 'fame and honor', tag: 'Pure Tamil' }
  ],
  'பூ': [
    { root: 'பூ', eng: 'Poo', gloss: 'blossom', tag: 'Pure Tamil' }
  ],
  'ம': [
    { root: 'மதி', eng: 'Madhi', gloss: 'moon and wisdom', tag: 'Pure Tamil' },
    { root: 'மணி', eng: 'Mani', gloss: 'precious gem', tag: 'Pure Tamil' },
    { root: 'மலர்', eng: 'Malar', gloss: 'blooming flower', tag: 'Pure Tamil' }
  ],
  'மா': [
    { root: 'மா', eng: 'Maa', gloss: 'greatness', tag: 'Sangam' },
    { root: 'மாற', eng: 'Maara', gloss: 'valiant Pandya spirit', tag: 'Sangam' }
  ],
  'மு': [
    { root: 'முத்து', eng: 'Muththu', gloss: 'lustrous pearl', tag: 'Pure Tamil' },
    { root: 'முல்லை', eng: 'Mullai', gloss: 'forest jasmine', tag: 'Sangam' }
  ],
  'வ': [
    { root: 'வள', eng: 'Vala', gloss: 'abundance and prosperity', tag: 'Sangam' },
    { root: 'வண்', eng: 'Van', gloss: 'generosity', tag: 'Sangam' }
  ],
  'வா': [
    { root: 'வான்', eng: 'Vaan', gloss: 'boundless sky', tag: 'Pure Tamil' }
  ],
  'வி': [
    { root: 'விழி', eng: 'Vizhi', gloss: 'clear vision', tag: 'Pure Tamil' },
    { root: 'விண்', eng: 'Vin', gloss: 'celestial sky', tag: 'Pure Tamil' }
  ],
  'வே': [
    { root: 'வேல்', eng: 'Vel', gloss: 'victorious spear', tag: 'Sangam' },
    { root: 'வேந்த', eng: 'Vendha', gloss: 'sovereign grace', tag: 'Sangam' },
    { root: 'வேங்கை', eng: 'Vengai', gloss: 'mighty tiger and kino tree', tag: 'Sangam' },
    { root: 'வேணி', eng: 'Veni', gloss: 'flowing stream', tag: 'Pure Tamil' },
    { root: 'வேத', eng: 'Vedha', gloss: 'sacred wisdom', tag: 'Pure Tamil' }
  ],
  'ரு': [
    { root: 'ருத்ர', eng: 'Rudhra', gloss: 'auspicious strength', tag: 'Modern' },
    { root: 'ருக்ம', eng: 'Rukma', gloss: 'golden radiance', tag: 'Modern' },
    { root: 'ருசி', eng: 'Ruchi', gloss: 'delight and charm', tag: 'Modern' },
    { root: 'ருது', eng: 'Rudhu', gloss: 'sacred season', tag: 'Modern' },
    { root: 'ருப', eng: 'Ruba', gloss: 'graceful form', tag: 'Modern' }
  ],
  'ரே': [
    { root: 'ரேவ', eng: 'Reva', gloss: 'brilliant flow', tag: 'Modern' },
    { root: 'ரேணு', eng: 'Renu', gloss: 'sacred earth', tag: 'Modern' },
    { root: 'ரேக', eng: 'Rekha', gloss: 'luminous line', tag: 'Modern' },
    { root: 'ரேவந்த', eng: 'Revantha', gloss: 'swift brilliance', tag: 'Modern' },
    { root: 'ரேணுக', eng: 'Renuga', gloss: 'devoted grace', tag: 'Modern' }
  ],
  'ரோ': [
    { root: 'ரோகித்', eng: 'Rohith', gloss: 'rising sun glow', tag: 'Modern' },
    { root: 'ரோஷன்', eng: 'Roshan', gloss: 'shining light', tag: 'Modern' },
    { root: 'ரோஹ', eng: 'Roha', gloss: 'ascending spirit', tag: 'Modern' },
    { root: 'ரோஜா', eng: 'Rojaa', gloss: 'fragrant rose blossom', tag: 'Modern' },
    { root: 'ரோம', eng: 'Roma', gloss: 'steadfast strength', tag: 'Modern' }
  ],
  'ர': [
    { root: 'ரவி', eng: 'Ravi', gloss: 'radiant sun', tag: 'Modern' },
    { root: 'ரமண', eng: 'Ramana', gloss: 'serene joy', tag: 'Modern' },
    { root: 'ரகு', eng: 'Raghu', gloss: 'swift nobility', tag: 'Modern' },
    { root: 'ரத்ன', eng: 'Rathna', gloss: 'precious gem', tag: 'Modern' },
    { root: 'ரஞ்சித', eng: 'Ranjitha', gloss: 'delightful grace', tag: 'Modern' }
  ],
  'ரி': [
    { root: 'ரிஷி', eng: 'Rishi', gloss: 'wise sage', tag: 'Modern' },
    { root: 'ரித்வ', eng: 'Rithva', gloss: 'auspicious truth', tag: 'Modern' },
    { root: 'ரிஷப', eng: 'Rishaba', gloss: 'noble strength', tag: 'Modern' },
    { root: 'ரித்', eng: 'Rith', gloss: 'sacred rhythm', tag: 'Modern' },
    { root: 'ரியா', eng: 'Riyaa', gloss: 'melodious grace', tag: 'Modern' }
  ],
  'ல': [
    { root: 'லக்ஷ்ம', eng: 'Lakshma', gloss: 'auspicious fortune', tag: 'Modern' },
    { root: 'லலித', eng: 'Lalitha', gloss: 'gentle beauty', tag: 'Modern' },
    { root: 'லாவண்ய', eng: 'Laavanya', gloss: 'graceful charm', tag: 'Modern' },
    { root: 'லக்ச', eng: 'Laksha', gloss: 'noble aim', tag: 'Modern' },
    { root: 'லய', eng: 'Laya', gloss: 'musical harmony', tag: 'Modern' }
  ],
  'லி': [
    { root: 'லிங்க', eng: 'Linga', gloss: 'sacred symbol', tag: 'Modern' },
    { root: 'லிபி', eng: 'Libi', gloss: 'graceful script', tag: 'Modern' },
    { root: 'லித', eng: 'Litha', gloss: 'serene charm', tag: 'Modern' },
    { root: 'லில', eng: 'Lila', gloss: 'playful grace', tag: 'Modern' },
    { root: 'லிங்கேச', eng: 'Lingesa', gloss: 'auspicious lord', tag: 'Modern' }
  ],
  'லு': [
    { root: 'லுத', eng: 'Lutha', gloss: 'gentle melody', tag: 'Modern' },
    { root: 'லுப', eng: 'Luba', gloss: 'charming spirit', tag: 'Modern' },
    { root: 'லுவ', eng: 'Luva', gloss: 'bright aura', tag: 'Modern' },
    { root: 'லுக்', eng: 'Luk', gloss: 'luminous spark', tag: 'Modern' },
    { root: 'லும', eng: 'Luma', gloss: 'soft radiance', tag: 'Modern' }
  ],
  'லே': [
    { root: 'லேக', eng: 'Lekha', gloss: 'radiant writing', tag: 'Modern' },
    { root: 'லேச', eng: 'Lesa', gloss: 'gentle grace', tag: 'Modern' },
    { root: 'லேவ', eng: 'Leva', gloss: 'bright dawn', tag: 'Modern' },
    { root: 'லேன', eng: 'Lena', gloss: 'calm radiance', tag: 'Modern' },
    { root: 'லேப', eng: 'Lepa', gloss: 'fragrant sandal', tag: 'Modern' }
  ],
  'லோ': [
    { root: 'லோக', eng: 'Loka', gloss: 'wide universe', tag: 'Modern' },
    { root: 'லோகித', eng: 'Lohitha', gloss: 'crimson dawn', tag: 'Modern' },
    { root: 'லோசன', eng: 'Lochana', gloss: 'bright vision', tag: 'Modern' },
    { root: 'லோப', eng: 'Lobha', gloss: 'cherished grace', tag: 'Modern' },
    { root: 'லோகேச', eng: 'Lokesa', gloss: 'world sovereign', tag: 'Modern' }
  ],
  'ஈ': [
    { root: 'ஈச', eng: 'Eesa', gloss: 'supreme grace', tag: 'Pure Tamil' },
    { root: 'ஈகை', eng: 'Eegai', gloss: 'noble generosity', tag: 'Sangam' },
    { root: 'ஈழ', eng: 'Eezha', gloss: 'island heritage', tag: 'Sangam' },
    { root: 'ஈர', eng: 'Eera', gloss: 'compassionate heart', tag: 'Pure Tamil' },
    { root: 'ஈன', eng: 'Eena', gloss: 'gentle bloom', tag: 'Pure Tamil' }
  ],
  'ஊ': [
    { root: 'ஊர்', eng: 'Oor', gloss: 'beloved homeland', tag: 'Sangam' },
    { root: 'ஊக்க', eng: 'Ookka', gloss: 'steadfast zeal', tag: 'Pure Tamil' },
    { root: 'ஊழி', eng: 'Oozhi', gloss: 'eternal time', tag: 'Sangam' },
    { root: 'ஊற்று', eng: 'Ootru', gloss: 'fresh spring', tag: 'Pure Tamil' },
    { root: 'ஊத', eng: 'Oodha', gloss: 'cool breeze', tag: 'Pure Tamil' }
  ],
  'எ': [
    { root: 'எழில்', eng: 'Ezhil', gloss: 'radiant beauty', tag: 'Pure Tamil' },
    { root: 'எல்ல', eng: 'Ella', gloss: 'boundless light', tag: 'Pure Tamil' },
    { root: 'எண்', eng: 'En', gloss: 'deep wisdom', tag: 'Pure Tamil' },
    { root: 'எழு', eng: 'Ezhu', gloss: 'rising spirit', tag: 'Pure Tamil' },
    { root: 'எம்', eng: 'Em', gloss: 'cherished kin', tag: 'Pure Tamil' }
  ],
  'ஏ': [
    { root: 'ஏந்தல்', eng: 'Endhal', gloss: 'noble eminence', tag: 'Sangam' },
    { root: 'ஏழிசை', eng: 'Ezhisai', gloss: 'sevenfold music', tag: 'Sangam' },
    { root: 'ஏர்', eng: 'Er', gloss: 'prosperous plough', tag: 'Sangam' },
    { root: 'ஏற்ற', eng: 'Etra', gloss: 'elevated honor', tag: 'Pure Tamil' },
    { root: 'ஏக', eng: 'Ega', gloss: 'peerless unity', tag: 'Pure Tamil' }
  ],
  'ஓ': [
    { root: 'ஓவிய', eng: 'Oviya', gloss: 'artistic beauty', tag: 'Pure Tamil' },
    { root: 'ஓசை', eng: 'Osai', gloss: 'melodious sound', tag: 'Pure Tamil' },
    { root: 'ஓங்கு', eng: 'Ongu', gloss: 'lofty stature', tag: 'Sangam' },
    { root: 'ஓத', eng: 'Odha', gloss: 'ocean tide', tag: 'Sangam' },
    { root: 'ஓம', eng: 'Oma', gloss: 'sacred flame', tag: 'Pure Tamil' }
  ],
  'கூ': [
    { root: 'கூடல்', eng: 'Koodal', gloss: 'ancient Madurai', tag: 'Sangam' },
    { root: 'கூத்த', eng: 'Kooththa', gloss: 'graceful dance', tag: 'Sangam' },
    { root: 'கூர்', eng: 'Koor', gloss: 'keen intellect', tag: 'Pure Tamil' },
    { root: 'கூவி', eng: 'Koovi', gloss: 'songbird call', tag: 'Pure Tamil' },
    { root: 'கூட', eng: 'Kooda', gloss: 'united strength', tag: 'Pure Tamil' }
  ],
  'கே': [
    { root: 'கேள்வி', eng: 'Kelvi', gloss: 'learned wisdom', tag: 'Pure Tamil' },
    { root: 'கேதார', eng: 'Kedhaara', gloss: 'lush field', tag: 'Pure Tamil' },
    { root: 'கேசவ', eng: 'Kesava', gloss: 'radiant grace', tag: 'Modern' },
    { root: 'கேடில', eng: 'Kedila', gloss: 'unblemished honor', tag: 'Pure Tamil' },
    { root: 'கேண்மை', eng: 'Kenmai', gloss: 'true friendship', tag: 'Sangam' }
  ],
  'கோ': [
    { root: 'கோ', eng: 'Ko', gloss: 'royal sovereignty', tag: 'Sangam' },
    { root: 'கோதை', eng: 'Kodhai', gloss: 'garlanded Chera', tag: 'Sangam' },
    { root: 'கோமக', eng: 'Komaga', gloss: 'noble prince', tag: 'Pure Tamil' },
    { root: 'கோல', eng: 'Kola', gloss: 'festive beauty', tag: 'Pure Tamil' },
    { root: 'கோவிந்த', eng: 'Govindha', gloss: 'protective grace', tag: 'Modern' }
  ],
  'கீ': [
    { root: 'கீத', eng: 'Geedha', gloss: 'sacred song', tag: 'Pure Tamil' },
    { root: 'கீர்த்தி', eng: 'Keerththi', gloss: 'lasting fame', tag: 'Modern' },
    { root: 'கீர', eng: 'Keera', gloss: 'poetic Nakkeeran lineage', tag: 'Sangam' },
    { root: 'கீழ்', eng: 'Keezh', gloss: 'eastern dawn', tag: 'Pure Tamil' },
    { root: 'கீதா', eng: 'Geedhaa', gloss: 'melodious verse', tag: 'Modern' }
  ],
  'சா': [
    { root: 'சாந்த', eng: 'Saandha', gloss: 'serene peace', tag: 'Pure Tamil' },
    { root: 'சால்பு', eng: 'Saalbu', gloss: 'noble character', tag: 'Sangam' },
    { root: 'சாயல்', eng: 'Saayal', gloss: 'gentle grace', tag: 'Pure Tamil' },
    { root: 'சாரு', eng: 'Saaru', gloss: 'sweet essence', tag: 'Pure Tamil' },
    { root: 'சாதன', eng: 'Saadhana', gloss: 'dedicated achievement', tag: 'Modern' }
  ],
  'சே': [
    { root: 'சேர', eng: 'Chera', gloss: 'royal Chera dynasty', tag: 'Sangam' },
    { root: 'சேய்', eng: 'Sey', gloss: 'youthful Murugan', tag: 'Sangam' },
    { root: 'சேந்த', eng: 'Sendha', gloss: 'reddish dawn', tag: 'Sangam' },
    { root: 'சேன', eng: 'Sena', gloss: 'valiant host', tag: 'Sangam' },
    { root: 'சேகர', eng: 'Segara', gloss: 'crowned crest', tag: 'Pure Tamil' }
  ],
  'சோ': [
    { root: 'சோழ', eng: 'Chozha', gloss: 'great Chola lineage', tag: 'Sangam' },
    { root: 'சோலை', eng: 'Solai', gloss: 'verdant grove', tag: 'Pure Tamil' },
    { root: 'சோதி', eng: 'Sodhi', gloss: 'radiant light', tag: 'Pure Tamil' },
    { root: 'சோம', eng: 'Soma', gloss: 'cool moonlight', tag: 'Pure Tamil' },
    { root: 'சோபன', eng: 'Sobhana', gloss: 'auspicious beauty', tag: 'Modern' }
  ],
  'தே': [
    { root: 'தேன்', eng: 'Then', gloss: 'pure honey', tag: 'Pure Tamil' },
    { root: 'தேவ', eng: 'Deva', gloss: 'divine grace', tag: 'Pure Tamil' },
    { root: 'தேர்', eng: 'Ther', gloss: 'royal chariot', tag: 'Sangam' },
    { root: 'தேச', eng: 'Desa', gloss: 'radiant land', tag: 'Pure Tamil' },
    { root: 'தேவி', eng: 'Devi', gloss: 'auspicious grace', tag: 'Pure Tamil' }
  ],
  'தோ': [
    { root: 'தோழ', eng: 'Thozha', gloss: 'true friendship', tag: 'Pure Tamil' },
    { root: 'தோகை', eng: 'Thogai', gloss: 'peacock plume', tag: 'Sangam' },
    { root: 'தோன்றல்', eng: 'Thondral', gloss: 'noble chieftain', tag: 'Sangam' },
    { root: 'தோள்', eng: 'Thol', gloss: 'mighty shoulder', tag: 'Sangam' },
    { root: 'தோரண', eng: 'Thorana', gloss: 'festive arch', tag: 'Pure Tamil' }
  ],
  'நா': [
    { root: 'நாவல', eng: 'Naavala', gloss: 'eloquent scholar', tag: 'Sangam' },
    { root: 'நாட', eng: 'Naada', gloss: 'prosperous land', tag: 'Sangam' },
    { root: 'நாக', eng: 'Naaga', gloss: 'ancient lineage', tag: 'Sangam' },
    { root: 'நாம', eng: 'Naama', gloss: 'renowned name', tag: 'Pure Tamil' },
    { root: 'நாண', eng: 'Naana', gloss: 'humble modesty', tag: 'Pure Tamil' }
  ],
  'நு': [
    { root: 'நுண்', eng: 'Nun', gloss: 'keen subtlety', tag: 'Pure Tamil' },
    { root: 'நுவல்', eng: 'Nuval', gloss: 'eloquent speech', tag: 'Sangam' },
    { root: 'நுதல்', eng: 'Nudhal', gloss: 'bright forehead', tag: 'Sangam' },
    { root: 'நுழை', eng: 'Nuzhai', gloss: 'sharp insight', tag: 'Pure Tamil' },
    { root: 'நுகர்', eng: 'Nugar', gloss: 'joyful experience', tag: 'Pure Tamil' }
  ],
  'நே': [
    { root: 'நேய', eng: 'Neya', gloss: 'affectionate love', tag: 'Pure Tamil' },
    { root: 'நேர்', eng: 'Ner', gloss: 'upright integrity', tag: 'Pure Tamil' },
    { root: 'நேச', eng: 'Nesa', gloss: 'warm friendship', tag: 'Pure Tamil' },
    { root: 'நேமி', eng: 'Nemi', gloss: 'wheel of justice', tag: 'Sangam' },
    { root: 'நேத்ர', eng: 'Nethra', gloss: 'bright eye', tag: 'Modern' }
  ],
  'நோ': [
    { root: 'நோன்பு', eng: 'Nonbu', gloss: 'steadfast vow', tag: 'Pure Tamil' },
    { root: 'நோக்க', eng: 'Nokka', gloss: 'clear vision', tag: 'Pure Tamil' },
    { root: 'நோயற்ற', eng: 'Noyatra', gloss: 'pure vitality', tag: 'Pure Tamil' },
    { root: 'நோன்', eng: 'Non', gloss: 'enduring strength', tag: 'Sangam' },
    { root: 'நோவ', eng: 'Nova', gloss: 'gentle compassion', tag: 'Pure Tamil' }
  ],
  'பி': [
    { root: 'பிறை', eng: 'Pirai', gloss: 'crescent moon', tag: 'Sangam' },
    { root: 'பிரப', eng: 'Prabha', gloss: 'radiant light', tag: 'Modern' },
    { root: 'பிரிய', eng: 'Priya', gloss: 'beloved grace', tag: 'Modern' },
    { root: 'பிணை', eng: 'Pinai', gloss: 'graceful deer', tag: 'Sangam' },
    { root: 'பில', eng: 'Pila', gloss: 'spring source', tag: 'Pure Tamil' }
  ],
  'பே': [
    { root: 'பேர', eng: 'Pera', gloss: 'greatness', tag: 'Sangam' },
    { root: 'பேழை', eng: 'Pezhai', gloss: 'treasure chest', tag: 'Pure Tamil' },
    { root: 'பேச்சு', eng: 'Pechu', gloss: 'eloquent speech', tag: 'Pure Tamil' },
    { root: 'பேணி', eng: 'Peni', gloss: 'cherished care', tag: 'Pure Tamil' },
    { root: 'பேரொளி', eng: 'Peroli', gloss: 'great radiance', tag: 'Pure Tamil' }
  ],
  'போ': [
    { root: 'போர்', eng: 'Por', gloss: 'valiant spirit', tag: 'Sangam' },
    { root: 'போற்றி', eng: 'Potri', gloss: 'revered praise', tag: 'Pure Tamil' },
    { root: 'போத', eng: 'Podha', gloss: 'awakened wisdom', tag: 'Pure Tamil' },
    { root: 'போக', eng: 'Boga', gloss: 'prosperous joy', tag: 'Pure Tamil' },
    { root: 'போந்த', eng: 'Pondha', gloss: 'palm-grove heritage', tag: 'Sangam' }
  ],
  'மே': [
    { root: 'மேழி', eng: 'Mezhi', gloss: 'golden plough', tag: 'Sangam' },
    { root: 'மேக', eng: 'Mega', gloss: 'rain cloud', tag: 'Pure Tamil' },
    { root: 'மேன்மை', eng: 'Menmai', gloss: 'lofty excellence', tag: 'Pure Tamil' },
    { root: 'மேதினி', eng: 'Medhini', gloss: 'bountiful earth', tag: 'Pure Tamil' },
    { root: 'மேவ', eng: 'Meva', gloss: 'harmonious grace', tag: 'Pure Tamil' }
  ],
  'மோ': [
    { root: 'மோகன', eng: 'Mohana', gloss: 'enchanting charm', tag: 'Modern' },
    { root: 'மோதி', eng: 'Modhi', gloss: 'bright pearl', tag: 'Pure Tamil' },
    { root: 'மோன', eng: 'Mona', gloss: 'serene silence', tag: 'Pure Tamil' },
    { root: 'மோக', eng: 'Moga', gloss: 'warm affection', tag: 'Modern' },
    { root: 'மோத', eng: 'Modha', gloss: 'joyful fragrance', tag: 'Pure Tamil' }
  ],
  'வா': [
    { root: 'வான்', eng: 'Vaan', gloss: 'boundless sky', tag: 'Pure Tamil' },
    { root: 'வாழி', eng: 'Vaazhi', gloss: 'eternal prosperity', tag: 'Sangam' },
    { root: 'வாகை', eng: 'Vaagai', gloss: 'victory flower', tag: 'Sangam' },
    { root: 'வாண', eng: 'Vaana', gloss: 'eloquent speech', tag: 'Pure Tamil' },
    { root: 'வாரண', eng: 'Vaarana', gloss: 'mighty elephant', tag: 'Sangam' }
  ],
  'வு': [
    { root: 'வுத', eng: 'Vudha', gloss: 'rising grace', tag: 'Modern' },
    { root: 'வுய', eng: 'Vuya', gloss: 'vibrant spirit', tag: 'Modern' },
    { root: 'வுர', eng: 'Vura', gloss: 'steadfast strength', tag: 'Modern' },
    { root: 'வுல', eng: 'Vula', gloss: 'radiant world', tag: 'Modern' },
    { root: 'வும', eng: 'Vuma', gloss: 'serene charm', tag: 'Modern' }
  ],
  'வோ': [
    { root: 'வோத', eng: 'Vodha', gloss: 'ocean breeze', tag: 'Modern' },
    { root: 'வோம', eng: 'Voma', gloss: 'sacred light', tag: 'Modern' },
    { root: 'வோல', eng: 'Vola', gloss: 'melodious grace', tag: 'Modern' },
    { root: 'வோர', eng: 'Vora', gloss: 'bright dawn', tag: 'Modern' },
    { root: 'வோப', eng: 'Voba', gloss: 'shining aura', tag: 'Modern' }
  ],
  'ய': [
    { root: 'யாதவ', eng: 'Yaadhava', gloss: 'pastoral heritage', tag: 'Pure Tamil' },
    { root: 'யசோ', eng: 'Yaso', gloss: 'radiant fame', tag: 'Modern' },
    { root: 'யம', eng: 'Yama', gloss: 'disciplined strength', tag: 'Modern' },
    { root: 'யவன', eng: 'Yavana', gloss: 'youthful grace', tag: 'Sangam' },
    { root: 'யக்ஞ', eng: 'Yagna', gloss: 'sacred offering', tag: 'Modern' }
  ],
  'யா': [
    { root: 'யாழ்', eng: 'Yaazh', gloss: 'ancient Tamil harp', tag: 'Sangam' },
    { root: 'யாழினி', eng: 'Yaazhini', gloss: 'harp melody', tag: 'Pure Tamil' },
    { root: 'யானை', eng: 'Yaanai', gloss: 'royal elephant', tag: 'Sangam' },
    { root: 'யாப்பு', eng: 'Yaappu', gloss: 'poetic prosody', tag: 'Sangam' },
    { root: 'யாத', eng: 'Yaadha', gloss: 'universal kin', tag: 'Sangam' }
  ],
  'யி': [
    { root: 'யின', eng: 'Yina', gloss: 'sweet harmony', tag: 'Modern' },
    { root: 'யிள', eng: 'Yila', gloss: 'youthful spirit', tag: 'Modern' },
    { root: 'யிசை', eng: 'Yisai', gloss: 'gentle music', tag: 'Modern' },
    { root: 'யித', eng: 'Yidha', gloss: 'warm kindness', tag: 'Modern' },
    { root: 'யிர', eng: 'Yira', gloss: 'bright dawn', tag: 'Modern' }
  ],
  'யு': [
    { root: 'யுக', eng: 'Yuga', gloss: 'timeless era', tag: 'Modern' },
    { root: 'யுவ', eng: 'Yuva', gloss: 'youthful energy', tag: 'Modern' },
    { root: 'யுத்த', eng: 'Yudhdha', gloss: 'valiant courage', tag: 'Modern' },
    { root: 'யுக்த', eng: 'Yuktha', gloss: 'wise insight', tag: 'Modern' },
    { root: 'யுதி', eng: 'Yudhi', gloss: 'steadfast mind', tag: 'Modern' }
  ],
  'யே': [
    { root: 'யேசு', eng: 'Yesu', gloss: 'compassionate grace', tag: 'Modern' },
    { root: 'யேக', eng: 'Yega', gloss: 'peerless unity', tag: 'Modern' },
    { root: 'யேம', eng: 'Yema', gloss: 'golden shield', tag: 'Modern' },
    { root: 'யேந்த', eng: 'Yendha', gloss: 'noble eminence', tag: 'Modern' },
    { root: 'யேழ', eng: 'Yezha', gloss: 'sevenfold harmony', tag: 'Modern' }
  ],
  'யோ': [
    { root: 'யோக', eng: 'Yoga', gloss: 'serene union', tag: 'Modern' },
    { root: 'யோகி', eng: 'Yogi', gloss: 'wise contemplative', tag: 'Modern' },
    { root: 'யோசன', eng: 'Yosana', gloss: 'deep thought', tag: 'Modern' },
    { root: 'யோன', eng: 'Yona', gloss: 'gentle peace', tag: 'Modern' },
    { root: 'யோத', eng: 'Yodha', gloss: 'valiant warrior', tag: 'Modern' }
  ],
  'ட': [
    { root: 'டமர', eng: 'Damara', gloss: 'rhythmic drum', tag: 'Modern' },
    { root: 'டக', eng: 'Daga', gloss: 'bright spark', tag: 'Modern' },
    { root: 'டல', eng: 'Dala', gloss: 'blossom petal', tag: 'Modern' },
    { root: 'டம', eng: 'Dama', gloss: 'calm strength', tag: 'Modern' },
    { root: 'டன', eng: 'Dana', gloss: 'steady grace', tag: 'Modern' }
  ],
  'டி': [
    { root: 'டிப', eng: 'Diba', gloss: 'shining lamp', tag: 'Modern' },
    { root: 'டில', eng: 'Dila', gloss: 'warm heart', tag: 'Modern' },
    { root: 'டிர', eng: 'Dira', gloss: 'steadfast resolve', tag: 'Modern' },
    { root: 'டிவ', eng: 'Diva', gloss: 'radiant day', tag: 'Modern' },
    { root: 'டின', eng: 'Dina', gloss: 'daily grace', tag: 'Modern' }
  ],
  'டு': [
    { root: 'டுல', eng: 'Dula', gloss: 'gentle grace', tag: 'Modern' },
    { root: 'டுர', eng: 'Dura', gloss: 'firm strength', tag: 'Modern' },
    { root: 'டுவ', eng: 'Duva', gloss: 'bright aura', tag: 'Modern' },
    { root: 'டும', eng: 'Duma', gloss: 'serene spirit', tag: 'Modern' },
    { root: 'டுன', eng: 'Duna', gloss: 'harmonious tone', tag: 'Modern' }
  ],
  'டே': [
    { root: 'டேவ', eng: 'Deva', gloss: 'bright spirit', tag: 'Modern' },
    { root: 'டேல', eng: 'Dela', gloss: 'gentle bloom', tag: 'Modern' },
    { root: 'டேன', eng: 'Dena', gloss: 'calm grace', tag: 'Modern' },
    { root: 'டேர', eng: 'Dera', gloss: 'bold courage', tag: 'Modern' },
    { root: 'டேம', eng: 'Dema', gloss: 'warm light', tag: 'Modern' }
  ],
  'டோ': [
    { root: 'டோல', eng: 'Dola', gloss: 'rhythmic grace', tag: 'Modern' },
    { root: 'டோர', eng: 'Dora', gloss: 'golden thread', tag: 'Modern' },
    { root: 'டோன', eng: 'Dona', gloss: 'gentle strength', tag: 'Modern' },
    { root: 'டோம', eng: 'Doma', gloss: 'serene aura', tag: 'Modern' },
    { root: 'டோவ', eng: 'Dova', gloss: 'peaceful spirit', tag: 'Modern' }
  ],
  'ஞ': [
    { root: 'ஞான', eng: 'Gnaana', gloss: 'supreme wisdom', tag: 'Pure Tamil' },
    { root: 'ஞாயிறு', eng: 'Gnaayiru', gloss: 'radiant sun', tag: 'Sangam' },
    { root: 'ஞால', eng: 'Gnaala', gloss: 'wide earth', tag: 'Sangam' },
    { root: 'ஞமலி', eng: 'Gnamali', gloss: 'loyal guardian', tag: 'Sangam' },
    { root: 'ஞாழல்', eng: 'Gnaazhal', gloss: 'coastal golden flower', tag: 'Sangam' }
  ],
  'ண': [
    { root: 'ணம', eng: 'Nama', gloss: 'reverent grace', tag: 'Modern' },
    { root: 'ணவ', eng: 'Nava', gloss: 'fresh renewal', tag: 'Modern' },
    { root: 'ணய', eng: 'Naya', gloss: 'gentle courtesy', tag: 'Modern' },
    { root: 'ணர', eng: 'Nara', gloss: 'noble spirit', tag: 'Modern' },
    { root: 'ணல', eng: 'Nala', gloss: 'virtuous goodness', tag: 'Modern' }
  ],
  'ஷ': [
    { root: 'ஷண்முக', eng: 'Shanmuga', gloss: 'six-faced Murugan', tag: 'Modern' },
    { root: 'ஷைல', eng: 'Shaila', gloss: 'mountain strength', tag: 'Modern' },
    { root: 'ஷியாம', eng: 'Shyaama', gloss: 'deep monsoon cloud', tag: 'Modern' },
    { root: 'ஷரண', eng: 'Sharana', gloss: 'peaceful refuge', tag: 'Modern' },
    { root: 'ஷிவ', eng: 'Shiva', gloss: 'auspicious grace', tag: 'Modern' }
  ]
};

const MALE_SUFFIXES = [
  { ta: 'வேந்தன்', en: 'vendhan', gloss: 'Sovereign of' },
  { ta: 'வளவன்', en: 'valavan', gloss: 'Prosperous ruler of' },
  { ta: 'செழியன்', en: 'chezhiyan', gloss: 'Flourishing leader of' },
  { ta: 'மாறன்', en: 'maaran', gloss: 'Valiant hero of' },
  { ta: 'மன்னன்', en: 'mannan', gloss: 'King of' },
  { ta: 'செல்வன்', en: 'chelvan', gloss: 'Prosperous heir of' },
  { ta: 'நம்பி', en: 'nambi', gloss: 'Noble gentleman of' },
  { ta: 'குமரன்', en: 'kumaran', gloss: 'Youthful prince of' },
  { ta: 'அழகன்', en: 'azhagan', gloss: 'Handsome one graced with' },
  { ta: 'கண்ணன்', en: 'kannan', gloss: 'Watchful guardian of' },
  { ta: 'மார்பன்', en: 'maarban', gloss: 'Stalwart hero of' },
  { ta: 'முதல்வன்', en: 'mudhalvan', gloss: 'Foremost leader of' },
  { ta: 'காவலன்', en: 'kaavalan', gloss: 'Protector of' },
  { ta: 'தலைவன்', en: 'thalaivan', gloss: 'Chief of' },
  { ta: 'அரசன்', en: 'arasan', gloss: 'Monarch of' },
  { ta: 'வேலன்', en: 'velan', gloss: 'Spear-bearer of' },
  { ta: 'மைந்தன்', en: 'maindhan', gloss: 'Brave son of' },
  { ta: 'தோழன்', en: 'thozhan', gloss: 'Loyal companion of' },
  { ta: 'மணி', en: 'mani', gloss: 'Precious jewel of' },
  { ta: 'கோ', en: 'ko', gloss: 'Chieftain of' },
  { ta: 'கதிர்', en: 'kadhir', gloss: 'Radiant beam of' },
  { ta: 'சுடர்', en: 'chudar', gloss: 'Shining flame of' },
  { ta: 'ஒளி', en: 'oli', gloss: 'Luminous light of' },
  { ta: 'நெஞ்சன்', en: 'nenjan', gloss: 'Pure-hearted one of' },
  { ta: 'புலவன்', en: 'pulavan', gloss: 'Learned poet of' },
  { ta: 'பண்ணன்', en: 'pannan', gloss: 'Musical patron of' },
  { ta: 'வண்ணன்', en: 'vannan', gloss: 'Luminous hue of' },
  { ta: 'விழியன்', en: 'vizhiyan', gloss: 'Perceptive-eyed one of' },
  { ta: 'இனியன்', en: 'iniyan', gloss: 'Gentle and pleasant one of' },
  { ta: 'அமுதன்', en: 'amudhan', gloss: 'Sweet nectar of' },
  { ta: 'எழிலன்', en: 'ezhilan', gloss: 'Graceful beauty of' },
  { ta: 'ஏந்தல்', en: 'endhal', gloss: 'Noble eminence of' },
  { ta: 'வல்லவன்', en: 'vallavan', gloss: 'Mighty master of' },
  { ta: 'மறவன்', en: 'maravan', gloss: 'Valiant warrior of' },
  { ta: 'நல்லன்', en: 'nalllan', gloss: 'Virtuous one of' },
  { ta: 'ஊரன்', en: 'ooran', gloss: 'Lord of the homeland of' },
  { ta: 'பூவன்', en: 'poovan', gloss: 'Blossom-graced one of' },
  { ta: 'முருகன்', en: 'murugan', gloss: 'Youthful radiance of' },
  { ta: 'இளங்கோ', en: 'ilangko', gloss: 'Young prince of' },
  { ta: 'தென்றல்', en: 'thendral', gloss: 'Gentle breeze of' }
];

const FEMALE_SUFFIXES = [
  { ta: 'செல்வி', en: 'chelvi', gloss: 'Graceful daughter of' },
  { ta: 'அரசி', en: 'arasi', gloss: 'Queen of' },
  { ta: 'மலர்', en: 'malar', gloss: 'Blossom of' },
  { ta: 'விழி', en: 'vizhi', gloss: 'Radiant-eyed one of' },
  { ta: 'மொழி', en: 'mozhi', gloss: 'Sweet-spoken one of' },
  { ta: 'ஒளி', en: 'oli', gloss: 'Shining light of' },
  { ta: 'மதி', en: 'madhi', gloss: 'Moonlight of' },
  { ta: 'கண்ணி', en: 'kanni', gloss: 'Gentle-eyed maiden of' },
  { ta: 'பாவை', en: 'paavai', gloss: 'Graceful maiden of' },
  { ta: 'வள்ளி', en: 'valli', gloss: 'Graceful creeper of' },
  { ta: 'மணி', en: 'mani', gloss: 'Precious gem of' },
  { ta: 'நங்கை', en: 'nangai', gloss: 'Noble lady of' },
  { ta: 'அழகி', en: 'azhagi', gloss: 'Radiant beauty of' },
  { ta: 'எழில்', en: 'ezhil', gloss: 'Graceful charm of' },
  { ta: 'இனியா', en: 'iniyaa', gloss: 'Sweetness of' },
  { ta: 'அமுதா', en: 'amudhaa', gloss: 'Nectar of' },
  { ta: 'கனி', en: 'kani', gloss: 'Sweet fruit of' },
  { ta: 'குழலி', en: 'kuzhali', gloss: 'Melodious flute of' },
  { ta: 'சுடர்', en: 'chudar', gloss: 'Luminous flame of' },
  { ta: 'தென்றல்', en: 'thendral', gloss: 'Gentle breeze of' },
  { ta: 'மயில்', en: 'mayil', gloss: 'Graceful peacock of' },
  { ta: 'கிளி', en: 'kili', gloss: 'Sweet-voiced parakeet of' },
  { ta: 'நல்லாள்', en: 'nallaal', gloss: 'Virtuous lady of' },
  { ta: 'மடந்தை', en: 'madandhai', gloss: 'Noble maiden of' },
  { ta: 'மங்கை', en: 'mangai', gloss: 'Gracious woman of' },
  { ta: 'பூவை', en: 'poovai', gloss: 'Songbird of' },
  { ta: 'வண்ணம்', en: 'vannam', gloss: 'Vibrant hue of' },
  { ta: 'தேவி', en: 'devi', gloss: 'Auspicious goddess of' }
];

const UNISEX_SUFFIXES = [
  { ta: 'ஒளி', en: 'oli', gloss: 'Radiant light of' },
  { ta: 'மணி', en: 'mani', gloss: 'Precious gem of' },
  { ta: 'சுடர்', en: 'chudar', gloss: 'Bright flame of' },
  { ta: 'தென்றல்', en: 'thendral', gloss: 'Gentle breeze of' },
  { ta: 'எழில்', en: 'ezhil', gloss: 'Graceful beauty of' },
  { ta: 'மதி', en: 'madhi', gloss: 'Wisdom and moonlight of' },
  { ta: 'அருள்', en: 'arul', gloss: 'Compassion and grace of' },
  { ta: 'நெஞ்சம்', en: 'nenjam', gloss: 'Pure heart of' },
  { ta: 'கதிர்', en: 'kadhir', gloss: 'Sunbeam of' },
  { ta: 'முகம்', en: 'mugam', gloss: 'Radiant face of' },
  { ta: 'மலர்', en: 'malar', gloss: 'Blossom of' },
  { ta: 'மொழி', en: 'mozhi', gloss: 'Eloquent speech of' },
  { ta: 'வண்ணம்', en: 'vannam', gloss: 'Luminous hue of' },
  { ta: 'இசை', en: 'isai', gloss: 'Harmony and music of' },
  { ta: 'புகழ்', en: 'pugazh', gloss: 'Lasting honor of' },
  { ta: 'அன்பு', en: 'anbu', gloss: 'Warm affection of' }
];

// Tamil grammatical helpers
const VOWELS = new Set(['அ', 'ஆ', 'இ', 'ஈ', 'உ', 'ஊ', 'எ', 'ஏ', 'ஐ', 'ஒ', 'ஓ', 'ஔ']);
const NON_INITIAL_CONSONANTS = new Set(['ர', 'ல', 'ற', 'ழ', 'ள', 'ண', 'ன', 'ட']);

function analyzeInputCharacter(raw) {
  const ch = (raw || '').trim();
  if (!ch) return null;

  // Check Ayutham
  if (ch === 'ஃ') {
    return {
      original: ch,
      effective: 'அ',
      characterType: 'Uyir',
      notice: 'Ayutha Ezhuthu (ஃ) does not start Tamil words traditionally. Automatically using base vowel "அ".'
    };
  }

  // Check pure consonant (ends with pulli \u0BCD)
  if (ch.endsWith('\u0BCD')) {
    const base = ch.slice(0, -1);
    return {
      original: ch,
      effective: base,
      characterType: 'Mei',
      notice: `Pure consonants (மெய்யெழுத்து "${ch}") do not start Tamil words traditionally. Automatically generating names using its base vowel-consonant form "${base}".`
    };
  }

  const firstChar = ch[0];
  if (VOWELS.has(ch)) {
    return { original: ch, effective: ch, characterType: 'Uyir', notice: '' };
  }

  let notice = '';
  if (NON_INITIAL_CONSONANTS.has(firstChar)) {
    notice = `Note: According to traditional Tamil grammar (தொல்காப்பியம்), "${ch}" does not begin native Pure Tamil / Sangam words. Modern names are shown when Style allows Modern, or select another Nakshatra syllable (e.g., தா).`;
  }

  return { original: ch, effective: ch, characterType: 'Uyirmei', notice };
}

function combineTamilSandhi(prefix, suffixTa) {
  // Basic Tamil sandhi: if prefix ends with vowel sign 'ை' or 'ி' or 'ு' or 'ா' and suffix starts with க/ச/த/ப
  const hardStarts = { 'க': 'க்', 'ச': 'ச்', 'த': 'த்', 'ப': 'ப்' };
  const lastChar = prefix[prefix.length - 1];
  const firstSuf = suffixTa[0];

  // If prefix ends with '்' (like தார், அன்பு? no, தார் ends with ர்)
  if (lastChar === '\u0BCD' && hardStarts[firstSuf]) {
    if (firstSuf === 'ச' || firstSuf === 'க' || firstSuf === 'த') {
      return prefix + hardStarts[firstSuf] + suffixTa;
    }
  }
  // If prefix ends in 'ை' (like தாமரை, கலை, இசை) + hard consonant
  if (lastChar === '\u0BC8' && hardStarts[firstSuf]) {
    return prefix + hardStarts[firstSuf] + suffixTa;
  }
  // Vowel-initial suffix after 'ை' -> insert 'ய' glide
  if (lastChar === '\u0BC8' && VOWELS.has(firstSuf)) {
    const vowelSigns = { 'அ': '', 'ஆ': 'ா', 'இ': 'ி', 'ஈ': 'ீ', 'உ': 'ு', 'ஊ': 'ூ', 'எ': 'ெ', 'ஏ': 'ே', 'ஒ': 'ொ', 'ஓ': 'ோ' };
    if (firstSuf in vowelSigns) {
      return prefix + 'ய' + vowelSigns[firstSuf] + suffixTa.slice(1);
    }
  }
  return prefix + suffixTa;
}

function getRootsForChar(effectiveChar) {
  const extra = (typeof window !== 'undefined' && window.TAMIL_CORPUS && window.TAMIL_CORPUS.EXTRA_CLASSICAL_ROOTS) || {};
  const merged = [...(PREFIX_ROOTS[effectiveChar] || []), ...(extra[effectiveChar] || [])];
  if (merged.length > 0) return merged;

  // Dynamic fallback for any of the remaining 247 Tamil characters
  const corpus = (typeof window !== 'undefined' && window.TAMIL_CORPUS) || null;
  const info = corpus && corpus.UYIRMEI_MAP ? corpus.UYIRMEI_MAP[effectiveChar] : null;
  const engBase = info ? info.en : effectiveChar;
  const isTraditional = !NON_INITIAL_CONSONANTS.has(effectiveChar[0]);
  const tag = isTraditional ? 'Pure Tamil' : 'Modern';

  return [
    { root: effectiveChar + 'ன்', eng: engBase + 'n', gloss: 'noble character', tag },
    { root: effectiveChar + 'ர்', eng: engBase + 'r', gloss: 'bright aura', tag },
    { root: effectiveChar + 'ம்', eng: engBase + 'm', gloss: 'virtuous strength', tag },
    { root: effectiveChar + 'மணி', eng: engBase + 'mani', gloss: 'precious gem', tag },
    { root: effectiveChar + 'மலர்', eng: engBase + 'malar', gloss: 'fresh blossom', tag }
  ];
}

const MEANING_CONNECTORS = [
  { ta: 'அருள்', en: 'arul', gloss: 'gracious' },
  { ta: 'அன்பு', en: 'anbu', gloss: 'loving' },
  { ta: 'மணி', en: 'mani', gloss: 'gem-like' },
  { ta: 'பொன்', en: 'pon', gloss: 'golden' },
  { ta: 'மலர்', en: 'malar', gloss: 'blossoming' },
  { ta: 'கதிர்', en: 'kadhir', gloss: 'radiant' },
  { ta: 'சுடர்', en: 'chudar', gloss: 'luminous' },
  { ta: 'தமிழ்', en: 'thamizh', gloss: 'classical Tamil' },
  { ta: 'வள', en: 'vala', gloss: 'prosperous' },
  { ta: 'வேல்', en: 'vel', gloss: 'victorious' },
  { ta: 'ஒளி', en: 'oli', gloss: 'shining' },
  { ta: 'மதி', en: 'madhi', gloss: 'wise' },
  { ta: 'புகழ்', en: 'pugazh', gloss: 'honorable' },
  { ta: 'நல்', en: 'nal', gloss: 'virtuous' }
];

const SHORT_MID_SYLLABLES = [
  { ta: 'க', en: 'ka', gloss: 'bright' },
  { ta: 'ச', en: 'sa', gloss: 'pure' },
  { ta: 'த', en: 'tha', gloss: 'noble' },
  { ta: 'ந', en: 'na', gloss: 'virtuous' },
  { ta: 'ப', en: 'pa', gloss: 'prosperous' },
  { ta: 'ம', en: 'ma', gloss: 'graceful' },
  { ta: 'வ', en: 'va', gloss: 'strong' },
  { ta: 'தி', en: 'thi', gloss: 'auspicious' },
  { ta: 'நி', en: 'ni', gloss: 'serene' },
  { ta: 'வி', en: 'vi', gloss: 'radiant' }
];

const MODERN_2020_MIDS = [
  { ta: 'த்', en: 'th', gloss: 'steadfast' },
  { ta: 'ர்', en: 'r', gloss: 'radiant' },
  { ta: 'வ்', en: 'v', gloss: 'vibrant' },
  { ta: 'ஷ்', en: 'sh', gloss: 'bright' },
  { ta: 'ன்', en: 'n', gloss: 'noble' },
  { ta: 'ய', en: 'ya', gloss: 'graceful' },
  { ta: 'ர', en: 'ra', gloss: 'luminous' },
  { ta: 'வ', en: 'va', gloss: 'dynamic' },
  { ta: 'தி', en: 'thi', gloss: 'auspicious' },
  { ta: 'நி', en: 'ni', gloss: 'serene' },
  { ta: 'வி', en: 'vi', gloss: 'victorious' },
  { ta: 'ரு', en: 'ru', gloss: 'youthful' }
];

const MODERN_2020_MALE_SUFFIXES = [
  { ta: 'ஆன்', en: 'aan', gloss: 'Contemporary pioneer of' },
  { ta: 'இஷ்', en: 'ish', gloss: 'Radiant lord of' },
  { ta: 'ஈஷ்', en: 'eesh', gloss: 'Supreme spirit of' },
  { ta: 'ஏஷ்', en: 'esh', gloss: 'Bright leader of' },
  { ta: 'இத்', en: 'ith', gloss: 'Steadfast star of' },
  { ta: 'உன்', en: 'un', gloss: 'Youthful charm of' },
  { ta: 'தேவ்', en: 'dev', gloss: 'Divine light of' },
  { ta: 'ராஜ்', en: 'raj', gloss: 'Royal grace of' },
  { ta: 'வீர்', en: 'veer', gloss: 'Brave heart of' },
  { ta: 'ஜன்', en: 'jan', gloss: 'Noble soul of' },
  { ta: 'சன்', en: 'san', gloss: 'Shining sun of' },
  { ta: 'ரான்', en: 'ran', gloss: 'Stylish hero of' },
  { ta: 'வந்த்', en: 'vanth', gloss: 'Fortunate one of' },
  { ta: 'ஷன்', en: 'shan', gloss: 'Brilliant spark of' },
  { ta: 'மான்', en: 'maan', gloss: 'Dignified spirit of' }
];

const MODERN_2020_FEMALE_SUFFIXES = [
  { ta: 'யா', en: 'yaa', gloss: 'Graceful aura of' },
  { ta: 'ஷா', en: 'shaa', gloss: 'Radiant star of' },
  { ta: 'னா', en: 'naa', gloss: 'Serene beauty of' },
  { ta: 'வி', en: 'vi', gloss: 'Vibrant spirit of' },
  { ta: 'னி', en: 'ni', gloss: 'Melodious charm of' },
  { ta: 'இகா', en: 'ikaa', gloss: 'Delicate blossom of' },
  { ta: 'ரா', en: 'raa', gloss: 'Luminous light of' },
  { ta: 'தா', en: 'thaa', gloss: 'Noble grace of' },
  { ta: 'லியா', en: 'liyaa', gloss: 'Gentle melody of' },
  { ta: 'மியா', en: 'miyaa', gloss: 'Sweet essence of' },
  { ta: 'ஸ்ரீ', en: 'sri', gloss: 'Auspicious fortune of' }
];

const MODERN_2020_UNISEX_SUFFIXES = [
  { ta: 'ஸ்ரீ', en: 'sri', gloss: 'Auspicious radiance of' },
  { ta: 'தி', en: 'thi', gloss: 'Bright spirit of' },
  { ta: 'யா', en: 'yaa', gloss: 'Graceful energy of' },
  { ta: 'ஒளி', en: 'oli', gloss: 'Modern light of' }
];

function combineModernSuffix(prefix, sufTa) {
  const lastChar = prefix[prefix.length - 1];
  const firstSuf = sufTa[0];
  if (lastChar === '\u0BCD' && VOWELS.has(firstSuf)) {
    const vowelSigns = { 'அ': '', 'ஆ': 'ா', 'இ': 'ி', 'ஈ': 'ீ', 'உ': 'ு', 'ஊ': 'ூ', 'எ': 'ெ', 'ஏ': 'ே', 'ஐ': 'ை', 'ஒ': 'ொ', 'ஓ': 'ோ' };
    if (firstSuf in vowelSigns) {
      return prefix.slice(0, -1) + vowelSigns[firstSuf] + sufTa.slice(1);
    }
  }
  return prefix + sufTa;
}

function generateModern2020Names(effectiveChar, genderFilter) {
  const corpus = (typeof window !== 'undefined' && window.TAMIL_CORPUS) || null;
  const info = corpus && corpus.UYIRMEI_MAP ? corpus.UYIRMEI_MAP[effectiveChar] : null;
  const engBase = info ? info.en : effectiveChar;
  const out = [];

  const addModern = (suffixList, genderLabel) => {
    for (const mid of MODERN_2020_MIDS) {
      const prefix = effectiveChar + mid.ta;
      const endsWithPulli = prefix[prefix.length - 1] === '\u0BCD';
      for (const s of suffixList) {
        if (VOWELS.has(s.ta[0]) && !endsWithPulli) continue;
        const tamil = combineModernSuffix(prefix, s.ta);
        if (!tamil.startsWith(effectiveChar)) continue;
        const english = engBase + mid.en + s.en;
        out.push({
          tamil,
          english,
          gender: genderLabel,
          meaning: `${s.gloss} ${mid.gloss} energy`,
          origin_tag: 'Modern'
        });
      }
    }
  };

  if (genderFilter === 'Any' || genderFilter === 'Male') addModern(MODERN_2020_MALE_SUFFIXES, 'Male');
  if (genderFilter === 'Any' || genderFilter === 'Female') addModern(MODERN_2020_FEMALE_SUFFIXES, 'Female');
  if (genderFilter === 'Any' || genderFilter === 'Unisex') addModern(MODERN_2020_UNISEX_SUFFIXES, 'Unisex');
  return out;
}

const STYLISH_TREND_MIDS = [
  { ta: 'ய்', en: 'y', gloss: 'charismatic' },
  { ta: 'வ்', en: 'v', gloss: 'vibrant' },
  { ta: 'ர்', en: 'r', gloss: 'luminous' },
  { ta: 'த்', en: 'th', gloss: 'bold' },
  { ta: 'ன்', en: 'n', gloss: 'unique' },
  { ta: 'ஷ்', en: 'sh', gloss: 'sleek' },
  { ta: 'ய', en: 'ya', gloss: 'graceful' },
  { ta: 'வ', en: 'va', gloss: 'dynamic' },
  { ta: 'ர', en: 'ra', gloss: 'radiant' },
  { ta: 'லி', en: 'li', gloss: 'melodious' },
  { ta: 'கர்', en: 'kar', gloss: 'radiant' },
  { ta: 'தர்', en: 'thar', gloss: 'noble' },
  { ta: 'நர்', en: 'nar', gloss: 'virtuous' },
  { ta: 'மர்', en: 'mar', gloss: 'graceful' },
  { ta: 'வர்', en: 'var', gloss: 'dynamic' },
  { ta: 'யன்', en: 'yan', gloss: 'charismatic' },
  { ta: 'வன்', en: 'van', gloss: 'vibrant' },
  { ta: 'ரன்', en: 'ran', gloss: 'luminous' },
  { ta: 'தன்', en: 'than', gloss: 'steadfast' },
  { ta: 'திர்', en: 'thir', gloss: 'auspicious' },
  { ta: 'நிர்', en: 'nir', gloss: 'serene' },
  { ta: 'விர்', en: 'vir', gloss: 'victorious' },
  { ta: 'தித்', en: 'thith', gloss: 'bright' },
  { ta: 'நித்', en: 'nith', gloss: 'eternal' },
  { ta: 'வித்', en: 'vith', gloss: 'wise' },
  { ta: 'த்ர்', en: 'thr', gloss: 'spirited' }
];

const STYLISH_MALE_SUFFIXES = [
  { ta: 'ஆன்ஷ்', en: 'aansh', gloss: 'Spark of' },
  { ta: 'இவ்', en: 'iv', gloss: 'Living essence of' },
  { ta: 'அவ்', en: 'av', gloss: 'Pure aura of' },
  { ta: 'இயான்', en: 'iyaan', gloss: 'Modern spirit of' },
  { ta: 'ஆயன்', en: 'ayaan', gloss: 'Bright path of' },
  { ta: 'விக்', en: 'vik', gloss: 'Peerless champion of' },
  { ta: 'ரவ்', en: 'rav', gloss: 'Serene resonance of' },
  { ta: 'வித்', en: 'vith', gloss: 'Wise creator of' },
  { ta: 'க்ஷ்', en: 'ksh', gloss: 'Sharp brilliance of' },
  { ta: 'ஆர்', en: 'aar', gloss: 'Timeless grace of' },
  { ta: 'ஐன்', en: 'ain', gloss: 'Distinctive light of' },
  { ta: 'உவ்', en: 'uv', gloss: 'Steadfast star of' }
];

const STYLISH_FEMALE_SUFFIXES = [
  { ta: 'ஆயா', en: 'aayaa', gloss: 'Graceful bloom of' },
  { ta: 'ஆரா', en: 'aaraa', gloss: 'Luminous star of' },
  { ta: 'இயா', en: 'iyaa', gloss: 'Melodious charm of' },
  { ta: 'ஈரா', en: 'eeraa', gloss: 'Serene spirit of' },
  { ta: 'ஓரா', en: 'oraa', gloss: 'Golden aura of' },
  { ta: 'அவி', en: 'avi', gloss: 'Vibrant glow of' },
  { ta: 'ஐனா', en: 'ainaa', gloss: 'Mirror of' },
  { ta: 'இகா', en: 'ikaa', gloss: 'Delicate grace of' },
  { ta: 'ஆவி', en: 'aavi', gloss: 'Pure breeze of' },
  { ta: 'இஷா', en: 'ishaa', gloss: 'Radiant queen of' }
];

const STYLISH_UNISEX_SUFFIXES = [
  { ta: 'ஆன்ஷ்', en: 'aansh', gloss: 'Spark of' },
  { ta: 'இவ்', en: 'iv', gloss: 'Modern essence of' },
  { ta: 'ஆரா', en: 'aaraa', gloss: 'Luminous aura of' },
  { ta: 'ஆயா', en: 'aayaa', gloss: 'Graceful light of' }
];

function generateStylishTrendNames(effectiveChar, genderFilter) {
  const corpus = (typeof window !== 'undefined' && window.TAMIL_CORPUS) || null;
  const info = corpus && corpus.UYIRMEI_MAP ? corpus.UYIRMEI_MAP[effectiveChar] : null;
  const engBase = info ? info.en : effectiveChar;
  const out = [];

  const addStylish = (suffixList, genderLabel) => {
    for (const mid of STYLISH_TREND_MIDS) {
      const prefix = effectiveChar + mid.ta;
      const endsWithPulli = prefix[prefix.length - 1] === '\u0BCD';
      for (const s of suffixList) {
        if (VOWELS.has(s.ta[0]) && !endsWithPulli) continue;
        const tamil = combineModernSuffix(prefix, s.ta);
        if (!tamil.startsWith(effectiveChar)) continue;
        const english = engBase + mid.en + s.en;
        out.push({
          tamil,
          english,
          gender: genderLabel,
          meaning: `${s.gloss} ${mid.gloss} style`,
          origin_tag: 'Stylish'
        });
      }
    }
  };

  if (genderFilter === 'Any' || genderFilter === 'Male') addStylish(STYLISH_MALE_SUFFIXES, 'Male');
  if (genderFilter === 'Any' || genderFilter === 'Female') addStylish(STYLISH_FEMALE_SUFFIXES, 'Female');
  if (genderFilter === 'Any' || genderFilter === 'Unisex') addStylish(STYLISH_UNISEX_SUFFIXES, 'Unisex');
  return out;
}

const MURUGAN_MALE_SUFFIXES = [
  { ta: 'முருகன்', en: 'murugan', gloss: 'Grace of Lord Murugan with' },
  { ta: 'வேலன்', en: 'velan', gloss: 'Sacred Vel-bearer of' },
  { ta: 'குமரன்', en: 'kumaran', gloss: 'Youthful Murugan of' },
  { ta: 'கந்தன்', en: 'kandhan', gloss: 'Lord Kandhan of' },
  { ta: 'சரவணன்', en: 'saravanan', gloss: 'Saravana grace of' },
  { ta: 'செந்தில்', en: 'sendhil', gloss: 'Tiruchendur Murugan of' },
  { ta: 'வடிவேல்', en: 'vadivel', gloss: 'Radiant Vel of' },
  { ta: 'மயிலன்', en: 'mayilan', gloss: 'Peacock-mounted Murugan of' },
  { ta: 'மணிவேல்', en: 'manivel', gloss: 'Gem-like Vel of' },
  { ta: 'வேல்', en: 'vel', gloss: 'Victorious spear of' },
  { ta: 'நாதன்', en: 'naadhan', gloss: 'Divine lord of' },
  { ta: 'சாமி', en: 'saami', gloss: 'Revered Murugan of' },
  { ta: 'அப்பன்', en: 'appan', gloss: 'Benevolent father-lord of' }
];

const MURUGAN_FEMALE_SUFFIXES = [
  { ta: 'வள்ளி', en: 'valli', gloss: 'Beloved Valli grace of' },
  { ta: 'மயில்', en: 'mayil', gloss: 'Sacred peacock of' },
  { ta: 'வேலி', en: 'veli', gloss: 'Protected by the Vel of' },
  { ta: 'தேவி', en: 'devi', gloss: 'Divine grace of' }
];

const MURUGAN_UNISEX_SUFFIXES = [
  { ta: 'வேல்', en: 'vel', gloss: 'Sacred Vel of' },
  { ta: 'முருகு', en: 'murugu', gloss: 'Eternal beauty of' }
];

function generateMuruganCompoundNames(effectiveChar, genderFilter) {
  const roots = getRootsForChar(effectiveChar);
  const out = [];
  const addM = (list, g) => {
    for (const r of roots) {
      for (const s of list) {
        const tamil = combineTamilSandhi(r.root, s.ta);
        if (!tamil.startsWith(effectiveChar)) continue;
        out.push({
          tamil,
          english: r.eng + s.en,
          gender: g,
          meaning: `${s.gloss} ${r.gloss}`,
          origin_tag: 'Murugan'
        });
      }
    }
  };
  if (genderFilter === 'Any' || genderFilter === 'Male') addM(MURUGAN_MALE_SUFFIXES, 'Male');
  if (genderFilter === 'Any' || genderFilter === 'Female') addM(MURUGAN_FEMALE_SUFFIXES, 'Female');
  if (genderFilter === 'Any' || genderFilter === 'Unisex') addM(MURUGAN_UNISEX_SUFFIXES, 'Unisex');
  return out;
}

function generateCombinatorialNames(effectiveChar, genderFilter, includeExtended = false) {
  const roots = getRootsForChar(effectiveChar);
  const results = [
    ...generateModern2020Names(effectiveChar, genderFilter),
    ...generateStylishTrendNames(effectiveChar, genderFilter),
    ...generateMuruganCompoundNames(effectiveChar, genderFilter)
  ];
  const isTraditional = !NON_INITIAL_CONSONANTS.has(effectiveChar[0]);
  const defaultTag = isTraditional ? 'Pure Tamil' : 'Modern';

  const addBatch = (suffixList, genderLabel) => {
    for (const r of roots) {
      for (const s of suffixList) {
        const tamil = combineTamilSandhi(r.root, s.ta);
        if (!tamil.startsWith(effectiveChar)) continue;
        const english = r.eng + s.en;
        results.push({
          tamil,
          english,
          gender: genderLabel,
          meaning: `${s.gloss} ${r.gloss}`,
          origin_tag: r.tag
        });
      }
    }

    if (includeExtended) {
      // Short 4- and 5-letter Tamil names: effectiveChar + short_mid + suffix
      const corpus = (typeof window !== 'undefined' && window.TAMIL_CORPUS) || null;
      const info = corpus && corpus.UYIRMEI_MAP ? corpus.UYIRMEI_MAP[effectiveChar] : null;
      const engBase = info ? info.en : effectiveChar;

      for (const mid of SHORT_MID_SYLLABLES) {
        const shortPrefix = effectiveChar + mid.ta;
        for (const s of suffixList) {
          const tamil = combineTamilSandhi(shortPrefix, s.ta);
          if (!tamil.startsWith(effectiveChar)) continue;
          const english = engBase + mid.en + s.en;
          results.push({
            tamil,
            english,
            gender: genderLabel,
            meaning: `${s.gloss} ${mid.gloss} grace`,
            origin_tag: defaultTag
          });
        }
      }

      // Longer 3-part classical compounds
      for (const r of roots) {
        for (const c of MEANING_CONNECTORS) {
          const midTa = combineTamilSandhi(r.root, c.ta);
          for (const s of suffixList) {
            const tamil = combineTamilSandhi(midTa, s.ta);
            if (!tamil.startsWith(effectiveChar)) continue;
            const english = r.eng + c.en + s.en;
            results.push({
              tamil,
              english,
              gender: genderLabel,
              meaning: `${s.gloss} ${c.gloss} ${r.gloss}`,
              origin_tag: r.tag
            });
          }
        }
      }
    }
  };

  if (genderFilter === 'Any' || genderFilter === 'Male') addBatch(MALE_SUFFIXES, 'Male');
  if (genderFilter === 'Any' || genderFilter === 'Female') addBatch(FEMALE_SUFFIXES, 'Female');
  if (genderFilter === 'Any' || genderFilter === 'Unisex') addBatch(UNISEX_SUFFIXES, 'Unisex');

  return results;
}

const tamilSegmenter = typeof Intl !== 'undefined' && Intl.Segmenter
  ? new Intl.Segmenter('ta', { granularity: 'grapheme' })
  : null;

function countTamilLetters(text) {
  if (!text) return 0;
  if (tamilSegmenter) {
    return Array.from(tamilSegmenter.segment(text)).length;
  }
  return text.replace(/[\u0BBE-\u0BCD\u0BD7]/g, '').length;
}

function matchesLength(tamilName, lengthFilter) {
  if (!lengthFilter || lengthFilter === 'Any') return true;
  const len = countTamilLetters(tamilName);
  if (lengthFilter === '4-5') return len === 4 || len === 5;
  if (lengthFilter === '7+') return len >= 7;
  return len === parseInt(lengthFilter, 10);
}

function matchesStyle(originTag, styleFilter) {
  if (styleFilter === 'All') return true;
  if (styleFilter === 'PureTamilSangam') {
    return originTag === 'Pure Tamil' || originTag === 'Sangam' || originTag === 'Thirukkural' || originTag === 'Murugan';
  }
  return originTag === styleFilter;
}

const SEEN_NAMES_KEY = 'tamil_names_generated_history';

function getSeenNames() {
  try {
    const raw = localStorage.getItem(SEEN_NAMES_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function addSeenNames(items) {
  const seen = getSeenNames();
  items.forEach((item) => seen.add(item.tamil));
  try {
    localStorage.setItem(SEEN_NAMES_KEY, JSON.stringify(Array.from(seen)));
  } catch {
    // ignore storage quota errors
  }
  return seen.size;
}

function clearSeenNames() {
  localStorage.removeItem(SEEN_NAMES_KEY);
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateForSingleChar(rawChar, gender, style, lengthFilter, includeExtended = false) {
  const analysis = analyzeInputCharacter(rawChar);
  if (!analysis) return null;

  let { effective, characterType, notice } = analysis;

  // 1. Curated names matching exact starting character
  const curated = CURATED_NAMES.filter((n) => {
    if (!n.tamil.startsWith(effective)) return false;
    const nextChar = n.tamil[effective.length];
    const isVowelSign = nextChar && nextChar >= '\u0BBE' && nextChar <= '\u0BCD';
    if (effective.length === 1 && isVowelSign) return false;
    return true;
  });

  // 2. Combinatorial authentic names
  const generated = generateCombinatorialNames(effective, gender, includeExtended);

  const filterPool = (includeModernFallback) => {
    const seen = new Set();
    const out = [];
    for (const item of [...curated, ...generated]) {
      if (seen.has(item.tamil)) continue;
      seen.add(item.tamil);
      if (gender !== 'Any' && item.gender !== gender) continue;
      if (!matchesLength(item.tamil, lengthFilter)) continue;
      if (!includeModernFallback && !matchesStyle(item.origin_tag, style)) continue;
      out.push(item);
    }
    return out;
  };

  let pool = filterPool(false);

  if (pool.length === 0 && NON_INITIAL_CONSONANTS.has(effective[0])) {
    pool = filterPool(true);
    if (pool.length > 0) {
      notice = `Note: According to traditional Tamil grammar (தொல்காப்பியம்), "${effective}" does not begin native Pure Tamil / Sangam words. Showing Modern Tamil names starting with "${effective}" instead (or select another Nakshatra syllable like தா for Pure Tamil / Sangam).`;
    }
  }

  return { analysis, characterType, notice, pool };
}

function generateNames({ rawChar, gender, style, lengthFilter = 'Any', quantity }) {
  const parts = (rawChar || '')
    .split(/[,\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length === 0) {
    return { error: 'Please enter or select a Tamil starting character.' };
  }

  const collectMatches = (includeExtended) => {
    const collected = [];
    const batchNotices = [];
    let type = 'Uyirmei';
    const seenBatch = new Set();

    for (const part of parts) {
      const res = generateForSingleChar(part, gender, style, lengthFilter, includeExtended);
      if (!res) continue;
      type = res.characterType;
      if (res.notice) batchNotices.push(res.notice);
      for (const item of res.pool) {
        if (!seenBatch.has(item.tamil)) {
          seenBatch.add(item.tamil);
          collected.push(item);
        }
      }
    }
    return { collected, batchNotices, type };
  };

  const historySet = getSeenNames();
  const favSet = new Set(state.favorites.map((f) => f.tamil));
  let { collected: allMatches, batchNotices: notices, type: primaryType } = collectMatches(false);
  let unseenPool = allMatches.filter((item) => !historySet.has(item.tamil) && !favSet.has(item.tamil));

  // If 2-part unseen names are fewer than requested quantity, expand with consolidated meaning compounds
  if (unseenPool.length < quantity) {
    const extended = collectMatches(true);
    allMatches = extended.collected;
    notices = extended.batchNotices;
    primaryType = extended.type;
    unseenPool = allMatches.filter((item) => !historySet.has(item.tamil) && !favSet.has(item.tamil));
  }

  const totalMatching = allMatches.length;
  let shuffled = shuffleArray(unseenPool);
  let sliced = shuffled.slice(0, quantity);

  // If all matching names were previously seen, auto-cycle this character's history so results are never 0
  if (sliced.length === 0 && totalMatching > 0) {
    const updatedHistory = getSeenNames();
    allMatches.forEach((item) => updatedHistory.delete(item.tamil));
    try {
      localStorage.setItem(SEEN_NAMES_KEY, JSON.stringify(Array.from(updatedHistory)));
    } catch {
      // ignore
    }
    unseenPool = allMatches;
    shuffled = shuffleArray(unseenPool);
    sliced = shuffled.slice(0, quantity);
    notices.push(`Started a fresh cycle for "${parts.join(', ')}" after showing all ${totalMatching} matching names.`);
  }

  if (sliced.length > 0) {
    addSeenNames(sliced);
  }

  return {
    notice: notices.join(' '),
    payload: {
      input_character: parts.join(', '),
      character_type: primaryType,
      names: sliced
    },
    totalAvailable: unseenPool.length,
    totalMatching
  };
}

// DOM Wiring
const state = {
  mode: 'character',
  lastPayload: null,
  favorites: JSON.parse(localStorage.getItem('tamil_name_favorites') || '[]')
};

const el = {
  tabCharacter: document.getElementById('tab-character'),
  tabNakshatra: document.getElementById('tab-nakshatra'),
  panelCharacter: document.getElementById('panel-character'),
  panelNakshatra: document.getElementById('panel-nakshatra'),
  charInput: document.getElementById('char-input'),
  clearCharBtn: document.getElementById('clear-char-btn'),
  quickChars: document.getElementById('quick-chars'),
  dobInput: document.getElementById('dob-input'),
  dobSummary: document.getElementById('dob-summary'),
  nakshatraSelect: document.getElementById('nakshatra-select'),
  nakshatraBox: document.getElementById('nakshatra-syllables-box'),
  nakshatraLabel: document.getElementById('nakshatra-label'),
  syllableChips: document.getElementById('syllable-chips'),
  genderSelect: document.getElementById('gender-select'),
  styleSelect: document.getElementById('style-select'),
  lengthSelect: document.getElementById('length-select'),
  quantityInput: document.getElementById('quantity-input'),
  form: document.getElementById('generator-form'),
  shuffleBtn: document.getElementById('shuffle-btn'),
  clearAllBtn: document.getElementById('clear-all-btn'),
  noticeBanner: document.getElementById('linguistic-notice'),
  resultsMeta: document.getElementById('results-meta'),
  cardsView: document.getElementById('cards-view'),
  jsonView: document.getElementById('json-view'),
  jsonOutput: document.getElementById('json-output'),
  favoritesView: document.getElementById('favorites-view'),
  corpusView: document.getElementById('corpus-view'),
  uyirGrid: document.getElementById('uyir-grid'),
  meiGrid: document.getElementById('mei-grid'),
  uyirmeiGrid: document.getElementById('uyirmei-grid'),
  favCount: document.getElementById('fav-count'),
  shortlistAllBtn: document.getElementById('shortlist-all-btn'),
  clearResultsBtn: document.getElementById('clear-results-btn'),
  resetHistoryBtn: document.getElementById('reset-history-btn'),
  copyJsonBtn: document.getElementById('copy-json-btn'),
  downloadJsonBtn: document.getElementById('download-json-btn'),
  downloadCsvBtn: document.getElementById('download-csv-btn')
};

// Populate Nakshatra dropdown
NAKSHATRAS.forEach((n) => {
  const opt = document.createElement('option');
  opt.value = n.id;
  opt.textContent = `${n.tamil} (${n.english}) — ${n.syllables.join(', ')}`;
  el.nakshatraSelect.appendChild(opt);
});

// Mode switching
function setMode(mode) {
  state.mode = mode;
  el.tabCharacter.classList.toggle('active', mode === 'character');
  el.tabNakshatra.classList.toggle('active', mode === 'nakshatra');
  el.panelCharacter.classList.toggle('active', mode === 'character');
  el.panelNakshatra.classList.toggle('active', mode === 'nakshatra');
}

el.tabCharacter.addEventListener('click', () => setMode('character'));
el.tabNakshatra.addEventListener('click', () => setMode('nakshatra'));

// Quick character chips
el.quickChars.addEventListener('click', (e) => {
  const btn = e.target.closest('.char-chip');
  if (!btn) return;
  const ch = btn.dataset.char;
  el.charInput.value = ch;
  document.querySelectorAll('.char-chip').forEach((c) => c.classList.toggle('active', c === btn));
  runGeneration(false);
});

el.clearCharBtn.addEventListener('click', () => {
  el.charInput.value = '';
  document.querySelectorAll('.char-chip').forEach((c) => c.classList.remove('active'));
  el.charInput.focus();
});

// DOB display
el.dobInput.addEventListener('change', () => {
  if (el.dobInput.value) {
    el.dobSummary.textContent = `Birth Date recorded: ${el.dobInput.value}`;
  } else {
    el.dobSummary.textContent = 'Optional: recorded with your shortlist & export.';
  }
});

// Nakshatra selection -> show starting syllables
el.nakshatraSelect.addEventListener('change', () => {
  const nak = NAKSHATRAS.find((n) => n.id === el.nakshatraSelect.value);
  if (!nak) {
    el.nakshatraBox.hidden = true;
    return;
  }
  el.nakshatraBox.hidden = false;
  el.nakshatraLabel.textContent = `${nak.tamil} (${nak.english}) Starting Characters:`;
  el.syllableChips.innerHTML = '';

  nak.syllables.forEach((syl, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'syllable-chip' + (idx === nak.syllables.length - 1 ? ' active' : '');
    btn.textContent = syl;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.syllable-chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      el.charInput.value = syl;
      runGeneration(false);
    });
    el.syllableChips.appendChild(btn);
  });

  // Auto-select the last syllable (or first) and generate
  const defaultSyl = nak.syllables[0];
  el.syllableChips.firstChild.classList.add('active');
  if (el.syllableChips.children.length > 1) {
    el.syllableChips.lastChild.classList.remove('active');
  }
  el.charInput.value = defaultSyl;
  runGeneration(false);
});

// Quantity presets
document.querySelectorAll('.qty-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    el.quantityInput.value = btn.dataset.qty;
    document.querySelectorAll('.qty-btn').forEach((b) => b.classList.toggle('active', b === btn));
    runGeneration(false);
  });
});

// View tabs
document.querySelectorAll('.view-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.view-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    const view = tab.dataset.view;
    el.cardsView.hidden = view !== 'cards';
    el.jsonView.hidden = view !== 'json';
    el.favoritesView.hidden = view !== 'favorites';
    if (el.corpusView) el.corpusView.hidden = view !== 'corpus';
    if (view === 'favorites') renderFavorites();
  });
});

// Populate 247-Character Alphabet Explorer & Sangam/Thirukkural Reference
function initCorpusUI() {
  const corpus = window.TAMIL_CORPUS;
  if (!corpus) return;

  const makeAlphaBtn = (ch, title) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'alpha-btn';
    btn.textContent = ch;
    if (title) btn.title = title;
    btn.addEventListener('click', () => {
      el.charInput.value = ch;
      document.querySelectorAll('.alpha-btn, .char-chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      runGeneration(false);
    });
    return btn;
  };

  if (el.uyirGrid) {
    corpus.UYIR.forEach((u) => el.uyirGrid.appendChild(makeAlphaBtn(u.ch, `${u.ch} (${u.en})`)));
    el.uyirGrid.appendChild(makeAlphaBtn(corpus.AYUTHAM.ch, 'ஃ (Ayutham)'));
  }
  if (el.meiGrid) {
    corpus.MEI.forEach((m) => el.meiGrid.appendChild(makeAlphaBtn(m.mei, `${m.mei} (${m.group})`)));
  }
  if (el.uyirmeiGrid) {
    corpus.UYIRMEI.forEach((um) => el.uyirmeiGrid.appendChild(makeAlphaBtn(um.ch, `${um.ch} (${um.en})`)));
  }

  if (el.corpusView) {
    const { thirukkural, sangam18 } = corpus.SANGAM_REFERENCES;
    el.corpusView.innerHTML = `
      <div class="corpus-box">
        <h3>${thirukkural.title}</h3>
        <div class="corpus-tags">
          ${thirukkural.virtues.map((v) => `<span class="corpus-pill"><strong>${v.kural}</strong> &bull; ${v.ref} — ${v.meaning}</span>`).join('')}
        </div>
      </div>
      <div class="corpus-box">
        <h3>${sangam18.title} — எட்டுத்தொகை (8 Anthologies)</h3>
        <div class="corpus-tags">
          ${sangam18.ettuthogai.map((w) => `<span class="corpus-pill">${w}</span>`).join('')}
        </div>
      </div>
      <div class="corpus-box">
        <h3>${sangam18.title} — பத்துப்பாட்டு (10 Idylls)</h3>
        <div class="corpus-tags">
          ${sangam18.pathupattu.map((w) => `<span class="corpus-pill">${w}</span>`).join('')}
        </div>
      </div>
    `;
  }
}
initCorpusUI();

function isFavorite(tamilName) {
  return state.favorites.some((f) => f.tamil === tamilName);
}

function toggleFavorite(item) {
  const idx = state.favorites.findIndex((f) => f.tamil === item.tamil);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
  } else {
    state.favorites.push(item);
  }
  localStorage.setItem('tamil_name_favorites', JSON.stringify(state.favorites));
  el.favCount.textContent = state.favorites.length;
}

function createNameCard(item) {
  const card = document.createElement('article');
  card.className = 'name-card';
  const saved = isFavorite(item.tamil);

  card.innerHTML = `
    <div class="name-card-top">
      <div class="name-tamil">${item.tamil}</div>
      <button type="button" class="fav-btn ${saved ? 'saved' : ''}" title="Save to Shortlist">
        ${saved ? '★' : '☆'}
      </button>
    </div>
    <div class="name-english">${item.english}</div>
    <p class="name-meaning">${item.meaning}</p>
    <div class="name-badges">
      <span class="badge">${item.gender}</span>
      <span class="badge origin">${item.origin_tag}</span>
      <span class="badge">${countTamilLetters(item.tamil)} எழுத்து</span>
    </div>
  `;

  card.querySelector('.fav-btn').addEventListener('click', (e) => {
    toggleFavorite(item);
    const nowSaved = isFavorite(item.tamil);
    e.currentTarget.classList.toggle('saved', nowSaved);
    e.currentTarget.textContent = nowSaved ? '★' : '☆';
    if (!el.favoritesView.hidden) renderFavorites();
  });

  return card;
}

function renderFavorites() {
  el.favoritesView.innerHTML = '';
  if (state.favorites.length === 0) {
    el.favoritesView.innerHTML = '<div class="empty-state">No names shortlisted yet. Click ☆ on any name card or "Shortlist All" to save them here.</div>';
    return;
  }

  const bar = document.createElement('div');
  bar.style.gridColumn = '1 / -1';
  bar.style.display = 'flex';
  bar.style.justifyContent = 'space-between';
  bar.style.alignItems = 'center';
  bar.innerHTML = `
    <span class="results-meta">${state.favorites.length} shortlisted name(s) stored</span>
    <button type="button" id="clear-shortlist-btn" class="btn-outline">Clear Shortlist</button>
  `;
  bar.querySelector('#clear-shortlist-btn').addEventListener('click', () => {
    state.favorites = [];
    localStorage.setItem('tamil_name_favorites', '[]');
    el.favCount.textContent = '0';
    renderFavorites();
    // Refresh star icons on current cards
    if (state.lastPayload && state.lastPayload.names.length > 0) {
      el.cardsView.innerHTML = '';
      state.lastPayload.names.forEach((item) => el.cardsView.appendChild(createNameCard(item)));
    }
  });
  el.favoritesView.appendChild(bar);

  state.favorites.forEach((item) => el.favoritesView.appendChild(createNameCard(item)));
}

function runGeneration(shuffle = false) {
  const rawChar = el.charInput.value;
  const gender = el.genderSelect.value;
  const style = el.styleSelect.value;
  const lengthFilter = el.lengthSelect ? el.lengthSelect.value : 'Any';
  const quantity = Math.max(1, Math.min(200, parseInt(el.quantityInput.value, 10) || 10));

  const res = generateNames({ rawChar, gender, style, lengthFilter, quantity, shuffle });
  if (res.error) {
    el.noticeBanner.hidden = false;
    el.noticeBanner.textContent = res.error;
    return;
  }

  if (res.notice) {
    el.noticeBanner.hidden = false;
    el.noticeBanner.textContent = res.notice;
  } else {
    el.noticeBanner.hidden = true;
  }

  state.lastPayload = res.payload;
  const names = res.payload.names;

  // Update meta
  const dobText = el.dobInput.value ? ` | DOB: ${el.dobInput.value}` : '';
  const nak = NAKSHATRAS.find((n) => n.id === el.nakshatraSelect.value);
  const nakText = state.mode === 'nakshatra' && nak ? ` | Nakshatra: ${nak.tamil}` : '';
  el.resultsMeta.textContent = `Showing ${names.length} new unseen names (${res.totalAvailable} remaining of ${res.totalMatching} total) for "${res.payload.input_character}" (${res.payload.character_type})${nakText}${dobText}`;

  if (el.resetHistoryBtn) {
    el.resetHistoryBtn.textContent = `Clear History (${getSeenNames().size})`;
  }

  // Cards
  el.cardsView.innerHTML = '';
  if (names.length === 0) {
    el.cardsView.innerHTML = '<div class="empty-state">No names matched those exact filters. Try switching Style to "All Styles" or choosing another starting syllable.</div>';
  } else {
    names.forEach((item) => el.cardsView.appendChild(createNameCard(item)));
  }

  // Strict JSON
  el.jsonOutput.textContent = JSON.stringify(res.payload, null, 2);

  // Enable exports
  const hasNames = names.length > 0;
  if (el.shortlistAllBtn) el.shortlistAllBtn.disabled = !hasNames;
  if (el.clearResultsBtn) el.clearResultsBtn.disabled = !hasNames;
  el.copyJsonBtn.disabled = !hasNames;
  el.downloadJsonBtn.disabled = !hasNames;
  el.downloadCsvBtn.disabled = !hasNames;
}

el.form.addEventListener('submit', (e) => {
  e.preventDefault();
  runGeneration(false);
});

el.shuffleBtn.addEventListener('click', () => runGeneration(true));
if (el.lengthSelect) {
  el.lengthSelect.addEventListener('change', () => runGeneration(false));
}
el.genderSelect.addEventListener('change', () => runGeneration(false));
el.styleSelect.addEventListener('change', () => runGeneration(false));
el.quantityInput.addEventListener('change', () => runGeneration(false));
if (el.resetHistoryBtn) {
  el.resetHistoryBtn.addEventListener('click', () => {
    clearSeenNames();
    el.resetHistoryBtn.textContent = 'Clear History (0)';
    el.noticeBanner.hidden = false;
    el.noticeBanner.textContent = 'History cleared (0 stored). Click "Generate Tamil Names" to generate a fresh batch.';
  });
}

if (el.shortlistAllBtn) {
  el.shortlistAllBtn.addEventListener('click', () => {
    if (!state.lastPayload || !state.lastPayload.names.length) return;
    const existing = new Set(state.favorites.map((f) => f.tamil));
    state.lastPayload.names.forEach((item) => {
      if (!existing.has(item.tamil)) {
        existing.add(item.tamil);
        state.favorites.push(item);
      }
    });
    localStorage.setItem('tamil_name_favorites', JSON.stringify(state.favorites));
    el.favCount.textContent = state.favorites.length;
    el.cardsView.innerHTML = '';
    state.lastPayload.names.forEach((item) => el.cardsView.appendChild(createNameCard(item)));
    renderFavorites();
  });
}

if (el.clearAllBtn) {
  el.clearAllBtn.addEventListener('click', () => {
    el.charInput.value = '';
    el.dobInput.value = '';
    el.dobSummary.textContent = 'Optional: recorded with your shortlist & export.';
    el.nakshatraSelect.value = '';
    el.nakshatraBox.hidden = true;
    el.syllableChips.innerHTML = '';
    el.genderSelect.value = 'Any';
    el.styleSelect.value = 'PureTamilSangam';
    if (el.lengthSelect) el.lengthSelect.value = 'Any';
    el.quantityInput.value = '10';
    document.querySelectorAll('.char-chip, .alpha-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.qty-btn').forEach((b) => b.classList.toggle('active', b.dataset.qty === '10'));

    state.lastPayload = null;
    el.noticeBanner.hidden = true;
    el.cardsView.innerHTML = '<div class="empty-state">All values cleared. Enter a starting character or select a Nakshatra to generate names.</div>';
    el.jsonOutput.textContent = '';
    el.resultsMeta.textContent = 'All values cleared.';
    if (el.shortlistAllBtn) el.shortlistAllBtn.disabled = true;
    if (el.clearResultsBtn) el.clearResultsBtn.disabled = true;
    el.copyJsonBtn.disabled = true;
    el.downloadJsonBtn.disabled = true;
    el.downloadCsvBtn.disabled = true;
    el.charInput.focus();
  });
}

if (el.clearResultsBtn) {
  el.clearResultsBtn.addEventListener('click', () => {
    state.lastPayload = null;
    el.cardsView.innerHTML = '<div class="empty-state">Cleared current names. Click "Generate Tamil Names" to generate a fresh batch.</div>';
    el.jsonOutput.textContent = '';
    el.resultsMeta.textContent = 'Cleared current names.';
    if (el.shortlistAllBtn) el.shortlistAllBtn.disabled = true;
    el.clearResultsBtn.disabled = true;
    el.copyJsonBtn.disabled = true;
    el.downloadJsonBtn.disabled = true;
    el.downloadCsvBtn.disabled = true;
  });
}

// Exports
el.copyJsonBtn.addEventListener('click', async () => {
  if (!state.lastPayload) return;
  await navigator.clipboard.writeText(JSON.stringify(state.lastPayload, null, 2));
  const orig = el.copyJsonBtn.textContent;
  el.copyJsonBtn.textContent = 'Copied!';
  setTimeout(() => (el.copyJsonBtn.textContent = orig), 1500);
});

el.downloadJsonBtn.addEventListener('click', () => {
  if (!state.lastPayload) return;
  const blob = new Blob([JSON.stringify(state.lastPayload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `tamil_names_${state.lastPayload.input_character}.json`;
  a.click();
});

el.downloadCsvBtn.addEventListener('click', () => {
  if (!state.lastPayload) return;
  const rows = [['Tamil', 'English', 'Gender', 'Origin', 'Meaning']];
  state.lastPayload.names.forEach((n) => {
    rows.push([n.tamil, n.english, n.gender, n.origin_tag, `"${n.meaning.replace(/"/g, '""')}"`]);
  });
  const csv = '\uFEFF' + rows.map((r) => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `tamil_names_${state.lastPayload.input_character}.csv`;
  a.click();
});

// Initialize
el.favCount.textContent = state.favorites.length;
renderFavorites();
runGeneration(false);
