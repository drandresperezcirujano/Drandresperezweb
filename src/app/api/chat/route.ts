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

  if (!text || /^(hola|hello|hi|bonjour|olá|ola|hallo|guten tag|buenas)/.test(text)) {
    return `${copy.greeting || 'Puedo ayudarte con cirugías y tratamientos del Dr. Andrés Pérez.'}\n\n${copy.general}\n\n${copy.closing}`;
  }

  let answer = copy.general;
  if (/lifting|facelift|facial|hamaca|hamac|deep plane|flacidez|flaccid|erschlaff/.test(text)) answer = copy.lifting;
  else if (/blefaro|parpado|paupiere|lid|augede|eyelid|palpebra/.test(text)) answer = copy.blepharoplasty;
  else if (/explant|implante|prosthe|asia|bii|breast implant/.test(text)) answer = copy.explant;
  else if (/reduccion|reduction|verkleiner|réduction|mamoplastik|mamoplastia redutora|senos grandes|brust/.test(text)) answer = copy.breastReduction;
  else if (/aumento|augmentation|vergroesser|agrand|implantes mamarios|breast implant/.test(text)) answer = copy.breastAugmentation;
  else if (/rinoplast|nariz|nose|nasal|rhinoplast/.test(text)) answer = copy.rhinoplasty;
  else if (/lip lift|labio|lippen|levre/.test(text)) answer = copy.lipLift;
  else if (/lipofilling|celulas madre|stammzellen|stem cell|células/.test(text)) answer = copy.lipofilling;
  else if (/abdomen|abdomin|barriga|bauch/.test(text)) answer = copy.abdomen;

  if (/cuanto|costo|precio|cost|preis|prix|quanto|tarif|valor/.test(text)) answer += `\n\n${copy.cost}`;
  if (/recuper|postoperator|heilung|guérison|pos operatorio|after surgery/.test(text)) answer += `\n\n${copy.recovery}`;
  if (/extranjero|internacional|international|viaj|viagem|voyage|ausland|abroad/.test(text)) answer += `\n\n${copy.international}`;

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

