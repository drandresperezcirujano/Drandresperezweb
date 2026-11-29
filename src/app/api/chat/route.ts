import { NextResponse } from 'next/server';

type ChatCopy = {
  greeting?: string;
  lifting: string;
  blepharoplasty: string;
  explant: string;
  breastReduction: string;
  breastAugmentation: string;
  rhinoplasty: string;
  lipLift: string;
  lipofilling: string;
  abdomen: string;
  recovery: string;
  international: string;
  cost: string;
  general: string;
  closing: string;
};

const CHAT_COPY: Record<string, ChatCopy> = {
  es: {
    greeting: '¡Hola! Soy la asistente virtual del Dr. Andrés Pérez.',
    lifting: 'El lifting facial Hamaca/Deep Plane reposiciona tejidos profundos y el SMAS, buscando un rejuvenecimiento natural sin estirar excesivamente la piel. Es una cirugía individualizada y su indicación depende de la estructura facial, el grado de flacidez y la salud general.',
    blepharoplasty: 'La blefaroplastia corrige exceso de piel o bolsas de grasa de los párpados. Dependiendo del caso, puede asociarse reposicionamiento de grasa para conservar un contorno natural y evitar un aspecto hundido.',
    explant: 'La explantación mamaria consiste en retirar implantes y, según la anatomía y los síntomas, puede incluir capsulectomía En Bloc o parcial. Algunos casos requieren mastopexia o lipotransferencia para recuperar forma y volumen.',
    breastReduction: 'La mamoplastia de reducción alivia molestias por senos grandes, como dolor cervical, dorsal o irritación. También permite remodelar el volumen y mejorar la proporción corporal. El abordaje se define según tamaño, caída y calidad de la piel.',
    breastAugmentation: 'La mamoplastia de aumento busca incrementar o restaurar volumen mamario mediante implantes. La selección se basa en anatomía, objetivo estético, calidad de piel y cantidad de tejido mamario.',
    rhinoplasty: 'La rinoplastia puede mejorar armonía nasal y, cuando corresponde, función respiratoria. La técnica puede ser estructural o de preservación según la nariz, la desviación y si ha habido cirugías previas.',
    lipLift: 'El lip lift acorta de forma permanente la distancia entre la nariz y el labio superior, mostrando más tejido rojo. La indicación se decide según proporciones faciales y el resultado deseado.',
    lipofilling: 'El lipofilling usa grasa propia para restaurar volumen, mejorar contornos o complementar rejuvenecimiento facial. Una parte de la grasa puede reabsorberse y el resultado definitivo se evalúa meses después.',
    abdomen: 'La abdominoplastia elimina exceso de piel y puede reparar separación muscular. La técnica varía según flacidez, grasa abdominal y objetivos de contorno.',
    recovery: 'La recuperación depende del procedimiento. En general se recomienda reposo relativo, cabeza elevada en cirugías faciales, manejo médico del dolor y inflamación, vendajes o brassiere cuando corresponda, y evitar ejercicio intenso hasta autorización clínica.',
    international: 'Atendemos pacientes internacionales mediante valoración virtual inicial y seguimiento presencial en Santa Ana Medical Center, Bogotá. Para programar, confirma ciudad de origen, fechas de viaje y el procedimiento de interés.',
    cost: 'Como referencia: blefaroplastia COP 4-7.5 millones; lifting facial Hamaca/Deep Plane COP 20-32 millones; lip lift COP 4-6 millones; explantación mamaria COP 14-24 millones. La inversión final requiere valoración y puede variar por técnica, anestesia y clínica.',
    general: 'Puedo orientarte sobre indicaciones, riesgos generales, recuperación, preparación y opciones quirúrgicas. Para decidir el procedimiento adecuado necesito conocer tu objetivo, edad aproximada, antecedentes y si has tenido cirugías previas.',
    closing: '¿Qué procedimiento te interesa o qué síntomas deseas consultar?',
  },
  en: {
    lifting: 'A Hammock/Deep Plane facelift repositions deeper facial tissues and the SMAS, aiming for natural rejuvenation without excessive skin tension. The technique depends on facial anatomy, skin laxity and overall health.',
    blepharoplasty: 'Blepharoplasty treats excess eyelid skin or fat bags. Fat repositioning may be added to preserve natural contours and avoid a hollow or operated appearance.',
    explant: 'Breast explant surgery removes implants and may include partial or En Bloc capsulectomy depending on anatomy and symptoms. Mastopexy or fat grafting may be needed to restore shape and volume.',
    breastReduction: 'Breast reduction can relieve pain in the neck, back or shoulders and improve proportional contour. The technique depends on breast size, ptosis and skin quality.',
    breastAugmentation: 'Breast augmentation restores or increases breast volume with implants. Implant selection depends on anatomy, aesthetic goals, skin quality and existing breast tissue.',
    rhinoplasty: 'Rhinoplasty can improve nasal balance and, when appropriate, breathing function. Structural or preservation techniques are selected based on anatomy and prior surgery.',
    lipLift: 'A lip lift permanently shortens the distance between the nose and upper lip, exposing more of the vermilion. The indication depends on facial proportions and desired outcome.',
    lipofilling: 'Lipofilling uses your own fat to restore volume and improve facial or body contours. Some fat may be reabsorbed and the final result is assessed after several months.',
    abdomen: 'Abdominoplasty removes excess skin and may repair separated abdominal muscles. The approach depends on skin laxity, fat and contour goals.',
    recovery: 'Recovery varies by procedure. General guidance includes relative rest, head elevation after facial surgery, prescribed pain and swelling care, garments or bra support when indicated, and avoiding intense exercise until medically cleared.',
    international: 'International patients may begin with a virtual consultation and continue with in-person follow-up at Santa Ana Medical Center in Bogotá. Share your origin country, travel dates and procedure of interest.',
    cost: 'Approximate references: blepharoplasty COP 4–7.5 million; Hammock/Deep Plane facelift COP 20–32 million; lip lift COP 4–6 million; breast explant COP 14–24 million. A final quote requires consultation.',
    general: 'I can explain indications, general risks, recovery, preparation and surgical options. To narrow the right option, share your goal, approximate age, medical history and any previous procedures.',
    closing: 'Which procedure or symptoms would you like to discuss?',
  },
  'pt-BR': {
    lifting: 'O lifting facial Hamaca/Deep Plane reposiciona tecidos profundos e o SMAS, buscando rejuvenescimento natural sem excesso de tensão na pele. A indicação depende da anatomia facial, flacidez e saúde geral.',
    blepharoplasty: 'A blefaroplastia corrige excesso de pele ou bolsas de gordura nas pálpebras. Pode incluir reposicionamento de gordura para preservar contornos naturais.',
    explant: 'A explantação remove implantes e pode incluir capsulectomia parcial ou En Bloc conforme anatomia e sintomas. Mastopexia ou lipofilling pode ajudar a recuperar forma e volume.',
    breastReduction: 'A mamoplastia redutora pode aliviar dor cervical, dorsal e irritação causada pelo peso das mamas. A técnica depende do tamanho, ptose e qualidade da pele.',
    breastAugmentation: 'A mamoplastia de aumento restaura ou aumenta o volume mamário com implantes. A escolha considera anatomia, objetivo estético e tecido mamário.',
    rhinoplasty: 'A rinoplastia melhora o equilíbrio nasal e, quando necessário, a função respiratória. A técnica é definida pela anatomia e cirurgias anteriores.',
    lipLift: 'O lip lift encurta de forma permanente a distância entre o nariz e o lábio superior. A indicação depende das proporções faciais e do resultado desejado.',
    lipofilling: 'O lipofilling usa gordura própria para restaurar volume e contornos. Parte da gordura pode ser reabsorvida e o resultado final é avaliado após alguns meses.',
    abdomen: 'A abdominoplastia remove excesso de pele e pode reparar afastamento muscular. A abordagem depende da flacidez, gordura e objetivos.',
    recovery: 'A recuperação varia conforme o procedimento. Orientações gerais incluem repouso relativo, elevação da cabeça após cirurgia facial, controle de dor e edema e evitar exercícios intensos até autorização médica.',
    international: 'Pacientes internacionais podem iniciar com consulta virtual e acompanhamento presencial no Santa Ana Medical Center, Bogotá.',
    cost: 'Referência aproximada: blefaroplastia COP 4–7,5 milhões; lifting Hamaca/Deep Plane COP 20–32 milhões; lip lift COP 4–6 milhões; explantação COP 14–24 milhões. O orçamento final exige avaliação.',
    general: 'Posso orientar sobre indicações, riscos gerais, recuperação e preparação. Compartilhe objetivo, idade aproximada, histórico médico e cirurgias anteriores.',
    closing: 'Qual procedimento ou sintoma você gostaria de consultar?',
  },
  fr: {
    lifting: 'Le lifting Hamaca/Deep Plane repositionne les tissus profonds et le SMAS pour obtenir un rajeunissement naturel sans tension excessive de la peau. Son indication dépend de l’anatomie, de la flaccidité et de la santé générale.',
    blepharoplasty: 'La blépharoplastie traite l’excès de peau ou les poches graisseuses des paupières. Un repositionnement graisseux peut préserver un contour naturel.',
    explant: 'L’explantation retire les implants mammaires et peut inclure une capsulectomie partielle ou En Bloc selon l’anatomie et les symptômes. Une mastopexie ou un lipofilling peut restaurer la forme.',
    breastReduction: 'La réduction mammaire soulage les douleurs cervicales, dorsales ou les irritations liées au volume excessif. La technique dépend de la taille, de la ptose et de la qualité de la peau.',
    breastAugmentation: 'L’augmentation mammaire restaure ou augmente le volume avec des implants. Le choix dépend de l’anatomie, des objectifs et du tissu mammaire.',
    rhinoplasty: 'La rhinoplastie améliore l’équilibre nasal et, si nécessaire, la respiration. La technique dépend de l’anatomie et des opérations antérieures.',
    lipLift: 'Le lip lift raccourcit définitivement la distance entre le nez et la lèvre supérieure. Son indication dépend des proportions faciales.',
    lipofilling: 'Le lipofilling utilise la propre graisse du patient pour restaurer du volume et des contours. Une partie peut être réabsorbée.',
    abdomen: 'L’abdominoplastie retire l’excès de peau et peut réparer la séparation musculaire. La technique dépend de la laxité, de la graisse et des objectifs.',
    recovery: 'La récupération dépend de l’intervention. Repos relatif, tête surélevée après chirurgie faciale, soins du gonflement et douleur, soutien adapté et absence d’effort intense jusqu’à autorisation médicale.',
    international: 'Les patients internationaux peuvent commencer par une consultation virtuelle puis recevoir un suivi au Santa Ana Medical Center à Bogotá.',
    cost: 'Références : blépharoplastie COP 4–7,5 millions ; lifting Hamaca/Deep Plane COP 20–32 millions ; lip lift COP 4–6 millions ; explantation COP 14–24 millions. Devis final après consultation.',
    general: 'Je peux expliquer les indications, risques généraux, récupération et préparation. Précisez votre objectif, votre âge approximatif, vos antécédents et vos opérations antérieures.',
    closing: 'Quelle intervention ou quels symptômes souhaitez-vous consulter ?',
  },
  de: {
    lifting: 'Das Hamaca-/Deep-Plane-Facelifting repositioniert tieferliegende Gewebe und den SMAS für natürliche Verjüngung ohne übermäßige Hautspannung. Die Indikation hängt von Anatomie, Erschlaffung und allgemeiner Gesundheit ab.',
    blepharoplasty: 'Die Blepharoplastik behandelt überschüssige Haut oder Fettpolster der Augenlider. Fett kann repositioniert werden, um natürliche Konturen zu erhalten.',
    explant: 'Die Implantatentfernung kann je nach Anatomie und Symptomen eine partielle oder En-Bloc-Kapsulektomie umfassen. Eine Straffung oder Lipofilling kann Form und Volumen verbessern.',
    breastReduction: 'Eine Brustverkleinerung kann Nacken-, Schulter- oder Rückenschmerzen lindern und die Körperproportion verbessern. Die Technik hängt von Größe, Ptose und Hautqualität ab.',
    breastAugmentation: 'Die Brustvergrößerung stellt oder erhöht das Volumen mit Implantaten wieder her. Die Auswahl richtet sich nach Anatomie, Hautqualität und Brustgewebe.',
    rhinoplasty: 'Eine Nasenkorrektur kann Symmetrie und gegebenenfalls die Atemfunktion verbessern. Die Technik richtet sich nach Anatomie und Voroperationen.',
    lipLift: 'Beim Lippenlift wird der Abstand zwischen Nase und Oberlippe dauerhaft verkürzt. Die Indikation hängt von den Gesichtsproportionen ab.',
    lipofilling: 'Beim Lipofilling wird körpereigenes Fett zur Volumenauffüllung eingesetzt. Ein Teil kann wieder abgebaut werden.',
    abdomen: 'Bei der Abdominoplastik wird überschüssige Haut entfernt und gegebenenfalls eine Muskeltrennung korrigiert. Die Technik richtet sich nach Hauterschlaffung, Fett und Konturziel.',
    recovery: 'Die Erholung variiert je nach Eingriff. Dazu gehören Schonung, Kopfhochlagerung nach Gesichtseingriffen, Schmerz- und Schwellungsmanagement sowie intensive sportliche Belastung erst nach ärztlicher Freigabe.',
    international: 'Internationale Patienten können mit einer virtuellen Beratung beginnen und die Nachsorge im Santa Ana Medical Center in Bogotá wahrnehmen.',
    cost: 'Orientierungswerte: Blepharoplastik COP 4–7,5 Millionen; Hamaca-/Deep-Plane-Facelifting COP 20–32 Millionen; Lippenlift COP 4–6 Millionen; Implantatentfernung COP 14–24 Millionen. Das Endangebot erfolgt nach Untersuchung.',
    general: 'Ich kann Indikationen, allgemeine Risiken, Heilungsdauer und Vorbereitung erklären. Bitte nennen Sie Ihr Ziel, ungefähres Alter, Krankheitsvorgeschichte und Voroperationen.',
    closing: 'Welchen Eingriff oder welche Symptome möchten Sie besprechen?',
  },
  it: {
    lifting: 'Il lifting Hamaca/Deep Plane riposiziona i tessuti profondi e lo SMAS, cercando un ringiovanimento naturale senza eccessiva tensione della pelle. La scelta dipende dall’anatomia, dalla lassità e dalla salute generale.',
    blepharoplasty: 'La blefaroplastica corregge l’eccesso di pelle o le borse adipose delle palpebre. Può includere il riposizionamento del grasso per preservare contorni naturali.',
    explant: 'L’explantation mammaria rimuove gli impianti e può includere una capsulectomia parziale o En Bloc. Mastopessi o lipofilling possono contribuire a recuperare forma e volume.',
    breastReduction: 'La riduzione del seno può alleviare dolori cervicali, dorsali e irritazioni causate dal peso eccessivo. La tecnica dipende da dimensione, ptosi e qualità della pelle.',
    breastAugmentation: 'L’aumento del seno ripristina o accresce il volume con impianti. La scelta dipende da anatomia, obiettivi estetici, qualità della pelle e tessuto mammario.',
    rhinoplasty: 'La rinoplastica può migliorare l’armonia del naso e, se necessario, la respirazione. La tecnica dipende dall’anatomia e da interventi precedenti.',
    lipLift: 'Il lip lift accorcia in modo permanente la distanza tra il naso e il labbro superiore. La scelta dipende dalle proporzioni facciali.',
    lipofilling: 'Il lipofilling usa il grasso proprio del paziente per ripristinare volume e contorni. Una parte può essere riassorbita.',
    abdomen: 'L’addominoplastica rimuove l’eccesso di pelle e può correggere la separazione muscolare. La tecnica dipende da lassità, grasso e obiettivi.',
    recovery: 'Il recupero varia secondo l’intervento. Sono indicati riposo relativo, testa sollevata dopo la chirurgia facciale, controllo di dolore e gonfiore e nessuno sforzo intenso fino all’autorizzazione medica.',
    international: 'I pazienti internazionali possono iniziare con una visita virtuale e proseguire con il follow-up al Santa Ana Medical Center di Bogotá.',
    cost: 'Valori indicativi: blefaroplastica COP 4–7,5 milioni; lifting Hamaca/Deep Plane COP 20–32 milioni; lip lift COP 4–6 milioni; explantazione COP 14–24 milioni. Il preventivo finale richiede una visita.',
    general: 'Posso spiegare indicazioni, rischi generali, recupero e preparazione. Indica il tuo obiettivo, l’età approssimativa, la storia clinica e eventuali interventi precedenti.',
    closing: 'Quale intervento o quali sintomi vorresti consultare?',
  },
  'zh-CN': {
    lifting: '吊床式/深层平面面部提升术可重新定位深层面部组织和SMAS，以自然方式恢复年轻效果，而不是过度拉紧皮肤。是否适合取决于面部结构、松弛程度和整体健康状况。',
    blepharoplasty: '眼睑整形术可以改善皮肤松弛或脂肪袋。必要时可将脂肪重新定位，以保持自然轮廓并避免眼窝凹陷。',
    explant: '乳房假体取出术会移除假体，并可能根据解剖结构和症状采用部分或En Bloc包膜切除术。有时需要乳房提升或脂肪填充来恢复形态和体积。',
    breastReduction: '乳房缩小术可以缓解因乳房过大引起的颈部、背部疼痛和皮肤摩擦不适，并改善身体比例。具体技术取决于乳房大小、下垂程度和皮肤质量。',
    breastAugmentation: '隆胸手术可通过假体恢复或增加乳房体积。假体选择取决于身体结构、审美目标、皮肤质量和乳腺组织。',
    rhinoplasty: '鼻整形术可以改善鼻部比例，必要时改善呼吸功能。具体技术取决于鼻部结构和既往手术史。',
    lipLift: '上唇提升术可永久缩短鼻底与上唇之间的距离。是否适合取决于面部比例和目标效果。',
    lipofilling: '脂肪填充使用患者自身脂肪恢复体积或改善轮廓。部分脂肪可能被吸收，最终效果需数月后评估。',
    abdomen: '腹部整形术可去除多余皮肤，并在需要时修复腹直肌分离。具体方法取决于皮肤松弛、脂肪和轮廓目标。',
    recovery: '恢复过程因手术而异。一般包括相对休息、面部手术后抬高头部、控制疼痛和肿胀、按需使用支撑衣或支撑文胸，以及在医生许可前避免剧烈运动。',
    international: '国际患者可以先进行虚拟咨询，再在波哥大的Santa Ana Medical Center进行面诊和术后随访。',
    cost: '参考费用：眼睑整形术COP 400万至750万；吊床式/深层平面面部提升术COP 2000万至3200万；上唇提升术COP 400万至600万；乳房假体取出术COP 1400万至2400万。最终费用需面诊评估。',
    general: '我可以解释适应症、一般风险、恢复过程、术前准备及手术方案。为了更准确地建议，请说明您的目标、年龄、病史和既往手术情况。',
    closing: '您想咨询哪项手术或哪些症状？',
  },
  ja: {
    lifting: 'ハンモック／ディーププレーンフェイスリフトは、深層組織とSMASを再配置し、皮膚を過度に引っぱらない自然な若返りを目指します。適応は顔の構造、たるみ、全身状態によって判断します。',
    blepharoplasty: '眼瞼形成術は余剰な皮膚や脂肪袋を改善します。必要に応じて脂肪を再配置し、自然な輪郭を保ちます。',
    explant: '豊胸バッグ抜去術はインプラントを取り除き、解剖学的状態や症状に応じて部分的またはEn Blocの被膜摘出を行います。形やボリュームの回復には乳房リフトや脂肪注入が必要な場合があります。',
    breastReduction: '乳房縮小術は過度な乳房重量による首、肩、背中の痛みや皮膚の刺激を軽減し、体のバランスを整えます。方法は乳房の大きさ、下垂度、皮膚の質で決定します。',
    breastAugmentation: '豊胸術はインプラントで乳房のボリュームを回復または増加させます。選択は解剖学、希望する形、皮膚の質、乳腺組織に基づきます。',
    rhinoplasty: '鼻形成術は鼻のバランスを整え、必要に応じて呼吸機能も改善します。方法は鼻の構造や既往手術で決定します。',
    lipLift: 'リップリフトは鼻から上唇までの距離を永久的に短縮します。適応は顔の比率と希望する効果で判断します。',
    lipofilling: '脂肪注入は自己脂肪を使用してボリュームや輪郭を回復します。一部は吸収されるため、最終的な結果は数か月後に評価します。',
    abdomen: '腹部形成術は余剰皮膚を除去し、必要に応じて腹直筋の離開を修正します。方法は皮膚のたるみ、脂肪、輪郭の目標によります。',
    recovery: '回復は施術により異なります。一般的には安静、顔の手術後は頭部を高く保つこと、痛み・腫れの管理、必要なサポート衣やブラ、医師の許可まで激しい運動を避けることが推奨されます。',
    international: '海外からの患者様はまずオンライン相談を開始し、ボゴタのSanta Ana Medical Centerで対面カウンセリングと術後フォローを受けられます。',
    cost: '目安：眼瞼形成術COP 400万～750万、ハンモック／ディーププレーンフェイスリフトCOP 2000万～3200万、リップリフトCOP 400万～600万、豊胸バッグ抜去術COP 1400万～2400万。最終費用はカウンセリングで決定します。',
    general: '適応、一般的なリスク、回復、準備、施術選択について説明できます。目的、おおよその年齢、病歴、過去の手術について教えてください。',
    closing: 'どの施術や症状について相談しますか？',
  },
  ar: {
    greeting: 'مرحبًا! أنا المساعدة الافتراضية للدكتور أندريس بيريز.',
    lifting: 'شد الوجه بتقنية الأرجوحة (Hamaca/Deep Plane) يعيد تموضع الأنسجة العميقة وطبقة SMAS للحصول على تجديد طبيعي دون شدّ مفرط للجلد. تعتمد ملاءمته على بنية الوجه ودرجة الترهل والحالة الصحية العامة.',
    blepharoplasty: 'تجميل الجفون يعالج فائض الجلد أو أكياس الدهون في الجفون. وقد يُضاف إعادة توزيع الدهون للحفاظ على مظهر طبيعي وتجنب الغؤور.',
    explant: 'إزالة حشوات الثدي تعني استخراج الحشوات، وقد تشمل استئصال الكبسولة جزئيًا أو بالكامل (En Bloc) بحسب التشريح والأعراض. وقد تلزم عملية شد الثدي أو الحقن الدهني لاستعادة الشكل والحجم.',
    breastReduction: 'تصغير الثدي يخفف آلام الرقبة والظهر وتهيّج الجلد الناتج عن كِبر الحجم، ويحسّن تناسق الجسم. تُحدَّد التقنية بحسب الحجم ودرجة الترهل وجودة الجلد.',
    breastAugmentation: 'تكبير الثدي يستعيد حجم الثدي أو يزيده باستخدام الحشوات. يعتمد اختيار الحشوة على التشريح والهدف الجمالي وجودة الجلد وكمية نسيج الثدي.',
    rhinoplasty: 'تجميل الأنف يحسّن تناسق الأنف، وعند الحاجة وظيفة التنفس. وتُختار التقنية بحسب تشريح الأنف والعمليات السابقة.',
    lipLift: 'رفع الشفة العليا (Lip Lift) يقصّر بشكل دائم المسافة بين الأنف والشفة العليا فيُظهر مساحة أكبر من الجزء الأحمر. وتتحدد ملاءمته بحسب تناسق الوجه والنتيجة المرغوبة.',
    lipofilling: 'الحقن الدهني (Lipofilling) يستخدم دهون المريض نفسه لاستعادة الحجم وتحسين الكنتورات. قد يُمتص جزء من الدهون، ويُقيَّم الأثر النهائي بعد عدة أشهر.',
    abdomen: 'شد البطن يزيل فائض الجلد ويمكنه إصلاح تباعد العضلات عند الحاجة. وتختلف التقنية بحسب الترهل والدهون وأهداف الكنتور.',
    recovery: 'يختلف التعافي بحسب العملية. تشمل الإرشادات العامة الراحة النسبية، ورفع الرأس بعد جراحات الوجه، والعناية بالألم والتورم، واستخدام مشدّ أو حمالة عند الحاجة، وتجنب التمارين الشاقة حتى يسمح الطبيب.',
    international: 'يمكن للمرضى من خارج كولومبيا البدء باستشارة افتراضية ثم المتابعة حضوريًا في Santa Ana Medical Center في بوغوتا. يُرجى إخبارنا ببلد الإقامة وتواريخ السفر والإجراء المطلوب.',
    cost: 'أسعار تقريبية: تجميل الجفون 4–7.5 ملايين بيزو كولومبي؛ شد الوجه بتقنية الأرجوحة 20–32 مليون؛ رفع الشفة 4–6 ملايين؛ إزالة حشوات الثدي 14–24 مليون. يتحدد السعر النهائي بعد الاستشارة.',
    general: 'يمكنني شرح دواعي الاستخدام والمخاطر العامة والتعافي والتحضير وخيارات الجراحة. لاختيار الإجراء المناسب، أخبرني بهدفك وعمرك التقريبي وتاريخك الطبي وأي عمليات سابقة.',
    closing: 'ما هو الإجراء أو الأعراض التي تودّ الاستفسار عنها؟',
  },
  ko: {
    greeting: '안녕하세요! Andrés Pérez 박사의 가상 상담 도우미입니다.',
    lifting: '해먹/딥플레인 안면거상술은 깊은 얼굴 조직과 SMAS를 재배치해 피부를 과도하게 당기지 않고 자연스러운 개선을 목표로 합니다. 적합성은 얼굴 구조, 처짐 정도와 전반적인 건강 상태를 바탕으로 판단합니다.',
    blepharoplasty: '눈꺼풀성형술은 눈꺼풀의 여분 피부나 지방 주머니를 개선하는 수술입니다. 자연스러운 윤곽을 유지하기 위해 지방 재배치를 함께 시행할 수 있습니다.',
    explant: '유방 보형물 제거술은 보형물을 제거하는 수술이며, 해부학적 상태와 증상에 따라 피막절제술을 일부 또는 전체적으로 시행할 수 있습니다. 모양과 볼륨 회복을 위해 유방거상술이나 지방이식이 필요할 수도 있습니다.',
    breastReduction: '유방축소술은 큰 가슴으로 인한 목·등 통증이나 피부 자극을 완화하고 신체 비율을 개선하는 데 도움이 될 수 있습니다. 수술 방법은 크기, 처짐 정도와 피부 상태에 따라 달라집니다.',
    breastAugmentation: '유방확대술은 보형물을 사용해 유방의 볼륨을 늘리거나 회복하는 수술입니다. 보형물 선택은 체형, 원하는 결과, 피부와 유방 조직을 고려해 결정합니다.',
    rhinoplasty: '코성형술은 코의 균형을 개선하고 필요한 경우 호흡 기능을 함께 다룰 수 있습니다. 구체적인 방법은 코의 구조와 이전 수술 여부에 따라 결정합니다.',
    lipLift: '인중축소술은 코와 윗입술 사이의 거리를 줄여 윗입술의 붉은 부분이 더 보이게 하는 수술입니다. 적합성은 얼굴 비율과 원하는 결과에 따라 판단합니다.',
    lipofilling: '지방이식은 본인의 지방을 사용해 볼륨을 보완하거나 윤곽을 개선하는 방법입니다. 일부 지방은 흡수될 수 있으며 최종 결과는 수개월 후 평가합니다.',
    abdomen: '복부성형술은 여분의 피부를 제거하고 필요한 경우 복근 분리를 교정합니다. 수술 방법은 피부 처짐, 지방과 원하는 윤곽에 따라 달라집니다.',
    recovery: '회복 기간은 수술 종류에 따라 다릅니다. 일반적으로 무리하지 않고 쉬며, 얼굴 수술 후에는 머리를 높이고, 통증과 부기를 관리하고, 의료진이 허가할 때까지 격한 운동을 피하도록 안내합니다.',
    international: '해외 환자는 먼저 온라인 상담을 받고 보고타의 Santa Ana Medical Center에서 대면 진료와 수술 후 관리를 받을 수 있습니다. 거주 국가, 여행 일정과 관심 있는 시술을 알려 주세요.',
    cost: '대략적인 참고 비용은 눈꺼풀성형술 COP 400만~750만, 해먹/딥플레인 안면거상술 COP 2,000만~3,200만, 인중축소술 COP 400만~600만, 유방 보형물 제거술 COP 1,400만~2,400만입니다. 최종 비용은 상담 후 결정됩니다.',
    general: '수술의 적응증, 일반적인 위험, 회복과 준비 과정, 시술 선택에 관한 정보를 안내할 수 있습니다. 적절한 상담을 위해 원하는 목표, 대략적인 나이, 병력과 이전 수술 여부를 알려 주세요.',
    closing: '어떤 수술이나 증상에 대해 상담하고 싶으신가요?',
  },
};

