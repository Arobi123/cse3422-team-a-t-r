/* ==========================================================================
   CropSense — Structured Agricultural Datasets (Bangladesh)
   Replace recommendation/disease tables with Python ML/CNN API responses
   when backend services are deployed.
   ========================================================================== */

window.CROPSENSE_DATA = {
  divisions: [
    { id: 'dhaka', bn: 'ঢাকা', en: 'Dhaka', lat: 23.8103, lon: 90.4125, defaultTemp: 28, defaultHumidity: 74, defaultRain: 140 },
    { id: 'chattogram', bn: 'চট্টগ্রাম', en: 'Chattogram', lat: 22.3569, lon: 91.7832, defaultTemp: 29, defaultHumidity: 80, defaultRain: 210 },
    { id: 'rajshahi', bn: 'রাজশাহী', en: 'Rajshahi', lat: 24.3745, lon: 88.6042, defaultTemp: 30, defaultHumidity: 64, defaultRain: 95 },
    { id: 'khulna', bn: 'খুলনা', en: 'Khulna', lat: 22.8456, lon: 89.5403, defaultTemp: 29, defaultHumidity: 77, defaultRain: 165 },
    { id: 'barishal', bn: 'বরিশাল', en: 'Barishal', lat: 22.7010, lon: 90.3535, defaultTemp: 28, defaultHumidity: 82, defaultRain: 195 },
    { id: 'sylhet', bn: 'সিলেট', en: 'Sylhet', lat: 24.8949, lon: 91.8687, defaultTemp: 26, defaultHumidity: 85, defaultRain: 260 },
    { id: 'rangpur', bn: 'রংপুর', en: 'Rangpur', lat: 25.7439, lon: 89.2752, defaultTemp: 25, defaultHumidity: 71, defaultRain: 130 },
    { id: 'mymensingh', bn: 'ময়মনসিংহ', en: 'Mymensingh', lat: 24.7471, lon: 90.4203, defaultTemp: 27, defaultHumidity: 78, defaultRain: 175 }
  ],

  /* Each crop contains seasonal/land suitability AND ideal ML parameter ranges */
  crops: [
    {
      id: 'boro',
      bn: 'বোরো ধান',
      en: 'Boro Rice',
      sci: 'Oryza sativa',
      seasons: ['rabi'],
      lands: ['low', 'medium'],
      soils: ['clay', 'loam'],
      npk: { n: 100, p: 45, k: 50, ph: 6.0, temp: 23, hum: 72, rain: 140 },
      durationBn: '১৪০–১৫৫ দিন', durationEn: '140–155 days',
      yieldBn: '৬.০–৭.৫ টন/হেক্টর', yieldEn: '6.0–7.5 t/ha',
      sowBn: 'মধ্য নভেম্বর – মধ্য জানুয়ারি', sowEn: 'Mid Nov – Mid Jan',
      tipBn: 'নিয়মিত সেচ ও সুষম ইউরিয়া প্রয়োগ নিশ্চিত করুন; চারা রোপণের ৩০ দিন পর আগাছা দমন করুন।',
      tipEn: 'Maintain balanced irrigation and split urea application; weed 30 days after transplanting.'
    },
    {
      id: 'potato',
      bn: 'আলু',
      en: 'Potato',
      sci: 'Solanum tuberosum',
      seasons: ['rabi'],
      lands: ['high', 'medium'],
      soils: ['loam', 'sandy'],
      npk: { n: 90, p: 60, k: 90, ph: 5.8, temp: 19, hum: 68, rain: 60 },
      durationBn: '৮৫–৯৫ দিন', durationEn: '85–95 days',
      yieldBn: '২০–২৮ টন/হেক্টর', yieldEn: '20–28 t/ha',
      sowBn: 'নভেম্বর – মধ্য ডিসেম্বর', sowEn: 'Nov – Mid Dec',
      tipBn: 'রোগমুক্ত বীজ ব্যবহার করুন এবং কুয়াশাচ্ছন্ন আবহাওয়ায় লেট ব্লাইটের প্রতি নজর রাখুন।',
      tipEn: 'Use certified disease-free seed tubers and monitor for late blight during foggy weather.'
    },
    {
      id: 'mustard',
      bn: 'সরিষা',
      en: 'Mustard',
      sci: 'Brassica campestris',
      seasons: ['rabi'],
      lands: ['high', 'medium'],
      soils: ['loam', 'sandy'],
      npk: { n: 65, p: 40, k: 35, ph: 6.5, temp: 21, hum: 60, rain: 45 },
      durationBn: '৮০–৯০ দিন', durationEn: '80–90 days',
      yieldBn: '১.৫–২.০ টন/হেক্টর', yieldEn: '1.5–2.0 t/ha',
      sowBn: 'অক্টোবর – নভেম্বর', sowEn: 'Oct – Nov',
      tipBn: 'ফুল আসার সময় একটি হালকা সেচ দিন এবং জাব পোকা দমনে নজরদারি করুন।',
      tipEn: 'Provide one light irrigation at flowering and watch for aphid infestations.'
    },
    {
      id: 'wheat',
      bn: 'গম',
      en: 'Wheat',
      sci: 'Triticum aestivum',
      seasons: ['rabi'],
      lands: ['high', 'medium'],
      soils: ['loam', 'clay'],
      npk: { n: 85, p: 45, k: 40, ph: 6.6, temp: 20, hum: 58, rain: 55 },
      durationBn: '১০৫–১১৫ দিন', durationEn: '105–115 days',
      yieldBn: '৩.৫–৪.৫ টন/হেক্টর', yieldEn: '3.5–4.5 t/ha',
      sowBn: 'নভেম্বর মাসব্যাপী', sowEn: 'Throughout Nov',
      tipBn: 'বপনের ১৭–২১ দিনের মধ্যে প্রথম সেচ দিন; তাপ সহনশীল জাত নির্বাচন করুন।',
      tipEn: 'Apply first irrigation 17–21 days after sowing; prefer heat-tolerant varieties.'
    },
    {
      id: 'lentil',
      bn: 'মসুর ডাল',
      en: 'Lentil',
      sci: 'Lens culinaris',
      seasons: ['rabi'],
      lands: ['medium', 'high'],
      soils: ['loam', 'clay'],
      npk: { n: 25, p: 45, k: 25, ph: 6.8, temp: 21, hum: 55, rain: 40 },
      durationBn: '১০০–১১০ দিন', durationEn: '100–110 days',
      yieldBn: '১.২–১.৬ টন/হেক্টর', yieldEn: '1.2–1.6 t/ha',
      sowBn: 'মধ্য অক্টোবর – মধ্য নভেম্বর', sowEn: 'Mid Oct – Mid Nov',
      tipBn: 'অতিরিক্ত পানি জমতে দেবেন না; রাইজোবিয়াম জীবাণুসার ব্যবহারে নাইট্রোজেন সাশ্রয় হয়।',
      tipEn: 'Avoid waterlogging; Rhizobium inoculant improves nitrogen fixation naturally.'
    },
    {
      id: 'maize',
      bn: 'ভুট্টা',
      en: 'Maize (Corn)',
      sci: 'Zea mays',
      seasons: ['kharif1', 'rabi'],
      lands: ['high', 'medium'],
      soils: ['loam', 'sandy'],
      npk: { n: 115, p: 55, k: 50, ph: 6.4, temp: 27, hum: 66, rain: 105 },
      durationBn: '৯৫–১২০ দিন', durationEn: '95–120 days',
      yieldBn: '৭.৫–৯.৫ টন/হেক্টর', yieldEn: '7.5–9.5 t/ha',
      sowBn: 'মধ্য ফেব্রুয়ারি – মার্চ', sowEn: 'Mid Feb – Mar',
      tipBn: 'মোচা আসার সময় আর্দ্রতা বজায় রাখুন; হাইব্রিড বীজ ও সঠিক দূরত্ব মানুন।',
      tipEn: 'Ensure soil moisture during silking/tasseling; follow hybrid spacing guidelines.'
    },
    {
      id: 'jute',
      bn: 'পাট',
      en: 'Jute',
      sci: 'Corchorus olitorius',
      seasons: ['kharif1'],
      lands: ['medium', 'low'],
      soils: ['loam', 'clay'],
      npk: { n: 60, p: 25, k: 40, ph: 6.5, temp: 30, hum: 80, rain: 190 },
      durationBn: '১১০–১২০ দিন', durationEn: '110–120 days',
      yieldBn: '২.৪–৩.০ টন/হেক্টর (আঁশ)', yieldEn: '2.4–3.0 t/ha fiber',
      sowBn: 'মধ্য মার্চ – এপ্রিল', sowEn: 'Mid Mar – Apr',
      tipBn: 'ভালো মানের আঁশের জন্য পরিষ্কার প্রবহমান পানিতে পাট পচানো উত্তম।',
      tipEn: 'Ret harvested stalks in clean, slow-moving water for higher fiber quality.'
    },
    {
      id: 'aus',
      bn: 'আউশ ধান',
      en: 'Aus Rice',
      sci: 'Oryza sativa',
      seasons: ['kharif1'],
      lands: ['medium', 'high'],
      soils: ['loam', 'clay'],
      npk: { n: 75, p: 35, k: 35, ph: 6.1, temp: 30, hum: 76, rain: 170 },
      durationBn: '১০০–১১৫ দিন', durationEn: '100–115 days',
      yieldBn: '৩.৮–৪.৮ টন/হেক্টর', yieldEn: '3.8–4.8 t/ha',
      sowBn: 'এপ্রিল – মে', sowEn: 'Apr – May',
      tipBn: 'বৃষ্টি নির্ভরশীল হওয়ায় খরা সহনশীল জাত ও সময়মতো আগাছা নিয়ন্ত্রণ জরুরি।',
      tipEn: 'Choose drought-tolerant varieties and control weeds early under rainfed conditions.'
    },
    {
      id: 'aman',
      bn: 'রোপা আমন ধান',
      en: 'Transplanted Aman Rice',
      sci: 'Oryza sativa',
      seasons: ['kharif2'],
      lands: ['high', 'medium'],
      soils: ['clay', 'loam'],
      npk: { n: 80, p: 35, k: 40, ph: 6.0, temp: 29, hum: 84, rain: 225 },
      durationBn: '১২০–১৪০ দিন', durationEn: '120–140 days',
      yieldBn: '৪.৮–৫.৮ টন/হেক্টর', yieldEn: '4.8–5.8 t/ha',
      sowBn: 'জুলাই – মধ্য আগস্ট', sowEn: 'Jul – Mid Aug',
      tipBn: 'বন্যামুক্ত জমিতে সুগন্ধি বা উচ্চফলনশীল আমন জাত নির্বাচন করে লাভ বাড়ান।',
      tipEn: 'Select aromatic or high-yielding Aman cultivars on flood-safe plots.'
    },
    {
      id: 'deepwater_aman',
      bn: 'গভীর পানির আমন',
      en: 'Deepwater Aman Rice',
      sci: 'Oryza sativa',
      seasons: ['kharif2'],
      lands: ['low'],
      soils: ['clay'],
      npk: { n: 50, p: 25, k: 25, ph: 6.2, temp: 29, hum: 86, rain: 260 },
      durationBn: '১৫০–১৭০ দিন', durationEn: '150–170 days',
      yieldBn: '২.৫–৩.২ টন/হেক্টর', yieldEn: '2.5–3.2 t/ha',
      sowBn: 'এপ্রিল – মে (বপনের পর বর্ষায় বৃদ্ধি)', sowEn: 'Apr – May (grows with flood)',
      tipBn: 'নিচু ও জলাবদ্ধ এলাকার জন্য উপযোগী; পানির গভীরতা অনুযায়ী স্থানীয় জাত বেছে নিন।',
      tipEn: 'Ideal for low-lying wetlands; pick local cultivars matched to expected flood depth.'
    },
    {
      id: 'vegetables',
      bn: 'মৌসুমি সবজি (লাউ/ঢেঁড়স)',
      en: 'Seasonal Vegetables',
      sci: 'Mixed Horticulture',
      seasons: ['kharif2', 'kharif1', 'rabi'],
      lands: ['high'],
      soils: ['loam', 'sandy'],
      npk: { n: 80, p: 50, k: 60, ph: 6.5, temp: 26, hum: 72, rain: 120 },
      durationBn: '৫৫–৮৫ দিন', durationEn: '55–85 days',
      yieldBn: '১২–১৮ টন/হেক্টর', yieldEn: '12–18 t/ha',
      sowBn: 'সারা বছর (উপযুক্ত জাত অনুযায়ী)', sowEn: 'Year-round (by variety)',
      tipBn: 'পানি নিষ্কাশন ব্যবস্থা ভালো রাখুন এবং জৈব সার ও ফেরোমন ফাঁদ ব্যবহার করুন।',
      tipEn: 'Ensure good drainage; prioritize organic compost and pheromone traps.'
    }
  ],

  diseases: [
    {
      id: 'healthy',
      bn: 'পাতা তুলনামূলক সুস্থ দেখাচ্ছে',
      en: 'Leaf Appears Healthy',
      cropBn: 'সাধারণ ফসল', cropEn: 'General Crop',
      severity: 'low',
      sevBn: 'কম ঝুঁকি', sevEn: 'Low Risk',
      descBn: 'ছবিতে উল্লেখযোগ্য বাদামি বা হলুদ ক্ষতের দাগ শনাক্ত হয়নি। নিয়মিত পর্যবেক্ষণ চালিয়ে যান।',
      descEn: 'No significant brown or yellow lesion discoloration was detected in this preview scan. Keep monitoring regularly.',
      organicBn: ['সপ্তাহে অন্তত ২ বার সকালের আলোয় পাতা পরীক্ষা করুন।', 'সুষম জৈব সার ও পরিমিত সেচ বজায় রাখুন।', 'জমির আইল আগাছামুক্ত রাখুন।'],
      organicEn: ['Inspect leaves twice weekly in natural daylight.', 'Maintain balanced organic nutrition and moderate irrigation.', 'Keep field bunds clear of host weeds.'],
      careBn: ['আগাম সতর্কতার জন্য পাতার নিচের দিকও দেখুন।', 'রোগের লক্ষণ দেখা দিলে পুনরায় ছবি তুলে পরীক্ষা করুন।'],
      careEn: ['Check leaf undersides for early pest eggs or spores.', 'Re-scan immediately if discoloration begins to appear.']
    },
    {
      id: 'brown_spot',
      bn: 'বাদামি দাগ রোগ (Brown Spot)',
      en: 'Brown Spot Disease',
      cropBn: 'ধান / সবজি', cropEn: 'Rice / Foliage',
      severity: 'moderate',
      sevBn: 'মাঝারি ঝুঁকি', sevEn: 'Moderate Risk',
      descBn: 'পাতায় ডিম্বাকৃতির বাদামি দাগ ও হালকা হলুদ বলয় দেখা যায়। আর্দ্র আবহাওয়া ও পুষ্টির ঘাটতিতে এটি দ্রুত ছড়ায়।',
      descEn: 'Oval brown lesions often surrounded by subtle yellow halos. Spreads rapidly under humid conditions and nutrient imbalance.',
      organicBn: ['আক্রান্ত পাতা সংগ্রহ করে জমি থেকে দূরে ধ্বংস করুন।', 'পটাশ ও জিংক সার সুষমভাবে প্রয়োগ করুন।', 'সন্ধ্যায় পাতায় পানি জমতে দেবেন না—সকালে সেচ দিন।'],
      organicEn: ['Remove and safely dispose of heavily infected leaves.', 'Ensure balanced Potassium and Zinc nutrition.', 'Irrigate in the morning rather than late evening to reduce leaf wetness.'],
      careBn: ['জমিতে সঠিক দূরত্ব বজায় রেখে বাতাস চলাচল নিশ্চিত করুন।', 'মাত্রা বেশি হলে উপজেলা কৃষি অফিসারের পরামর্শে অনুমোদিত ছত্রাকনাশক ব্যবহার করুন।', 'বীজ বপনের আগে বীজ শোধন করুন।'],
      careEn: ['Maintain adequate plant spacing for airflow.', 'Consult your local agriculture officer before applying any registered fungicide.', 'Treat seeds before the next planting cycle.']
    },
    {
      id: 'early_blight',
      bn: 'আগাম ধসা / লেট ব্লাইট (Blight)',
      en: 'Early / Late Blight Symptoms',
      cropBn: 'আলু / টমেটো / ধান', cropEn: 'Potato / Tomato / Rice',
      severity: 'high',
      sevBn: 'উচ্চ ঝুঁকি', sevEn: 'High Risk',
      descBn: 'বিস্তৃত গাঢ় বাদামি-কালো দাগ বা শুকিয়ে যাওয়া অংশ শনাক্ত হয়েছে। দ্রুত ব্যবস্থা না নিলে ফলন মারাত্মকভাবে কমে যেতে পারে।',
      descEn: 'Extensive dark brown/necrotic patches detected. Delayed action in humid or foggy weather can significantly reduce yield.',
      organicBn: ['তাৎক্ষণিকভাবে আক্রান্ত অংশ ছাঁটাই করুন এবং আলাদা রাখুন।', 'আক্রান্ত ক্ষেতে ব্যবহৃত যন্ত্রপাতি পরিষ্কার করে নিন।', 'শস্য পর্যায় (Crop Rotation) অনুসরণ করুন।'],
      organicEn: ['Isolate and prune severely affected foliage immediately.', 'Sanitize tools after working in affected plots.', 'Practice crop rotation for the next season.'],
      careBn: ['অবিলম্বে কৃষি বিশেষজ্ঞ বা ১৬১২৩ নম্বরে যোগাযোগ করুন।', 'বৃষ্টির পূর্বাভাস দেখে স্প্রে পরিকল্পনা করুন—বৃষ্টির আগে স্প্রে করবেন না।', 'কুয়াশাচ্ছন্ন দিনে ক্ষেতে অতিরিক্ত নাইট্রোজেন সার দেবেন না।'],
      careEn: ['Contact an Agricultural Expert or call 16123 promptly.', 'Check Open-Meteo rain forecast before spraying—never spray right before rain.', 'Avoid excess nitrogen fertilizer during prolonged foggy periods.']
    }
  ],

  experts: [
    {
      id: 'exp1',
      initials: 'MR',
      nameBn: 'ড. মাহফুজুর রহমান', nameEn: 'Dr. Mahfuzur Rahman',
      roleBn: 'প্রধান ফসল বিশেষজ্ঞ', roleEn: 'Senior Crop Agronomist',
      areaBn: 'ঢাকা ও ময়মনসিংহ বিভাগ', areaEn: 'Dhaka & Mymensingh Division',
      specBn: 'ধান, গম, মাটি পুষ্টি ব্যবস্থাপনা', specEn: 'Rice, Wheat, Soil Nutrition',
      rating: '4.9',
      available: true
    },
    {
      id: 'exp2',
      initials: 'NS',
      nameBn: 'নুসরাত সুলতানা', nameEn: 'Nusrat Sultana',
      roleBn: 'উদ্ভিদ রোগতত্ত্ববিদ', roleEn: 'Plant Pathologist',
      areaBn: 'রাজশাহী ও রংপুর বিভাগ', areaEn: 'Rajshahi & Rangpur Division',
      specBn: 'আলু ও সবজির ছত্রাকজনিত রোগ', specEn: 'Potato & Vegetable Fungal Diseases',
      rating: '4.8',
      available: true
    },
    {
      id: 'exp3',
      initials: 'AK',
      nameBn: 'আতিকুর কবির', nameEn: 'Atiqur Kabir',
      roleBn: 'মৃত্তিকা ও সেচ বিজ্ঞানী', roleEn: 'Soil & Irrigation Scientist',
      areaBn: 'খুলনা ও বরিশাল বিভাগ', areaEn: 'Khulna & Barishal Division',
      specBn: 'লবণাক্ততা ও স্মার্ট সেচ ব্যবস্থাপনা', specEn: 'Salinity & Smart Irrigation',
      rating: '4.7',
      available: false
    }
  ],

  seedRequests: [
    {
      id: 'REQ-1024',
      farmerBn: 'আব্দুল করিম', farmerEn: 'Abdul Karim',
      districtBn: 'বগুড়া', districtEn: 'Bogura',
      topicBn: 'আলুর পাতায় বাদামি দাগ', topicEn: 'Brown spots on potato leaves',
      expertName: 'Nusrat Sultana',
      status: 'replied',
      date: '2026-12-24',
      adviceBn: 'আক্রান্ত পাতা সরিয়ে ফেলুন এবং সকালের রোদে মনিটরিং করুন।',
      adviceEn: 'Remove affected leaves and monitor in morning sunlight.'
    },
    {
      id: 'REQ-1025',
      farmerBn: 'রহিমা বেগম', farmerEn: 'Rahima Begum',
      districtBn: 'সিলেট', districtEn: 'Sylhet',
      topicBn: 'রবি মৌসুমে কোন ধান ভালো হবে?', topicEn: 'Best rice variety for Rabi season?',
      expertName: 'Dr. Mahfuzur Rahman',
      status: 'pending',
      date: '2026-12-26',
      adviceBn: '',
      adviceEn: ''
    }
  ],

  seedScans: [
    { id: 'SCN-401', crop: 'Boro Rice', diseaseId: 'brown_spot', pct: 19, severity: 'moderate', district: 'Mymensingh', date: '2026-12-22' },
    { id: 'SCN-402', crop: 'Potato', diseaseId: 'early_blight', pct: 34, severity: 'high', district: 'Bogura', date: '2026-12-24' },
    { id: 'SCN-403', crop: 'Tomato', diseaseId: 'healthy', pct: 3, severity: 'low', district: 'Dhaka', date: '2026-12-25' },
    { id: 'SCN-404', crop: 'Aman Rice', diseaseId: 'brown_spot', pct: 14, severity: 'moderate', district: 'Rangpur', date: '2026-12-26' }
  ]
};
