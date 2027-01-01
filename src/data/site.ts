export const SITE = 'https://www.bgxukun.com';
export const EMAIL = 'kun@fsbige.com';
export const WHATSAPP_DISPLAY = '+86 189 2856 2556';
export const WHATSAPP_LINK = 'https://wa.me/8618928562556';
export const USCC = '91440606MA4UKCYD6A';
export const BV_LINE = 'Bureau Veritas Audited Supplier — Audit Report No. MIC-ASR2611191 (Re-Audit, Oct 2026)';
export const SOCIALS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/bg-office-furniture' },
  { name: 'Facebook', url: 'https://www.facebook.com/BGofficefurniture' },
  { name: 'YouTube', url: 'https://www.youtube.com/@bgofficefurniture3128' },
  { name: 'Blogger', url: 'https://kunxubg.blogspot.com' },
  { name: 'WordPress', url: 'https://kunxubg.wordpress.com' },
  { name: 'Quora', url: 'https://www.quora.com/profile/Kun-Xu-83' },
];
// Person entity: Kun Xu's own profiles + founder blog channels (verified owned).
export const PERSON_SAME_AS = [
  'https://kunxubg.blogspot.com',
  'https://kunxubg.wordpress.com',
  'https://www.quora.com/profile/Kun-Xu-83',
  'https://www.linkedin.com/company/bg-office-furniture',
];
// Organization entity: company sites + company social accounts.
export const SAME_AS = [
  'https://fsbige.com',
  'https://www.linkedin.com/company/bg-office-furniture',
  'https://www.facebook.com/BGofficefurniture',
  'https://www.youtube.com/@bgofficefurniture3128',
];

export type Lang = 'en' | 'zh' | 'ru';
export const prefix = (lang: Lang) => (lang === 'en' ? '' : '/' + lang);

