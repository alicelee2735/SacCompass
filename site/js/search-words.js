// Everyday words people type in the search box, and what each word should find.
// "lawyer" is not a tag in providers.json, so this list says: show legal help.
//
// To add a word, put it in a "words" list in lower case. Spanish words can keep their accents.
// "find" says which providers match. A provider matches when ANY of these is true:
//   kind      "legal" or "community"
//   service   a service tag from providers.json
//   cost      "free", "low_cost" or "paid"
//   lang      a language name from providers.json
//   county    a county name from providers.json
// This list only chooses what to show. It never says what a person's case needs.
const SEARCH_WORDS = [
  // ---------- Legal help ----------
  { find: { kind: ["legal"] }, words: [
    "lawyer", "lawyers", "attorney", "attorneys", "legal", "legal help", "legal aid", "law", "immigration", "immigrant",
    "immigration lawyer", "immigration help", "notario", "notary", "consultation",
    "abogado", "abogada", "abogados", "abogadas", "licenciado", "legal gratis", "ayuda legal", "inmigración", "migración", "inmigrante", "consulta",
    "律师", "移民律师", "法律", "法律帮助", "法律援助", "移民", "移民局", "咨询"
  ] },
  { find: { service: ["Family", "Work Visas"] }, words: [
    "green card", "green cards", "greencard", "permanent resident", "permanent residence", "residency", "adjustment of status", "i-485",
    "residencia", "residencia permanente", "tarjeta verde", "mica", "residente", "ajuste de estatus",
    "绿卡", "永久居民", "永居", "身份调整", "调整身份"
  ] },
  { find: { service: ["Family"] }, words: [
    "marriage", "spouse", "husband", "wife", "fiance", "fiancee", "parents", "petition", "family petition", "family reunification", "sponsor", "i-130",
    "matrimonio", "esposo", "esposa", "cónyuge", "prometido", "prometida", "petición", "petición familiar", "reunificación familiar", "familiar",
    "结婚", "配偶", "亲属移民", "家庭团聚", "未婚妻", "父母"
  ] },
  { find: { service: ["Citizenship"] }, words: [
    "citizen", "citizenship", "naturalization", "naturalize", "civics test", "citizenship test", "us citizen", "n-400",
    "ciudadano", "ciudadana", "ciudadanía", "naturalización", "examen de ciudadanía",
    "入籍", "公民", "归化", "公民考试", "入籍考试"
  ] },
  { find: { service: ["Removal Defense"] }, words: [
    "deportation", "deport", "deported", "removal", "ice", "detained", "detention", "arrested", "immigration court", "court", "judge", "hearing", "raid",
    "deportación", "deportar", "deportado", "deportada", "detenido", "detenida", "detención", "corte", "corte de inmigración", "juez", "redada", "la migra", "migra",
    "遣返", "驱逐", "驱逐出境", "递解", "移民法庭", "法庭", "拘留", "被抓"
  ] },
  { find: { service: ["Asylum"] }, words: [
    "asylum", "asylee", "persecution", "asilo", "asilado", "persecución", "refugio", "庇护", "政治庇护", "避难"
  ] },
  { find: { service: ["Asylum", "Refugee and newcomer support"] }, words: [
    "refugee", "refugees", "refugiado", "refugiada", "refugiados", "难民"
  ] },
  { find: { service: ["Refugee and newcomer support"] }, words: [
    "newcomer", "newcomers", "resettlement", "new arrival", "recién llegado", "recién llegados", "reasentamiento", "新移民", "安置"
  ] },
  { find: { service: ["DACA"] }, words: ["daca", "dreamer", "dreamers", "soñador", "soñadores", "追梦人", "梦想生"] },
  { find: { service: ["Humanitarian Relief"] }, words: [
    "u visa", "t visa", "vawa", "tps", "temporary protected status", "trafficking", "humanitarian", "parole",
    "visa u", "visa t", "estatus de protección temporal", "trata", "humanitario", "ayuda humanitaria",
    "u签证", "t签证", "临时保护身份", "人道", "人道主义"
  ] },
  { find: { service: ["Work Visas"] }, words: [
    "work visa", "work visas", "h-1b", "h1b", "employer", "employment visa", "perm", "eb-5", "eb5",
    "visa de trabajo", "visas de trabajo", "empleador", "工作签证", "职业移民", "雇主"
  ] },

  // ---------- Community help ----------
  { find: { kind: ["community"] }, words: ["community", "community help", "social services", "comunidad", "ayuda comunitaria", "servicios sociales", "社区", "社区服务"] },
  { find: { service: ["Education"] }, words: [
    "english class", "english classes", "learn english", "esl", "school", "class", "classes", "adult school", "tutoring", "ged",
    "clase", "clases", "clases de inglés", "aprender inglés", "escuela", "escuela para adultos", "tutoría",
    "英语课", "英语班", "学英语", "英文课", "学校", "上课", "成人学校"
  ] },
  { find: { service: ["Health"] }, words: [
    "doctor", "doctors", "clinic", "medical", "medicine", "hospital", "dentist", "dental", "medi-cal", "medical insurance", "health insurance", "health care", "healthcare",
    "médico", "médica", "clínica", "medicina", "dentista", "seguro médico", "salud",
    "医生", "诊所", "看病", "医疗", "牙医", "医疗保险", "白卡"
  ] },
  { find: { service: ["Mental health"] }, words: [
    "counseling", "counselor", "therapy", "therapist", "depression", "stress", "trauma",
    "terapia", "terapeuta", "psicólogo", "psicóloga", "consejería", "salud mental", "depresión",
    "心理", "心理咨询", "心理健康", "抑郁"
  ] },
  { find: { service: ["Housing"] }, words: [
    "rent", "renter", "apartment", "shelter", "homeless", "eviction", "landlord", "housing",
    "renta", "alquiler", "apartamento", "vivienda", "casa", "desalojo", "albergue",
    "租房", "住房", "房子", "房东", "无家可归", "收容所"
  ] },
  { find: { service: ["Food"] }, words: [
    "food", "food bank", "food pantry", "groceries", "food stamps", "calfresh", "diapers",
    "comida", "banco de comida", "banco de alimentos", "despensa", "estampillas", "pañales",
    "食物", "食品", "食物银行", "食物券", "粮食券"
  ] },
  { find: { service: ["Jobs"] }, words: [
    "job", "jobs", "work", "employment", "job training", "career", "resume",
    "trabajo", "empleo", "capacitación laboral", "找工作", "工作", "就业", "职业培训"
  ] },
  { find: { service: ["Safety and abuse support"] }, words: [
    "abuse", "domestic violence", "violence", "sexual assault", "abusive",
    "abuso", "violencia", "violencia doméstica", "agresión sexual", "maltrato",
    "家暴", "暴力", "性侵", "虐待"
  ] },
  { find: { service: ["Family and youth"] }, words: [
    "children", "kids", "child", "youth", "parenting", "childcare",
    "niños", "hijos", "jóvenes", "crianza", "guardería", "孩子", "儿童", "青少年", "育儿"
  ] },

  // ---------- Cost ----------
  { find: { cost: ["free"] }, words: ["free", "no cost", "pro bono", "gratis", "gratuito", "gratuita", "sin costo", "免费"] },
  { find: { cost: ["free", "low_cost"] }, words: [
    "cheap", "affordable", "low cost", "low-cost", "low income", "barato", "económico", "bajo costo", "bajos ingresos", "便宜", "低收费", "低收入"
  ] },

  // ---------- Languages with more than one name ----------
  { find: { lang: ["Chinese", "Mandarin", "Cantonese"] }, words: ["chinese", "chino", "china", "中文", "华语", "国语", "普通话", "广东话", "粤语", "mandarin", "cantonese", "mandarín", "cantonés"] },
  { find: { lang: ["Farsi", "Dari"] }, words: ["persian", "persa", "波斯语"] },
  { find: { lang: ["Dari", "Pashto", "Farsi"] }, words: ["afghan", "afghanistan", "afgano", "afgana", "afganistán", "阿富汗"] },

  // ---------- Towns without a listing of their own: show their county ----------
  { find: { county: ["Sacramento"] }, words: ["elk grove", "folsom", "citrus heights", "rancho cordova", "galt", "carmichael", "fair oaks", "natomas", "north highlands", "orangevale", "isleton"] },
  { find: { county: ["Placer"] }, words: ["rocklin", "lincoln", "auburn", "loomis", "granite bay", "roseville", "colfax", "tahoe city", "kings beach"] },
  { find: { county: ["Yolo"] }, words: ["davis", "woodland", "west sacramento", "winters", "esparto"] },
  { find: { county: ["El Dorado"] }, words: ["placerville", "south lake tahoe", "lake tahoe", "el dorado hills", "cameron park", "pollock pines"] },
  { find: { county: ["Sutter"] }, words: ["yuba city", "live oak"] },
  { find: { county: ["Yuba"] }, words: ["marysville", "wheatland", "olivehurst", "linda"] },
  { find: { county: ["Nevada"] }, words: ["grass valley", "nevada city", "truckee", "penn valley"] }
];

// Small words that say nothing about what to find. They are skipped.
const SEARCH_SKIP_WORDS = [
  "a", "an", "the", "and", "or", "for", "of", "in", "to", "with", "on", "at", "by", "from", "i", "me", "my", "we", "our", "you", "is", "are", "am", "can", "do", "does",
  "need", "needs", "want", "looking", "look", "find", "get", "help", "near", "nearby", "around", "who", "that", "where", "how", "please", "some", "any", "speaking", "speaks", "speak",
  "un", "una", "el", "la", "los", "las", "de", "del", "y", "o", "para", "por", "con", "en", "que", "mi", "necesito", "busco", "buscar", "quiero", "ayuda", "cerca", "habla", "hablan", "donde", "dónde",
  "我", "我们", "需要", "想", "要", "找", "的", "帮助", "帮忙", "请", "在", "和", "有", "寻找", "附近", "哪里", "服务", "会", "说", "讲"
];
