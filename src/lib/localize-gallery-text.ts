import { Children, cloneElement, isValidElement, type ReactNode } from 'react';

const galleryCounterTranslations: Record<string, { view: string; image: string; of: string }> = {
  ar: { view: 'منظر', image: 'صورة', of: 'من' },
  en: { view: 'View', image: 'Image', of: 'of' },
  de: { view: 'Ansicht', image: 'Bild', of: 'von' },
  fr: { view: 'Vue', image: 'Image', of: 'sur' },
  it: { view: 'Vista', image: 'Immagine', of: 'di' },
  ja: { view: 'ビュー', image: '画像', of: '/' },
  ko: { view: '보기', image: '사진', of: '/' },
  'pt-BR': { view: 'Vista', image: 'Imagem', of: 'de' },
  'zh-CN': { view: '视图', image: '图片', of: '/' },
};

const galleryPhraseTranslations: Record<string, Record<string, string>> = {
  'Vista lateral del resultado:': {
    ar: 'عرض جانبي للنتيجة:',
    en: 'Side view of the result:',
    de: 'Seitenansicht des Ergebnisses:',
    fr: 'Vue latérale du résultat :',
    it: 'Vista laterale del risultato:',
    ja: '結果の側面写真：',
    'pt-BR': 'Vista lateral do resultado:',
    'zh-CN': '结果侧面视图：',
  },
  'Vista detallada del resultado quirúrgico:': {
    ar: 'عرض تفصيلي للنتيجة الجراحية:',
    en: 'Detailed view of the surgical result:',
    de: 'Detailansicht des chirurgischen Ergebnisses:',
    fr: 'Vue détaillée du résultat chirurgical :',
    it: 'Vista dettagliata del risultato chirurgico:',
    ja: '手術結果の詳細ビュー：',
    'pt-BR': 'Vista detalhada do resultado cirúrgico:',
    'zh-CN': '手术效果详细视图：',
  },
  'Lifting facial con técnica de precisión:': {
    ar: 'شد الوجه بتقنية دقيقة:',
    en: 'Facelift with a precision technique:',
    de: 'Facelift mit präziser Technik:',
    fr: 'Lifting du visage avec une technique de précision :',
    it: 'Lifting viso con tecnica di precisione:',
    ja: '精密技術によるフェイスリフト：',
    'pt-BR': 'Lifting facial com técnica de precisão:',
    'zh-CN': '精准技术面部提升：',
  },
  'Lifting Facial Hamaca': {
    ar: 'شد الوجه بتقنية الأرجوحة',
    en: 'Hammock Facelift',
    de: 'Hamaca-Facelift',
    fr: 'Lifting Hamaca',
    it: 'Lifting Hamaca',
    ja: 'ハンモック・フェイスリフト',
    'pt-BR': 'Lifting facial Hamaca',
    'zh-CN': '吊床式面部提升',
  },
  'Elevación cola de cejas': {
    ar: 'رفع ذيل الحاجب',
    en: 'Brow tail lift',
    de: 'Brauenlifting am äußeren Ende',
    fr: 'Lifting de la queue du sourcil',
    it: 'Lifting della coda del sopracciglio',
    ja: '眉尻リフト',
    'pt-BR': 'Lifting da cauda da sobrancelha',
    'zh-CN': '眉尾提升',
  },
  'Elevacion cola de cejas': {
    ar: 'رفع ذيل الحاجب',
    en: 'Brow tail lift',
    de: 'Brauenlifting am äußeren Ende',
    fr: 'Lifting de la queue du sourcil',
    it: 'Lifting della coda del sopracciglio',
    ja: '眉尻リフト',
    'pt-BR': 'Lifting da cauda da sobrancelha',
    'zh-CN': '眉尾提升',
  },
  'Elevacion de los senos': {
    ar: 'شد الثدي',
    en: 'Breast lift',
    de: 'Bruststraffung',
    fr: 'Lifting mammaire',
    it: 'Lifting del seno',
    ja: '乳房リフト',
    'pt-BR': 'Lifting de mama',
    'zh-CN': '乳房提升',
  },
  'Lifting de mejillas y cuello': {
    ar: 'شد الخدين والرقبة',
    en: 'Cheek and neck lift',
    de: 'Lifting von Wangen und Hals',
    fr: 'Lifting des joues et du cou',
    it: 'Lifting di guance e collo',
    ja: '頬と首のリフト',
    'pt-BR': 'Lifting de bochechas e pescoço',
    'zh-CN': '面颊与颈部提升',
  },
  'Lifting en hamaca de las mejillas y cuello': {
    ar: 'شد الوجه بتقنية الأرجوحة للخدين والرقبة',
    en: 'Hammock facelift of the cheeks and neck',
    de: 'Hamaca-Facelift für Wangen und Hals',
    fr: 'Lifting Hamaca des joues et du cou',
    it: 'Lifting Hamaca di guance e collo',
    ja: '頬と首のハンモック・フェイスリフト',
    'pt-BR': 'Lifting Hamaca das bochechas e do pescoço',
    'zh-CN': '吊床式面颊与颈部提升',
  },
  'Lifting en hamaca de mejillas y cuello': {
    ar: 'شد الوجه بتقنية الأرجوحة للخدين والرقبة',
    en: 'Hammock facelift of the cheeks and neck',
    de: 'Hamaca-Facelift für Wangen und Hals',
    fr: 'Lifting Hamaca des joues et du cou',
    it: 'Lifting Hamaca di guance e collo',
    ja: '頬と首のハンモック・フェイスリフト',
    'pt-BR': 'Lifting Hamaca das bochechas e do pescoço',
    'zh-CN': '吊床式面颊与颈部提升',
  },
  'Lifting facial en hamaca de mejillas y cuello': {
    ar: 'شد الوجه بتقنية الأرجوحة للخدين والرقبة',
    en: 'Hammock facelift of the cheeks and neck',
    de: 'Hamaca-Facelift für Wangen und Hals',
    fr: 'Lifting Hamaca des joues et du cou',
    it: 'Lifting Hamaca di guance e collo',
    ja: '頬と首のハンモック・フェイスリフト',
    'pt-BR': 'Lifting Hamaca das bochechas e do pescoço',
    'zh-CN': '吊床式面颊与颈部提升',
  },
  'Lipofilling con células madre': {
    ar: 'حقن الدهون بالخلايا الجذعية',
    en: 'Stem cell lipofilling',
    de: 'Lipofilling mit Stammzellen',
    fr: 'Lipofilling avec cellules souches',
    it: 'Lipofilling con cellule staminali',
    ja: '幹細胞脂肪注入',
    'pt-BR': 'Lipoenxertia com células-tronco',
    'zh-CN': '干细胞脂肪填充',
  },
  'lipofilling facial con células madre': {
    ar: 'حقن الدهون بالخلايا الجذعية للوجه',
    en: 'Facial stem cell lipofilling',
    de: 'Gesichts-Lipofilling mit Stammzellen',
    fr: 'Lipofilling du visage avec cellules souches',
    it: 'Lipofilling del viso con cellule staminali',
    ja: '幹細胞脂肪注入による顔の施術',
    'pt-BR': 'Lipoenxertia facial com células-tronco',
    'zh-CN': '面部干细胞脂肪填充',
  },
  'Elevación del labio Lip lift': {
    ar: 'رفع الشفة',
    en: 'Lip lift',
    de: 'Lippenlift',
    fr: 'Lifting de la lèvre',
    it: 'Lifting del labbro',
    ja: 'リップリフト',
    'pt-BR': 'Lifting labial',
    'zh-CN': '唇部提升术',
  },
  'Elevación del labio Lip Lif': {
    ar: 'رفع الشفة',
    en: 'Lip lift',
    de: 'Lippenlift',
    fr: 'Lifting de la lèvre',
    it: 'Lifting del labbro',
    ja: 'リップリフト',
    'pt-BR': 'Lifting labial',
    'zh-CN': '唇部提升术',
  },
  'Elevacion del labio Lip lift': {
    ar: 'رفع الشفة',
    en: 'Lip lift',
    de: 'Lippenlift',
    fr: 'Lifting de la lèvre',
    it: 'Lifting del labbro',
    ja: 'リップリフト',
    'pt-BR': 'Lifting labial',
    'zh-CN': '唇部提升术',
  },
  'Elevación de labio lip lif': {
    ar: 'رفع الشفة',
    en: 'Lip lift',
    de: 'Lippenlift',
    fr: 'Lifting de la lèvre',
    it: 'Lifting del labbro',
    ja: 'リップリフト',
    'pt-BR': 'Lifting labial',
    'zh-CN': '唇部提升术',
  },
  'de elevación de labio': {
    ar: 'لرفع الشفة',
    en: 'lip lift',
    de: 'für ein Lippenlifting',
    fr: 'pour un lifting de la lèvre',
    it: 'per il lifting del labbro',
    ja: 'のリップリフト',
    'pt-BR': 'para lifting labial',
    'zh-CN': '唇部提升',
  },
  'Blefaroplastía inferior e inferior': {
    ar: 'تجميل الجفون العلوية والسفلية',
    en: 'Upper and lower eyelid surgery',
    de: 'Ober- und Unterlidkorrektur',
    fr: 'Blépharoplastie supérieure et inférieure',
    it: 'Blefaroplastica superiore e inferiore',
    ja: '上下まぶたの形成術',
    'pt-BR': 'Blefaroplastia superior e inferior',
    'zh-CN': '上下眼睑整形术',
  },
  'Blefaroplastía superior e inferior': {
    ar: 'تجميل الجفون العلوية والسفلية',
    en: 'Upper and lower eyelid surgery',
    de: 'Ober- und Unterlidkorrektur',
    fr: 'Blépharoplastie supérieure et inférieure',
    it: 'Blefaroplastica superiore e inferiore',
    ja: '上下まぶたの形成術',
    'pt-BR': 'Blefaroplastia superior e inferior',
    'zh-CN': '上下眼睑整形术',
  },
  'blefaroplastia superior e inferior': {
    ar: 'تجميل الجفون العلوية والسفلية',
    en: 'Upper and lower eyelid surgery',
    de: 'Ober- und Unterlidkorrektur',
    fr: 'Blépharoplastie supérieure et inférieure',
    it: 'Blefaroplastica superiore e inferiore',
    ja: '上下まぶたの形成術',
    'pt-BR': 'Blefaroplastia superior e inferior',
    'zh-CN': '上下眼睑整形术',
  },
  'Blefaroplastía': {
    ar: 'تجميل الجفون',
    en: 'Blepharoplasty',
    de: 'Blepharoplastik',
    fr: 'Blépharoplastie',
    it: 'Blefaroplastica',
    ja: '眼瞼形成術',
    'pt-BR': 'Blefaroplastia',
    'zh-CN': '眼睑整形术',
  },
  'Bralefaroplastía': {
    ar: 'تجميل الجفون',
    en: 'Blepharoplasty',
    de: 'Blepharoplastik',
    fr: 'Blépharoplastie',
    it: 'Blefaroplastica',
    ja: '眼瞼形成術',
    'pt-BR': 'Blefaroplastia',
    'zh-CN': '眼睑整形术',
  },
  'Mamoplastia de aumento': {
    ar: 'تكبير الثدي',
    en: 'Breast augmentation',
    de: 'Brustvergrößerung',
    fr: 'Augmentation mammaire',
    it: 'Mastoplastica additiva',
    ja: '豊胸術',
    'pt-BR': 'Mamoplastia de aumento',
    'zh-CN': '隆胸术',
  },
  'Pexia': {
    ar: 'شد الثدي',
    en: 'Breast lift',
    de: 'Bruststraffung',
    fr: 'Lifting mammaire',
    it: 'Lifting del seno',
    ja: '乳房リフト',
    'pt-BR': 'Mastopexia',
    'zh-CN': '乳房提升',
  },
  'Lipoescultura corporal': {
    ar: 'نحت الجسم',
    en: 'Body liposculpture',
    de: 'Körperformung durch Liposkulptur',
    fr: 'Liposculpture corporelle',
    it: 'Liposcoltura del corpo',
    ja: 'ボディ・リポスカルプチャー',
    'pt-BR': 'Lipoescultura corporal',
    'zh-CN': '身体塑形吸脂',
  },
  'Lipoescultura': {
    ar: 'نحت الجسم بالشفط',
    en: 'Liposculpture',
    de: 'Liposculptur',
    fr: 'Liposculpture',
    it: 'Liposcoltura',
    ja: '脂肪吸引によるボディ形成',
    'pt-BR': 'Lipoescultura',
    'zh-CN': '脂肪塑形',
  },
  'Contorno corporal con técnica especializada': {
    ar: 'نحت الجسم بتقنية متخصصة',
    en: 'Body contouring with a specialized technique',
    de: 'Körperformung mit einer spezialisierten Technik',
    fr: 'Remodelage corporel avec une technique spécialisée',
    it: 'Rimodellamento del corpo con una tecnica specializzata',
    ja: '専門技術によるボディライン形成',
    'pt-BR': 'Contorno corporal com técnica especializada',
    'zh-CN': '采用专业技术进行身体塑形',
  },
  'Retiro de implantes con técnica avanzada': {
    ar: 'إزالة الحشوات بتقنية متقدمة',
    en: 'Implant removal using an advanced technique',
    de: 'Implatentfernung mit einer fortschrittlichen Technik',
    fr: 'Retrait des implants avec une technique avancée',
    it: 'Rimozione degli impianti con tecnica avanzata',
    ja: '高度な技術によるインプラント除去',
    'pt-BR': 'Remoção de implantes com técnica avançada',
    'zh-CN': '采用先进技术取出植入物',
  },
};