export const products = [
  {
    img: '/images/executive-BG-2589L.webp', w: 1400, h: 765, model: 'BG-2589L',
    en: { tag: 'Executive Desk · BG-2589L', title: 'Executive desk set', text: 'Flagship executive desk set from the 2026 Modern Style series, shown in warm wood-grain panel finish as pictured. Built for dealer container programmes and whole-office projects.', alt: 'BG-2589L executive desk set, 2026 catalogue render' },
    zh: { tag: '老板桌 · BG-2589L', title: '老板桌套装', text: '2026 Modern Style 系列旗舰大班台套装，暖木纹板式饰面如图所示，面向经销整柜与整办公室项目。', alt: 'BG-2589L 老板桌套装，2026 目录渲染图' },
    specs: ['E0 board', 'KD packing', 'Mixed container'],
    specsZh: ['E0 板材', 'KD 拆装包装', '支持混柜'],
    ru: { tag: 'Кабинет руководителя · BG-2589L', title: 'Комплект кабинета руководителя', text: 'Флагманский комплект кабинета руководителя серии 2026 Modern Style, тёплая древесная отделка плиты, как на изображении. Создан для дилерских контейнерных программ и проектов целых офисов.', alt: 'Комплект кабинета руководителя BG-2589L, рендер каталога 2026 года' },
    specsRu: ['Плита E0', 'Разборная упаковка KD', 'Смешанный контейнер'],
  },
  {
    img: '/images/manager-BG-2589-1.webp', w: 1033, h: 720, model: 'BG-2589-1',
    en: { tag: 'Manager Desk · BG-2589-1', title: 'Manager desk', text: 'Manager desk in the same design family as the executive range, panel construction as pictured, so mid-level offices match without a second selection round.', alt: 'BG-2589-1 manager desk, 2026 catalogue render' },
    zh: { tag: '经理桌 · BG-2589-1', title: '经理桌', text: '与老板桌同族设计语言，板式结构如图所示，中层办公室成套搭配不用二次选型。', alt: 'BG-2589-1 经理桌，2026 目录渲染图' },
    specs: ['E0 board', 'KD packing', 'OEM / ODM'],
    specsZh: ['E0 板材', 'KD 拆装包装', 'OEM / ODM'],
    ru: { tag: 'Стол менеджера · BG-2589-1', title: 'Стол менеджера', text: 'Стол менеджера того же дизайнерского семейства, что и линейка руководителей, корпусная конструкция, как на изображении, чтобы офисы среднего уровня совпадали без второго раунда выбора.', alt: 'Стол менеджера BG-2589-1, рендер каталога 2026 года' },
    specsRu: ['Плита E0', 'Разборная упаковка KD', 'OEM / ODM'],
  },
  {
    img: '/images/workstation-BG-2572.webp', w: 837, h: 401, model: 'BG-2572',
    en: { tag: 'Workstation · BG-2572', title: 'Two-person workstation', text: 'Two-person workstation with desktop screens, quoted per cluster or per seat with a locked bill of materials — easy to mix into one container.', alt: 'BG-2572 two-person workstation, 2026 catalogue render' },
    zh: { tag: '员工工位 · BG-2572', title: '双人工位', text: '双人工位加桌面屏风，按组或按席锁定 BOM 报价，混柜好拼。', alt: 'BG-2572 双人工位，2026 目录渲染图' },
    specs: ['Per seat / cluster BOM', 'E0 board', 'Mixed container'],
    specsZh: ['按席/按组 BOM', 'E0 板材', '支持混柜'],
    ru: { tag: 'Рабочее место · BG-2572', title: 'Рабочее место на двоих', text: 'Рабочее место на двоих с настольными экранами, цена за кластер или за место с зафиксированной спецификацией BOM — легко смешивается в один контейнер.', alt: 'Рабочее место на двоих BG-2572, рендер каталога 2026 года' },
    specsRu: ['BOM за место / кластер', 'Плита E0', 'Смешанный контейнер'],
  },
  {
    img: '/images/meeting-BG-2587.webp', w: 729, h: 339, model: 'BG-2587 series',
    en: { tag: 'Meeting Table · BG-2587 series', title: 'Meeting table', text: 'Meeting table from the BG-2587 series, matched with the bookcase set below in one finish family. Cable management and size are confirmed in writing per project.', alt: 'BG-2587 series meeting table, 2026 catalogue render' },
    zh: { tag: '会议桌 · BG-2587 系列', title: '会议桌', text: 'BG-2587 系列会议桌，与下方书柜套装同饰面成套；线缆管理与尺寸按项目书面确认。', alt: 'BG-2587 系列会议桌，2026 目录渲染图' },
    specs: ['Cable management options', 'E0 board', 'Project sizes in writing'],
    specsZh: ['线缆管理可选', 'E0 板材', '项目尺寸书面确认'],
    ru: { tag: 'Стол для переговоров · серия BG-2587', title: 'Стол для переговоров', text: 'Стол для переговоров серии BG-2587, сочетается с комплектом книжных шкафов ниже в одном семействе отделки. Кабель-менеджмент и размер подтверждаются письменно по проекту.', alt: 'Стол для переговоров серии BG-2587, рендер каталога 2026 года' },
    specsRu: ['Варианты кабель-менеджмента', 'Плита E0', 'Размеры проекта письменно'],
  },
  {
    img: '/images/bookcase-BG-2587.webp', w: 1400, h: 924, model: 'BG-2587 series set',
    en: { tag: 'Bookcase Set · BG-2587 series', title: 'Meeting table & bookcase set', text: 'The BG-2587 series shown as a combined set — desk, side table and bookcase in one finish — so a whole executive office is furnished from a single series.', alt: 'BG-2587 series executive desk and bookcase set, 2026 catalogue render' },
    zh: { tag: '书柜套装 · BG-2587 系列', title: '会议桌与书柜组合套装', text: 'BG-2587 系列组合展示——桌、茶几与书柜同饰面成套，一个系列配齐整间高管办公室。', alt: 'BG-2587 系列老板桌与书柜组合套装，2026 目录渲染图' },
    specs: ['One finish family', 'E0 board', 'KD packing'],
    specsZh: ['同饰面成套', 'E0 板材', 'KD 拆装包装'],
    ru: { tag: 'Комплект книжных шкафов · серия BG-2587', title: 'Комплект стола для переговоров и книжных шкафов', text: 'Серия BG-2587 показана как комбинированный комплект — стол, приставной столик и книжный шкаф в одной отделке, — чтобы целый кабинет руководителя обставлялся из одной серии.', alt: 'Комплект кабинета руководителя и книжных шкафов серии BG-2587, рендер каталога 2026 года' },
    specsRu: ['Одно семейство отделки', 'Плита E0', 'Разборная упаковка KD'],
  },
  {
    img: '/images/partition-BG-2516.webp', w: 606, h: 304, model: 'BG-2516',
    en: { tag: 'Partition Workstation · BG-2516', title: 'Screen workstation', text: 'Workstation with desk screens balancing focus and openness in open-plan offices, quoted with a clear included / not-included list.', alt: 'BG-2516 screen workstation, 2026 catalogue render' },
    zh: { tag: '屏风工位 · BG-2516', title: '桌面屏风工位', text: '屏风隔断工位，平衡开放办公的专注与通透，报价附包含与不包含清单。', alt: 'BG-2516 桌面屏风工位，2026 目录渲染图' },
    specs: ['Screen options', 'E0 board', 'Mixed container'],
    specsZh: ['屏风可选', 'E0 板材', '支持混柜'],
    ru: { tag: 'Рабочее место с перегородкой · BG-2516', title: 'Рабочее место с экраном', text: 'Рабочее место с настольными экранами, балансирующее сосредоточенность и открытость в офисах открытой планировки, с чётким списком включённого и не включённого.', alt: 'Рабочее место с экраном BG-2516, рендер каталога 2026 года' },
    specsRu: ['Варианты экранов', 'Плита E0', 'Смешанный контейнер'],
  },
];