function getChatCopy(locale: string): ChatCopy {
  return CHAT_COPY[locale] || CHAT_COPY.es;
}

function createGeminiResponse(text: string) {
  return {
    candidates: [{
      content: {
        parts: [{ text }],
        role: 'model',
      },
    }],
  };
}

function getUserText(body: any): string {
  const contents = body?.geminiPayload?.contents || body?.contents || [];
  const last = [...contents].reverse().find((item: any) => item?.role === 'user');
  return String(last?.parts?.[0]?.text || '').trim();
}

function createLocalAnswer(userText: string, locale: string): string {
  const copy = getChatCopy(locale);
  const text = userText.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  if (!text || /^(hola|hello|hi|ciao|buongiorno|bonjour|olá|ola|hallo|guten tag|buenas|你好|您好|こんにちは|안녕|반갑|여보세요|مرحبا|مرحبًا|اهلا|أهلا|السلام)/.test(text)) {
    return `${copy.greeting || 'Puedo ayudarte con cirugías y tratamientos del Dr. Andrés Pérez.'}\n\n${copy.general}\n\n${copy.closing}`;
  }

  let answer = copy.general;
  if (/lifting|facelift|facial|hamaca|hamac|deep plane|flacidez|flaccid|erschlaff|lassita|提升|拉皮|面部|フェイスリフト|たるみ|안면거상|리프팅|해먹|딥플레인|처짐|شد الوجه|الوجه|ترهل|الأرجوحة/.test(text)) answer = copy.lifting;
  else if (/blefaro|parpado|paupiere|lid|augede|eyelid|palpebra|palpebre|眼睑|眼袋|眼瞼|まぶた|눈꺼풀|안검|눈밑|جفن|جفون|الجفون/.test(text)) answer = copy.blepharoplasty;
  else if (/explant|implante|prosthe|asia|bii|breast implant|假体|取出|抜去|インプラント|보형물|유방.*제거|إزالة الحشو|استخراج الحشو|حشوات|حشوة/.test(text)) answer = copy.explant;
  else if (/reduccion|reduction|verkleiner|réduction|mamoplastik|mamoplastia redutora|riduzione|senos grandes|brust|乳房缩小|缩胸|乳房縮小|유방축소|가슴축소|تصغير الثدي|تصغير الصدر/.test(text)) answer = copy.breastReduction;
  else if (/aumento|augmentation|vergroesser|agrand|implantes mamarios|breast implant|ingrandimento|隆胸|丰胸|豊胸|유방확대|가슴확대|تكبير الثدي|تكبير الصدر/.test(text)) answer = copy.breastAugmentation;
  else if (/rinoplast|nariz|nose|nasal|rhinoplast|鼻|코성형|코 수술|الأنف|أنف/.test(text)) answer = copy.rhinoplasty;
  else if (/lip lift|labio|lippen|levre|labbro|唇|リップリフト|인중|입술|الشفة|شفة|الشفاه/.test(text)) answer = copy.lipLift;
  else if (/lipofilling|celulas madre|stammzellen|stem cell|células|脂肪填充|干细胞|脂肪注入|지방이식|줄기세포|الحقن الدهني|خلايا جذعية|الخلايا الجذعية|نقل الدهون/.test(text)) answer = copy.lipofilling;
  else if (/abdomen|abdomin|barriga|bauch|addomin|腹部|복부성형|복부|البطن|بطن/.test(text)) answer = copy.abdomen;

  if (/cuanto|costo|precio|cost|preis|prix|quanto|tarif|valor|多少钱|费用|价格|いくら|費用|価格|가격|비용|얼마|كم تكلف|كم سعر|كم ثمن|تكلفة|تكاليف|سعر|أسعار|الأسعار/.test(text)) answer += `\n\n${copy.cost}`;
  if (/recuper|postoperator|heilung|guérison|pos operatorio|after surgery|恢复|康复|回復|術後|회복|수술 후|수술후|붓기|تعافي|التعافي|نقاهة|بعد العملية/.test(text)) answer += `\n\n${copy.recovery}`;
  if (/extranjero|internacional|international|viaj|viagem|voyage|ausland|abroad|国际|外国|海外|해외|여행|콜롬비아|دولي|أجنبي|سفر|خارج كولومبيا/.test(text)) answer += `\n\n${copy.international}`;

  return `${answer}\n\n${copy.closing}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const apiKey = process.env.GEMINI_API_KEY;
    const sheetsWebhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    const locale = typeof body.metadata?.locale === 'string'
      ? body.metadata.locale
      : 'es';
    const userText = getUserText(body);

    if (!apiKey) {
      const localText = createLocalAnswer(userText, locale);
      return NextResponse.json(createGeminiResponse(localText));
    }

    // Extract gemini payload and metadata if provided
    const geminiPayload = body.geminiPayload || {
      contents: body.contents,
      systemInstruction: body.systemInstruction,
      generationConfig: body.generationConfig,
    };

    const metadata = body.metadata || {};

    // Proxy the request to the Google Gemini API securely from the backend
    const googleResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(geminiPayload),
      }
    );

    const data = await googleResponse.json();
    let botReply = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    if (!googleResponse.ok || !botReply) {
      botReply = createLocalAnswer(userText, locale);
      return NextResponse.json(createGeminiResponse(botReply));
    }

    // Asynchronously log to Google Sheets if configured
    if (sheetsWebhookUrl && metadata.userMessage) {
      const now = new Date();
      const bogotaTime = new Intl.DateTimeFormat('es-CO', {
        dateStyle: 'short',
        timeStyle: 'medium',
        timeZone: 'America/Bogota',
      }).format(now);

      fetch(sheetsWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          timestamp: bogotaTime,
          sessionId: metadata.sessionId || 'N/A',
          userMessage: metadata.userMessage || '',
          botReply: botReply || '',
          pageUrl: metadata.pageUrl || '/',
          clickedWhatsApp: metadata.clickedWhatsApp || false,
          locale: metadata.locale || 'es',
        }),
      }).catch((err) => {
        console.error('Error sending chat log to Google Sheets:', err);
      });
    }

    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Error in chat proxy API:', error);
    return NextResponse.json(
      { error: 'Internal server error during chat processing.' },
      { status: 500 }
    );
  }
}

