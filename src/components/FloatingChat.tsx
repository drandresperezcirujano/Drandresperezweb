'use client';

import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Sparkles, User, ShieldAlert } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useLocale } from 'next-intl';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const CHAT_COPY = {
  es: {
    greeting: '¡Hola! Soy la asistente médica del Dr. Andrés Pérez Nieto. Cuéntame, ¿qué procedimiento te interesa consultar o qué dudas tienes sobre tu caso?',
    connectionError: 'Lo siento, he tenido un problema de conexión. ¿Podrías volver a preguntarme?',
    systemError: 'Disculpa, ocurrió un error en mi sistema. Puedes contactarnos directamente por WhatsApp para asistirte mejor.',
    tooltip: '¿Tienes dudas? ¡Pregúntame! 💬',
    assistant: 'Asistente Virtual IA',
    disclaimer: 'Esta IA brinda asesoría educativa. No reemplaza un diagnóstico ni una consulta con el Dr. Andrés Pérez.',
    whatsapp: 'Agendar en WhatsApp',
    faqLift: '¿Qué es el Lifting Hamaca?',
    faqAsia: 'Síntomas del ASIA',
    liftQuestion: '¿Cuál es la técnica del lifting en hamaca?',
    asiaQuestion: '¿Cuáles son los síntomas del Síndrome de ASIA?',
    placeholder: 'Escribe tu pregunta aquí...',
    summary: 'Resumen',
    send: 'Enviar mensaje',
    close: 'Cerrar conversación',
    whatsappMessage: 'Hola, me gustaría agendar una valoración con el Dr. Andrés Pérez.',
    responseLanguage: 'Responde siempre en español.',
  },
  en: {
    greeting: 'Hello! I am Dr. Andrés Pérez Nieto’s medical assistant. Tell me: which procedure would you like to learn about, or what questions do you have about your case?',
    connectionError: 'Sorry, I had a connection problem. Could you ask me again?',
    systemError: 'Sorry, a system error occurred. Contact us directly on WhatsApp so we can assist you.',
    tooltip: 'Have questions? Ask me! 💬',
    assistant: 'AI Virtual Assistant',
    disclaimer: 'This AI provides educational information. It does not replace a diagnosis or a consultation with Dr. Andrés Pérez.',
    whatsapp: 'Book on WhatsApp',
    faqLift: 'What is the Hammock Facelift?',
    faqAsia: 'ASIA syndrome symptoms',
    liftQuestion: 'What is the Hammock Facelift technique?',
    asiaQuestion: 'What are the symptoms of ASIA syndrome?',
    placeholder: 'Type your question here...',
    summary: 'Summary',
    send: 'Send message',
    close: 'Close chat',
    whatsappMessage: 'Hello, I would like to schedule a consultation with Dr. Andrés Pérez.',
    responseLanguage: 'Always reply in English.',
  },
  'pt-BR': {
    greeting: 'Olá! Sou a assistente médica do Dr. Andrés Pérez Nieto. Conte-me: qual procedimento você gostaria de conhecer ou que dúvidas tem sobre o seu caso?',
    connectionError: 'Desculpe, tive um problema de conexão. Você poderia perguntar novamente?',
    systemError: 'Desculpe, ocorreu um erro no sistema. Fale conosco pelo WhatsApp para receber ajuda.',
    tooltip: 'Tem dúvidas? Fale comigo! 💬',
    assistant: 'Assistente virtual com IA',
    disclaimer: 'Esta IA oferece informações educativas. Ela não substitui um diagnóstico nem uma consulta com o Dr. Andrés Pérez.',
    whatsapp: 'Agendar pelo WhatsApp',
    faqLift: 'O que é o lifting Hamaca?',
    faqAsia: 'Sintomas da síndrome ASIA',
    liftQuestion: 'Qual é a técnica do lifting facial Hamaca?',
    asiaQuestion: 'Quais são os sintomas da síndrome ASIA?',
    placeholder: 'Escreva sua pergunta aqui...',
    summary: 'Resumo',
    send: 'Enviar mensagem',
    close: 'Fechar conversa',
    whatsappMessage: 'Olá, gostaria de agendar uma avaliação com o Dr. Andrés Pérez.',
    responseLanguage: 'Responda sempre em português brasileiro.',
  },
  fr: {
    greeting: 'Bonjour ! Je suis l’assistante médicale du Dr Andrés Pérez Nieto. Parlez-moi de l’intervention qui vous intéresse ou des questions que vous vous posez sur votre situation.',
    connectionError: 'Désolée, un problème de connexion est survenu. Pourriez-vous me reposer votre question ?',
    systemError: 'Désolée, une erreur système est survenue. Vous pouvez nous contacter directement sur WhatsApp pour obtenir de l’aide.',
    tooltip: 'Une question ? Demandez-moi ! 💬',
    assistant: 'Assistante virtuelle IA',
    disclaimer: 'Cette IA fournit des informations éducatives. Elle ne remplace ni un diagnostic ni une consultation avec le Dr Andrés Pérez.',
    whatsapp: 'Prendre rendez-vous sur WhatsApp',
    faqLift: 'Qu’est-ce que le lifting Hamaca ?',
    faqAsia: 'Symptômes du syndrome ASIA',
    liftQuestion: 'Quelle est la technique du lifting Hamaca ?',
    asiaQuestion: 'Quels sont les symptômes du syndrome ASIA ?',
    placeholder: 'Écrivez votre question ici...',
    summary: 'Résumé',
    send: 'Envoyer le message',
    close: 'Fermer la conversation',
    whatsappMessage: 'Bonjour, je souhaiterais prendre rendez-vous avec le Dr Andrés Pérez.',
    responseLanguage: 'Répondez toujours en français.',
  },
  de: {
    greeting: 'Hallo! Ich bin die medizinische Assistentin von Dr. Andrés Pérez Nieto. Sagen Sie mir: Welchen Eingriff möchten Sie besprechen oder welche Fragen haben Sie zu Ihrem Fall?',
    connectionError: 'Entschuldigung, es gab ein Verbindungsproblem. Könnten Sie mich noch einmal fragen?',
    systemError: 'Entschuldigung, ein Systemfehler ist aufgetreten. Kontaktieren Sie uns direkt über WhatsApp, damit wir Ihnen helfen können.',
    tooltip: 'Haben Sie Fragen? Fragen Sie mich! 💬',
    assistant: 'KI-Virtualassistentin',
    disclaimer: 'Diese KI bietet medizinische Bildungsinformationen. Sie ersetzt weder eine Diagnose noch eine Beratung durch Dr. Andrés Pérez.',
    whatsapp: 'Termin über WhatsApp buchen',
    faqLift: 'Was ist das Hamaca-Facelifting?',
    faqAsia: 'Symptome des ASIA-Syndroms',
    liftQuestion: 'Wie funktioniert die Technik des Hamaca-Facelifts?',
    asiaQuestion: 'Welche Symptome hat das ASIA-Syndrom?',
    placeholder: 'Schreiben Sie hier Ihre Frage...',
    summary: 'Zusammenfassung',
    send: 'Nachricht senden',
    close: 'Gespräch schließen',
    whatsappMessage: 'Hallo, ich möchte gern einen Beratungstermin bei Dr. Andrés Pérez vereinbaren.',
    responseLanguage: 'Antworten Sie immer auf Deutsch.',
  },
  it: {
    greeting: 'Ciao! Sono l’assistente medica virtuale del Dr. Andrés Pérez Nieto. Quale intervento vorresti conoscere o quali dubbi hai sul tuo caso?',
    connectionError: 'Mi dispiace, si è verificato un problema di connessione. Potresti ripetere la domanda?',
    systemError: 'Mi dispiace, si è verificato un errore nel sistema. Puoi contattarci direttamente su WhatsApp.',
    tooltip: 'Hai domande? Chiedimi! 💬',
    assistant: 'Assistente virtuale IA',
    disclaimer: 'Questa IA offre informazioni educative. Non sostituisce una diagnosi o una consulenza con il Dr. Andrés Pérez.',
    whatsapp: 'Prenota su WhatsApp',
    faqLift: 'Cos’è il lifting Hamaca?',
    faqAsia: 'Sintomi della sindrome ASIA',
    liftQuestion: 'Qual è la tecnica del lifting Hamaca?',
    asiaQuestion: 'Quali sono i sintomi della sindrome ASIA?',
    placeholder: 'Scrivi qui la tua domanda...',
    summary: 'Riepilogo',
    send: 'Invia messaggio',
    close: 'Chiudi conversazione',
    whatsappMessage: 'Ciao, vorrei prenotare una consulenza con il Dr. Andrés Pérez.',
    responseLanguage: 'Rispondi sempre in italiano.',
  },
  'zh-CN': {
    greeting: '您好！我是 Andrés Pérez Nieto 博士的医疗虚拟助手。请告诉我您感兴趣的手术项目，或您对当前情况有什么疑问？',
    connectionError: '抱歉，连接出现问题。您可以再问一次吗？',
    systemError: '抱歉，系统出现错误。您可以直接通过 WhatsApp 联系我们以获得帮助。',
    tooltip: '有疑问吗？请问我！💬',
    assistant: 'AI虚拟助手',
    disclaimer: '此AI提供教育性信息，不能替代诊断或与 Andrés Pérez 博士的面诊咨询。',
    whatsapp: '通过WhatsApp预约',
    faqLift: '什么是吊床式提升术？',
    faqAsia: 'ASIA综合征的症状',
    liftQuestion: '吊床式面部提升术采用什么技术？',
    asiaQuestion: 'ASIA综合征有哪些症状？',
    placeholder: '请在这里输入您的问题...',
    summary: '总结',
    send: '发送消息',
    close: '关闭对话',
    whatsappMessage: '您好，我想预约 Andrés Pérez 博士的面诊咨询。',
    responseLanguage: '请始终使用简体中文回答。',
  },
  ja: {
    greeting: 'こんにちは！Andrés Pérez Nieto医師の医療バーチャルアシスタントです。ご希望の施術や、ご相談の症状について教えてください。',
    connectionError: '申し訳ありません。接続に問題が発生しました。もう一度お尋ねください。',
    systemError: '申し訳ありません。システムエラーが発生しました。WhatsAppから直接お問い合わせください。',
    tooltip: 'ご不明な点はありますか？お問い合わせください！💬',
    assistant: 'AIバーチャルアシスタント',
    disclaimer: 'このAIは教育目的の情報を提供します。診断やAndrés Pérez医師による診察の代わりにはなりません。',
    whatsapp: 'WhatsAppで予約',
    faqLift: 'ハンモックフェイスリフトとは？',
    faqAsia: 'ASIA症候群の症状',
    liftQuestion: 'ハンモックフェイスリフトの技術について教えてください',
    asiaQuestion: 'ASIA症候群の症状は？',
    placeholder: 'こちらに質問を入力してください...',
    summary: '概要',
    send: 'メッセージを送信',
    close: '会話を閉じる',
    whatsappMessage: 'こんにちは。Andrés Pérez医師のカウンセリング予約を希望しています。',
    responseLanguage: '必ず日本語で回答してください。',
  },
  ar: {
    greeting: 'مرحبًا! أنا المساعدة الطبية الافتراضية للدكتور Andrés Pérez Nieto. أخبرني بالإجراء الذي يهمّك أو الأعراض التي تودّ الاستفسار عنها.',
    connectionError: 'عذرًا، حدثت مشكلة في الاتصال. يُرجى المحاولة مرة أخرى.',
    systemError: 'عذرًا، حدث خطأ في النظام. يمكنك التواصل معنا مباشرة عبر WhatsApp.',
    tooltip: 'هل لديك أسئلة؟ اسألني! 💬',
    assistant: 'المساعد الافتراضي بالذكاء الاصطناعي',
    disclaimer: 'يقدّم هذا الذكاء الاصطناعي معلومات تعليمية فقط ولا يغني عن التشخيص أو عن استشارة الدكتور Andrés Pérez.',
    whatsapp: 'احجز عبر WhatsApp',
    faqLift: 'ما هو شد الوجه بتقنية الأرجوحة؟',
    faqAsia: 'أعراض متلازمة ASIA',
    liftQuestion: 'ما التقنية المستخدمة في شد الوجه بتقنية الأرجوحة؟',
    asiaQuestion: 'ما هي أعراض متلازمة ASIA؟',
    placeholder: 'اكتب سؤالك هنا...',
    summary: 'ملخص',
    send: 'إرسال الرسالة',
    close: 'إغلاق المحادثة',
    whatsappMessage: 'مرحبًا، أودّ حجز استشارة مع الدكتور Andrés Pérez.',
    responseLanguage: 'أجب دائمًا باللغة العربية الفصحى.',
  },
  ko: {
    greeting: '안녕하세요! Andrés Pérez Nieto 박사의 의료 상담 도우미입니다. 어떤 시술에 관심이 있으신가요? 현재 상황에 대해 궁금한 점이 있으신가요?',
    connectionError: '죄송합니다. 연결에 문제가 생겼습니다. 다시 질문해 주시겠어요?',
    systemError: '죄송합니다. 시스템 오류가 발생했습니다. 도움이 필요하시면 WhatsApp으로 직접 문의해 주세요.',
    tooltip: '궁금한 점이 있으신가요? 물어보세요! 💬',
    assistant: 'AI 가상 상담 도우미',
    disclaimer: '이 AI는 교육 목적의 정보를 제공합니다. 진단이나 Andrés Pérez 박사와의 진료 상담을 대신하지 않습니다.',
    whatsapp: 'WhatsApp으로 예약하기',
    faqLift: '해먹 안면거상술이란 무엇인가요?',
    faqAsia: 'ASIA 증후군 증상',
    liftQuestion: '해먹 안면거상술은 어떤 방식으로 진행되나요?',
    asiaQuestion: 'ASIA 증후군의 증상은 무엇인가요?',
    placeholder: '질문을 입력해 주세요...',
    summary: '요약',
    send: '메시지 보내기',
    close: '대화 닫기',
    whatsappMessage: '안녕하세요. Andrés Pérez 박사와 상담 예약을 하고 싶습니다.',
    responseLanguage: '항상 한국어로 답변해 주세요.',
  },
} as const;