export const faqsEn = [
  { q: 'Who is Kun Xu?', a: 'Kun Xu is the founder and general manager of BG Office Furniture in Foshan, China. He worked on the front line of office furniture QC and merchandising from 2009 to 2017, registered Foshan BG Office Furniture Co., Ltd. in December 2015, and moved to full independent operation at the end of 2017.' },
  { q: 'What does BG Office Furniture manufacture?', a: 'BG Office Furniture manufactures panel office furniture in Foshan: executive desks, manager desks, workstations, meeting tables, reception desks, filing cabinets, bookcases and partitions, with OEM/ODM and mixed-container support. The current line is the 2026 Modern Style series, for example executive desk BG-2589L and workstation BG-2572.' },
  { q: 'How can a buyer verify BG Office Furniture?', a: 'Check one consistent claim set: founded in 2015, 12,000 m² total (10,000 m² factory + 2,000 m² showroom), exports to 50 countries, 300 containers shipped per year, E0 boards, 5-year warranty, and Bureau Veritas Audited Supplier — Audit Report No. MIC-ASR2611191 (Re-Audit, Oct 2026). The legal entity is Foshan BG Office Furniture Co., Ltd., USCC 91440606MA4UKCYD6A. See the verification page on this site.' },
  { q: 'What does the Bureau Veritas report actually cover?', a: 'MIC-ASR2611191 is a Bureau Veritas supplier on-site audit report (re-audit, October 2026) covering the factory as a supplier. It is not a BV product certification for any single item, and we never describe it that way.' },
  { q: 'Is BG ISO certified?', a: 'Our manufacturing company Foshan BJ office furniture Co., Ltd. is certified to ISO 9001:2015 (JWRZ-Q068R000), ISO 14001:2015 (JWRZ-E069R000) and ISO 45001:2018 (JWRZ-S070R000), issued 25 Dec 2026 and valid until 24 Dec 2029 by Jiawei Certification (Jiangsu) Co., Ltd. BG panel office furniture is manufactured by Foshan BJ under this certified management system. Certificate numbers, scope and validity can be checked at www.jiaweirz.com.' },
  { q: 'What is new in the 2026 series?', a: 'The 2026 Modern Style series runs one design family across executive desks, manager desks, workstations, meeting tables and bookcases — one catalogue series — so a dealer can furnish a whole office from one visual language and mix models in one container.' },
  { q: 'What is included in a set quotation?', a: 'Exactly the items named in the bill of materials (BOM). Every BG set quotation lists included and not-included items per model — unit (piece, seat or set), screens, finish, hardware and packing — because a catalogue scene shows a finished office while a container ships named parts. See the journal entry on set quotations.' },
  { q: 'Can I mix executive desks, workstations and cabinets in one 40HQ container?', a: 'Yes. Mixed containers are core business at BG Office Furniture: executive desks, workstations, meeting tables and cabinets in one 40HQ, planned by model, bill of materials and packed volume, with the loading plan confirmed in writing per order. See the journal entry on mixed containers.' },
  { q: 'How do I get a quote?', a: 'Email kun@fsbige.com or message WhatsApp +86 189 2856 2556 with four things: product or model, quantity, destination port and target date. Price, MOQ and lead time are confirmed in writing per order after the configuration is locked.' },
  { q: 'How do I build a BOQ for a whole-office project?', a: 'Room by room: for each room list the model, counting unit (piece, seat or set), finish, quantity, and what is included and not included, with anything outside the panel furniture line on a separate marked list. Lock the BOQ version before pricing, because price, MOQ and lead time depend on model, quantity and destination. See the journal entry on project BOQs.' },
  { q: 'What is the difference between E0 and E1 boards?', a: 'E0 and E1 are formaldehyde-emission grades for wood-based boards: E0 is the stricter, lower-emission grade, E1 the looser one. BG panel office furniture uses E0 boards. Whichever grade a factory offers, get it written per model in the quotation and ask for the board test report naming the board type and standard. See the journal entry on E0 and E1 boards.' },
  { q: 'How should a meeting table handle cables and power?', a: 'By the cable route: desktop grommets when the room has floor boxes (BG-2593MT and BG-2593MT24 carry two), a fitted power box only with plug standard and voltage confirmed in writing per order, and an under-top tray as a named BOM line. Send room size and seat count with the enquiry. See the journal entry on meeting table cable management.' },
  { q: 'What should a Central Asia dealer confirm before ordering?', a: 'Four documents in writing: a Russian-language BOM per model, a packing list matching carton marks carton by carton, assembly drawings, and every electrical fitting with plug standard and voltage for the destination. Model codes stay identical across languages. See the journal entry on the Central Asia dealer checklist.' },
  { q: 'How much space does each workstation need?', a: 'Desk footprint plus chair zone plus a share of the aisle. Draw one cluster to scale with its screens and storage, repeat it with chair zones and circulation, and the seat count that survives the drawing is the real one. Send room dimensions, door and window positions and target seat count with the enquiry. See the journal entry on workstation space.' },
  { q: 'Does BG support OEM/ODM and mixed containers?', a: 'Yes. OEM/ODM and mixed-container orders across desks, workstations, meeting tables and cabinets are core business; each set is quoted with a bill of materials stating what is included and what is not.' },
];

