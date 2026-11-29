'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function LiftingFacialPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, sejam bem-vindos. Acabei de tomar um cafezinho para recarregar as energias e, como sempre, depois de colocar minhas mãos e minha equipe nas mãos de Deus em uma breve oração, sento-me para escrever a vocês de coração. O objetivo deste artigo é oferecer informações honestas, claras e humanas sobre o que realmente acontece hoje na cirurgia estética facial.
        </p>
        
        <div className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900">
          &quot;Um dos maiores receios que meus pacientes compartilham na consulta, como minhas queridas Martica e Consuelito, é ficar com uma expressão artificial. Eles me dizem: 'Doutor, não quero parecer assustada o tempo todo'. E têm toda a razão.&quot;
        </div>

        <p className="mb-6">
          Para o lifting facial e o rejuvenescimento facial, a tendência em 2026 aponta claramente para a <strong>naturalidade</strong>, com foco no reposicionamento profundo dos tecidos e em protocolos combinados que priorizam a estrutura, a qualidade da pele e o volume, muito mais do que simplesmente &quot;esticar a pele&quot; de forma visível.
        </p>
        <p className="mb-6">
          Vamos descobrir como rejuvenescer seu rosto e devolver-lhe o viço e a luminosidade sem que você deixe de ser quem é.
        </p>

        {/* Vídeo explicativo principal */}
        <div className="my-8 rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-gray-50 max-w-2xl mx-auto">
          <iframe 
            className="w-full aspect-video" 
            src="https://www.youtube.com/embed/RgR_Ba27dHc" 
            title="Explicação sobre rejuvenescimento facial" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowFullScreen
          ></iframe>
        </div>
      </div>

      <h2 id="que-es" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Lifting moderno: o que é o lifting facial atual e por que ele não deixa o rosto com aspecto &quot;repuxado&quot;?
      </h2>
      <p className="mb-6">
        O lifting facial moderno já não busca deixar o rosto “repuxado”, mas proporcionar um rejuvenescimento harmonioso, com resultados duradouros e naturais. No passado, as cirurgias se limitavam a tracionar a pele, o que criava o chamado efeito “túnel de vento”. Hoje, ciência e arte se unem para diferenciar claramente o simples estiramento da pele do reposicionamento dos planos profundos do rosto.
      </p>

      <ul className="space-y-4 mb-6 pl-6 border-l-2 border-blue-200">
        <li>
          <strong className="text-blue-950">A técnica Deep Plane (plano profundo):</strong> O <em>Deep Plane facelift</em>, ou lifting de plano profundo, consolidou-se como uma das principais técnicas de rejuvenescimento facial. Ao trabalhar abaixo dos músculos, liberamos os ligamentos e reposicionamos as estruturas que cederam sem tensionar a superfície da pele.
        </li>
        <li>
          <strong className="text-blue-950">Preservação da identidade:</strong> O objetivo final é ajudar os pacientes a parecerem mais jovens sem perder sua identidade facial.
        </li>
        <li>
          <strong className="text-blue-950">Lembre-se do efeito sanfona:</strong> os músculos da expressão dobram a pele quando sorrimos ou falamos. Por isso, sempre digo aos meus pacientes que não podemos nem devemos eliminar todas as rugas e linhas de expressão. Essas linhas contam nossa história e fazem parte da nossa humanidade. O objetivo é restaurar a sustentação, a tensão e o viço de forma muito natural.
        </li>
      </ul>

      {/* Video Ilustración 2D */}
      <div className="my-8 rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-gray-50 max-w-2xl mx-auto">
        <iframe 
          className="w-full aspect-video" 
          src="https://www.youtube.com/embed/Uy6DFSjWe1g" 
          title="Ilustraciones 2D Cirurgia Facial" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          allowFullScreen
        ></iframe>
      </div>

      <h2 id="tendencias" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Tendências para 2026 em rejuvenescimento facial: naturalidade em foco
      </h2>
      <p className="mb-6">
        Hoje, o rejuvenescimento pode ser feito com cirurgia de plano profundo, lipoinjeção, blefaroplastia e outros tratamentos complementares, sempre adaptados ao caso de cada paciente. Já não se trata de um procedimento isolado, mas de um plano de cuidado integral.
      </p>

      <ul className="space-y-5 my-6 font-sansation">
        <li className="flex items-start">
          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold mr-4 mt-1">✓</span>
          <div>
            <strong className="block text-blue-950">Cirurgias combinadas:</strong>
            <span className="text-gray-600 text-base">A tendência abrange o rejuvenescimento combinado, integrando o lifting, lipofilling, blefaroplastia, bioestimuladores e tecnologia avançada para melhorar tanto a pele quanto o suporte profundo. As tendências de 2026 incluem o Deep Plane, a preservação de ligamentos e a lipoinjeção facial.</span>
          </div>
        </li>
        <li className="flex items-start">
          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold mr-4 mt-1">✓</span>
          <div>
            <strong className="block text-blue-950">Pacientes mais jovens:</strong>
            <span className="text-gray-600 text-base">Cada vez mais pacientes procuram atendimento mais cedo para prevenir ou corrigir os primeiros sinais do envelhecimento. Há pessoas interessadas em liftings preventivos ou de manutenção facial, inclusive entre 30 e 45 anos. Elas buscam prevenção e evitam o excesso de preenchimentos.</span>
          </div>
        </li>
        <li className="flex items-start">
          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold mr-4 mt-1">✓</span>
          <div>
            <strong className="block text-blue-950">Resultados sutis e reais:</strong>
            <span className="text-gray-600 text-base">A naturalidade vem em primeiro lugar: buscamos menos volume artificial, menos exagero, mais harmonia e a preservação da expressão. Veículos de comunicação e portais especializados destacam essa mudança em direção à naturalidade e à precisão.</span>
          </div>
        </li>
      </ul>

      <h2 id="para-quien" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Para quem está indicado este rejuvenescimento integral?
      </h2>
      <p className="mb-6">
        Este procedimento pode ser indicado para pacientes com flacidez moderada ou acentuada, perda de definição no contorno mandibular (as conhecidas &quot;bochechas caídas&quot;), sulcos profundos, queda dos tecidos e aparência constante de cansaço facial.
      </p>
      <p className="mb-6">
        Se você mora na Colômbia ou nos visita do exterior, sabendo que Bogotá é referência em turismo médico, é importante entender que o resultado esperado é um rosto mais descansado, com contorno mais definido, menos flacidez e aparência mais fresca, sem perder sua expressão. <strong>Não vou lhe dar um &quot;rosto novo&quot;; minha promessa é uma restauração harmoniosa dos sinais do tempo.</strong>
      </p>

      <h2 id="complementos" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Complementos Perfeitos: Como complementar o Lifting Facial?
      </h2>
      <p className="mb-6">
        Como sempre explico nas consultas em Bogotá, o rosto deve ser considerado como um todo. Não adianta reposicionar o pescoço se o olhar continua triste ou se a pele está sem viço. Por isso, integramos:
      </p>
      <ul className="space-y-4 mb-6">
        <li>
          <strong className="text-blue-950">Lipofilling para recuperar o volume:</strong> Usamos enxertos da própria gordura do paciente, rica em células-tronco, para devolver o volume perdido e estimular a produção de colágeno. Convido você a ler sobre nosso{' '}
          <Link href="/procedimientos/lipofilling-celulas-madre" className="text-blue-500 hover:underline">
            lipofilling com células-tronco
          </Link>
          .
        </li>
        <li>
          <strong className="text-blue-950">Blefaroplastia para o olhar:</strong> Rejuvenescemos as pálpebras cansadas. Convido você a conhecer os detalhes da{' '}
          <Link href="/procedimientos/blefaroplastia" className="text-blue-500 hover:underline">
            cirurgia das pálpebras
          </Link>
          .
        </li>
        <li>
          <strong className="text-blue-950">Bioestimuladores e tecnologia:</strong> Utilizamos bioestimuladores para melhorar a qualidade da pele. Também recorremos a tratamentos complementares, como radiofrequência, HIFU, laser e ácido hialurônico estruturado, para a manutenção a longo prazo.
        </li>
      </ul>

      <h2 id="recuperacion" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        A realidade da recuperação: a montanha-russa do processo inflamatório
      </h2>
      <p className="mb-6">
        Minhas queridas pacientes, aqui falo com muita seriedade, mas também com proximidade. Entrar na sala de cirurgia é apenas o começo. Depois vem o que chamo de <em>montanha-russa do processo inflamatório</em>.
      </p>
      <p className="mb-6">
        Durante as primeiras semanas (fases aguda e subaguda), você poderá ficar inchada, com alguns hematomas e sensação de tensão na pele. Isso é normal. Nessa fase costuma aparecer o temido <strong>efeito lupa</strong>: você passa a se olhar no espelho todos os dias em busca de assimetrias e detalhes mínimos, por pura impaciência. Cuidado com isso!
      </p>

      <div className="grid md:grid-cols-2 gap-6 my-8 font-sansation">
        <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 shadow-sm">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 text-xl">❤️</div>
          <h4 className="font-prototype text-sm text-blue-950 mb-2">O ciclo de amor e ódio</h4>
          <p className="text-sm text-gray-600 leading-relaxed">
            Primeiro você fica feliz por ter feito a cirurgia; depois, se incomoda com o inchaço e com a paciência que o processo exige. Por fim, quando chega à fase tardia e os tecidos desincham, revelando um rosto bonito e natural, volta a gostar do resultado.
          </p>
        </div>
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 text-xl">❄️</div>
          <h4 className="font-prototype text-sm text-blue-950 mb-2">Cuidados e Crioterapia</h4>
          <p className="text-sm text-gray-600 leading-relaxed">
            Eu não recomendo a realização de massagens agressivas no rosto, mas gosto muito da utilização de frio (crioterapia) nos primeiros dias, o repouso com a cabeça elevada e, sobretudo, muita paciência.
          </p>
        </div>
      </div>
      
      <p className="mb-6">
        Se você vem do exterior, planejamos seu período de estadia em Bogotá para que possa voltar para casa com segurança.
      </p>

      <h2 id="testimonios" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Histórias reais: depoimentos de nossas pacientes
      </h2>
      <p className="mb-6">
        Não há melhor forma de entender o impacto de um lifting facial moderno do que ouvir quem já passou pelo processo. O bem-estar emocional após recuperar a harmonia facial é nossa maior recompensa. A seguir, compartilho as experiências de pacientes que confiaram seu rosto às nossas mãos:
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
        <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-gray-50">
          <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/8l85OsObzFg" title="Depoimento sobre lifting facial 1" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-gray-50">
          <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/nbnb8Yo7V0s" title="Depoimento sobre lifting facial 2" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-gray-50">
          <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/OkrDFJ7ly0E" title="Depoimento sobre lifting facial 3" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-gray-50">
          <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/jvDJ8tDS6lY" title="Depoimento sobre lifting facial 4" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
        </div>
        <div className="md:col-span-2 flex justify-center">
          <div className="w-full max-w-lg rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-gray-50">
            <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/BRFXQaAVKzg" title="Depoimento sobre lifting facial 5" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
          </div>
        </div>
      </div>
    </>
  );
}
