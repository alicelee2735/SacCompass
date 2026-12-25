// Translation layer: picks the page language, holds every interface string in English and
// Simplified Chinese, and fills static HTML marked with data-i18n attributes.
// Load this script first on every page (before site.js and labels.js).
//
// How the language is chosen (in this order):
//   1. The "hl" URL parameter (?hl=zh-Hans or ?hl=en). It is also saved for next time.
//   2. A choice saved earlier in this browser (localStorage).
//   3. English.
// The browser's own language setting is NOT used, so nobody is switched automatically.
//
// In the HTML:
//   data-i18n="key"            replaces the element's text
//   data-i18n-html="key"       replaces the element's HTML (only for our own strings with links or bold text)
//   data-i18n-attr="attr:key"  replaces attributes, for example "content:meta.home.description"
//                              (several: "aria-label:key1; title:key2")
// English text stays in the HTML as well, so pages still read correctly without JavaScript.
// tools/tests/i18n-tests.html checks that the English text below matches the HTML.

// Every string: "en" is English, "zh-Hans" is Simplified Chinese.
// A "note" is for the translation review list only and is never shown on the site.
// "{name}" placeholders are filled in by the scripts.
const SAC_STRINGS = {
  // ---------- Header and footer (every page) ----------
  "site.wordmark": { en: "SacCompass", "zh-Hans": "沙城指南针", note: "Chinese site name chosen by the owner. Also used in page titles, except the 404 title." },
  "site.skipTo": { en: "Skip to main content", "zh-Hans": "跳到主要内容" },
  "site.mainNavigation": { en: "Main navigation", "zh-Hans": "主导航" },
  "site.languageNavigation": { en: "Language", "zh-Hans": "语言" },
  "site.findHelp": { en: "Find help", "zh-Hans": "寻找帮助" },
  "site.visaBulletin": { en: "Visa Bulletin", "zh-Hans": "排期公告板", note: "Owner's chosen name for the Visa Bulletin, used for the page and inside sentences." },
  "site.about": { en: "About", "zh-Hans": "关于我们" },
  "site.home": { en: "Home", "zh-Hans": "首页" },
  "site.footerNavigation": { en: "Footer", "zh-Hans": "页脚导航" },
  "site.privacy": { en: "Privacy", es: "Privacidad", "zh-Hans": "隐私" },
  "site.disclaimer": {
    en: "SacCompass provides information only, not legal advice. A listing is not an endorsement, and we cannot promise any provider will accept your case. Always confirm details with the provider.",
    "zh-Hans": "沙城指南针仅提供信息，不提供法律建议。收录某家机构不代表我们推荐它，我们也无法保证任何机构会接受您的案件。请务必直接向服务机构核实详情。",
    note: "Legal disclaimer. Please check the meaning is exactly the same."
  },
  "site.accessibility": { en: "Accessibility", es: "Accesibilidad", "zh-Hans": "无障碍" },
  "site.terms": { en: "Terms", es: "Términos", "zh-Hans": "使用条款" },
  "site.forProviders": { en: "For providers", es: "Para proveedores", "zh-Hans": "致服务机构" },

  // ---------- Page titles and descriptions (browser tab and search results) ----------
  "meta.home.title": { en: "SacCompass | Immigration help in Sacramento", "zh-Hans": "沙城指南针 | 萨克拉门托移民帮助" },
  "meta.home.description": {
    en: "Compare immigration legal help and citizenship services in Sacramento by services, cost, and who they serve.",
    "zh-Hans": "按服务内容、费用和服务对象，比较萨克拉门托的移民法律帮助和入籍服务。"
  },
  "meta.directory.title": { en: "Find help | SacCompass", "zh-Hans": "寻找帮助 | 沙城指南针" },
  "meta.directory.description": {
    en: "Find immigration legal help and citizenship services in Greater Sacramento.",
    "zh-Hans": "在大萨克拉门托地区寻找移民法律帮助和入籍服务。"
  },
  "meta.provider.title": { en: "Provider | SacCompass", "zh-Hans": "服务机构 | 沙城指南针" },
  "meta.provider.description": { en: "Provider information from SacCompass.", "zh-Hans": "沙城指南针提供的服务机构信息。" },
  "meta.visaBulletin.title": { en: "Visa Bulletin | SacCompass", "zh-Hans": "排期公告板 | 沙城指南针" },
  "meta.visaBulletin.description": {
    en: "This month's Visa Bulletin green card dates, explained in plain language, with a priority date check.",
    "zh-Hans": "用通俗易懂的语言解读本月排期公告板上的绿卡排期，并可查询您的优先日期。"
  },
  "meta.about.title": { en: "About | SacCompass", "zh-Hans": "关于我们 | 沙城指南针" },
  "meta.about.description": {
    en: "About SacCompass: a free, independent directory of immigration legal help in Greater Sacramento. How we list providers, privacy, and how to report a problem.",
    "zh-Hans": "关于沙城指南针：大萨克拉门托地区免费、独立的移民法律帮助名录。介绍我们如何收录服务机构、隐私政策以及如何报告问题。"
  },
  "meta.about.shareTitle": { en: "About SacCompass", "zh-Hans": "关于沙城指南针" },
  "meta.about.shareDescription": {
    en: "A free, independent directory of immigration legal help in Greater Sacramento.",
    "zh-Hans": "大萨克拉门托地区免费、独立的移民法律帮助名录。"
  },
  "meta.notFound.title": { en: "Page not found | SacCompass", "zh-Hans": "没有此页面 | SacCompass", note: "Owner's exact wording: keeps the English site name here." },
  "meta.privacy.description": {
    en: "What SacCompass does and does not collect: no accounts, no trackers, no questions about your immigration case.",
    es: "Qué recopila y qué no recopila SacCompass: sin cuentas, sin rastreadores y sin preguntas sobre su caso de inmigración.",
    "zh-Hans": "沙城指南针收集和不收集哪些信息：无需账户，没有跟踪工具，不询问您的移民案件。"
  },
  "meta.privacy.title": { en: "Privacy | SacCompass", es: "Privacidad | SacCompass", "zh-Hans": "隐私政策 | 沙城指南针" },
  "meta.terms.description": {
    en: "SacCompass gives information, not legal advice. Read what the site can and cannot do for you.",
    es: "SacCompass da información, no asesoría legal. Lea lo que el sitio puede y no puede hacer por usted.",
    "zh-Hans": "沙城指南针提供信息，不提供法律建议。了解本网站能做什么、不能做什么。"
  },
  "meta.terms.title": { en: "Terms and disclaimer | SacCompass", es: "Términos y aviso legal | SacCompass", "zh-Hans": "使用条款与免责声明 | 沙城指南针" },
  "meta.accessibility.description": {
    en: "How SacCompass works with keyboards, screen readers and large text, what does not work well yet, and how to tell us.",
    es: "Cómo funciona SacCompass con teclado, lectores de pantalla y texto grande, qué falla todavía y cómo avisarnos.",
    "zh-Hans": "沙城指南针如何支持键盘、屏幕阅读器和大字体，目前有哪些不足，以及如何告诉我们。"
  },
  "meta.accessibility.title": { en: "Accessibility | SacCompass", es: "Accesibilidad | SacCompass", "zh-Hans": "无障碍说明 | 沙城指南针" },
  "meta.providers.description": {
    en: "How to correct, update or remove your listing on SacCompass. Listings are free.",
    es: "Cómo corregir, actualizar o quitar su listado en SacCompass. Los listados son gratis.",
    "zh-Hans": "如何更正、更新或移除您在沙城指南针上的条目。收录完全免费。"
  },
  "meta.providers.title": { en: "For providers | SacCompass", es: "Para proveedores | SacCompass", "zh-Hans": "致服务机构 | 沙城指南针" },

  // ---------- Types of help (filters, home page, provider rows) ----------
  "service.Citizenship": { en: "Citizenship", "zh-Hans": "入籍", note: "入籍 = naturalization; 公民身份 is the other common wording." },
  "service.Family": { en: "Family and green cards", "zh-Hans": "亲属移民与绿卡" },
  "service.Asylum": { en: "Asylum and refugees", "zh-Hans": "庇护与难民" },
  "service.DACA": { en: "DACA", "zh-Hans": "DACA（童年入境暂缓遣返）", note: "DACA kept in English with the common Chinese explanation." },
  "service.Removal Defense": { en: "Deportation defense", "zh-Hans": "驱逐出境辩护", note: "Also 递解出境辩护 or 驱逐辩护." },
  "service.Humanitarian Relief": { en: "Humanitarian relief", "zh-Hans": "人道主义救济", note: "Also seen as 人道主义救助 or 人道援助." },
  "service.Work Visas": { en: "Work visas", "zh-Hans": "工作签证与职业移民", note: "Covers H-1B, PERM and employment-based green cards. 职业移民 = employment-based immigration." },

  "serviceDescription.Citizenship": { en: "Becoming a U.S. citizen", "zh-Hans": "成为美国公民" },
  "serviceDescription.Family": { en: "Getting permanent residence through a family member", "zh-Hans": "通过家庭成员获得永久居民身份" },
  "serviceDescription.Asylum": { en: "Protection if you are fleeing persecution", "zh-Hans": "如果您为逃避迫害而离开本国，可寻求保护" },
  "serviceDescription.DACA": { en: "First-time and renewal applications", "zh-Hans": "首次申请和续期申请" },
  "serviceDescription.Removal Defense": { en: "Help if you are in deportation proceedings or detained", "zh-Hans": "如果您正面临驱逐出境程序或被拘留，可在此获得帮助" },
  "serviceDescription.Humanitarian Relief": { en: "Other legal protections, such as for some crime victims", "zh-Hans": "其他法律保护，例如针对某些犯罪受害者的保护" },
  "serviceDescription.Work Visas": { en: "Visas and green cards through a job or employer", "zh-Hans": "通过工作或雇主申请签证和绿卡" },

  // Two kinds of listing. Every provider has helpType "legal" or "community" in providers.json.
  "helpType.legal": { en: "Legal help", "zh-Hans": "法律帮助", note: "Tag on immigration legal help listings (lawyers and DOJ-recognized organizations)." },
  "helpType.community": { en: "Community help", "zh-Hans": "社区服务", note: "Tag on groups that help with things like English classes, counseling, housing or health. They do not give immigration legal advice." },

  // Types of community help. Keys match the community tags in providers.json.
  "communityService.Refugee and newcomer support": { en: "Refugee and newcomer support", "zh-Hans": "难民与新移民支持" },
  "communityService.Education": { en: "Education", "zh-Hans": "教育（英语课程、辅导）", note: "Adds the examples in brackets so 教育 is not read as schools or degrees." },
  "communityService.Health": { en: "Health", "zh-Hans": "医疗健康" },
  "communityService.Mental health": { en: "Mental health", "zh-Hans": "心理健康" },
  "communityService.Family and youth": { en: "Family and youth", "zh-Hans": "家庭与青少年" },
  "communityService.Jobs": { en: "Jobs", "zh-Hans": "就业" },
  "communityService.Housing": { en: "Housing", "zh-Hans": "住房" },
  "communityService.Food": { en: "Food", "zh-Hans": "食物" },
  "communityService.Safety and abuse support": {
    en: "Safety and abuse support",
    "zh-Hans": "家暴与性侵支持",
    note: "Chosen over 安全与受虐支持: 受虐 can read oddly (as in 受虐狂), and 家暴 / 性侵 are the words people search for. If a provider later covers other abuse (for example elder abuse), consider 人身安全与受虐待支持."
  },
  "communityService.Referrals": { en: "Referrals", "zh-Hans": "转介服务" },

  "communityServiceDescription.Refugee and newcomer support": { en: "Settling in after arriving in the U.S.", "zh-Hans": "抵达美国后的安顿与适应" },
  "communityServiceDescription.Education": { en: "English classes, tutoring and school help", "zh-Hans": "英语课程、课业辅导和上学方面的帮助" },
  "communityServiceDescription.Health": { en: "Health care and health coverage such as Medi-Cal", "zh-Hans": "医疗服务和医疗保险，例如 Medi-Cal（加州白卡）", note: "Medi-Cal is often called 加州白卡 in Chinese communities." },
  "communityServiceDescription.Mental health": { en: "Counseling and emotional support", "zh-Hans": "心理咨询和情绪支持" },
  "communityServiceDescription.Family and youth": { en: "Programs for children, young people and families", "zh-Hans": "面向儿童、青少年和家庭的项目" },
  "communityServiceDescription.Jobs": { en: "Finding work and job training", "zh-Hans": "找工作和职业培训" },
  "communityServiceDescription.Housing": { en: "Shelter, renting and housing problems", "zh-Hans": "庇护住所、租房和住房问题" },
  "communityServiceDescription.Food": { en: "Food help such as CalFresh", "zh-Hans": "食物援助，例如 CalFresh（加州食物券）", note: "CalFresh is California's food stamp program, often called 食物券 or 粮食券." },
  "communityServiceDescription.Safety and abuse support": { en: "Help for survivors of domestic violence or sexual assault", "zh-Hans": "为家庭暴力或性侵幸存者提供帮助" },
  "communityServiceDescription.Referrals": { en: "Connecting you with other services", "zh-Hans": "帮您联系其他服务机构" },

  "cost.free": { en: "Free", "zh-Hans": "免费" },
  "cost.low_cost": { en: "Low-cost", "zh-Hans": "低收费" },
  "cost.paid": { en: "Paid", "zh-Hans": "收费" },

  "type.NGO": { en: "Nonprofit or public agency", es: "Organización sin fines de lucro o agencia pública", "zh-Hans": "非营利组织或公共机构" },
  "type.Law Firm": { en: "Law firm or private practice", "zh-Hans": "律师事务所或私人执业律师", note: "Private practice = 私人执业律师 (a lawyer working on their own)." },

  "county.Sacramento": { en: "Sacramento County", "zh-Hans": "萨克拉门托县", note: "Also written 沙加缅度县 (common in Cantonese-speaking communities)." },
  "county.Placer": { en: "Placer County", "zh-Hans": "Placer County", note: "Kept in English, as asked. Only Sacramento County is translated." },
  "county.Yolo": { en: "Yolo County", "zh-Hans": "Yolo County", note: "Kept in English, as asked." },
  "county.El Dorado": { en: "El Dorado County", "zh-Hans": "El Dorado County", note: "Kept in English, as asked." },
  "county.Sutter": { en: "Sutter County", "zh-Hans": "Sutter County", note: "Kept in English, as asked." },
  "county.Yuba": { en: "Yuba County", "zh-Hans": "Yuba County", note: "Kept in English, as asked." },
  "county.Nevada": { en: "Nevada County", "zh-Hans": "Nevada County", note: "Kept in English, as asked. California's Nevada County, not the state of Nevada." },

  "credential.licensed_attorney": { en: "Licensed attorney", "zh-Hans": "持牌律师" },
  "credential.doj_recognized_org": { en: "DOJ-recognized organization", "zh-Hans": "美国司法部认可的机构", note: "Official name: DOJ Recognized Organization. Also 司法部认可组织." },
  "credential.community": {
    en: "Community organization (does not give immigration legal advice)",
    "zh-Hans": "社区组织（不提供移民法律建议）",
    note: "Says immigration legal advice: Legal Services of Northern California gives civil legal help (housing, benefits) but not immigration help."
  },

  // Language names as stored in providers.json. Names not listed here are shown in English.
  "language.English": { en: "English", "zh-Hans": "英语" },
  "language.Spanish": { en: "Spanish", "zh-Hans": "西班牙语" },
  "language.Vietnamese": { en: "Vietnamese", "zh-Hans": "越南语" },
  "language.Mandarin": { en: "Mandarin", "zh-Hans": "普通话", note: "Also 国语 or 中文（普通话）." },
  "language.Cantonese": { en: "Cantonese", "zh-Hans": "粤语", note: "Also 广东话." },
  "language.Russian": { en: "Russian", "zh-Hans": "俄语" },
  "language.Farsi": { en: "Farsi", "zh-Hans": "波斯语" },
  "language.Arabic": { en: "Arabic", "zh-Hans": "阿拉伯语" },
  "language.Korean": { en: "Korean", "zh-Hans": "韩语" },
  "language.French": { en: "French", "zh-Hans": "法语" },
  "language.Portuguese": { en: "Portuguese", "zh-Hans": "葡萄牙语" },
  "language.Tagalog": { en: "Tagalog", "zh-Hans": "他加禄语" },
  "language.Japanese": { en: "Japanese", "zh-Hans": "日语" },
  "language.Hindi": { en: "Hindi", "zh-Hans": "印地语" },
  "language.Bengali": { en: "Bengali", "zh-Hans": "孟加拉语" },
  "language.Burmese": { en: "Burmese", "zh-Hans": "缅甸语" },
  "language.Somali": { en: "Somali", "zh-Hans": "索马里语" },
  "language.Urdu": { en: "Urdu", "zh-Hans": "乌尔都语" },
  "language.Punjabi": { en: "Punjabi", "zh-Hans": "旁遮普语" },
  "language.Lao": { en: "Lao", "zh-Hans": "老挝语" },
  "language.Hmong": { en: "Hmong", "zh-Hans": "苗语" },
  "language.Chinese": { en: "Chinese", "zh-Hans": "中文", note: "The provider says only \"Chinese\", not which dialect." },
  "language.Dari": { en: "Dari", "zh-Hans": "达利语" },
  "language.Pashto": { en: "Pashto", "zh-Hans": "普什图语" },
  "language.Ukrainian": { en: "Ukrainian", "zh-Hans": "乌克兰语" },

  // ---------- Review status tags ----------
  "review.reviewedOn": { en: "Reviewed by SacCompass, {date}", "zh-Hans": "沙城指南针已于 {date} 审核", note: "Spaces around the date follow your example. 审核 could also be 核实." },
  "review.reviewed": { en: "Reviewed by SacCompass", "zh-Hans": "已由沙城指南针审核" },
  "review.unreviewed": { en: "Unreviewed", "zh-Hans": "未审核" },
  "review.unreviewedNote": { en: "Details not yet checked. Confirm with the provider.", "zh-Hans": "信息尚未核实，请向服务机构确认。" },

  // ---------- Shared interface text (directory, home page, provider page) ----------
  "ui.helpsWith": { en: "Helps with", "zh-Hans": "服务内容", note: "Provider is translated as 服务机构 (or 机构 when short) everywhere, because the list mixes nonprofits and law firms." },
  "ui.services": { en: "Services", "zh-Hans": "服务内容", note: "Label on community help rows. Same Chinese as \"Helps with\" on legal rows." },
  "ui.languages": { en: "Languages", "zh-Hans": "语言" },
  "ui.website": { en: "Website", "zh-Hans": "网站" },
  "ui.cost": { en: "Cost", "zh-Hans": "费用" },
  "ui.opensInNewTab": { en: " (opens in a new tab)", "zh-Hans": "（在新标签页打开）", note: "Read aloud by screen readers only." },
  // Result count sentence, for example: Showing 1 to 10 of 34 providers matching "davis", filtered by: Spanish.
  "ui.countOne": { en: "Showing 1 provider", "zh-Hans": "共 1 家服务机构" },
  "ui.countMany": { en: "Showing {total} providers", "zh-Hans": "共 {total} 家服务机构" },
  "ui.countPage": { en: "Showing {from} to {to} of {total} providers", "zh-Hans": "第 {from}–{to} 家，共 {total} 家服务机构", note: "Shown above results, for example 第 1–10 家，共 34 家服务机构." },
  "ui.countNone": { en: "No providers found", "zh-Hans": "未找到服务机构" },
  "ui.countQuery": { en: " matching “{query}”", "zh-Hans": "，搜索“{query}”" },
  "ui.countFilters": { en: ", filtered by: ", "zh-Hans": "，筛选条件：" },
  "ui.listSeparator": { en: ", ", "zh-Hans": "、", note: "Punctuation between items in a list." },
  "ui.sentenceEnd": { en: ".", "zh-Hans": "。", note: "Punctuation at the end of the result count sentence." },
  "ui.loading": { en: "Loading providers…", "zh-Hans": "正在加载服务机构…" },
  "ui.filters": { en: "Filters", "zh-Hans": "筛选" },
  "ui.filtersWithCount": { en: "Filters ({count})", "zh-Hans": "筛选（{count}）" },
  "ui.filteredBy": { en: "Filtered by:", "zh-Hans": "已选条件：" },
  "ui.searchChip": { en: "Search: {query}", "zh-Hans": "搜索：{query}" },
  "ui.removeSuffix": { en: " (remove)", "zh-Hans": "（移除）", note: "Read aloud by screen readers only." },
  "ui.clearAll": { en: "Clear all", "zh-Hans": "全部清除" },
  "ui.showAllLanguages": { en: "Show all languages ({count})", "zh-Hans": "显示全部语言（另有 {count} 种）" },
  "ui.showFewerLanguages": { en: "Show fewer languages", "zh-Hans": "收起语言列表" },
  "ui.previous": { en: "Previous", "zh-Hans": "上一页" },
  "ui.next": { en: "Next", "zh-Hans": "下一页" },
  "ui.seeAllProviders": { en: "See all {total} providers", "zh-Hans": "查看全部 {total} 家服务机构" },
  "ui.noReviewedYet": {
    en: "No providers have been reviewed yet. You can still browse every listing.",
    "zh-Hans": "目前还没有经过审核的服务机构。您仍然可以浏览所有条目。"
  },
  "ui.officePrefix": { en: "Office: ", "zh-Hans": "办公地点：" },
  "ui.costNotListed": { en: "Cost not listed", "zh-Hans": "未列出费用" },
  "ui.moreLanguages": { en: " and {count} more", "zh-Hans": "，另有 {count} 种" },
  "ui.lastChecked": { en: "Last checked {date}", "zh-Hans": "最近核实：{date}" },
  "ui.callNumber": { en: "Call {phone}", es: "Llamar al {phone}", "zh-Hans": "拨打 {phone}" },
  "ui.checkDateNotRecorded": { en: "Check date not recorded", "zh-Hans": "未记录核实日期" },
  "ui.searchWithout": { en: "Search again without {choice} ({count})", es: "Buscar sin {choice} ({count})", "zh-Hans": "去掉{choice}再搜索（{count} 家）", note: "A next step when nothing matches. {choice} is a filter name or the search words in quotation marks." },

  // ---------- Home page ----------
  "home.heading": { en: "Find immigration legal help in Greater Sacramento", "zh-Hans": "在大萨克拉门托地区寻找移民法律帮助" },
  "home.lead": {
    en: "Compare local legal help and citizenship services by what they offer, what they cost, and who they serve.",
    "zh-Hans": "按服务内容、费用和服务对象，比较本地的移民法律帮助和入籍服务。"
  },
  "home.searchLabel": { en: "What kind of help are you looking for?", "zh-Hans": "您需要哪方面的帮助？" },
  "home.searchButton": { en: "Search", "zh-Hans": "搜索" },
  "home.startWith": { en: "Or start with:", "zh-Hans": "或从这里开始：" },
  "home.scopeNote": {
    en: "SacCompass covers the seven counties of Greater Sacramento. Most listings so far are in Sacramento County; we add others as we confirm them.",
    "zh-Hans": "沙城指南针覆盖大萨克拉门托地区的七个县。目前大多数条目位于萨克拉门托县；其他县的机构经我们确认后会陆续加入。"
  },
  "home.communitySectionHeading": { en: "Community help", "zh-Hans": "社区服务" },
  "home.communitySectionText": {
    en: "Groups that help with English classes, counseling, safety, housing, health and more. They do not give immigration legal advice.",
    "zh-Hans": "这些团体可以在英语课程、心理咨询、人身安全、住房、医疗健康等方面提供帮助，但不提供移民法律建议。"
  },
  "home.communitySectionLink": { en: "See community help", "zh-Hans": "查看社区服务" },
  "home.communitySectionLinkCount": { en: "See community help ({total})", "zh-Hans": "查看社区服务（{total} 家）" },
  "home.reviewedHeading": { en: "A few providers we have reviewed", "zh-Hans": "部分已审核的服务机构", note: "Three reviewed legal help providers, picked at random on each visit." },
  "home.seeAllProviders": { en: "See all providers", "zh-Hans": "查看全部服务机构" },
  "home.adviceHeading": { en: "Who can give immigration legal advice?", "zh-Hans": "谁可以提供移民法律建议？" },
  "home.attorneysHeading": { en: "Licensed attorneys", "zh-Hans": "持牌律师" },
  "home.attorneysText": {
    en: "Lawyers licensed by a state bar. They can give legal advice and represent you. Most charge fees; some offer low-cost or free help.",
    "zh-Hans": "持有州律师协会执照的律师。他们可以提供法律建议，并代表您处理案件。大多数律师收费，也有一些提供低收费或免费帮助。"
  },
  "home.dojHeading": { en: "DOJ-recognized organizations", "zh-Hans": "美国司法部认可的机构" },
  "home.dojText": {
    en: "Nonprofits approved by the U.S. Department of Justice. Their accredited representatives can give immigration legal advice and represent you, often free or low-cost.",
    "zh-Hans": "经美国司法部批准的非营利组织。这些机构的认证代表可以提供移民法律建议，并代表您处理案件，通常免费或低收费。",
    note: "Accredited representative = 认证代表 (also 获认证代表)."
  },
  "home.communityHeading": { en: "Other community help", "zh-Hans": "其他社区服务" },
  "home.communityText": {
    en: "Some groups help with information, forms, or referrals but cannot give legal advice. They can still be a good first step.",
    "zh-Hans": "有些团体可以提供信息、协助填写表格或帮忙转介，但不能提供法律建议。先找他们了解情况，仍不失为好的第一步。"
  },
  "home.caution": {
    en: "Be careful with notarios and immigration consultants. A notary public is not a lawyer, and no one can guarantee a result.",
    "zh-Hans": "请提防“notario”（公证人）和移民顾问。在美国，公证员（notary public）不是律师，任何人都无法保证案件结果。",
    note: "Notario fraud warning. 公证人/公证员 is explained as notary public; in China a 公证员 is a legal professional, so the point that they are NOT lawyers here matters."
  },
  "home.browseHeading": { en: "Browse by type of help", "zh-Hans": "按帮助类型浏览" },
  "home.browseLegal": { en: "Legal help", "zh-Hans": "法律帮助" },
  "home.browseCommunity": { en: "Community help (does not give immigration legal advice)", "zh-Hans": "社区服务（不提供移民法律建议）" },
  "home.methodHeading": { en: "How we list providers", "zh-Hans": "我们如何收录服务机构" },
  "home.methodText": {
    en: "Each listing shows where its information came from and when we last checked it. Listing a provider is not an endorsement, and we cannot promise that any provider will take your case.",
    "zh-Hans": "每个条目都会注明信息来源和我们最近一次核实的时间。收录某家机构不代表我们推荐它，我们也无法保证任何机构会接受您的案件。"
  },

  // ---------- Directory page ----------
  "directory.heading": { en: "Find immigration and community help", es: "Busque ayuda de inmigración y de la comunidad", "zh-Hans": "寻找移民与社区帮助" },
  "directory.locationNote": { en: "SacCompass covers Sacramento, Placer, Yolo, El Dorado, Sutter, Yuba and Nevada counties. Call before you go: an office may serve only some areas or people.", es: "SacCompass cubre los condados de Sacramento, Placer, Yolo, El Dorado, Sutter, Yuba y Nevada. Llame antes de ir: una oficina puede atender solo a ciertas zonas o personas.", "zh-Hans": "沙城指南针覆盖萨克拉门托县、Placer County、Yolo County、El Dorado County、Sutter County、Yuba County 和 Nevada County。前往之前请先致电：有些机构只服务特定地区或人群。" },
  "directory.filterPanel": { en: "Provider filters", "zh-Hans": "服务机构筛选条件" },
  "directory.searchLabel": { en: "Search by need, name, city or language", es: "Busque por necesidad, nombre, ciudad o idioma", "zh-Hans": "按需求、名称、城市或语言搜索" },
  "directory.county": { en: "County", "zh-Hans": "县" },
  "directory.kindOfHelp": { en: "Kind of help", "zh-Hans": "帮助类型" },
  "directory.typeOfLegalHelp": { en: "Type of legal help", "zh-Hans": "法律帮助类型" },
  "directory.typeOfCommunityHelp": { en: "Type of community help", "zh-Hans": "社区服务类型" },
  "directory.costNote": {
    en: "We only show cost for providers we have reviewed, so this filter finds reviewed providers only.",
    "zh-Hans": "我们只显示已审核机构的费用，因此这项筛选只会找到已审核的机构。"
  },
  "directory.language": { en: "Language", "zh-Hans": "语言" },
  "directory.typeOfProvider": { en: "Type of provider", "zh-Hans": "机构类型" },
  "directory.done": { en: "Show results", es: "Ver resultados", "zh-Hans": "查看结果" },
  "directory.results": { en: "Provider results", "zh-Hans": "搜索结果" },
  "directory.order": { en: "Listed A to Z. Order does not rank providers.", "zh-Hans": "按英文名称字母顺序（A–Z）排列，顺序不代表排名。" },
  "directory.resultsView": { en: "Results view", "zh-Hans": "结果显示方式" },
  "directory.list": { en: "List", "zh-Hans": "列表" },
  "directory.map": { en: "Map", "zh-Hans": "地图" },
  "directory.mapNote": { en: "The map shows every result. The list below has the same providers, in pages of 10.", es: "El mapa muestra todos los resultados. La lista de abajo tiene los mismos proveedores, en páginas de 10.", "zh-Hans": "地图显示全部结果。下方列表包含相同的机构，每页 10 家。" },
  "directory.mapLegend": { en: "Map key", "zh-Hans": "图例" },
  "directory.mapLegendGroup": { en: "Number: several providers at one address", "zh-Hans": "数字：同一地址有多家服务机构" },
  "directory.mapLabel": { en: "Map of provider offices", "zh-Hans": "服务机构办公地点地图" },
  "directory.mapFallback": { en: "The map could not be loaded. Use the list below.", "zh-Hans": "地图无法加载，请使用下方列表。" },
  "directory.resetMap": { en: "Reset map view", "zh-Hans": "重置地图视图" },
  "directory.loadError": { en: "We couldn't load the provider list. Please refresh the page.", "zh-Hans": "无法加载服务机构列表，请刷新页面。" },
  "directory.emptyTitle": { en: "No providers match these filters.", "zh-Hans": "没有符合这些筛选条件的服务机构。" },
  "directory.emptyHint": { en: "You can try one of these:", es: "Puede probar una de estas opciones:", "zh-Hans": "您可以试试：" },
  "directory.pagination": { en: "Pagination", "zh-Hans": "分页" },
  "directory.mapMissing": { en: "Not on the map because no address is public: {count}.", es: "No están en el mapa porque no tienen dirección pública: {count}.", "zh-Hans": "未在地图上显示（没有公开地址）：{count} 家。" },
  "directory.searchHint": { en: "Try “green card”, “free lawyer” or “English class”.", es: "Pruebe “residencia”, “abogado gratis” o “clases de inglés”.", "zh-Hans": "例如：“绿卡”、“免费律师”或“英语课”。" },
  "directory.countyWider": { en: "These offices are in another county, but say they serve a wider area:", es: "Estas oficinas están en otro condado, pero dicen que atienden una zona más amplia:", "zh-Hans": "以下机构位于其他县，但表示服务范围更广：" },
  "directory.countyNoLegal": { en: "We have not found an immigration legal office in {county} that we can list yet.", es: "Todavía no hemos encontrado una oficina legal de inmigración en {county} que podamos incluir.", "zh-Hans": "我们目前还没有在 {county} 找到可以收录的移民法律服务机构。" },
  "directory.countyStatewide": { en: "DOJ list of recognized organizations, by state", es: "Lista del Departamento de Justicia de organizaciones reconocidas, por estado", "zh-Hans": "美国司法部认可机构名单（按州排列）" },
  "directory.countySeeSacramento": { en: "Legal help in Sacramento County", es: "Ayuda legal en el condado de Sacramento", "zh-Hans": "萨克拉门托县的法律帮助" },

  // Map view (directory page)
  "map.popupNote": {
    en: "Office location only. Contact the provider to confirm services and availability.",
    "zh-Hans": "此处仅显示办公地点。请联系服务机构，确认服务内容及目前能否提供服务。"
  },
  "map.markerTitle": { en: "{name} ({kind})", "zh-Hans": "{name}（{kind}）", note: "Map marker name read by screen readers, for example WEAVE（社区服务）." },
  "map.groupTitle": { en: "{count} providers at this location", "zh-Hans": "此地点有 {count} 家服务机构" },
  "map.wheelHintMac": { en: "Use ⌘ + scroll to zoom the map", "zh-Hans": "按住 ⌘ 键并滚动可缩放地图" },
  "map.wheelHint": { en: "Use Ctrl + scroll to zoom the map", "zh-Hans": "按住 Ctrl 键并滚动可缩放地图" },
  "map.zoomIn": { en: "Zoom in", "zh-Hans": "放大" },
  "map.zoomOut": { en: "Zoom out", "zh-Hans": "缩小" },

  // ---------- Provider page ----------
  "provider.back": { en: "← Back to results", "zh-Hans": "← 返回搜索结果" },
  "provider.loading": { en: "Loading provider…", "zh-Hans": "正在加载服务机构信息…" },
  "provider.originalEnglish": {
    en: "Provider details are shown in the original English.",
    "zh-Hans": "机构详细信息以英文原文显示。",
    note: "Shown only in Chinese mode, above provider details that stay in English."
  },
  "provider.stateBarNote": {
    en: "You can check an attorney's license on the State Bar of California website.",
    "zh-Hans": "您可以在加州律师协会网站上查询律师的执照。"
  },
  "provider.stateBarSearch": { en: "Search the State Bar", "zh-Hans": "前往加州律师协会查询" },
  "provider.dojNote": {
    en: "The U.S. Department of Justice publishes a list of recognized organizations and accredited representatives.",
    "zh-Hans": "美国司法部公布了获认可机构和认证代表的名单。"
  },
  "provider.dojRosterView": { en: "View the DOJ roster", "zh-Hans": "查看美国司法部名单" },
  "provider.communityNote": {
    en: "This organization does not give immigration legal advice.",
    "zh-Hans": "本机构不提供移民法律建议。"
  },
  "provider.legalHelpBefore": { en: "For legal help, see ", "zh-Hans": "如需法律帮助，请查看" },
  "provider.legalHelpLink": { en: "Legal help listings", "zh-Hans": "法律帮助机构列表" },
  "provider.typeNotConfirmed": { en: "Provider type not yet confirmed", "zh-Hans": "机构类型尚未确认" },
  "provider.credentialsNotConfirmed": {
    en: "Credentials not yet confirmed. Before getting legal advice, check that the person is a licensed attorney or an accredited representative at a DOJ-recognized organization.",
    "zh-Hans": "资质尚未确认。在接受法律建议之前，请先确认对方是持牌律师，或是美国司法部认可机构的认证代表。"
  },
  "provider.stateBar": { en: "State Bar of California", "zh-Hans": "加州律师协会" },
  "provider.and": { en: " and ", "zh-Hans": "和" },
  "provider.dojRoster": { en: "DOJ roster", "zh-Hans": "美国司法部名单" },
  "provider.notConfirmed": { en: "Not listed. Ask when you call.", es: "No aparece. Pregunte cuando llame.", "zh-Hans": "未列出，致电时请询问。" },
  "provider.atAGlance": { en: "At a glance", "zh-Hans": "概览" },
  "provider.eligibility": { en: "Who can use this service", "zh-Hans": "服务对象", note: "Eligibility is 服务对象 here and 受理条件 in sentences. Please check you are happy with both." },
  "provider.office": { en: "Office", "zh-Hans": "办公地址" },
  "provider.serviceArea": { en: "Service area", "zh-Hans": "服务地区" },
  "provider.helpOffered": { en: "Help offered", "zh-Hans": "提供的帮助" },
  "provider.servicesNotConfirmed": { en: "Services not yet confirmed.", "zh-Hans": "服务内容尚未确认。" },
  "provider.visitWebsite": { en: "Visit website", es: "Visitar el sitio web", "zh-Hans": "访问网站" },
  "provider.checking": { en: "Checking this listing", "zh-Hans": "本条目的核实情况" },
  "provider.lastChecked": { en: "Last checked {date}.", "zh-Hans": "最近核实：{date}。" },
  "provider.noCheckDate": { en: "Check date not recorded.", "zh-Hans": "未记录核实日期。" },
  "provider.notChecked": { en: "This listing has not been checked yet.", "zh-Hans": "此条目尚未核实。" },
  "provider.source": { en: " Source: ", "zh-Hans": "来源：" },
  "provider.disclaimer": {
    en: "Listings are not endorsements. We cannot promise that this provider will take your case. Call or visit the provider to confirm services, cost, eligibility and availability.",
    "zh-Hans": "收录不代表推荐。我们无法保证该机构会接受您的案件。请致电或亲自前往该机构，确认服务内容、费用、受理条件以及目前能否提供服务。",
    note: "Legal disclaimer. Please check the meaning is exactly the same."
  },
  "provider.reportCorrection": { en: "Report a correction", "zh-Hans": "报告信息错误" },
  "provider.correctionSubject": { en: "Correction: {name}", "zh-Hans": "信息更正：{name}", note: "Email subject line you will receive." },
  "provider.notFound": { en: "Provider not found", "zh-Hans": "找不到该服务机构" },
  "provider.notFoundText": { en: "This listing may have been removed or the link may be wrong.", "zh-Hans": "此条目可能已被删除，或链接有误。" },
  "provider.notFoundLink": { en: "Find help in the directory", "zh-Hans": "在名录中寻找帮助" },
  "provider.unavailable": { en: "Provider details unavailable", "zh-Hans": "无法显示服务机构信息" },
  "provider.unavailableText": { en: "We could not load this listing. Please refresh the page.", "zh-Hans": "无法加载此条目，请刷新页面。" },
  "provider.directions": { en: "Get directions", es: "Cómo llegar", "zh-Hans": "查看路线" },
  "provider.phone": { en: "Phone", es: "Teléfono", "zh-Hans": "电话" },
  "provider.printedFrom": { en: "Printed from SacCompass: {address}. Details can change. Call before you go.", es: "Impreso de SacCompass: {address}. Los datos pueden cambiar. Llame antes de ir.", "zh-Hans": "打印自沙城指南针：{address}。信息可能会有变动，前往之前请先致电。" },
  "provider.print": { en: "Print this page", es: "Imprimir esta página", "zh-Hans": "打印此页" },
  "provider.metaDescription": { en: "{name}: {kind} in {place}. Phone, address, services, languages and cost.", es: "{name}: {kind} en {place}. Teléfono, dirección, servicios, idiomas y costo.", "zh-Hans": "{name}：{kind}，位于 {place}。查看电话、地址、服务内容、语言和费用。" },

  // ---------- Visa Bulletin page ----------
  "visaBulletin.heading": { en: "Visa Bulletin: green card dates", "zh-Hans": "排期公告板：绿卡排期" },
  "visaBulletin.lead": {
    en: "Each month the U.S. State Department publishes the dates that decide who can move forward on a family or employment green card. This page shows <span id=\"bulletin-title\">this month's bulletin</span> in plain language.",
    "zh-Hans": "美国国务院每月公布的日期，决定了哪些亲属移民和职业移民绿卡申请人可以进入下一步。本页用通俗易懂的语言介绍<span id=\"bulletin-title\">本月排期公告板</span>。",
    note: "Contains HTML. Keep the <span> tags."
  },
  "visaBulletin.loading": { en: "Loading…", "zh-Hans": "正在加载…" },
  "visaBulletin.checkHeading": { en: "Check your priority date", "zh-Hans": "查询您的优先日期" },
  "visaBulletin.checkHint": {
    en: "Your priority date is on your I-797 receipt notice for the I-130 or I-140 petition, or on your labor certification.",
    "zh-Hans": "您的优先日期印在 I-130 或 I-140 申请的 I-797 收据通知上，或您的劳工证（labor certification）上。",
    note: "Labor certification = 劳工证 (PERM), English kept in brackets."
  },
  "visaBulletin.categoryLabel": { en: "Green card category", "zh-Hans": "绿卡类别" },
  "visaBulletin.countryLabel": {
    en: "Country of chargeability (usually your country of birth)",
    "zh-Hans": "排期所属国家（通常是您的出生国）",
    note: "Country of chargeability has no single standard Chinese term; also 计入国家 or 移民配额国家."
  },
  "visaBulletin.dateLabel": { en: "Priority date", "zh-Hans": "优先日期" },
  "visaBulletin.checkButton": { en: "Check", "zh-Hans": "查询" },
  "visaBulletin.chartsHeading": { en: "This month's dates", es: "Fechas de este mes", "zh-Hans": "本月排期" },
  "visaBulletin.chartNav": { en: "Chart", "zh-Hans": "排期表" },
  "visaBulletin.familyGroup": { en: "Family-sponsored", "zh-Hans": "亲属移民" },
  "visaBulletin.employmentGroup": { en: "Employment-based", "zh-Hans": "职业移民" },
  "visaBulletin.categoryColumn": { en: "Category", "zh-Hans": "类别" },
  "visaBulletin.readHeading": { en: "How to read the dates", "zh-Hans": "如何看懂排期" },
  "visaBulletin.readDate": {
    en: "<strong>A date</strong> is the cutoff. If your priority date is <em>earlier</em> than the date shown, you can move forward this month.",
    "zh-Hans": "表中的<strong>日期</strong>是截止日期。如果您的优先日期<em>早于</em>表中显示的日期，本月就可以进入下一步。",
    note: "Contains HTML. Keep the <strong> and <em> tags."
  },
  "visaBulletin.readCurrent": {
    en: "<strong>Current</strong> means everyone in that category can move forward, whatever their priority date.",
    "zh-Hans": "<strong>无排期</strong>（Current，官方公告中写作 C）表示该类别中的所有人都可以进入下一步，与优先日期无关。",
    note: "Contains HTML. 无排期 is the usual community term for Current."
  },
  "visaBulletin.readUnavailable": {
    en: "<strong>Unavailable</strong> means no visas can be given in that category this month.",
    "zh-Hans": "<strong>暂无名额</strong>（Unavailable，官方公告中写作 U）表示该类别本月不能签发任何签证。",
    note: "Contains HTML."
  },
  "visaBulletin.readCharts": {
    en: "<strong>Final action dates</strong> decide when a green card can actually be approved. <strong>Dates for filing</strong> decide when you may submit your application early. USCIS says each month which chart people inside the U.S. use to file.",
    "zh-Hans": "<strong>最终行动日期（表A）</strong>决定绿卡何时可以真正获批。<strong>递件日期（表B）</strong>决定您何时可以提前递交申请。美国移民局（USCIS）每月会说明在美国境内的申请人应使用哪一张表递交申请。",
    note: "Contains HTML. Chart names: see visaBulletin.chart.* notes."
  },
  "visaBulletin.caution": {
    en: "This page is information, not legal advice. Always confirm with the official bulletin and talk to a licensed attorney or DOJ-accredited representative about your case.",
    "zh-Hans": "本页仅提供信息，不构成法律建议。请务必以官方排期公告板为准，并就您的案件咨询持牌律师或美国司法部认证代表。",
    note: "Legal disclaimer."
  },
  // Chart names: the first is used in labels, the "Inline" form inside sentences.
  "visaBulletin.chart.finalAction": {
    en: "Final action dates",
    "zh-Hans": "最终行动日期（表A）",
    note: "Also 最终审批日期 or 最终裁决日期. Many Chinese readers simply say 表A."
  },
  "visaBulletin.chart.datesForFiling": {
    en: "Dates for filing",
    "zh-Hans": "递件日期（表B）",
    note: "Also 递交申请日期 or 提交申请日期. Many Chinese readers simply say 表B."
  },
  "visaBulletin.chartInline.finalAction": { en: "final action dates", "zh-Hans": "最终行动日期（表A）" },
  "visaBulletin.chartInline.datesForFiling": { en: "dates for filing", "zh-Hans": "递件日期（表B）" },
  "visaBulletin.current": { en: "Current", "zh-Hans": "无排期", note: "Shown in table cells for C." },
  "visaBulletin.unavailable": { en: "Unavailable", "zh-Hans": "暂无名额", note: "Shown in table cells for U." },
  "visaBulletin.titleMonth": { en: "the {month} bulletin", "zh-Hans": "{month}排期公告板" },
  "visaBulletin.source": { en: "Source: ", "zh-Hans": "来源：" },
  "visaBulletin.sourceLink": { en: "U.S. State Department, Visa Bulletin for {month}", "zh-Hans": "美国国务院《{month}排期公告板》" },
  "visaBulletin.entered": { en: ". Entered {date}. ", "zh-Hans": "。录入日期：{date}。" },
  // Shown instead of the English note in visa-bulletin.json, but only while that note says exactly this.
  "visaBulletin.checkNote": {
    en: "Typed from the State Department PDF and cross-checked against two law-firm copies of the same bulletin.",
    "zh-Hans": "根据美国国务院发布的 PDF 录入，并与两家律师事务所转载的同一期排期公告板进行了核对。",
    note: "If the note in data/visa-bulletin.json changes, the English note is shown until this entry is updated."
  },
  "visaBulletin.explainShowing": { en: "Showing {chart}. ", "zh-Hans": "当前显示：{chart}。" },
  "visaBulletin.explainSame": {
    en: "This month, USCIS says applicants inside the U.S. file using this chart. ",
    "zh-Hans": "美国移民局（USCIS）表示，本月在美国境内的申请人使用此表递交申请。"
  },
  "visaBulletin.explainOther": {
    en: "This month, USCIS says applicants inside the U.S. file using the {chart} chart. ",
    "zh-Hans": "美国移民局（USCIS）表示，本月在美国境内的申请人使用{chart}递交申请。"
  },
  "visaBulletin.uscisLink": { en: "USCIS filing chart page", "zh-Hans": "USCIS 递件排期表说明页面" },
  "visaBulletin.checkedOn": { en: " (checked {date}).", "zh-Hans": "（核实日期：{date}）。" },
  "visaBulletin.loadError": {
    en: "We couldn't load the bulletin data. Please refresh the page, or see the official Visa Bulletin at travel.state.gov.",
    "zh-Hans": "无法加载排期公告板数据。请刷新页面，或前往 travel.state.gov 查看官方排期公告板。"
  },
  "visaBulletin.option": { en: "{code}: {label}", "zh-Hans": "{code}：{label}", note: "Category menu item, for example F1：美国公民的未婚成年子女." },
  "visaBulletin.resultCurrent": {
    en: "{chart}: Current. Everyone in this category can move forward this month.",
    "zh-Hans": "{chart}：无排期。该类别中的所有人本月都可以进入下一步。"
  },
  "visaBulletin.resultUnavailable": {
    en: "{chart}: Unavailable. No visas in this category this month.",
    "zh-Hans": "{chart}：暂无名额。该类别本月没有签证名额。"
  },
  "visaBulletin.resultEligible": {
    en: "{chart}: your date is earlier than the cutoff ({cutoff}), so you can move forward this month.",
    "zh-Hans": "{chart}：您的日期早于截止日期（{cutoff}），本月可以进入下一步。"
  },
  "visaBulletin.resultWaiting": {
    en: "{chart}: not yet. The cutoff is {cutoff}, and your date needs to be earlier than that.",
    "zh-Hans": "{chart}：还没有排到。截止日期是 {cutoff}，您的日期需要早于这个日期。"
  },
  "visaBulletin.dateInvalid": {
    en: "Please enter your priority date as a full date: month, day and year.",
    "zh-Hans": "请输入完整的优先日期：年、月、日。"
  },
  "visaBulletin.dateFuture": {
    en: "That date is in the future. A priority date is always in the past. Please check the date on your notice.",
    "zh-Hans": "这个日期还没有到。优先日期一定是过去的日期，请核对您通知书上的日期。"
  },
  "visaBulletin.resultNote": {
    en: "This compares dates only. It cannot tell you whether you qualify. Ask a licensed attorney or DOJ-accredited representative about your case.",
    "zh-Hans": "这里只比较日期，无法判断您是否符合申请条件。请就您的案件咨询持牌律师或美国司法部认证代表。"
  },
  // Countries as the bulletin lists them.
  "visaBulletin.country.all": { en: "All other countries", "zh-Hans": "其他所有国家/地区" },
  "visaBulletin.country.china": { en: "China (mainland-born)", "zh-Hans": "中国大陆出生" },
  "visaBulletin.country.india": { en: "India", "zh-Hans": "印度" },
  "visaBulletin.country.mexico": { en: "Mexico", "zh-Hans": "墨西哥" },
  "visaBulletin.country.philippines": { en: "Philippines", "zh-Hans": "菲律宾" },
  // Green card categories. The codes (F1, EB-1 and so on) are shown separately and never translated.
  "visaBulletin.category.F1": { en: "Unmarried sons and daughters (21+) of U.S. citizens", "zh-Hans": "美国公民的未婚成年子女（21岁及以上）" },
  "visaBulletin.category.F2A": { en: "Spouses and children (under 21) of green card holders", "zh-Hans": "绿卡持有人的配偶及子女（21岁以下）" },
  "visaBulletin.category.F2B": { en: "Unmarried sons and daughters (21+) of green card holders", "zh-Hans": "绿卡持有人的未婚成年子女（21岁及以上）" },
  "visaBulletin.category.F3": { en: "Married sons and daughters of U.S. citizens", "zh-Hans": "美国公民的已婚子女" },
  "visaBulletin.category.F4": { en: "Brothers and sisters of adult U.S. citizens", "zh-Hans": "成年美国公民的兄弟姐妹" },
  "visaBulletin.category.EB1": { en: "Priority workers", "zh-Hans": "优先工作者", note: "Official-style term. Community often explains EB-1 as 杰出人才; not added because the English does not say it." },
  "visaBulletin.category.EB2": { en: "Advanced degrees or exceptional ability", "zh-Hans": "高等学位或特殊才能人士" },
  "visaBulletin.category.EB3": { en: "Skilled workers and professionals", "zh-Hans": "技术工人和专业人士" },
  "visaBulletin.category.EB3-OW": { en: "Other workers", "zh-Hans": "其他工人", note: "Often called 非技术工人 (unskilled workers) in Chinese; kept literal." },
  "visaBulletin.category.EB4": { en: "Certain special immigrants", "zh-Hans": "特定类别的特殊移民" },
  "visaBulletin.category.EB4-RW": { en: "Certain religious workers", "zh-Hans": "特定类别的宗教工作者" },
  "visaBulletin.category.EB5-U": { en: "Investors (unreserved)", "zh-Hans": "投资移民（非预留名额）" },
  "visaBulletin.category.EB5-RURAL": { en: "Investors: rural set-aside", "zh-Hans": "投资移民：农村地区预留名额" },
  "visaBulletin.category.EB5-HU": { en: "Investors: high-unemployment set-aside", "zh-Hans": "投资移民：高失业率地区预留名额" },
  "visaBulletin.category.EB5-INFRA": { en: "Investors: infrastructure set-aside", "zh-Hans": "投资移民：基础设施项目预留名额" },
  "visaBulletin.staleTitle": { en: "This may be out of date.", es: "Esta información puede estar desactualizada.", "zh-Hans": "此信息可能已过期。" },
  "visaBulletin.checkNoteTwice": {
    en: "Typed from the State Department PDF and checked against it twice.",
    es: "Copiado del PDF del Departamento de Estado y comparado dos veces con él.",
    "zh-Hans": "根据美国国务院发布的 PDF 录入，并与原文核对了两遍。"
  },
  "visaBulletin.staleLink": { en: "See the official Visa Bulletin.", es: "Vea el Boletín de Visas oficial.", "zh-Hans": "查看官方排期公告板。" },
  "visaBulletin.staleText": {
    en: " These dates are for {shown}, and it is now {now}. ",
    es: " Estas fechas son de {shown} y ya estamos en {now}. ",
    "zh-Hans": "这里显示的是{shown}的排期，而现在是{now}。"
  },
  "visaBulletin.nextShowing": {
    en: "You are looking at {month}. These dates have not started yet. ",
    es: "Está viendo {month}. Estas fechas todavía no están en vigor. ",
    "zh-Hans": "您正在查看{month}的排期，尚未生效。"
  },
  "visaBulletin.nextReady": { en: "The dates for {month} are already published. ", es: "Las fechas de {month} ya están publicadas. ", "zh-Hans": "{month}的排期已经公布。" },
  "visaBulletin.chartsHeadingMonth": { en: "Dates for {month}", es: "Fechas de {month}", "zh-Hans": "{month}排期" },
  "visaBulletin.seeMonth": { en: "See {month}", es: "Ver {month}", "zh-Hans": "查看{month}" },
  "visaBulletin.scrollHint": {
    en: "Slide the table sideways to see China, India, Mexico and the Philippines.",
    es: "Deslice la tabla hacia los lados para ver China, India, México y Filipinas.",
    "zh-Hans": "左右滑动表格，可查看中国、印度、墨西哥和菲律宾的排期。"
  },
  "visaBulletin.explainUnconfirmed": {
    en: "News reports say USCIS will accept the {chart} chart from applicants inside the U.S. in {month}. We could not check this on the USCIS page. Please confirm it here: ",
    es: "Según las noticias, USCIS aceptará la tabla de {chart} de quienes solicitan dentro de EE. UU. en {month}. No pudimos comprobarlo en la página de USCIS. Confírmelo aquí: ",
    "zh-Hans": "据新闻报道，美国移民局（USCIS）在{month}接受美国境内的申请人使用{chart}递交申请。我们未能在 USCIS 网站上核实，请在此确认："
  },

  // ---------- About page ----------
  "about.heading": { en: "About SacCompass", "zh-Hans": "关于沙城指南针" },
  "about.whatHeading": { en: "What SacCompass is", "zh-Hans": "沙城指南针是什么" },
  "about.whatLead": {
    en: "SacCompass is a free, independent directory of immigration legal help in Greater Sacramento.",
    "zh-Hans": "沙城指南针是大萨克拉门托地区一个免费、独立的移民法律帮助名录。"
  },
  "about.community": {
    en: "It also lists community help groups. They help with things like English classes, counseling, safety, housing and health. They do not give immigration legal advice.",
    "zh-Hans": "名录还收录了提供社区服务的团体。他们可以在英语课程、心理咨询、人身安全、住房和医疗健康等方面提供帮助，但不提供移民法律建议。"
  },
  "about.counties": {
    en: "It covers seven counties: Sacramento, Placer, Yolo, El Dorado, Sutter, Yuba, and Nevada.",
    "zh-Hans": "名录覆盖七个县：萨克拉门托县、Placer County、Yolo County、El Dorado County、Sutter County、Yuba County 和 Nevada County。"
  },
  "about.search": {
    en: "You can search for help by service, cost, language, and county. You can also check this month's Visa Bulletin dates.",
    "zh-Hans": "您可以按服务内容、费用、语言和县来搜索帮助，也可以查看本月排期公告板上的日期。"
  },
  "about.howHeading": { en: "How we list providers", "zh-Hans": "我们如何收录服务机构" },
  "about.howIntro": {
    en: "We check each provider's own website. We also check official sources:",
    "zh-Hans": "我们会查看每家机构自己的网站，也会核对以下官方来源："
  },
  "about.stateBarSource": {
    en: "the <a id=\"link-state-bar\" href=\"https://apps.calbar.ca.gov/attorney/LicenseeSearch/QuickSearch\">State Bar of California attorney search</a>, for licensed attorneys",
    "zh-Hans": "<a id=\"link-state-bar\" href=\"https://apps.calbar.ca.gov/attorney/LicenseeSearch/QuickSearch\">加州律师协会律师查询</a>：用于核实持牌律师",
    note: "Contains HTML. Keep the <a> tag and its id."
  },
  "about.dojSource": {
    en: "the <a id=\"link-doj-roster\" href=\"https://www.justice.gov/eoir/recognition-accreditation-roster-reports\">DOJ EOIR recognition and accreditation roster</a>, for recognized organizations and accredited representatives",
    "zh-Hans": "<a id=\"link-doj-roster\" href=\"https://www.justice.gov/eoir/recognition-accreditation-roster-reports\">美国司法部移民审查执行办公室（EOIR）认可与认证名单</a>：用于核实获认可的机构和认证代表",
    note: "Contains HTML. Keep the <a> tag and its id."
  },
  "about.reviewedMonth": { en: "Reviewed listings show the month we last checked them.", "zh-Hans": "已审核的条目会显示我们最近一次核实的月份。" },
  "about.notEndorsement": {
    en: "A listing is not an endorsement. We cannot promise that any provider will take your case.",
    "zh-Hans": "收录不代表推荐。我们无法保证任何机构会接受您的案件。"
  },
  "about.adviceHeading": { en: "Not legal advice", "zh-Hans": "不构成法律建议" },
  "about.adviceInfo": { en: "SacCompass gives information only. It is not legal advice.", "zh-Hans": "沙城指南针仅提供信息，不构成法律建议。" },
  "about.adviceTalk": {
    en: "For advice about your case, talk to a licensed attorney or a DOJ-accredited representative.",
    "zh-Hans": "如需针对您案件的建议，请咨询持牌律师或美国司法部认证代表。"
  },
  "about.notarioHeading": { en: "Beware of notario fraud", "zh-Hans": "谨防“notario”（公证人）诈骗" },
  "about.notarioText": {
    en: "In the United States, a \"notario\" or notary public is not a lawyer. A notary or immigration consultant cannot give you legal advice. They cannot represent you in immigration court.",
    "zh-Hans": "在美国，“notario”或公证员（notary public）不是律师。公证员或移民顾问不能为您提供法律建议，也不能在移民法庭上代表您。"
  },
  "about.notarioCaution": {
    en: "Be careful with anyone who promises a fast result or asks for cash only.",
    "zh-Hans": "如果有人向您保证很快就能办好，或者只收现金，请务必小心。"
  },
  "about.notarioMore": {
    en: "Read more from the State Bar of California: <a href=\"https://www.calbar.ca.gov/public/concerns-about-attorney/avoid-legal-services-fraud/avoid-fraud-immigration-consultants\">Avoid fraud by immigration consultants</a>.",
    "zh-Hans": "更多信息请参阅加州律师协会的说明：<a href=\"https://www.calbar.ca.gov/public/concerns-about-attorney/avoid-legal-services-fraud/avoid-fraud-immigration-consultants\">谨防移民顾问诈骗</a>（英文）。",
    note: "Contains HTML. Added （英文） because the linked page is in English."
  },
  "about.privacyHeading": { en: "Privacy", "zh-Hans": "隐私" },
  "about.reportHeading": { en: "Report a problem", "zh-Hans": "报告问题" },
  "about.reportAsk": { en: "Did you find wrong or old information? Please tell us.", "zh-Hans": "发现信息有误或已过时？请告诉我们。" },
  "about.contactComingSoon": { en: "Contact details coming soon.", "zh-Hans": "联系方式即将公布。" },
  "about.contactIntro": { en: "Email us at ", "zh-Hans": "请发送电子邮件至 " },
  "about.privacyText": {
    en: "SacCompass has no accounts, no ads and no trackers. We do not ask about your immigration case. <a href=\"privacy.html\">Read the privacy page</a>.",
    es: "SacCompass no tiene cuentas, anuncios ni rastreadores. No le preguntamos sobre su caso de inmigración. <a href=\"privacy.html\">Lea la página de privacidad</a>.",
    "zh-Hans": "沙城指南针没有账户、没有广告，也没有跟踪工具。我们不会询问您的移民案件。<a href=\"privacy.html\">阅读隐私政策</a>。",
    note: "Contains HTML. Keep the link."
  },
  "about.contactAfter": { en: ". Please include the provider's name and what is wrong.", "zh-Hans": "。请注明服务机构名称以及哪些信息有误。" },
  "about.providersText": {
    en: "Is your office listed? See <a href=\"for-providers.html\">how to correct, update or remove a listing</a>.",
    es: "¿Aparece su oficina? Vea <a href=\"for-providers.html\">cómo corregir, actualizar o quitar un listado</a>.",
    "zh-Hans": "您的机构已被收录？请查看<a href=\"for-providers.html\">如何更正、更新或移除条目</a>。",
    note: "Contains HTML. Keep the link."
  },

  // ---------- Page not found (404) ----------
  "notFound.heading": { en: "We could not find that page", "zh-Hans": "找不到该页面" },
  "notFound.lead": { en: "The page may have moved, or the address may have a typo.", "zh-Hans": "该页面可能已移动，或网址可能有误。" },
  "notFound.try": { en: "Try one of these pages:", "zh-Hans": "您可以试试以下页面：" },
  "notFound.findHelp": {
    en: "<a href=\"directory.html\">Find help</a>: search for immigration legal help near you",
    "zh-Hans": "<a href=\"directory.html\">寻找帮助</a>：搜索您附近的移民法律帮助",
    note: "Contains HTML."
  },
  "notFound.visaBulletin": {
    en: "<a href=\"visa-bulletin.html\">Visa Bulletin</a>: this month's green card dates",
    "zh-Hans": "<a href=\"visa-bulletin.html\">排期公告板</a>：本月绿卡排期",
    note: "Contains HTML."
  },
  "legal.effective": {
    en: "Effective date: December 25, 2026",
    es: "Fecha de vigencia: 25 de diciembre de 2026",
    "zh-Hans": "生效日期：2026年12月25日",
    note: "Shown on the privacy and terms pages. Change the date when the text changes."
  },
  "legal.official": { en: "The English version of this page is the official one.", es: "La versión en inglés de esta página es la oficial.", "zh-Hans": "本页以英文版为准。" },

  // ---------- Privacy, terms, accessibility and provider pages ----------
  "privacyPage.heading": { en: "Privacy", es: "Privacidad", "zh-Hans": "隐私政策" },
  "privacyPage.deviceHeading": { en: "What stays on your device", es: "Lo que se queda en su dispositivo", "zh-Hans": "保存在您设备上的信息" },
  "privacyPage.lead": {
    en: "We do not ask who you are, and we do not ask about your immigration case. SacCompass has no accounts, no ads and no trackers.",
    es: "No le preguntamos quién es ni le preguntamos sobre su caso de inmigración. SacCompass no tiene cuentas, anuncios ni rastreadores.",
    "zh-Hans": "我们不会问您是谁，也不会问您的移民案件。沙城指南针没有账户、没有广告，也没有跟踪工具。"
  },
  "privacyPage.search": {
    en: "<strong>Your last search in the directory.</strong> This makes the “Back to results” link work. Your browser deletes it when you close the tab.",
    es: "<strong>Su última búsqueda en el directorio.</strong> Así funciona el enlace “Volver a los resultados”. Su navegador la borra cuando usted cierra la pestaña.",
    "zh-Hans": "<strong>您在名录中的最近一次搜索。</strong>这样“返回搜索结果”链接才能使用。关闭标签页后，浏览器会将其删除。",
    note: "Contains HTML. Keep the tags."
  },
  "privacyPage.lang": {
    en: "<strong>Your language choice.</strong> If you pick a language, your browser remembers it so the next page opens the same way. It stays until you clear your browser data.",
    es: "<strong>El idioma que eligió.</strong> Si elige un idioma, su navegador lo recuerda para que la siguiente página se abra igual. Se queda hasta que usted borre los datos del navegador.",
    "zh-Hans": "<strong>您选择的语言。</strong>如果您选择了语言，您的浏览器会记住它，以便下一页使用同样的语言。该记录会保留到您清除浏览器数据为止。",
    note: "Contains HTML. Keep the tags."
  },
  "privacyPage.shared": {
    en: "If you share a phone or computer, clear your browser history when you finish.",
    es: "Si comparte el teléfono o la computadora, borre el historial del navegador cuando termine.",
    "zh-Hans": "如果您与他人共用手机或电脑，使用后请清除浏览记录。"
  },
  "privacyPage.date": {
    en: "<strong>Dates you type on the Visa Bulletin page.</strong> The check happens in your browser. The date is not saved or sent to us.",
    es: "<strong>Las fechas que escribe en la página del Boletín de Visas.</strong> La comparación se hace en su navegador. La fecha no se guarda ni se nos envía.",
    "zh-Hans": "<strong>您在排期公告板页面输入的日期。</strong>查询在您的浏览器中完成。该日期不会被保存，也不会发送给我们。",
    note: "Contains HTML. Keep the tags."
  },
  "privacyPage.hostText": {
    en: "SacCompass is hosted by a company called Vercel. Like any web host, it receives your IP address, your browser type, and the address and time of each page you open. A page address can include a filter you picked, such as a service or a county. Words you type in the search box are not part of what is sent.",
    es: "SacCompass está alojado por una empresa llamada Vercel. Como cualquier empresa de alojamiento, recibe su dirección IP, el tipo de navegador, y la dirección y la hora de cada página que abre. La dirección de una página puede incluir un filtro que usted eligió, como un servicio o un condado. Las palabras que escribe en el buscador no se envían.",
    "zh-Hans": "沙城指南针由 Vercel 公司托管。与任何网站托管商一样，它会收到您的 IP 地址、浏览器类型，以及您打开的每个页面的网址和时间。网址中可能包含您选择的筛选条件，例如服务类型或县。您在搜索框中输入的文字不会被发送。"
  },
  "privacyPage.hostHeading": { en: "What our web host receives", es: "Lo que recibe la empresa que aloja el sitio", "zh-Hans": "我们的网站托管商会收到什么" },
  "privacyPage.othersHeading": { en: "Other services", es: "Otros servicios", "zh-Hans": "其他服务" },
  "privacyPage.hostUse": {
    en: "We do not use these records to find out who you are. Vercel explains what it does in its <a href=\"https://vercel.com/legal/privacy-notice\">privacy notice</a>.",
    es: "No usamos estos registros para averiguar quién es usted. Vercel explica lo que hace en su <a href=\"https://vercel.com/legal/privacy-notice\">aviso de privacidad</a>.",
    "zh-Hans": "我们不会利用这些记录来查明您的身份。Vercel 在其<a href=\"https://vercel.com/legal/privacy-notice\">隐私声明</a>中说明了其做法。",
    note: "Contains HTML. Keep the tags."
  },
  "privacyPage.directions": {
    en: "<strong>Get directions</strong> opens Google Maps with the office address. Nothing goes to Google before you tap it.",
    es: "<strong>Cómo llegar</strong> abre Google Maps con la dirección de la oficina. No se envía nada a Google antes de que usted lo toque.",
    "zh-Hans": "<strong>“查看路线”</strong>会在 Google 地图中打开该机构的地址。在您点击之前，不会向 Google 发送任何信息。",
    note: "Contains HTML. Keep the tags."
  },
  "privacyPage.map": {
    en: "<strong>Map images</strong> come from OpenStreetMap. They load only if you open the Map view. OpenStreetMap then receives your IP address and which part of the map you look at. See its <a href=\"https://osmfoundation.org/wiki/Privacy_Policy\">privacy policy</a>.",
    es: "<strong>Las imágenes del mapa</strong> vienen de OpenStreetMap. Solo se cargan si usted abre la vista de mapa. OpenStreetMap recibe entonces su dirección IP y la parte del mapa que mira. Vea su <a href=\"https://osmfoundation.org/wiki/Privacy_Policy\">política de privacidad</a>.",
    "zh-Hans": "<strong>地图图片</strong>来自 OpenStreetMap，只有当您打开地图视图时才会加载。届时 OpenStreetMap 会收到您的 IP 地址以及您查看的地图区域。请参阅其<a href=\"https://osmfoundation.org/wiki/Privacy_Policy\">隐私政策</a>。",
    note: "Contains HTML. Keep the tags."
  },
  "privacyPage.fonts": {
    en: "Our fonts and code come from our own site. We load nothing from advertising or social media companies.",
    es: "Nuestras fuentes y nuestro código vienen de nuestro propio sitio. No cargamos nada de empresas de publicidad ni de redes sociales.",
    "zh-Hans": "我们的字体和代码都来自本网站。我们不会从广告或社交媒体公司加载任何内容。"
  },
  "privacyPage.links": {
    en: "<strong>Links to other websites</strong> take you to sites we do not control. They have their own privacy rules, and some use trackers.",
    es: "<strong>Los enlaces a otros sitios</strong> lo llevan a páginas que no controlamos. Tienen sus propias reglas de privacidad y algunas usan rastreadores.",
    "zh-Hans": "<strong>其他网站的链接</strong>会带您前往我们无法控制的网站。这些网站有各自的隐私规定，有些会使用跟踪工具。",
    note: "Contains HTML. Keep the tags."
  },
  "privacyPage.emailText": {
    en: "We receive your email address and what you write. We use it to answer you and to fix the site. We do not sell it or share it, unless the law requires us to.",
    es: "Recibimos su dirección de correo y lo que escribe. Lo usamos para responderle y corregir el sitio. No lo vendemos ni lo compartimos, salvo que la ley nos obligue.",
    "zh-Hans": "我们会收到您的电子邮件地址和您所写的内容。我们用它来回复您并改进网站。除非法律要求，我们不会出售或分享这些信息。"
  },
  "privacyPage.emailHeading": { en: "If you email us", es: "Si nos escribe un correo", "zh-Hans": "如果您给我们发电子邮件" },
  "privacyPage.emailDelete": {
    en: "To see, correct or delete an email you sent us, write to <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a>.",
    es: "Para ver, corregir o borrar un correo que nos envió, escriba a <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a>.",
    "zh-Hans": "如需查看、更正或删除您发给我们的邮件，请写信至 <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a>。",
    note: "Contains HTML. Keep the tags."
  },
  "privacyPage.emailWarn": {
    en: "<strong>Please do not send details about your immigration case</strong>, such as your status, A-number or documents. We cannot help with cases.",
    es: "<strong>Por favor, no envíe datos de su caso de inmigración</strong>, como su estatus, su número A o sus documentos. No podemos ayudar con casos.",
    "zh-Hans": "<strong>请不要发送您移民案件的详细信息</strong>，例如您的身份、A 号码（外国人登记号）或文件。我们无法协助处理案件。",
    note: "Contains HTML. Keep the tags."
  },
  "privacyPage.dntText": {
    en: "Some browsers can send a “Do Not Track” signal. We do not track anyone across websites, so the site works the same way with or without it. We do not let other companies track you on SacCompass.",
    es: "Algunos navegadores pueden enviar una señal de “No rastrear”. No seguimos a nadie entre sitios web, así que el sitio funciona igual con la señal o sin ella. No permitimos que otras empresas lo rastreen en SacCompass.",
    "zh-Hans": "有些浏览器可以发送“请勿跟踪”信号。我们不会跨网站跟踪任何人，因此无论是否开启该信号，网站的运作方式都相同。我们不允许其他公司在沙城指南针上跟踪您。"
  },
  "privacyPage.dntHeading": { en: "Do Not Track", es: "No rastrear (Do Not Track)", "zh-Hans": "请勿跟踪（Do Not Track）" },
  "privacyPage.changesText": {
    en: "If we change this policy, we will post the new version here with a new date. Questions: <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a>.",
    es: "Si cambiamos esta política, publicaremos aquí la nueva versión con otra fecha. Preguntas: <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a>.",
    "zh-Hans": "如果我们修改本政策，会在此处发布新版本并更新日期。如有疑问，请联系 <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a>。",
    note: "Contains HTML. Keep the tags."
  },
  "privacyPage.changesHeading": { en: "Changes and contact", es: "Cambios y contacto", "zh-Hans": "变更与联系方式" },
  "termsPage.heading": { en: "Terms and disclaimer", es: "Términos y aviso legal", "zh-Hans": "使用条款与免责声明" },
  "termsPage.adviceHeading": { en: "Not legal advice", es: "No es asesoría legal", "zh-Hans": "不构成法律建议" },
  "termsPage.lead": {
    en: "SacCompass helps you find offices to call. It does not give legal advice. By using the site, you agree to the points below.",
    es: "SacCompass le ayuda a encontrar oficinas a las que llamar. No da asesoría legal. Al usar el sitio, usted acepta los puntos siguientes.",
    "zh-Hans": "沙城指南针帮助您找到可以联系的机构，但不提供法律建议。使用本网站即表示您同意以下内容。"
  },
  "termsPage.relationship": {
    en: "Using this site or emailing us does not create an attorney-client relationship. We are not a law firm, and we do not represent anyone.",
    es: "Usar este sitio o escribirnos no crea una relación de abogado y cliente. No somos un bufete de abogados y no representamos a nadie.",
    "zh-Hans": "使用本网站或给我们发送电子邮件，并不会形成律师与客户关系。我们不是律师事务所，也不代理任何人。"
  },
  "termsPage.adviceText": {
    en: "Everything here is general information. It cannot tell you what to do in your case, which form to file, or whether you qualify for something. For that, talk to a licensed attorney or a DOJ-accredited representative.",
    es: "Todo lo que hay aquí es información general. No puede decirle qué hacer en su caso, qué formulario presentar ni si usted califica para algo. Para eso, hable con un abogado con licencia o con un representante acreditado por el Departamento de Justicia.",
    "zh-Hans": "本网站的所有内容均为一般信息，无法告诉您该如何处理自己的案件、应递交哪种表格，或您是否符合某项条件。如有此类问题，请咨询持牌律师或美国司法部认证代表。"
  },
  "termsPage.govText": {
    en: "SacCompass is independent. It is not part of USCIS, the Department of Justice, the State Department, a court or any other agency.",
    es: "SacCompass es independiente. No forma parte de USCIS, del Departamento de Justicia, del Departamento de Estado, de un tribunal ni de ninguna otra agencia.",
    "zh-Hans": "沙城指南针是独立运营的，不隶属于美国移民局（USCIS）、司法部、国务院、法院或任何其他政府机构。"
  },
  "termsPage.govHeading": { en: "Not a government site", es: "No es un sitio del gobierno", "zh-Hans": "不是政府网站" },
  "termsPage.endorse": {
    en: "A listing is not an endorsement or a recommendation. The order does not rank anyone.",
    es: "Un listado no es un respaldo ni una recomendación. El orden no clasifica a nadie.",
    "zh-Hans": "收录某家机构不代表我们认可或推荐它。排列顺序不代表排名。"
  },
  "termsPage.listingsHeading": { en: "About the listings", es: "Sobre los listados", "zh-Hans": "关于名录中的机构" },
  "termsPage.accept": {
    en: "We cannot promise that a provider will take your case, speak your language that day, or be open when you go.",
    es: "No podemos prometer que un proveedor acepte su caso, que ese día haya alguien que hable su idioma ni que esté abierto cuando usted vaya.",
    "zh-Hans": "我们无法保证某家机构会接受您的案件、当天有人能讲您的语言，或在您前往时正在营业。"
  },
  "termsPage.paid": {
    en: "No one pays to be listed, and we are not paid when you contact a provider.",
    es: "Nadie paga por aparecer, y no recibimos dinero cuando usted se comunica con un proveedor.",
    "zh-Hans": "没有机构付费被收录；您联系服务机构时，我们也不会获得任何报酬。"
  },
  "termsPage.accuracyHeading": { en: "Details can be wrong or old", es: "Los datos pueden estar equivocados o ser antiguos", "zh-Hans": "信息可能有误或过时" },
  "termsPage.check": {
    en: "Before you pay or sign anything, check the license of a lawyer with the <a href=\"https://apps.calbar.ca.gov/attorney/LicenseeSearch/QuickSearch\">State Bar of California</a>, or look for the organization on the <a href=\"https://www.justice.gov/eoir/recognition-accreditation-roster-reports\">DOJ roster</a>.",
    es: "Antes de pagar o firmar algo, revise la licencia del abogado en el <a href=\"https://apps.calbar.ca.gov/attorney/LicenseeSearch/QuickSearch\">Colegio de Abogados de California</a> o busque la organización en la <a href=\"https://www.justice.gov/eoir/recognition-accreditation-roster-reports\">lista del Departamento de Justicia</a>.",
    "zh-Hans": "在付款或签署任何文件之前，请在<a href=\"https://apps.calbar.ca.gov/attorney/LicenseeSearch/QuickSearch\">加州律师协会</a>网站查询律师的执照，或在<a href=\"https://www.justice.gov/eoir/recognition-accreditation-roster-reports\">美国司法部名单</a>中查找该机构。",
    note: "Contains HTML. Keep the tags."
  },
  "termsPage.outsideHeading": { en: "Other websites and services", es: "Otros sitios y servicios", "zh-Hans": "其他网站与服务" },
  "termsPage.accuracyText": {
    en: "We check listings by hand and show the date. Phone numbers, prices, hours and rules still change. We offer the site as it is and cannot guarantee that everything is correct, complete or up to date. Always confirm with the provider, and use the official Visa Bulletin for dates.",
    es: "Revisamos los listados a mano y mostramos la fecha. Aun así, los teléfonos, precios, horarios y reglas cambian. Ofrecemos el sitio tal como está y no podemos garantizar que todo sea correcto, completo o actual. Confirme siempre con el proveedor y use el Boletín de Visas oficial para las fechas.",
    "zh-Hans": "我们人工核实各条目并注明日期，但电话、价格、营业时间和规定仍会变动。本网站按现状提供，我们无法保证所有内容正确、完整或最新。请务必向服务机构确认，排期请以官方公告为准。"
  },
  "termsPage.liabilityHeading": { en: "Limits on our responsibility", es: "Límites de nuestra responsabilidad", "zh-Hans": "我们的责任限制" },
  "termsPage.outsideText": {
    en: "We link to websites we do not run. We are not responsible for what they say or do, or for the services a provider gives you.",
    es: "Enlazamos a sitios que no administramos. No somos responsables de lo que dicen o hacen, ni de los servicios que le dé un proveedor.",
    "zh-Hans": "我们会链接到并非由我们运营的网站。对于这些网站的内容或行为，以及服务机构向您提供的服务，我们概不负责。"
  },
  "termsPage.law": { en: "California law applies to these terms.", es: "A estos términos se les aplica la ley de California.", "zh-Hans": "本条款适用加利福尼亚州法律。" },
  "termsPage.liabilityText": {
    en: "As far as the law allows, SacCompass and the people who run it are not liable for losses that come from using this site, from relying on it, or from a provider listed here. Some rights cannot be limited by law, and nothing here takes those rights away.",
    es: "Hasta donde la ley lo permita, SacCompass y las personas que lo administran no son responsables de las pérdidas que resulten de usar este sitio, de confiar en él o de un proveedor que aparezca aquí. Hay derechos que la ley no permite limitar, y nada de esto se los quita.",
    "zh-Hans": "在法律允许的范围内，对于因使用或依赖本网站，或因本网站所列服务机构而造成的损失，沙城指南针及其运营者不承担责任。有些权利依法不得限制，本条款不会剥夺您的这些权利。"
  },
  "termsPage.contactText": {
    en: "If these terms change, we will post the new version here with a new date. Questions: <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a>.",
    es: "Si estos términos cambian, publicaremos aquí la nueva versión con otra fecha. Preguntas: <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a>.",
    "zh-Hans": "如果本条款有变更，我们会在此处发布新版本并更新日期。如有疑问，请联系 <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a>。",
    note: "Contains HTML. Keep the tags."
  },
  "termsPage.contactHeading": { en: "Changes and contact", es: "Cambios y contacto", "zh-Hans": "变更与联系方式" },
  "accessibilityPage.heading": { en: "Accessibility", es: "Accesibilidad", "zh-Hans": "无障碍说明" },
  "accessibilityPage.worksHeading": { en: "What we have done", es: "Lo que hemos hecho", "zh-Hans": "我们已经做到的" },
  "accessibilityPage.lead": {
    en: "We want everyone to be able to use SacCompass. Our goal is to meet WCAG 2.2, level AA, a widely used standard for accessible websites.",
    es: "Queremos que todos puedan usar SacCompass. Nuestra meta es cumplir con las WCAG 2.2, nivel AA, una norma muy usada para sitios web accesibles.",
    "zh-Hans": "我们希望每个人都能使用沙城指南针。我们的目标是达到 WCAG 2.2 AA 级，这是广泛采用的网站无障碍标准。"
  },
  "accessibilityPage.zoom": {
    en: "Pages work at 200% zoom and on narrow phones.",
    es: "Las páginas funcionan con un aumento del 200% y en teléfonos angostos.",
    "zh-Hans": "页面放大到 200% 或在窄屏手机上都能正常使用。"
  },
  "accessibilityPage.keyboard": {
    en: "Every link, button and filter works with a keyboard, and a yellow mark shows where you are.",
    es: "Todos los enlaces, botones y filtros funcionan con el teclado, y una marca amarilla muestra dónde está usted.",
    "zh-Hans": "所有链接、按钮和筛选条件都可以用键盘操作，黄色标记会显示您所在的位置。"
  },
  "accessibilityPage.plain": {
    en: "We use plain words in English, Spanish and Chinese.",
    es: "Usamos palabras sencillas en inglés, español y chino.",
    "zh-Hans": "我们使用通俗易懂的英文、西班牙文和中文。"
  },
  "accessibilityPage.contrast": {
    en: "Text has strong contrast, and we do not use color alone to give information.",
    es: "El texto tiene buen contraste y no usamos solo el color para dar información.",
    "zh-Hans": "文字对比度高，我们不会只用颜色来传达信息。"
  },
  "accessibilityPage.map": {
    en: "The map is hard to use with a screen reader. The list below it has the same providers.",
    es: "El mapa es difícil de usar con un lector de pantalla. La lista de abajo tiene los mismos proveedores.",
    "zh-Hans": "地图较难配合屏幕阅读器使用。下方列表包含相同的机构。"
  },
  "accessibilityPage.problemsHeading": { en: "Known problems", es: "Problemas conocidos", "zh-Hans": "已知问题" },
  "accessibilityPage.english": {
    en: "Provider names, addresses and descriptions are only in English.",
    es: "Los nombres, direcciones y descripciones de los proveedores están solo en inglés.",
    "zh-Hans": "服务机构的名称、地址和说明仅有英文。"
  },
  "accessibilityPage.table": {
    en: "The Visa Bulletin tables are wide. On a phone you need to slide them sideways.",
    es: "Las tablas del Boletín de Visas son anchas. En un teléfono hay que deslizarlas hacia los lados.",
    "zh-Hans": "排期表较宽，在手机上需要左右滑动。"
  },
  "accessibilityPage.outside": {
    en: "Provider websites are not ours, and some may be hard to use. Calling may be easier.",
    es: "Los sitios de los proveedores no son nuestros y algunos pueden ser difíciles de usar. Llamar puede ser más fácil.",
    "zh-Hans": "服务机构的网站并非由我们运营，有些可能不易使用。打电话可能更方便。"
  },
  "accessibilityPage.tested": {
    en: "We tested the site ourselves with a keyboard and automated tools. People who use screen readers every day have not tested it yet.",
    es: "Probamos el sitio nosotros mismos con teclado y herramientas automáticas. Todavía no lo han probado personas que usan lectores de pantalla a diario.",
    "zh-Hans": "我们用键盘和自动化工具自行测试了网站，但尚未请日常使用屏幕阅读器的人士测试。"
  },
  "accessibilityPage.reportText": {
    en: "Email <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a>. Tell us the page, what you tried to do, and the device or tool you use. If you need something from this site in another format, ask us.",
    es: "Escriba a <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a>. Díganos qué página era, qué intentaba hacer y qué dispositivo o herramienta usa. Si necesita algo de este sitio en otro formato, pídanoslo.",
    "zh-Hans": "请发送电子邮件至 <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a>，告诉我们是哪个页面、您想做什么，以及您使用的设备或工具。如果您需要以其他格式获取本网站的内容，请告诉我们。",
    note: "Contains HTML. Keep the tags."
  },
  "accessibilityPage.reportHeading": { en: "Tell us about a problem", es: "Avísenos de un problema", "zh-Hans": "告诉我们您遇到的问题" },
  "providersPage.heading": { en: "For providers", es: "Para proveedores", "zh-Hans": "致服务机构" },
  "providersPage.changeHeading": { en: "Correct or update a listing", es: "Corregir o actualizar un listado", "zh-Hans": "更正或更新条目" },
  "providersPage.lead": {
    en: "Is your office listed here, or should it be? Listings are free, and you can ask us to change or remove yours at any time.",
    es: "¿Su oficina aparece aquí o debería aparecer? Los listados son gratis y puede pedirnos que cambiemos o quitemos el suyo en cualquier momento.",
    "zh-Hans": "您的机构已被收录，或者应该被收录？收录完全免费，您可以随时要求我们修改或移除条目。"
  },
  "providersPage.removeHeading": { en: "Remove a listing", es: "Quitar un listado", "zh-Hans": "移除条目" },
  "providersPage.changeText": {
    en: "Email <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a> with the name of your office, what is wrong, and a link to a page on your website that shows the right details. Every listing page also has a “Report a correction” link.",
    es: "Escriba a <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a> con el nombre de su oficina, lo que está mal y un enlace a una página de su sitio que muestre los datos correctos. Cada página de listado tiene también un enlace para “Avisar de un error”.",
    "zh-Hans": "请发送电子邮件至 <a href=\"mailto:cli@immimap.org\">cli@immimap.org</a>，写明机构名称、哪些信息有误，并附上贵机构网站上显示正确信息的页面链接。每个条目页面也有“报告信息错误”链接。",
    note: "Contains HTML. Keep the tags."
  },
  "providersPage.addHeading": { en: "Ask to be added", es: "Pedir que lo agreguemos", "zh-Hans": "申请收录" },
  "providersPage.removeText": {
    en: "Email us from an address at your organization and ask us to remove it. You do not need to give a reason.",
    es: "Escríbanos desde un correo de su organización y pida que lo quitemos. No tiene que dar una razón.",
    "zh-Hans": "请用贵机构的电子邮箱写信给我们，要求移除条目。您无需说明原因。"
  },
  "providersPage.addAttorney": {
    en: "Law offices that clearly practice immigration law, with an active State Bar license.",
    es: "Bufetes que claramente practican derecho migratorio, con licencia activa del Colegio de Abogados.",
    "zh-Hans": "明确从事移民法业务、律师执照有效的律师事务所。"
  },
  "providersPage.addText": {
    en: "We list offices that help people in Sacramento, Placer, Yolo, El Dorado, Sutter, Yuba or Nevada County, in one of these groups:",
    es: "Incluimos oficinas que ayudan a personas en los condados de Sacramento, Placer, Yolo, El Dorado, Sutter, Yuba o Nevada, en uno de estos grupos:",
    "zh-Hans": "我们收录在 Sacramento、Placer、Yolo、El Dorado、Sutter、Yuba 或 Nevada County 提供帮助的机构，须属于以下类别之一："
  },
  "providersPage.addCommunity": {
    en: "Nonprofits and public agencies that offer services such as English classes, health care, food, housing or job help. We mark them as community help, not legal help.",
    es: "Organizaciones sin fines de lucro y agencias públicas con servicios como clases de inglés, salud, comida, vivienda o empleo. Las marcamos como ayuda comunitaria, no como ayuda legal.",
    "zh-Hans": "提供英语课程、医疗、食物、住房或就业帮助等服务的非营利组织和公共机构。我们会将其标为社区服务，而非法律帮助。"
  },
  "providersPage.addDoj": {
    en: "Organizations on the Department of Justice recognition roster.",
    es: "Organizaciones que están en la lista de reconocimiento del Departamento de Justicia.",
    "zh-Hans": "列入美国司法部认可名单的机构。"
  },
  "providersPage.howHeading": { en: "How we choose what to show", es: "Cómo decidimos qué mostrar", "zh-Hans": "我们如何决定显示哪些内容" },
  "providersPage.addNotario": {
    en: "We do not list notarios or immigration consultants.",
    es: "No incluimos a notarios ni a consultores de inmigración.",
    "zh-Hans": "我们不收录 notario（公证人）或移民顾问。"
  },
  "providersPage.howReply": {
    en: "A person reads every message. This is a small project, so an answer can take some days.",
    es: "Una persona lee cada mensaje. Este es un proyecto pequeño, así que la respuesta puede tardar unos días.",
    "zh-Hans": "每封邮件都由真人阅读。这是一个小型项目，回复可能需要几天时间。"
  },
  "providersPage.howText": {
    en: "We use facts from your own website and official rosters. If a fact is not stated there, we leave it out and tell people to ask. No one can pay for a listing or a better position.",
    es: "Usamos datos de su propio sitio y de listas oficiales. Si un dato no aparece ahí, lo dejamos en blanco y pedimos a la gente que pregunte. Nadie puede pagar por un listado ni por una mejor posición.",
    "zh-Hans": "我们采用贵机构网站和官方名单上的信息。如果某项信息没有写明，我们会留空并请读者直接询问。任何人都不能付费获得收录或更靠前的位置。"
  },
};

