// 🌍 translate.js — Universal StudyBolt Translation System

const translations = {
  en: {
    title: "Welcome to StudyBolt AI",
    text: "Hello! StudyBolt AI helps you learn with understanding, not cramming.",
    startBtn: "Start Your First Study"
  },
  fr: {
    title: "Bienvenue sur StudyBolt AI",
    text: "Bonjour ! StudyBolt AI vous aide à apprendre avec compréhension, pas par bourrage de crâne.",
    startBtn: "Commencez votre premier apprentissage"
  },
  es: {
    title: "Bienvenido a StudyBolt AI",
    text: "¡Hola! StudyBolt AI te ayuda a aprender comprendiendo, no memorizando.",
    startBtn: "Comienza tu primer estudio"
  },
  pt: {
    title: "Bem-vindo ao StudyBolt AI",
    text: "Olá! StudyBolt AI ajuda você a aprender com compreensão, não decorando.",
    startBtn: "Comece seu primeiro estudo"
  },
  de: {
    title: "Willkommen bei StudyBolt AI",
    text: "Hallo! StudyBolt AI hilft dir, mit Verständnis zu lernen, nicht auswendig.",
    startBtn: "Starte dein erstes Lernen"
  },
  it: {
    title: "Benvenuto su StudyBolt AI",
    text: "Ciao! StudyBolt AI ti aiuta a imparare con comprensione, non a memoria.",
    startBtn: "Inizia il tuo primo studio"
  },
  ar: {
    title: "مرحبًا بك في StudyBolt AI",
    text: "مرحبًا! يساعدك StudyBolt AI على التعلم بالفهم وليس بالحفظ.",
    startBtn: "ابدأ أول دراسة لك"
  },
  zh: {
    title: "欢迎使用 StudyBolt AI",
    text: "你好！StudyBolt AI 帮助你通过理解而不是死记硬背来学习。",
    startBtn: "开始你的第一次学习"
  },
  ja: {
    title: "StudyBolt AIへようこそ",
    text: "こんにちは！StudyBolt AIは理解を通じて学ぶことを助けます。暗記ではありません。",
    startBtn: "最初の学習を始める"
  },
  ko: {
    title: "StudyBolt AI에 오신 것을 환영합니다",
    text: "안녕하세요! StudyBolt AI는 암기가 아닌 이해로 배우도록 도와줍니다.",
    startBtn: "첫 학습 시작하기"
  },
  hi: {
    title: "StudyBolt AI में आपका स्वागत है",
    text: "नमस्ते! StudyBolt AI आपको रटने के बजाय समझ के साथ सीखने में मदद करता है।",
    startBtn: "अपनी पहली पढ़ाई शुरू करें"
  },
  sw: {
    title: "Karibu StudyBolt AI",
    text: "Habari! StudyBolt AI inakusaidia kujifunza kwa kuelewa, si kukariri.",
    startBtn: "Anza somo lako la kwanza"
  },
  yo: {
    title: "Kaabọ si StudyBolt AI",
    text: "Ẹ n lẹ! StudyBolt AI n ran ọ lọwọ lati kọ ẹkọ pẹlu ìmò, kii ṣe iranti lasan.",
    startBtn: "Bẹrẹ ẹkọ akọkọ rẹ"
  },
  ha: {
    title: "Barka da zuwa StudyBolt AI",
    text: "Sannu! StudyBolt AI yana taimaka maka koyan da fahimta, ba kawai haddacewa ba.",
    startBtn: "Fara karatunka na farko"
  },
  ig: {
    title: "Nnọọ na StudyBolt AI",
    text: "Ndeewo! StudyBolt AI na-enyere gị aka ịmụ ihe site n’ịghọta, ọ bụghị icheta ihe.",
    startBtn: "Bido ọmụmụ gị mbụ"
  },
  zu: {
    title: "Siyakwamukela ku-StudyBolt AI",
    text: "Sawubona! I-StudyBolt AI ikusiza ufunde ngokwazi kahle, hhayi ngokukhumbula.",
    startBtn: "Qala isifundo sakho sokuqala"
  },
  am: {
    title: "እንኳን ወደ StudyBolt AI በደህና መጡ",
    text: "ሰላም! StudyBolt AI እንደማያስታውስ ትምህርት እንድትማሩ ያግዝዎታል።",
    startBtn: "ጀምር መጀመሪያ ትምህርትዎን"
  },
  so: {
    title: "Ku soo dhowow StudyBolt AI",
    text: "Iska warran! StudyBolt AI wuxuu kaa caawinayaa inaad barato si faham ah, ma aha xafid.",
    startBtn: "Bilow casharkaaga ugu horreeya"
  },
  ru: {
    title: "Добро пожаловать в StudyBolt AI",
    text: "Привет! StudyBolt AI помогает учиться с пониманием, а не зубрежкой.",
    startBtn: "Начни свое первое обучение"
  },
  tr: {
    title: "StudyBolt AI'ye Hoş Geldiniz",
    text: "Merhaba! StudyBolt AI, ezber değil anlayarak öğrenmenize yardımcı olur.",
    startBtn: "İlk dersinize başlayın"
  },
  fa: {
    title: "به StudyBolt AI خوش آمدید",
    text: "سلام! StudyBolt AI به شما کمک می‌کند با درک واقعی یاد بگیرید، نه حفظ کردن.",
    startBtn: "اولین مطالعه خود را شروع کنید"
  },
  bn: {
    title: "StudyBolt AI-এ স্বাগতম",
    text: "হ্যালো! StudyBolt AI আপনাকে মুখস্থ নয়, বোঝার মাধ্যমে শিখতে সাহায্য করে।",
    startBtn: "আপনার প্রথম অধ্যয়ন শুরু করুন"
  },
  ta: {
    title: "StudyBolt AI க்கு வரவேற்கிறோம்",
    text: "வணக்கம்! StudyBolt AI உங்களுக்கு புரிதலுடன் கற்பதற்கு உதவுகிறது, மனப்பாடமல்ல.",
    startBtn: "உங்கள் முதல் படிப்பை தொடங்குங்கள்"
  },
  th: {
    title: "ยินดีต้อนรับสู่ StudyBolt AI",
    text: "สวัสดี! StudyBolt AI ช่วยให้คุณเรียนรู้ด้วยความเข้าใจ ไม่ใช่การท่องจำ.",
    startBtn: "เริ่มการเรียนครั้งแรกของคุณ"
  },
  vi: {
    title: "Chào mừng đến với StudyBolt AI",
    text: "Xin chào! StudyBolt AI giúp bạn học với sự hiểu biết, không phải ghi nhớ.",
    startBtn: "Bắt đầu bài học đầu tiên của bạn"
  },
  id: {
    title: "Selamat datang di StudyBolt AI",
    text: "Halo! StudyBolt AI membantu Anda belajar dengan pemahaman, bukan hafalan.",
    startBtn: "Mulai pelajaran pertama Anda"
  },
  ms: {
    title: "Selamat datang ke StudyBolt AI",
    text: "Hai! StudyBolt AI membantu anda belajar dengan kefahaman, bukan hafalan.",
    startBtn: "Mulakan pembelajaran pertama anda"
  },
  ur: {
    title: "StudyBolt AI میں خوش آمدید",
    text: "ہیلو! StudyBolt AI آپ کو سمجھ کے ساتھ سیکھنے میں مدد دیتا ہے، رٹنے کے ساتھ نہیں۔",
    startBtn: "اپنی پہلی تعلیم شروع کریں"
  }
};

// 🧠 Translation loader function
function translatePage(lang) {
  const t = translations[lang] || translations.en;
  document.getElementById('title').textContent = t.title;
  document.getElementById('text').textContent = t.text;
  document.getElementById('start-btn').textContent = t.startBtn;
}