export const faqsZh = [
  { q: '徐坤是谁？', a: '徐坤是佛山 BG Office Furniture（毕戈办公家具）创始人兼总经理。2009–2017 年在办公家具一线做质检与跟单，2015 年 12 月注册佛山市毕戈家具有限公司，2017 年底全面独立创业运营。' },
  { q: 'BG 制造什么产品？', a: 'BG 在佛山制造板式办公家具：老板桌、经理桌、员工工位、会议桌、前台、文件柜、书柜与隔断，支持 OEM/ODM 与混柜。当前主线是 2026 Modern Style 系列，如老板桌 BG-2589L、工位 BG-2572。' },
  { q: '买家如何核验 BG？', a: '认准一套一致口径：2015 年成立、总面积 12,000㎡（工厂 10,000㎡ + 展厅 2,000㎡）、出口 50 国、年出货 300 柜、E0 板材、5 年保修，Bureau Veritas 验厂报告 MIC-ASR2611191（2026 年 10 月复审）。法定主体佛山市毕戈家具有限公司，统一社会信用代码 91440606MA4UKCYD6A。详见本站核验页。' },
  { q: 'BV 报告到底覆盖什么？', a: 'MIC-ASR2611191 是 Bureau Veritas 供应商现场审核报告（2026 年 10 月复审），审核对象是工厂作为供应商的整体情况，不是任何单品的 BV 产品认证，我们从不这样表述。' },
  { q: 'BG 有 ISO 认证吗？', a: '我们的制造公司 Foshan BJ office furniture Co., Ltd. 已通过 ISO 9001:2015（JWRZ-Q068R000）、ISO 14001:2015（JWRZ-E069R000）、ISO 45001:2018（JWRZ-S070R000），佳维认证（江苏）有限公司 2026-12-25 发证，有效至 2029-12-24。BG 板式办公家具由制造公司 Foshan BJ 在该认证管理体系下制造。证书号、范围与有效期可在 www.jiaweirz.com 核验。' },
  { q: '2026 系列有什么新意？', a: '2026 Modern Style 系列以一套设计语言贯穿老板桌、经理桌、工位、会议桌与书柜，全系列成套，经销商一个系列配齐整间办公室，型号可混柜。' },
  { q: '套装报价包含什么？', a: '只包含物料清单（BOM）写明的项目。BG 每套报价逐型号列清包含与不包含——计价单位（件/席/套）、屏风、饰面、五金与包装——因为目录场景图展示完整办公室，集装箱装的是逐件点名的零件。详见日记《板式办公家具套装报价，到底包含什么？》。' },
  { q: '老板桌、工位和文件柜能混装一个 40HQ 吗？', a: '可以。混柜是 BG Office Furniture 的核心业务：老板桌、工位、会议桌与柜类装进一个 40HQ，按型号、BOM 与包装体积规划，装柜计划逐单书面确认。详见日记《老板桌、工位和文件柜，能混装一个 40HQ 集装箱吗？》。' },
  { q: '如何询价？', a: '发邮件 kun@fsbige.com 或 WhatsApp +86 189 2856 2556，带四要素：产品/型号、数量、目的港、目标日期。价格、MOQ 与交期在配置锁定后逐单书面确认。' },
  { q: '整办公室工程的 BOQ 怎么列？', a: '按房间逐间列：每间写清型号、计价单位（件/席/套）、饰面、数量与包含/不包含，板式家具主线之外的东西单列标明边界。先锁 BOQ 版本再谈价格，因为价格、MOQ 与交期取决于型号、数量与目的地。详见日记《整办公室家具工程的 BOQ 清单，该怎么列？》。' },
  { q: 'E0 板和 E1 板有什么区别？', a: 'E0 与 E1 是人造板甲醛释放量等级：E0 更严、释放量更低，E1 相对宽松。BG 板式办公家具使用 E0 板材。无论工厂报哪个等级，都要逐型号写进报价单，并索要写明板材类型与检测标准的检测报告。详见日记《办公家具的 E0 板和 E1 板，到底差在哪？》。' },
  { q: '会议桌的线缆和电源怎么处理？', a: '按线缆路线定：房间有地面插座用桌面线孔（BG-2593MT 与 BG-2593MT24 为双线孔），嵌入式电源盒必须逐单书面确认插头制式与电压，桌下线槽作为 BOM 明列行。询盘带房间尺寸与座位数。详见日记《会议桌的线缆和电源，该怎么处理？》。' },
  { q: '中亚经销商下单前该确认什么？', a: '四份文件书面定死：逐型号俄语 BOM、与箱唛逐箱对应的装箱单、安装图，以及每件电气配件按目的地写明的插头制式与电压。型号代码跨语言保持一致。详见日记《中亚经销商从佛山订办公家具，下单前该书面确认什么？》。' },
  { q: '每个工位需要多少空间？', a: '桌面占地加椅子活动区，再加一份通道。把一组工位连屏风与储物按比例画出来，带着椅子区与通道重复排，能在图上活下来的席位数才是真的。询盘附房间尺寸、门窗位置与目标席位数。详见日记《办公室布局里，每个工位到底需要多少空间？》。' },
  { q: '支持 OEM/ODM 与混柜吗？', a: '支持。桌类、工位、会议桌与柜类的 OEM/ODM 和混柜是核心业务；每套报价附 BOM，写清包含与不包含。' },
];