(function () {
  const SUPPORTED = ["en", "zh-Hans"];
  const STORAGE_KEY = "sacLanguage";

  // Pure: decide the language from a query string and a storage object (either may be missing).
  function detectLanguage(search, storage) {
    const fromUrl = new URLSearchParams(search || "").get("hl");
    if (SUPPORTED.includes(fromUrl)) {
      return fromUrl;
    }
    try {
      const saved = storage ? storage.getItem(STORAGE_KEY) : null;
      if (SUPPORTED.includes(saved)) {
        return saved;
      }
    } catch (error) {
      // Storage can be blocked (private browsing, strict settings). Fall through to English.
    }
    return "en";
  }

  function browserStorage() {
    try {
      return window.localStorage;
    } catch (error) {
      return null;
    }
  }

  const search = typeof window !== "undefined" && window.location ? window.location.search : "";
  const lang = detectLanguage(search, browserStorage());

  // Remember an explicit choice from the URL, so later pages open in the same language.
  if (SUPPORTED.includes(new URLSearchParams(search).get("hl"))) {
    try {
      browserStorage().setItem(STORAGE_KEY, lang);
    } catch (error) {
      // Not saved; links still carry ?hl= so the reader stays in the same language.
    }
  }

  // Fill "{name}" placeholders in a string.
  function fill(template, values) {
    return String(template).replace(/\{(\w+)\}/g, function (match, key) {
      return values && Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match;
    });
  }

  // The string for a key in the current language (or the language given).
  // Missing Chinese falls back to English; an unknown key returns the key itself so it is easy to spot.
  function t(key, values, language) {
    const entry = SAC_STRINGS[key];
    if (!entry) {
      console.warn("SacCompass: no text for key \"" + key + "\".");
      return key;
    }
    const text = entry[language || lang] || entry.en;
    return values ? fill(text, values) : text;
  }

  function has(key) {
    return Object.prototype.hasOwnProperty.call(SAC_STRINGS, key);
  }

  // All strings under a prefix as a plain object: group("cost") gives { free: "Free", ... }.
  // Keeps the dictionary order, which the filters use for their order.
  function group(prefix) {
    const result = {};
    Object.keys(SAC_STRINGS).forEach(function (key) {
      if (key.indexOf(prefix + ".") === 0) {
        result[key.slice(prefix.length + 1)] = t(key);
      }
    });
    return result;
  }

  // A language name from providers.json in the reader's language; unknown names stay as they are.
  function languageName(name, language) {
    return has("language." + name) ? t("language." + name, null, language) : name;
  }

  // Dates. Chinese is written by hand so it is always "2026年12月" and "2026年3月3日".
  function monthYear(year, month, language) {
    if ((language || lang) === "zh-Hans") {
      return year + "年" + month + "月";
    }
    return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" })
      .format(new Date(Date.UTC(year, month - 1, 1)));
  }

  function fullDate(year, month, day, language) {
    if ((language || lang) === "zh-Hans") {
      return year + "年" + month + "月" + day + "日";
    }
    return new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" })
      .format(new Date(Date.UTC(year, month - 1, day)));
  }

  // Add ?hl= to an internal link so a Chinese reader stays in Chinese.
  // English links are left alone. Outside links, mailto: and "#..." links are never changed.
  function addLanguageParam(href, language) {
    const target = language || lang;
    if (target === "en" || typeof href !== "string" || href === "" ||
        href.charAt(0) === "#" || /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) {
      return href;
    }
    const hashIndex = href.indexOf("#");
    const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
    const withoutHash = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
    const queryIndex = withoutHash.indexOf("?");
    const path = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;
    const params = new URLSearchParams(queryIndex >= 0 ? withoutHash.slice(queryIndex + 1) : "");
    params.set("hl", target);
    // Keep spaces as %20, like the directory's own links.
    return path + "?" + params.toString().replace(/\+/g, "%20") + hash;
  }

  function href(url) {
    return addLanguageParam(url, lang);
  }

  // Add ?hl= to every internal link under root. The header's language links are skipped.
  function localizeLinks(root) {
    if (lang === "en") {
      return;
    }
    (root || document).querySelectorAll("a[href]:not([hreflang])").forEach(function (link) {
      link.setAttribute("href", href(link.getAttribute("href")));
    });
    // A search form (like the home page search) keeps the language with a hidden field.
    (root || document).querySelectorAll("form[action]").forEach(function (form) {
      if (!form.querySelector('input[name="hl"]')) {
        const field = document.createElement("input");
        field.type = "hidden";
        field.name = "hl";
        field.value = lang;
        form.appendChild(field);
      }
    });
  }

  // Replace the text of static elements marked with data-i18n, data-i18n-html and data-i18n-attr.
  function fillPage(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach(function (element) {
      element.textContent = t(element.getAttribute("data-i18n"));
    });
    scope.querySelectorAll("[data-i18n-html]").forEach(function (element) {
      element.innerHTML = t(element.getAttribute("data-i18n-html"));
    });
    scope.querySelectorAll("[data-i18n-attr]").forEach(function (element) {
      element.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        const parts = pair.split(":");
        if (parts.length === 2) {
          element.setAttribute(parts[0].trim(), t(parts[1].trim()));
        }
      });
    });
  }

  window.SacI18n = Object.freeze({
    lang: lang,
    SUPPORTED: SUPPORTED,
    STRINGS: SAC_STRINGS,
    detectLanguage: detectLanguage,
    t: t,
    has: has,
    fill: fill,
    group: group,
    languageName: languageName,
    monthYear: monthYear,
    fullDate: fullDate,
    addLanguageParam: addLanguageParam,
    href: href,
    localizeLinks: localizeLinks,
    fillPage: fillPage
  });

  // Short global names used by the other scripts.
  window.t = t;
  window.fillText = fill;

  // The HTML already holds English, so the page is only rewritten for other languages.
  if (typeof document !== "undefined" && lang !== "en") {
    document.documentElement.lang = lang;
    fillPage(document);
    localizeLinks(document);
  }
})();