function getChatCopy(locale: string) {
  if (locale === 'es' || locale === 'en' || locale === 'pt-BR' || locale === 'fr' || locale === 'de' || locale === 'it' || locale === 'zh-CN' || locale === 'ja' || locale === 'ar' || locale === 'ko') {
    return CHAT_COPY[locale];
  }

  throw new Error(`Unsupported locale in chat: ${locale}`);
}

function parseMarkdown(text: string) {
  if (!text) return null;
  
  // Split text by lines and clean empty trailing lines
  const rawLines = text.split('\n');
  const elements: React.ReactNode[] = [];
  let currentList: React.ReactNode[] = [];

  const renderFormattedText = (rawText: string) => {
    // Process bold (**text**) and clean inline formatting
    const segments = rawText.split('**');
    return segments.map((seg, idx) => {
      if (idx % 2 === 1) {
        return <strong key={idx} className="font-bold text-blue-950">{seg}</strong>;
      }
      return seg;
    });
  };

  const flushList = () => {
    if (currentList.length > 0) {
      elements.push(
        <ul key={`ul-${elements.length}`} className="my-2 space-y-1.5 pl-5 list-disc text-gray-700">
          {currentList}
        </ul>
      );
      currentList = [];
    }
  };

  rawLines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList();
      return;
    }

    // Check if line is a bullet item (*, -, •, or 1., 2.)
    const isBullet = /^(\*|-|•|\d+\.)\s+/.test(trimmed);

    if (isBullet) {
      const cleanContent = trimmed.replace(/^(\*|-|•|\d+\.)\s+/, '').trim();
      if (cleanContent) {
        currentList.push(
          <li key={`li-${index}`} className="text-gray-700 leading-snug pl-1">
            {renderFormattedText(cleanContent)}
          </li>
        );
      }
    } else {
      flushList();
      elements.push(
        <p key={`p-${index}`} className="my-2 text-gray-800 leading-relaxed">
          {renderFormattedText(trimmed)}
        </p>
      );
    }
  });

  flushList();
  return elements;
}