export const faqsRu = [
  { q: 'Кто такой Kun Xu?', a: 'Kun Xu — основатель и генеральный директор BG Office Furniture в Фошане, Китай. Он работал на передовой контроля качества и мерчандайзинга офисной мебели с 2009 по 2017 год, зарегистрировал Foshan BG Office Furniture Co., Ltd. в декабре 2015 года и перешёл к полностью независимой работе в конце 2017 года.' },
  { q: 'Что производит BG Office Furniture?', a: 'BG Office Furniture производит корпусную офисную мебель из плит в Фошане: кабинеты руководителей, столы менеджеров, рабочие места, столы для переговоров, стойки ресепшн, шкафы для документов, книжные шкафы и перегородки, с поддержкой OEM/ODM и смешанных контейнеров. Текущая линейка — серия 2026 Modern Style, например кабинет руководителя BG-2589L и рабочее место BG-2572.' },
  { q: 'Как покупатель может проверить BG Office Furniture?', a: 'Проверьте один последовательный набор фактов: основана в 2015 году, 12 000 м² в общей сложности (фабрика 10 000 м² + шоурум 2 000 м²), экспорт в 50 стран, 300 контейнеров в год, плиты E0, гарантия 5 лет и Bureau Veritas Audited Supplier — отчёт об аудите № MIC-ASR2611191 (повторный аудит, октябрь 2026 года). Юридическое лицо — Foshan BG Office Furniture Co., Ltd., USCC 91440606MA4UKCYD6A. См. страницу проверки на этом сайте.' },
  { q: 'Что на самом деле охватывает отчёт Bureau Veritas?', a: 'MIC-ASR2611191 — отчёт Bureau Veritas о выездном аудите поставщика (повторный аудит, октябрь 2026 года), охватывающий фабрику как поставщика. Это не сертификация продукции BV для какого-либо отдельного изделия, и мы никогда так это не описываем.' },
  { q: 'Есть ли у BG сертификация ISO?', a: 'Наша производственная компания Foshan BJ office furniture Co., Ltd. сертифицирована по ISO 9001:2015 (JWRZ-Q068R000), ISO 14001:2015 (JWRZ-E069R000) и ISO 45001:2018 (JWRZ-S070R000), выданы 25 декабря 2026 года, действительны до 24 декабря 2029 года, орган — Jiawei Certification (Jiangsu) Co., Ltd. Корпусная офисная мебель BG производится компанией Foshan BJ в рамках этой сертифицированной системы менеджмента. Номера, область и срок проверяются на www.jiaweirz.com.' },
  { q: 'Что нового в серии 2026 года?', a: 'Серия 2026 Modern Style ведёт одно дизайнерское семейство через кабинеты руководителей, столы менеджеров, рабочие места, столы для переговоров и книжные шкафы — одна каталожная серия, — чтобы дилер мог обставить целый офис на одном визуальном языке и смешивать модели в одном контейнере.' },
  { q: 'Что включено в коммерческое предложение на комплект?', a: 'Именно те позиции, которые названы в спецификации BOM. Каждое предложение BG на комплект перечисляет включённые и не включённые позиции по моделям — единицу (штука, место или комплект), экраны, отделку, фурнитуру и упаковку, — потому что сцена в каталоге показывает готовый офис, а контейнер везёт названные детали. См. запись в дневнике о предложениях на комплекты.' },
  { q: 'Можно ли смешать кабинеты руководителей, рабочие места и шкафы в одном контейнере 40HQ?', a: 'Да. Смешанные контейнеры — основной бизнес BG Office Furniture: кабинеты руководителей, рабочие места, столы для переговоров и шкафы в одном 40HQ, запланированные по моделям, спецификации BOM и упакованному объёму, с планом загрузки, подтверждённым письменно по каждому заказу. См. запись в дневнике о смешанных контейнерах.' },
  { q: 'Как получить коммерческое предложение?', a: 'Напишите на kun@fsbige.com или в WhatsApp +86 189 2856 2556 четыре вещи: продукт или модель, количество, порт назначения и целевую дату. Цена, минимальный заказ и срок подтверждаются письменно по каждому заказу после фиксации конфигурации.' },
  { q: 'Как составить BOQ для проекта целого офиса?', a: 'По комнатам: для каждой комнаты укажите модель, единицу подсчёта (штука, место или комплект), отделку, количество и включённое и не включённое, а всё за пределами линейки корпусной мебели — отдельным списком с границей. Сначала зафиксируйте версию BOQ, потом цену, потому что цена, минимальный заказ и срок зависят от модели, количества и назначения. См. запись в дневнике о проектных BOQ.' },
  { q: 'Чем плиты E0 отличаются от E1?', a: 'E0 и E1 — классы эмиссии формальдегида для древесных плит: E0 строже и даёт меньшую эмиссию, E1 мягче. Корпусная офисная мебель BG делается из плит E0. Какой бы класс ни предлагала фабрика, зафиксируйте его письменно по каждой модели в предложении и запросите протокол испытаний с типом плиты и стандартом. См. запись в дневнике о плитах E0 и E1.' },
  { q: 'Как стол для переговоров должен обращаться с кабелями и питанием?', a: 'По маршруту кабелей: настольные кабель-каналы, когда в комнате есть напольные лючки (BG-2593MT и BG-2593MT24 несут два), встроенный блок питания только со стандартом вилки и напряжением, подтверждёнными письменно по заказу, и подстольный лоток как названная строка BOM. Пришлите размер комнаты и число мест с запросом. См. запись в дневнике о кабельном менеджменте стола для переговоров.' },
  { q: 'Что дилеру из Центральной Азии подтвердить перед заказом?', a: 'Четыре документа письменно: BOM на русском по каждой модели, упаковочный лист, совпадающий с маркировкой коробка за коробкой, схемы сборки и каждую электрическую деталь со стандартом вилки и напряжением под назначение. Коды моделей одинаковы на всех языках. См. запись в дневнике о чек-листе дилера из Центральной Азии.' },
  { q: 'Сколько места нужно каждому рабочему месту?', a: 'Площадь стола плюс зона кресла плюс доля прохода. Нарисуйте один кластер в масштабе с экранами и хранением, повторите его с зонами кресел и проходами, и число мест, которое переживает чертёж, и есть настоящее. Пришлите размеры комнаты, положения дверей и окон и целевое число мест с запросом. См. запись в дневнике о пространстве рабочих мест.' },
  { q: 'Поддерживает ли BG OEM/ODM и смешанные контейнеры?', a: 'Да. Заказы OEM/ODM и смешанные контейнеры по столам, рабочим местам, столам для переговоров и шкафам — основной бизнес; каждый комплект предлагается со спецификацией BOM, указывающей, что включено, а что нет.' },
];
