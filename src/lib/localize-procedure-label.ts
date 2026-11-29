type Locale = 'es' | 'en' | 'pt-BR' | 'fr' | 'de' | 'it' | 'zh-CN' | 'ja' | 'ar' | 'ko';

type ProcedureLabel =
  | 'naturalFacelift'
  | 'stemCellFacelift'
  | 'transcribedTestimonials'
  | 'transcribedTestimonialsDescription'
  | 'lipofillingVsFacelift'
  | 'stemCellsElasticity'
  | 'wideOpenGazeDirectBrowLift'
  | 'blepharoplastyNaturalRejuvenation'
  | 'verifyYourSurgeon'
  | 'safeAnesthesiaProtocol'
  | 'directBrowLift'
  | 'blepharoplastyAndGaze';

const LABELS: Record<Locale, Record<ProcedureLabel, string>> = {
  es: {
    naturalFacelift: 'Lifting facial natural',
    stemCellFacelift: 'Lifting facial con células madre',
    transcribedTestimonials: 'Testimonios reales transcritos',
    transcribedTestimonialsDescription: 'Opiniones y vivencias de pacientes reales tomadas directamente de sus testimonios en video.',
    lipofillingVsFacelift: 'Lipofilling vs. lifting facial',
    stemCellsElasticity: 'Células madre y elasticidad',
    wideOpenGazeDirectBrowLift: 'Mirada abierta y elevación directa de cejas',
    blepharoplastyNaturalRejuvenation: 'Blefaroplastia: rejuvenecimiento natural',
    verifyYourSurgeon: '¿Cómo verificar a tu cirujano?',
    safeAnesthesiaProtocol: 'Protocolo seguro de anestesia',
    directBrowLift: 'Elevación directa de cejas',
    blepharoplastyAndGaze: 'Blefaroplastia y rejuvenecimiento de la mirada',
  },
  en: {
    naturalFacelift: 'Natural Facelift',
    stemCellFacelift: 'Stem Cell Facelift',
    transcribedTestimonials: 'Transcribed Patient Testimonials',
    transcribedTestimonialsDescription: 'Real patient experiences transcribed directly from their video testimonials.',
    lipofillingVsFacelift: 'Lipofilling vs. Facelift',
    stemCellsElasticity: 'Stem Cells & Elasticity',
    wideOpenGazeDirectBrowLift: 'Wide Open Gaze & Direct Brow Lift',
    blepharoplastyNaturalRejuvenation: 'Blepharoplasty: Natural Rejuvenation',
    verifyYourSurgeon: 'How to verify your surgeon?',
    safeAnesthesiaProtocol: 'Safe Anesthesia Protocol',
    directBrowLift: 'Direct Brow Lift',
    blepharoplastyAndGaze: 'Blepharoplasty & Gaze',
  },
  'pt-BR': {
    naturalFacelift: 'Lifting facial natural',
    stemCellFacelift: 'Lifting facial com células-tronco',
    transcribedTestimonials: 'Depoimentos reais transcritos',
    transcribedTestimonialsDescription: 'Relatos e experiências de pacientes reais transcritos diretamente de seus depoimentos em vídeo.',
    lipofillingVsFacelift: 'Lipofilling versus lifting facial',
    stemCellsElasticity: 'Células-tronco e elasticidade',
    wideOpenGazeDirectBrowLift: 'Olhar aberto e elevação direta das sobrancelhas',
    blepharoplastyNaturalRejuvenation: 'Blefaroplastia: rejuvenescimento natural',
    verifyYourSurgeon: 'Como verificar as credenciais do seu cirurgião?',
    safeAnesthesiaProtocol: 'Protocolo seguro de anestesia',
    directBrowLift: 'Elevação direta das sobrancelhas',
    blepharoplastyAndGaze: 'Blefaroplastia e rejuvenescimento do olhar',
  },
  fr: {
    naturalFacelift: 'Lifting facial naturel',
    stemCellFacelift: 'Lifting facial aux cellules souches',
    transcribedTestimonials: 'Témoignages de patients retranscrits',
    transcribedTestimonialsDescription: 'Avis et expériences de patients retranscrits directement à partir de leurs témoignages vidéo.',
    lipofillingVsFacelift: 'Lipofilling ou lifting facial',
    stemCellsElasticity: 'Cellules souches et élasticité',
    wideOpenGazeDirectBrowLift: 'Regard ouvert et lifting direct des sourcils',
    blepharoplastyNaturalRejuvenation: 'Blépharoplastie : un rajeunissement naturel',
    verifyYourSurgeon: 'Comment vérifier les qualifications de votre chirurgien ?',
    safeAnesthesiaProtocol: 'Protocole d’anesthésie sécurisé',
    directBrowLift: 'Lifting direct des sourcils',
    blepharoplastyAndGaze: 'Blépharoplastie et rajeunissement du regard',
  },
  de: {
    naturalFacelift: 'Natürliches Facelift',
    stemCellFacelift: 'Facelift mit Stammzellen',
    transcribedTestimonials: 'Transkribierte Patientenberichte',
    transcribedTestimonialsDescription: 'Erfahrungen echter Patienten, direkt aus ihren Videoaussagen transkribiert.',
    lipofillingVsFacelift: 'Lipofilling oder Facelift',
    stemCellsElasticity: 'Stammzellen und Elastizität',
    wideOpenGazeDirectBrowLift: 'Offener Blick und direktes Brauenlifting',
    blepharoplastyNaturalRejuvenation: 'Blepharoplastik: natürliche Verjüngung',
    verifyYourSurgeon: 'Wie überprüfen Sie die Qualifikationen Ihres Chirurgen?',
    safeAnesthesiaProtocol: 'Sicheres Anästhesieprotokoll',
    directBrowLift: 'Direktes Brauenlifting',
    blepharoplastyAndGaze: 'Blepharoplastik und Verjüngung der Augenpartie',
  },
  it: {
    naturalFacelift: 'Lifting facciale naturale',
    stemCellFacelift: 'Lifting facciale con cellule staminali',
    transcribedTestimonials: 'Testimonianze reali trascritte',
    transcribedTestimonialsDescription: 'Opinioni ed esperienze di pazienti reali trascritte direttamente dalle loro testimonianze video.',
    lipofillingVsFacelift: 'Lipofilling o lifting facciale',
    stemCellsElasticity: 'Cellule staminali ed elasticità',
    wideOpenGazeDirectBrowLift: 'Sguardo aperto e lifting diretto delle sopracciglia',
    blepharoplastyNaturalRejuvenation: 'Blefaroplastica: ringiovanimento naturale',
    verifyYourSurgeon: 'Come verificare le qualifiche del chirurgo?',
    safeAnesthesiaProtocol: 'Protocollo anestesiologico sicuro',
    directBrowLift: 'Lifting diretto delle sopracciglia',
    blepharoplastyAndGaze: 'Blefaroplastica e ringiovanimento dello sguardo',
  },
  'zh-CN': {
    naturalFacelift: '自然面部提升术',
    stemCellFacelift: '干细胞面部提升术',
    transcribedTestimonials: '患者真实评价文字记录',
    transcribedTestimonialsDescription: '根据患者的视频评价整理的真实体验。',
    lipofillingVsFacelift: '脂肪填充与面部提升',
    stemCellsElasticity: '干细胞与皮肤弹性',
    wideOpenGazeDirectBrowLift: '明亮眼神与直接眉提升术',
    blepharoplastyNaturalRejuvenation: '眼睑整形：自然焕新',
    verifyYourSurgeon: '如何核实外科医生的资质？',
    safeAnesthesiaProtocol: '安全麻醉方案',
    directBrowLift: '直接眉提升术',
    blepharoplastyAndGaze: '眼睑整形与眼周年轻化',
  },
  ja: {
    naturalFacelift: '自然なフェイスリフト',
    stemCellFacelift: '幹細胞フェイスリフト',
    transcribedTestimonials: '患者様の体験談（書き起こし）',
    transcribedTestimonialsDescription: '患者様の動画での体験談を文字に起こしてご紹介します。',
    lipofillingVsFacelift: '脂肪注入とフェイスリフトの比較',
    stemCellsElasticity: '幹細胞と肌の弾力',
    wideOpenGazeDirectBrowLift: '明るい目元と眉の直接リフト',
    blepharoplastyNaturalRejuvenation: '眼瞼形成術：自然な若返り',
    verifyYourSurgeon: '担当医の資格を確認するには？',
    safeAnesthesiaProtocol: '安全な麻酔プロトコル',
    directBrowLift: '眉の直接リフト',
    blepharoplastyAndGaze: '眼瞼形成術と目元の若返り',
  },
  ar: {
    naturalFacelift: 'شد وجه طبيعي',
    stemCellFacelift: 'شد الوجه بالخلايا الجذعية',
    transcribedTestimonials: 'شهادات المرضى المكتوبة',
    transcribedTestimonialsDescription: 'تجارب حقيقية للمرضى منقولة مباشرة من شهاداتهم المصورة.',
    lipofillingVsFacelift: 'الحقن الدهني أم شد الوجه',
    stemCellsElasticity: 'الخلايا الجذعية ومرونة البشرة',
    wideOpenGazeDirectBrowLift: 'إطلالة مشرقة ورفع مباشر للحاجبين',
    blepharoplastyNaturalRejuvenation: 'تجميل الجفون: تجديد طبيعي',
    verifyYourSurgeon: 'كيف تتحقق من مؤهلات جرّاحك؟',
    safeAnesthesiaProtocol: 'بروتوكول تخدير آمن',
    directBrowLift: 'رفع مباشر للحاجبين',
    blepharoplastyAndGaze: 'تجميل الجفون وتجديد منطقة العين',
  },
  ko: {
    naturalFacelift: '자연스러운 안면거상술',
    stemCellFacelift: '줄기세포 안면거상술',
    transcribedTestimonials: '환자 실제 후기 기록',
    transcribedTestimonialsDescription: '환자들의 실제 영상 후기를 바탕으로 정리한 경험과 의견입니다.',
    lipofillingVsFacelift: '지방이식과 안면거상술 비교',
    stemCellsElasticity: '줄기세포와 피부 탄력',
    wideOpenGazeDirectBrowLift: '또렷한 눈매와 직접 눈썹거상술',
    blepharoplastyNaturalRejuvenation: '눈꺼풀성형술: 자연스러운 젊음',
    verifyYourSurgeon: '집도의의 자격을 어떻게 확인하나요?',
    safeAnesthesiaProtocol: '안전한 마취 프로토콜',
    directBrowLift: '직접 눈썹거상술',
    blepharoplastyAndGaze: '눈꺼풀성형술과 눈가 젊음',
  },
};

export function localizeProcedureLabel(locale: string, label: ProcedureLabel): string {
  if (!Object.prototype.hasOwnProperty.call(LABELS, locale)) {
    throw new Error(`Unsupported locale for procedure label: ${locale}`);
  }
  return LABELS[locale as Locale][label];
}