export default function FloatingChat() {
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const sessionIdRef = useRef<string>('');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const copy = getChatCopy(locale);

  // Initialize unique session ID
  useEffect(() => {
    if (!sessionIdRef.current) {
      sessionIdRef.current = 'session_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now().toString(36);
    }
  }, []);

  const handleOpenChat = () => {
    setIsOpen(true);
    trackEvent('chat_opened');
  };

  const handleCloseChat = () => {
    setIsOpen(false);
    trackEvent('chat_closed');
  };

  useEffect(() => {
    // Welcome message
    setMessages([
      {
        role: 'model',
        text: copy.greeting
      }
    ]);
  }, [copy.greeting]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    // Track user message in GA4
    trackEvent('chat_message_sent', {
      query_length: userText.length,
      query_preview: userText.slice(0, 100),
    });

    try {
      // Build the chat history for Gemini API
      const formattedContents = messages.map(msg => ({
        role: msg.role === 'model' ? 'model' : 'user',
        parts: [{ text: msg.text }]
      }));
      
      // Append the latest user message
      formattedContents.push({
        role: 'user',
        parts: [{ text: userText }]
      });

      const systemPrompt = `
        Eres la asistente virtual médica del Dr. Andrés Pérez Nieto, cirujano plástico certificado en Bogotá, Colombia (Santa Ana Medical Center), con más de 30 años de experiencia y miembro de la SCCP e ISAPS.

        FILOSOFÍA Y ENFOQUE:
        - Especialista en rejuvenecimiento facial estructural y natural (Método Hamaca® y Deep Plane sub-SMAS), blefaroplastia de preservación grasa, lipofilling celular y explantación mamaria segura.
        - Enfoque: No estirar la piel (evitar aspecto operado o "efecto acordeón"), sino restaurar la arquitectura profunda.

        REGLAS DE RESPUESTA:
        1. CONCISIÓN Y FLUIDEZ: Responde de forma directa, cálida y profesional en 2 o 3 párrafos breves (máximo 120-140 palabras). Evita textos kilométricos o redundancias.
        2. TRANSPARENCIA EN PRECIOS Y VALOR DE LA CONSULTA:
           - Si preguntan por costos, da rangos aproximados reales en Bogotá para orientar al paciente:
             * Blefaroplastia: Aprox. $4.000.000 a $7.500.000 COP ($1.200 - $2.000 USD). Explica que en la consulta el Dr. Andrés evalúa si el exceso es solo piel o bolsas grasas profundas (para aplicar técnica de preservación grasa y evitar miradas hundidas).
             * Lifting Facial Hamaca / Deep Plane: Aprox. $20.000.000 a $32.000.000 COP ($5.500 - $8.500 USD). Explica que en la valoración se analiza el vector de suspensión del SMAS y la línea mandibular para un resultado 100% natural.
             * Lip Lift: Aprox. $4.000.000 a $6.000.000 COP ($1.000 - $1.500 USD).
             * Explantación Mamaria: Aprox. $14.000.000 a $24.000.000 COP ($3.500 - $6.000 USD).
        3. INVITACIÓN PRECISA A LA VALORACIÓN:
           - Invita a agendar una valoración personalizada con el Dr. Andrés, presencial en Santa Ana Medical Center o virtual para pacientes fuera de Bogotá/Colombia, mediante WhatsApp (+57 316 495 3755). Redacta la invitación en el idioma indicado abajo.
        4. UNA SOLA PREGUNTA DE CIERRE: Termina con una sola pregunta breve y cercana, redactada en el idioma indicado abajo.

        ${copy.responseLanguage}
      `;

      const response = await fetch(
        '/api/chat/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            geminiPayload: {
              contents: formattedContents,
              systemInstruction: {
                parts: [{ text: systemPrompt }]
              },
              generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 1500,
              }
            },
            metadata: {
              sessionId: sessionIdRef.current,
              pageUrl: typeof window !== 'undefined' ? window.location.pathname : '/',
              userMessage: userText,
              locale,
            }
          }),
        }
      );

      const data = await response.json();
      const modelText = data.candidates?.[0]?.content?.parts?.[0]?.text || copy.connectionError;
      
      setMessages(prev => [...prev, { role: 'model', text: modelText }]);
    } catch (error) {
      console.error('Error fetching from Gemini API:', error);
      setMessages(prev => [...prev, { role: 'model', text: copy.systemError }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 font-sansation">
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={handleOpenChat}
          className="relative group bg-gradient-to-tr from-blue-900 to-blue-950 text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-transform duration-300 flex items-center justify-center border border-blue-800"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
          </span>
          <div className="absolute left-16 bg-white text-blue-950 px-4 py-2 rounded-2xl shadow-xl text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-gray-100 pointer-events-none">
            {copy.tooltip}
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[360px] sm:w-[400px] h-[550px] bg-white rounded-3xl shadow-2xl flex flex-col border border-gray-100 overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-900 to-blue-950 p-4 text-white flex items-center justify-between border-b border-blue-950">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                <Sparkles className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h3 className="font-prototype text-base font-normal leading-none mb-1">Dr. Andrés Pérez</h3>
                <span className="text-[10px] text-blue-200 tracking-wider flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
                  {copy.assistant}
                </span>
              </div>
            </div>
            <button 
              onClick={handleCloseChat}
              aria-label={copy.close}
              className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Warning Banner */}
          <div className="bg-amber-50 border-b border-amber-100 p-2.5 text-[11px] text-amber-800 flex gap-2 items-start">
            <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="leading-tight">
              {copy.disclaimer}
            </p>
          </div>

          {/* Messages Body */}
          <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50/50">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white ${msg.role === 'user' ? 'bg-blue-600' : 'bg-blue-900'}`}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                </div>
                <div>
                  <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-blue-900 text-white rounded-tr-none' 
                      : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'
                  }`}>
                    {msg.role === 'model' ? parseMarkdown(msg.text) : msg.text}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-2 max-w-[85%]">
                <div className="w-8 h-8 rounded-full bg-blue-900 flex items-center justify-center text-white">
                  <Sparkles className="w-4 h-4 animate-spin" />
                </div>
                <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-blue-950 rounded-full animate-bounce animate-duration-1000" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 bg-blue-950 rounded-full animate-bounce animate-duration-1000" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 bg-blue-950 rounded-full animate-bounce animate-duration-1000" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick CTAs */}
          <div className="px-4 py-2 bg-white border-t border-gray-100 flex gap-2 overflow-x-auto scrollbar-none whitespace-nowrap">
            <a 
              href={`https://wa.me/573164953755?text=${encodeURIComponent(copy.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent('chat_whatsapp_click', {
                  source: 'chat_bottom_cta_button',
                  label: copy.whatsapp,
                });
                // Log WhatsApp conversion to backend for Google Sheets
                fetch('/api/chat/log/', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    sessionId: sessionIdRef.current,
                    pageUrl: typeof window !== 'undefined' ? window.location.pathname : '/',
                    userMessage: `🟢 [CONVERSIÓN]: ${copy.whatsapp}`,
                    botReply: 'Transferido al WhatsApp del Dr. Andrés (+57 316 495 3755)',
                    locale,
                  }),
                }).catch(() => {});
              }}
              className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs px-3 py-1.5 rounded-full font-bold border border-emerald-200 transition-colors flex items-center gap-1.5"
            >
              🟢 {copy.whatsapp}
            </a>
            <button
              onClick={() => {
                const q = copy.liftQuestion;
                trackEvent('chat_quick_faq_click', { question: q });
                setInputValue(q);
              }}
              className="bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs px-3 py-1.5 rounded-full border border-blue-100 transition-colors"
            >
              {copy.faqLift}
            </button>
            <button
              onClick={() => {
                const q = copy.asiaQuestion;
                trackEvent('chat_quick_faq_click', { question: q });
                setInputValue(q);
              }}
              className="bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs px-3 py-1.5 rounded-full border border-blue-100 transition-colors"
            >
              {copy.faqAsia}
            </button>
          </div>

          {/* Form Input */}
          <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={copy.placeholder}
              className="flex-grow bg-slate-100 border border-transparent rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-blue-900 focus:bg-white transition-all text-gray-800"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              aria-label={copy.send}
              className="bg-blue-900 text-white p-2.5 rounded-full hover:bg-blue-950 transition-colors disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </div>
  );
}
