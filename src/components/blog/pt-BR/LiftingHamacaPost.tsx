'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function LiftingHamacaPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, sejam bem-vindos. É uma alegria ter vocês acompanhando este artigo. Como já é tradição em nosso consultório, tomei um cafezinho e fizemos nossa oração da manhã, colocando nosso conhecimento a serviço do seu bem-estar.
        </p>
        
        <p className="mb-6">
          Hoje quero falar sobre minha técnica autoral: o <strong>Lifting Hamaca</strong> (conhecido internacionalmente como <em>Hammock Lift</em>). É um procedimento do qual me orgulho, resultado de anos de aperfeiçoamento no rejuvenescimento do pescoço e do contorno oval do rosto.
        </p>

        <div className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900">
          &quot;Muitas pacientes me dizem: 'Doutor, gosto do meu rosto, mas meu pescoço revela minha idade e não quero cicatrizes visíveis nem ficar com a pele repuxada'. Para elas, desenvolvi esta técnica, buscando suspender e sustentar os tecidos com naturalidade.&quot;
        </div>
      </div>

      <h2 id="que-es" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        O que é a técnica de Lifting em Hamaca (Hammock Lift)?
      </h2>
      <p className="mb-6">
        O <strong>Lifting Hamaca</strong> é uma evolução da cirurgia de plano profundo (Deep Plane Facelift). O conceito é simples: utilizamos as estruturas fibrosas e musculares profundas do próprio pescoço da paciente para criar uma espécie de rede de suspensão que sustenta os tecidos para cima.
      </p>
      <p className="mb-6">
        Em vez de esticar a pele ou colocar fios de sustentação externos (que podem se romper ou ser reabsorvidos rapidamente), realizamos uma dissecção anatômica cuidadosa no plano muscular do pescoço (platisma). Criamos vetores de suspensão cruzados e fixamos os tecidos em estruturas estáveis atrás da orelha. Isso forma uma rede interna de sustentação que redefine o ângulo cervicofacial.
      </p>

      <h2 id="beneficios" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Por que o Lifting em Hamaca supera as técnicas tradicionais?
      </h2>
      <p className="mb-6">
        Quando comparamos essa abordagem com os liftings faciais clássicos, destacam-se os seguintes benefícios clínicos e estéticos:
      </p>
      
      <ul className="space-y-4 mb-6 pl-6 border-l-2 border-blue-200 font-sansation">
        <li>
          <strong className="text-blue-950 block">Definição do pescoço:</strong> A papada e as bandas verticais do platisma são tratadas ao tensionar a estrutura interna de um lado a outro.
        </li>
        <li>
          <strong className="text-blue-950 block">Naturalidade (sem aspecto repuxado):</strong> Como a tensão fica na estrutura muscular profunda, a pele do rosto e do pescoço cicatriza sem tração horizontal. A técnica não altera o formato da boca nem as expressões.
        </li>
        <li>
          <strong className="text-blue-950 block">Cicatrizes discretas:</strong> As incisões são posicionadas nos contornos da cartilagem da orelha e atrás do lóbulo, ficando pouco perceptíveis.
        </li>
        <li>
          <strong className="text-blue-950 block">Duração a longo prazo:</strong> Por ser uma mudança anatômica e muscular, os resultados podem se manter estáveis por 10 a 12 anos, enquanto o envelhecimento segue seu curso natural.
        </li>
      </ul>

      <h2 id="candidatos" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Quem é a candidata ideal para o Hammock Lift?
      </h2>
      <p className="mb-6">
        Esta técnica é especialmente indicada para pessoas (homens e mulheres) a partir dos 45 anos que apresentam:
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600">
        <li>Perda de definição da linha mandibular (formação de jowls).</li>
        <li>Acúmulo de gordura ou flacidez no pescoço (pescoço de peru).</li>
        <li>Presença de bandas musculares verticais marcadas ao falar.</li>
        <li>Desejo de rejuvenescer o terço inferior do rosto sem parecer operado ou artificial.</li>
      </ul>

      <h2 id="recuperacion" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        A montanha-russa do pós-operatório
      </h2>
      <p className="mb-6">
        Como em qualquer cirurgia facial, o pós-operatório requer paciência. Eu sempre falo da <strong>montanha-russa inflamatória</strong>. Nos primeiros 5 a 7 dias, é possível sentir ajuste ou tensão no pescoço, o que é esperado após a suspensão profunda.
      </p>
      <p className="mb-6">
        Não realizamos massagens agressivas. Recomendamos repouso postural (dormir com o tronco elevado) e crioterapia controlada. No 12º dia, a maior parte do edema terá diminuído, e o pescoço poderá parecer mais definido e jovem. Para ler os detalhes anatômicos desta técnica e ver depoimentos de pacientes, acesse nossa página sobre{' '}
        <Link href="/procedimientos/lifting-facial-hamaca" className="text-blue-500 hover:underline font-semibold">
          Lifting facial Hamaca em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
