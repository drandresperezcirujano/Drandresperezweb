'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function PapelSmasRejuvenecimientoPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, que alegria saudar novamente neste espaço educativo da Academia Dr. Face. Hoje, antes de iniciar nossa jornada de cirurgias no Santa Ana Medical Center em Bogotá, compartilhamos um cafezinho bem quente para despertar os sentidos e nos unimos em oração matinal para encomendar ao Senhor nosso trabalho, pedindo que derrame luz e precisão em nossas mãos para o cuidado de cada paciente.
        </p>
        
        <p className="mb-6">
          Hoje vamos abordar uma sigla que qualquer pessoa interessada em rejuvenescimento facial deve conhecer: <strong>o SMAS</strong>. Na cirurgia plástica, o SMAS tem papel importante na sustentação dos tecidos faciais.
        </p>

        <blockquote className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900 font-sansation">
          &quot;Não estico rostos. Restauro o sistema de sustentação facial.&quot;
        </blockquote>
      </div>

      <h2 id="que-es" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        O que é o SMAS e qual é sua função no rosto?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        O SMAS (sistema músculo-aponeurótico superficial) é uma membrana fibromuscular fina, mas resistente, que reveste os músculos da expressão facial e transmite movimento entre a musculatura profunda e a pele, contribuindo para a firmeza e a aparência jovem do rosto.
      </p>
      <p className="mb-6">
        Anatomicamente, o SMAS contribui para a unidade estrutural do rosto. É uma camada contínua que se estende da região frontal (gálea) até o pescoço, onde se continua com o músculo platisma. Quando sorrimos ou gesticulamos, o SMAS transmite esse movimento à pele. Com o passar dos anos, esse tecido se alonga e perde firmeza, acompanhando a descida da gordura das bochechas e dos tecidos da mandíbula.
      </p>

      <h2 id="beneficios" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Por que o SMAS é a chave para evitar um rosto &quot;operado&quot;?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        Ao suspender a camada profunda do SMAS, em vez de tracionar a pele superficial, o cirurgião pode reposicionar os volumes faciais descendentes com um vetor vertical, reduzindo a necessidade de esticar a pele de maneira agressiva.
      </p>
      <p className="mb-6">
        Estudos publicados em <em>Facial Plastic Surgery</em> (2018) indicam que a pele é elástica e não sustenta sozinha os tecidos da face. Se for usada como principal estrutura de tração, o resultado pode ficar distorcido horizontalmente. O SMAS, por sua vez, é uma estrutura mais firme. Ao ancorá-lo e suturá-lo em um vetor de reposicionamento adequado, a pele pode se acomodar sobre ele com menos tensão.
      </p>

      <div className="my-8 max-w-xl mx-auto">
        <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-video bg-blue-950">
          <video 
            controls 
            playsInline 
            className="w-full h-full object-cover"
            poster="/images/todos/toma.webp"
          >
            <source src="/images/videos/Miniliftingdeepplane.mp4" type="video/mp4" />
            <source src="/images/videos/Miniliftingdeepplane.webm" type="video/webm" />
            O seu navegador não suporta o elemento de vídeo.
          </video>
        </div>
        <p className="text-xs text-center text-gray-500 mt-2">
          Vídeo explicativo: Mobilização da camada fibromuscular do SMAS para um rejuvenescimento natural.
        </p>
      </div>

      <h2 id="candidatos" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Como se trabalha o SMAS no rejuvenescimento moderno?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        Nas cirurgias modernas de plano profundo (Deep Plane), dissecamos e liberamos cuidadosamente o SMAS de suas inserções ligamentares mais firmes para mobilizá-lo verticalmente em bloco. Isso restaura o suporte dos tecidos e rejuvenesce o contorno facial de forma natural.
      </p>
      <p className="mb-6">
        A abordagem sub-SMAS permite acessar a camada envolvida na descida dos tecidos faciais. Ao mobilizar esse retalho fibromuscular em bloco com a gordura (rejuvenescimento composto), é possível elevar o terço médio da face de maneira harmoniosa. Esse reposicionamento também pode melhorar a definição e o ângulo da mandíbula.
      </p>

      <blockquote className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900 font-sansation">
        &quot;Não procuro parecer uma pessoa diferente. Procuro que você volte a parecer.&quot;
      </blockquote>

      <hr className="my-10 border-gray-200" />

      <div className="bg-gray-100 p-8 rounded-3xl font-sansation">
        <h3 className="font-prototype text-lg text-blue-950 mb-4">Referências científicas</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li>
            <strong>[1] Mendelson BC.</strong> <em>Facelift anatomy, SMAS, retaining ligaments and facial spaces.</em> In: Aesthetic Plastic Surgery of the East Asian Face. 2009. BMJ Publishing Group.
          </li>
          <li>
            <strong>[2] Facial Plastic Surgery Procedures.</strong> <em>The Utility of Superficial Musculoaponeurotic System Flaps in Facelift Procedures.</em> PubMed / FP Clin. 2018. PMID: 29668506.
          </li>
          <li>
            <strong>[3] Raggio BS, et al.</strong> <em>Anatomical analysis of the Superficial Musculoaponeurotic System and its importance in deep plane rhytidectomy.</em> Plast Reconstr Surg. 2021.
          </li>
        </ul>
      </div>
    </>
  );
}