function localizeGalleryCounts(text: string, locale: string): string {
  const labels = galleryCounterTranslations[locale];
  if (!labels) return text;

  return text
    .replace(/Vista (\d+) de (\d+)/g, (_, current, total) => `${labels.view} ${current} ${labels.of} ${total}`)
    .replace(/Imagen (\d+) de (\d+)/g, (_, current, total) => `${labels.image} ${current} ${labels.of} ${total}`);
}

function localizeGalleryPhrases(text: string, locale: string): string {
  const entries = Object.entries(galleryPhraseTranslations)
    .sort(([first], [second]) => second.length - first.length);

  for (const [source, translations] of entries) {
    const translation = translations[locale];
    if (translation) {
      const pattern = source
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        .replace(/\s+/g, '\\s+');
      text = text.replace(new RegExp(pattern, 'g'), translation);
    }
  }

  return text;
}

export function localizeGalleryText(text: string, locale: string): string {
  text = localizeGalleryCounts(text, locale);
  text = localizeGalleryPhrases(text, locale);

  if (locale === 'ko') {
    return text
      .replace(/Vista lateral del resultado:/g, '수술 결과 측면 사진:')
      .replace(/Vista detallada del resultado quirúrgico:/g, '수술 결과 상세 사진:')
      .replace(/Lifting facial con técnica de precisión:/g, '정밀 기법을 이용한 안면거상술:')
      .replace(/Lifting en hamaca de las mejillas y cuello|Lifting en hamaca de mejillas y cuello|Lifting facial en hamaca de mejillas y cuello/g, '해먹 방식의 볼·목 안면거상술')
      .replace(/lipofilling facial con células madre/gi, '줄기세포 얼굴 지방이식')
      .replace(/lipofilling con células madre/gi, '줄기세포 지방이식')
      .replace(/Elevación del labio Lip lift|Elevación de labio lip lift/gi, '인중축소술')
      .replace(/Blefaroplastía superior e inferior|Blefaroplastía inferior e inferior|blefaroplastia superior e inferior/gi, '상·하안검 성형술')
      .replace(/Volver a Procedimientos Corporales/g, '신체 시술 목록으로 돌아가기')
      .replace(/Volver a Galería/g, '갤러리로 돌아가기')
      .replace(/Todos los Pacientes de |Todas las Pacientes de /g, '환자: ')
      .replace(/Otras Vistas/g, '다른 보기')
      .replace(/Vistas de /g, '사진: ')
      .replace(/Vistas/g, '사진')
      .replace(/Vista/g, '보기')
      .replace(/Selecciona un paciente del slider inferior para ver sus vistas/g, '아래 슬라이더에서 환자를 선택해 사진을 확인하세요.')
      .replace(/Anterior/g, '이전')
      .replace(/Siguiente/g, '다음')
      .replace(/Imagen/g, '사진')
      .replace(/Paciente a quien se le realizaron los siguientes procedimientos:/gi, '다음 시술을 받은 환자:')
      .replace(/Los resultados individuales pueden variar\./g, '개인별 결과는 다를 수 있습니다.')
      .replace(/Pacientes/gi, '환자')
      .replace(/Paciente/gi, '환자')
      .replace(/Antes/g, '수술 전')
      .replace(/Después/g, '수술 후')
      .replace(/ANTES/g, '수술 전')
      .replace(/DESPUÉS/g, '수술 후')
      .replace(/Resultado/g, '결과')
      .replace(/Frontal/g, '정면')
      .replace(/Perfil/g, '측면')
      .replace(/Lateral|Lado/g, '측면')
      .replace(/Abdominoplastia HD/gi, 'HD 복부성형술')
      .replace(/Abdominoplastia/gi, '복부성형술')
      .replace(/Pexia - Elevación de Senos|Elevación de Senos|Elevación de los senos|Pexia/gi, '유방거상술')
      .replace(/Explantación Mamaria/gi, '유방 보형물 제거')
      .replace(/Mamoplastia de Aumento/gi, '유방확대술')
      .replace(/Mamoplastia de Reducción/gi, '유방축소술')
      .replace(/Lipoescultura/gi, '지방흡입 및 체형성형')
      .replace(/Otoplastia/gi, '귀성형술')
      .replace(/Mentoplastia/gi, '턱성형술')
      .replace(/Rinoplastia/gi, '코성형술')
      .replace(/Blefaroplastía|Blefaroplastia/gi, '눈꺼풀성형술')
      .replace(/Elevación de Cola de Cejas|Elevación cola de cejas|Elevacion cola de cejas/gi, '눈썹꼬리거상술')
      .replace(/Elevación de Cejas/gi, '눈썹거상술')
      .replace(/Lifting Facial Hamaca|Lifting Facial en Hamaca|Lifting Hamaca/gi, '해먹 안면거상술')
      .replace(/Lipofilling/gi, '지방이식');
  }

  if (locale === 'ar') {
    return text
      .replace(/Volver a Procedimientos Corporales/g, 'العودة إلى إجراءات الجسم')
      .replace(/Volver a Galería/g, 'العودة إلى المعرض')
      .replace(/Todos los Pacientes de |Todas las Pacientes de /g, 'جميع المرضى: ')
      .replace(/Otras Vistas/g, 'زوايا أخرى')
      .replace(/Vistas de /g, 'مناظر ')
      .replace(/Vistas/g, 'مناظر')
      .replace(/Vista/g, 'منظر')
      .replace(/Selecciona un paciente del slider inferior para ver sus vistas/g, 'اختر مريضًا من الشريط السفلي لعرض صوره')
      .replace(/Anterior/g, 'السابق')
      .replace(/Siguiente/g, 'التالي')
      .replace(/Imagen/g, 'صورة')
      .replace(/Paciente a quien se le realizaron los siguientes procedimientos:/gi, 'مريض أُجريت له الإجراءات التالية:')
      .replace(/Los resultados individuales pueden variar\./g, 'قد تختلف النتائج من شخص لآخر.')
      .replace(/Pacientes/gi, 'المرضى')
      .replace(/Paciente/gi, 'مريض')
      .replace(/Antes/g, 'قبل')
      .replace(/Después/g, 'بعد')
      .replace(/ANTES/g, 'قبل')
      .replace(/DESPUÉS/g, 'بعد')
      .replace(/Resultado/g, 'النتيجة')
      .replace(/Frontal/g, 'أمامي')
      .replace(/Perfil/g, 'جانبي')
      .replace(/Abdominoplastia/g, 'شد البطن')
      .replace(/Pexia - Elevación de Senos/g, 'شد الثدي')
      .replace(/Elevación de Senos/g, 'شد الثدي')
      .replace(/Explantación Mamaria/g, 'إزالة حشوات الثدي')
      .replace(/Mamoplastia de Aumento/g, 'تكبير الثدي')
      .replace(/Mamoplastia de Reducción/g, 'تصغير الثدي')
      .replace(/Otoplastia/g, 'تجميل الأذن')
      .replace(/Mentoplastia/g, 'تجميل الذقن')
      .replace(/Rinoplastia/g, 'تجميل الأنف')
      .replace(/Blefaroplastia/g, 'تجميل الجفون')
      .replace(/Elevación de Cejas/g, 'رفع الحاجبين')
      .replace(/Lifting Facial en Hamaca/g, 'شد الوجه بتقنية الأرجوحة')
      .replace(/Lifting Hamaca/g, 'شد الوجه بتقنية الأرجوحة');
  }

  if (locale === 'ja') {
    return text
      .replace(/Volver a Procedimientos Corporales/g, 'ボディ施術一覧へ戻る')
      .replace(/Volver a Galería/g, 'ギャラリーへ戻る')
      .replace(/Todos los Pacientes de |Todas las Pacientes de /g, 'すべての患者：')
      .replace(/Otras Vistas/g, 'その他の視点')
      .replace(/Vistas de /g, '患者のビュー：')
      .replace(/Vistas/g, 'ビュー')
      .replace(/Vista/g, 'ビュー')
      .replace(/Selecciona un paciente del slider inferior para ver sus vistas/g, '下のスライダーから患者を選択して写真を表示')
      .replace(/Anterior/g, '前へ')
      .replace(/Siguiente/g, '次へ')
      .replace(/Imagen/g, '画像')
      .replace(/Paciente a quien se le realizaron los siguientes procedimientos:/gi, '以下の施術を受けた患者：')
      .replace(/Los resultados individuales pueden variar\./g, '個人差により結果は異なる場合があります。')
      .replace(/Pacientes/gi, '患者')
      .replace(/Paciente/gi, '患者')
      .replace(/Antes/g, '施術前')
      .replace(/Después/g, '施術後')
      .replace(/ANTES/g, '施術前')
      .replace(/DESPUÉS/g, '施術後')
      .replace(/Resultado/g, '結果')
      .replace(/Frontal/g, '正面')
      .replace(/Perfil/g, '横顔')
      .replace(/Abdominoplastia/g, '腹部形成')
      .replace(/Pexia - Elevación de Senos/g, '乳房リフト')
      .replace(/Elevación de Senos/g, '乳房リフト')
      .replace(/Explantación Mamaria/g, '豊胸バッグ抜去')
      .replace(/Mamoplastia de Aumento/g, '豊胸術')
      .replace(/Mamoplastia de Reducción/g, '乳房縮小術')
      .replace(/Otoplastia/g, '耳形成術')
      .replace(/Mentoplastia/g, 'あご形成術')
      .replace(/Rinoplastia/g, '鼻形成術')
      .replace(/Blefaroplastia/g, '眼瞼形成術')
      .replace(/Elevación de Cejas/g, '眉毛リフト')
      .replace(/Lifting Facial en Hamaca/g, 'ハンモックフェイスリフト')
      .replace(/Lifting Hamaca/g, 'ハンモックフェイスリフト');
  }

  if (locale === 'zh-CN') {
    return text
      .replace(/Volver a Procedimientos Corporales/g, '返回身体手术项目')
      .replace(/Volver a Galería/g, '返回图库')
      .replace(/Todos los Pacientes de |Todas las Pacientes de /g, '所有患者：')
      .replace(/Otras Vistas/g, '其他视角')
      .replace(/Vistas de /g, '患者视图：')
      .replace(/Vistas/g, '视图')
      .replace(/Vista/g, '视图')
      .replace(/Selecciona un paciente del slider inferior para ver sus vistas/g, '请从下方轮播中选择患者查看照片')
      .replace(/Anterior/g, '上一张')
      .replace(/Siguiente/g, '下一张')
      .replace(/Imagen/g, '图片')
      .replace(/Paciente a quien se le realizaron los siguientes procedimientos:/gi, '该患者接受了以下手术：')
      .replace(/Los resultados individuales pueden variar\./g, '个人效果可能有所不同。')
      .replace(/Pacientes/gi, '患者')
      .replace(/Paciente/gi, '患者')
      .replace(/Antes/g, '术前')
      .replace(/Después/g, '术后')
      .replace(/ANTES/g, '术前')
      .replace(/DESPUÉS/g, '术后')
      .replace(/Resultado/g, '效果')
      .replace(/Frontal/g, '正面')
      .replace(/Perfil/g, '侧面')
      .replace(/Abdominoplastia/g, '腹部整形')
      .replace(/Pexia - Elevación de Senos/g, '乳房提升术')
      .replace(/Elevación de Senos/g, '乳房提升术')
      .replace(/Explantación Mamaria/g, '乳房假体取出术')
      .replace(/Mamoplastia de Aumento/g, '隆胸手术')
      .replace(/Mamoplastia de Reducción/g, '乳房缩小术')
      .replace(/Otoplastia/g, '耳部整形术')
      .replace(/Mentoplastia/g, '下巴整形术')
      .replace(/Rinoplastia/g, '鼻整形术')
      .replace(/Blefaroplastia/g, '眼睑整形术')
      .replace(/Elevación de Cejas/g, '眉部提升术')
      .replace(/Lifting Facial en Hamaca/g, '吊床式面部提升术')
      .replace(/Lifting Hamaca/g, '吊床式面部提升术');
  }

  if (locale === 'it') {
    return text
      .replace(/Volver a Procedimientos Corporales/g, 'Torna alle procedure corporee')
      .replace(/Volver a Galería/g, 'Torna alla galleria')
      .replace(/Todos los Pacientes de |Todas las Pacientes de /g, 'Tutti i pazienti di ')
      .replace(/Otras Vistas/g, 'Altre viste')
      .replace(/Vistas de /g, 'Viste di ')
      .replace(/Vistas/g, 'Viste')
      .replace(/Vista/g, 'Vista')
      .replace(/Selecciona un paciente del slider inferior para ver sus vistas/g, 'Seleziona un paziente nel carosello sottostante')
      .replace(/Anterior/g, 'Precedente')
      .replace(/Siguiente/g, 'Successivo')
      .replace(/Imagen/g, 'Immagine')
      .replace(/Paciente a quien se le realizaron los siguientes procedimientos:/gi, 'Paziente sottoposto alle seguenti procedure:')
      .replace(/Los resultados individuales pueden variar\./g, 'I risultati individuali possono variare.')
      .replace(/Pacientes/gi, 'Pazienti')
      .replace(/Paciente/gi, 'Paziente')
      .replace(/Antes/g, 'Prima')
      .replace(/Después/g, 'Dopo')
      .replace(/ANTES/g, 'PRIMA')
      .replace(/DESPUÉS/g, 'DOPO')
      .replace(/Resultado/g, 'Risultato')
      .replace(/Frontal/g, 'Frontale')
      .replace(/Perfil/g, 'Profilo')
      .replace(/Abdominoplastia/g, 'Addominoplastica')
      .replace(/Pexia - Elevación de Senos/g, 'Sollevamento del seno')
      .replace(/Elevación de Senos/g, 'Sollevamento del seno')
      .replace(/Explantación Mamaria/g, 'Rimozione degli impianti mammari')
      .replace(/Mamoplastia de Aumento/g, 'Aumento del seno')
      .replace(/Mamoplastia de Reducción/g, 'Riduzione del seno')
      .replace(/Otoplastia/g, 'Otoplastica')
      .replace(/Mentoplastia/g, 'Mentoplastica')
      .replace(/Rinoplastia/g, 'Rinoplastica')
      .replace(/Blefaroplastia/g, 'Blefaroplastica')
      .replace(/Elevación de Cejas/g, 'Sollevamento delle sopracciglia')
      .replace(/Lifting Facial en Hamaca/g, 'Lifting Hamaca')
      .replace(/Lifting Hamaca/g, 'Lifting Hamaca');
  }

  if (locale === 'de') {
    return text
      .replace(/Volver a Procedimientos Corporales/g, 'Zurück zu Körperbehandlungen')
      .replace(/Volver a Galería/g, 'Zurück zur Galerie')
      .replace(/Todos los Pacientes de |Todas las Pacientes de /g, 'Alle Patienten für ')
      .replace(/Otras Vistas/g, 'Weitere Ansichten')
      .replace(/Vista (\d+) de (\d+) -/g, 'Ansicht $1 von $2 -')
      .replace(/Vistas de /g, 'Ansichten von ')
      .replace(/Vistas/g, 'Ansichten')
      .replace(/Vista/g, 'Ansicht')
      .replace(/Selecciona un paciente del slider inferior para ver sus vistas/g, 'Wählen Sie einen Patienten in der Galerie unten aus')
      .replace(/Anterior/g, 'Zurück')
      .replace(/Siguiente/g, 'Weiter')
      .replace(/Imagen/g, 'Bild')
      .replace(/Paciente a quien se le realizaron los siguientes procedimientos:/gi, 'Patient, der sich den folgenden Eingriffen unterzogen hat:')
      .replace(/Los resultados individuales pueden variar\./g, 'Die individuellen Ergebnisse können variieren.')
      .replace(/Pacientes/gi, 'Patienten')
      .replace(/Paciente/gi, 'Patient')
      .replace(/Antes/g, 'Vorher')
      .replace(/Después/g, 'Nachher')
      .replace(/ANTES/g, 'VORHER')
      .replace(/DESPUÉS/g, 'NACHHER')
      .replace(/Resultado/g, 'Ergebnis')
      .replace(/Frontal/g, 'Frontal')
      .replace(/Perfil/g, 'Profil')
      .replace(/Abdominoplastia/g, 'Abdominoplastik')
      .replace(/Pexia - Elevación de Senos/g, 'Bruststraffung')
      .replace(/Elevación de Senos/g, 'Bruststraffung')
      .replace(/Explantación Mamaria/g, 'Implantatentfernung')
      .replace(/Mamoplastia de Aumento/g, 'Brustvergrößerung')
      .replace(/Mamoplastia de Reducción/g, 'Brustverkleinerung')
      .replace(/Otoplastia/g, 'Otoplastik')
      .replace(/Mentoplastia/g, 'Kinnplastik')
      .replace(/Rinoplastia/g, 'Nasenkorrektur')
      .replace(/Blefaroplastia/g, 'Blepharoplastik')
      .replace(/Elevación de Cejas/g, 'Brauenlift')
      .replace(/Lifting Facial en Hamaca/g, 'Hamaca-Facelifting')
      .replace(/Lifting Hamaca/g, 'Hamaca-Facelifting');
  }

  if (locale === 'fr') {
    return text
      .replace(/Volver a Procedimientos Corporales/g, 'Retour aux interventions corporelles')
      .replace(/Volver a Galería/g, 'Retour à la galerie')
      .replace(/Todos los Pacientes de |Todas las Pacientes de /g, 'Tous les patients de ')
      .replace(/Otras Vistas/g, 'Autres vues')
      .replace(/Vistas de /g, 'Vues de ')
      .replace(/Selecciona un paciente del slider inferior para ver sus vistas/g, 'Sélectionnez un patient dans le carrousel ci-dessous pour voir ses photos')
      .replace(/Anterior/g, 'Précédent')
      .replace(/Siguiente/g, 'Suivant')
      .replace(/Imagen/g, 'Image')
      .replace(/Paciente a quien se le realizaron los siguientes procedimientos:/gi, 'Patient ayant bénéficié des interventions suivantes :')
      .replace(/Los resultados individuales pueden variar\./g, 'Les résultats individuels peuvent varier.')
      .replace(/Pacientes/gi, 'Patients')
      .replace(/Paciente/gi, 'Patient')
      .replace(/Antes/g, 'Avant')
      .replace(/Después/g, 'Après')
      .replace(/ANTES/g, 'AVANT')
      .replace(/DESPUÉS/g, 'APRÈS')
      .replace(/Resultado/g, 'Résultat')
      .replace(/Frontal/g, 'Face')
      .replace(/Perfil/g, 'Profil')
      .replace(/Vistas/g, 'Vues')
      .replace(/Vista/g, 'Vue')
      .replace(/Abdominoplastia/g, 'Abdominoplastie')
      .replace(/Pexia - Elevación de Senos/g, 'Lifting mammaire')
      .replace(/Elevación de Senos/g, 'Lifting mammaire')
      .replace(/Explantación Mamaria/g, 'Retrait des implants mammaires')
      .replace(/Mamoplastia de Aumento/g, 'Augmentation mammaire')
      .replace(/Mamoplastia de Reducción/g, 'Réduction mammaire')
      .replace(/Otoplastia/g, 'Otoplastie')
      .replace(/Mentoplastia/g, 'Génioplastie')
      .replace(/Rinoplastia/g, 'Rhinoplastie')
      .replace(/Blefaroplastia/g, 'Blépharoplastie')
      .replace(/Elevación de Cejas/g, 'Lifting des sourcils')
      .replace(/Lifting Facial en Hamaca/g, 'Lifting Hamaca')
      .replace(/Lifting Hamaca/g, 'Lifting Hamaca');
  }

  if (locale === 'pt-BR') {
    return text
      .replace(/Volver a Procedimientos Corporales/g, 'Voltar aos procedimentos corporais')
      .replace(/Volver a Galería/g, 'Voltar à galeria')
      .replace(/Todos los Pacientes de |Todas las Pacientes de /g, 'Todos os pacientes de ')
      .replace(/Otras Vistas/g, 'Outras vistas')
      .replace(/Selecciona un paciente del slider inferior para ver sus vistas/g, 'Selecione um paciente no carrossel abaixo para ver as fotos')
      .replace(/Siguiente/g, 'Próximo')
      .replace(/Imagen/g, 'Imagem')
      .replace(/Paciente a quien se le realizaron los siguientes procedimientos:/gi, 'Paciente submetido aos seguintes procedimentos:')
      .replace(/Los resultados individuales pueden variar\./g, 'Os resultados individuais podem variar.')
      .replace(/Pacientes/gi, 'Pacientes')
      .replace(/Paciente/gi, 'Paciente')
      .replace(/Después/g, 'Depois')
      .replace(/ANTES/g, 'ANTES')
      .replace(/DESPUÉS/g, 'DEPOIS')
      .replace(/Lateral|Lado/g, 'Lateral')
      .replace(/Pexia - Elevación de Senos/g, 'Mastopexia')
      .replace(/Elevación de Senos/g, 'Mastopexia')
      .replace(/Explantación Mamaria/g, 'Explante mamário')
      .replace(/Mamoplastia de Aumento/g, 'Mamoplastia de aumento')
      .replace(/Mamoplastia de Reducción/g, 'Mamoplastia redutora')
      .replace(/Elevación de Cola de Cejas/g, 'Lifting da cauda da sobrancelha')
      .replace(/Elevación de Cejas/g, 'Lifting de sobrancelhas')
      .replace(/Lifting Hamaca/g, 'Lifting facial Hamaca')
      .replace(/Lifting Facial en Hamaca/g, 'Lifting facial Hamaca')
      .replace(/Pexia/g, 'Mastopexia');
  }

  if (locale !== 'en') {
    return text;
  }

  return text
    .replace(/Volver a Procedimientos Corporales/g, 'Back to Body Procedures')
    .replace(/Volver a Galería/g, 'Back to Gallery')
    .replace(/Todos los Pacientes de |Todas las Pacientes de /g, 'All patients for ')
    .replace(/Otras Vistas/g, 'Other Views')
    .replace(/Vistas de /g, 'Views of ')
    .replace(/Selecciona un paciente del slider inferior para ver sus vistas/g, 'Select a patient from the slider below to view their photos')
    .replace(/Anterior/g, 'Previous')
    .replace(/Siguiente/g, 'Next')
    .replace(/Imagen/g, 'Image')
    .replace(/Paciente a quien se le realizaron los siguientes procedimientos:/gi, 'Patient who underwent the following procedures:')
    .replace(/Los resultados individuales pueden variar\./g, 'Individual results may vary.')
    .replace(/Pacientes/gi, 'Patients')
    .replace(/Paciente/gi, 'Patient')
    .replace(/Antes/g, 'Before')
    .replace(/Después/g, 'After')
    .replace(/ANTES/g, 'BEFORE')
    .replace(/DESPUÉS/g, 'AFTER')
    .replace(/Resultado/g, 'Result')
    .replace(/Frontal/g, 'Front')
    .replace(/Perfil/g, 'Profile')
    .replace(/Lateral|Lado/g, 'Side')
    .replace(/Vistas/g, 'Views')
    .replace(/Vista/g, 'View')
    .replace(/Abdominoplastia HD/g, 'HD Abdominoplasty')
    .replace(/Abdominoplastia/g, 'Abdominoplasty')
    .replace(/Pexia - Elevación de Senos/g, 'Breast Lift')
    .replace(/Elevación de Senos/g, 'Breast Lift')
    .replace(/Explantación Mamaria/g, 'Breast Explant')
    .replace(/Lipoescultura/g, 'Liposculpture')
    .replace(/Mamoplastia de Aumento/g, 'Breast Augmentation')
    .replace(/Mamoplastia de Reducción/g, 'Breast Reduction')
    .replace(/Otoplastia/g, 'Otoplasty')
    .replace(/Mentoplastia/g, 'Mentoplasty')
    .replace(/Rinoplastia/g, 'Rhinoplasty')
    .replace(/Blefaroplastia/g, 'Blepharoplasty')
    .replace(/Elevación de Cejas/g, 'Brow Lift')
    .replace(/Elevación de Cola de Cejas/g, 'Brow Tail Lift')
    .replace(/Lifting Hamaca/g, 'Hammock Lift')
    .replace(/Lifting Facial en Hamaca/g, 'Hammock Facelift')
    .replace(/Lipofilling/g, 'Lipofilling')
    .replace(/Pexia/g, 'Breast Lift');
}

export function localizeGalleryNode(node: ReactNode, locale: string): ReactNode {
  if (typeof node === 'string') {
    return localizeGalleryText(node, locale);
  }

  if (Array.isArray(node)) {
    return node.map((child) => localizeGalleryNode(child, locale));
  }

  if (isValidElement<{ children?: ReactNode }>(node)) {
    return cloneElement(node, {
      children: Children.map(node.props.children, (child) => localizeGalleryNode(child, locale)),
    });
  }

  return node;
}
