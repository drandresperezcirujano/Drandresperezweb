'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function LigamentosFacialesOlvidadosPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá a todos, é uma alegria recebê-los novamente na Academia Dr. Face. Hoje, antes de começar as consultas no Santa Ana Medical Center, em Bogotá, tomamos um cafezinho recém-passado e fazemos nossa oração matinal, confiando a Deus nossas cirurgias e os pacientes do dia e pedindo sabedoria para oferecer o melhor cuidado possível.
        </p>
        
        <p className="mb-6">
          Hoje vamos falar de estruturas microscópicas, mas muito importantes no envelhecimento facial: <strong>os ligamentos de sustentação</strong>. Embora raramente sejam discutidos fora do meio especializado em cirurgia plástica, esses ligamentos ajudam a reposicionar naturalmente as maçãs do rosto, as bochechas e o pescoço.
        </p>

        <blockquote className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900 font-sansation">
          &quot;Não estico rostos. Restauro o sistema de sustentação facial.&quot;
        </blockquote>
      </div>

      <h2 id="que-es" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        O que são os ligamentos de sustentação facial e qual é sua função?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        Os ligamentos de sustentação facial são faixas fibrosas e rígidas que conectam as estruturas ósseas profundas do rosto à pele superficial. Formadas por colágeno e elastina, funcionam como âncoras que ajudam a conter a descida dos tecidos causada pela gravidade.
      </p>
      <p className="mb-6">
        Imagine esses ligamentos como os pilares de uma ponte suspensa: eles mantêm as camadas musculares e os compartimentos de gordura em sua posição anatômica. Entre os mais conhecidos estão os ligamentos zigomático (na região das maçãs do rosto) e massetérico (na bochecha). Quando somos jovens, essas âncoras são firmes e curtas, mantendo as maçãs do rosto projetadas e a linha mandibular definida.
      </p>

      <h2 id="con-pexia" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Como os ligamentos influenciam a flacidez do rosto?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        Com o passar do tempo, os ligamentos de sustentação facial se alongam e enfraquecem progressivamente, em parte devido à reabsorção óssea e à gravidade. Com isso, os compartimentos superficiais de gordura podem descer e formar bolsas, sulcos profundos e jowls na linha mandibular.
      </p>
      <p className="mb-6">
        Estudos liderados pela Dra. Silva (2022) e pelo Dr. Bryan Mendelson mostram que o envelhecimento não ocorre simplesmente porque a pele se estica. O enfraquecimento dessas âncoras internas permite que os tecidos desçam. Ao fazê-lo, eles encontram ligamentos inferiores mais rígidos, como o mandibular, e podem se acumular, acentuando o sulco nasogeniano e as incômodas &quot;bolsas de marionete&quot; nos cantos da boca.
      </p>

      <div className="my-8 max-w-xl mx-auto">
        <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-video bg-blue-950">
          <video 
            controls 
            playsInline 
            className="w-full h-full object-cover"
            poster="/images/todos/toma.webp"
          >
            <source src="/images/videos/efecto-hamaca-mejillas-cuello.mp4" type="video/mp4" />
            <source src="/images/videos/efecto-hamaca-mejillas-cuello.webm" type="video/webm" />
            Seu navegador não oferece suporte ao elemento de vídeo.
          </video>
        </div>
        <p className="text-xs text-center text-gray-500 mt-2">
          Vídeo explicativo: liberação e reposicionamento dos ligamentos de sustentação pelo Método Hamaca®.
        </p>
      </div>

      <h2 id="sin-pexia" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Por que o Deep Plane libera esses ligamentos durante a cirurgia?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        A liberação cirúrgica cuidadosa dos ligamentos de sustentação é indispensável para mobilizar e elevar com segurança, no sentido vertical, o plano profundo do SMAS e da gordura, evitando tensão artificial ou pouco estética sobre a pele do rosto.
      </p>
      <p className="mb-6">
        Se o cirurgião tenta elevar as bochechas ou tensionar o SMAS sem antes liberar esses ligamentos rígidos, os tecidos encontram resistência e não se elevam. O lifting tradicional contorna essa dificuldade tracionando a pele, o que pode produzir resultados pouco naturais. No Lifting Hamaca Deep Plane®, acessamos o espaço sub-SMAS, liberamos essas faixas de colágeno e reposicionamos o SMAS sem tensão, recuperando o viço e o contorno natural do rosto.
      </p>

      <blockquote className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900 font-sansation">
        &quot;A cirurgia mais bonita é aquela que ninguém identifica como cirurgia.&quot;
      </blockquote>

      <hr className="my-10 border-gray-200" />

      <div className="bg-gray-100 p-8 rounded-3xl font-sansation">
        <h3 className="font-prototype text-lg text-blue-950 mb-4">Referências científicas</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li>
            <strong>[1] Mendelson BC.</strong> <em>Facelift anatomy, SMAS, retaining ligaments and facial spaces.</em> In: Aesthetic Plastic Surgery of the East Asian Face. 2009. BMJ Publishing Group.
          </li>
          <li>
            <strong>[2] Silva FBR, et al.</strong> <em>Facial retention ligaments: a clinical considerations review.</em> Research, Society and Development. 2022. JOI: <a href="https://doi.org/10.33448/rsd-v11i12.31588" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">10.33448/rsd-v11i12.31588</a>.
          </li>
          <li>
            <strong>[3] Raggio BS, Patel BC.</strong> <em>Retaining Ligaments of the Face.</em> StatPearls Publishing. 2023. PMID: 31536277.
          </li>
        </ul>
      </div>
    </>
  );
}
