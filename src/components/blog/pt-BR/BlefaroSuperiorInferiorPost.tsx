'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function BlefaroSuperiorInferiorPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, sejam bem-vindos. Acabei de tomar meu cafezinho da manhã e entreguei nosso dia e nosso trabalho a Deus para falar sobre como rejuvenescer o olhar de forma harmoniosa.
        </p>
        
        <p className="mb-6">
          Quando os pacientes procuram atendimento em Bogotá para rejuvenescer o olhar, costumamos discutir três opções cirúrgicas: blefaroplastia superior, inferior ou a combinação das duas (blefaroplastia completa). Vamos ver o que cada uma corrige.
        </p>
      </div>

      <h2 id="superior" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        1. Blefaroplastia superior: remover o excesso de pele da pálpebra
      </h2>
      <p className="mb-6">
        A cirurgia se concentra na pálpebra superior e consiste em remover o excesso de pele que fica caída sobre o olho. Em alguns casos, também se retira uma pequena porção das bolsas de gordura internas que causam volume perto do nariz.
      </p>
      <p className="mb-6">
        <strong>Vantagens:</strong> É uma cirurgia rápida (30 a 40 minutos), realizada sob anestesia local, e a cicatriz fica escondida na dobra natural da pálpebra superior.
      </p>

      <h2 id="inferior" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        2. Blefaroplastia inferior: adeus às bolsas e olheiras
      </h2>
      <p className="mb-6">
        É realizada na pálpebra inferior para corrigir as bolsas de gordura e a flacidez da pele, que dão ao olhar um aspecto cansado.
      </p>
      <p className="mb-6">
        <strong>Abordagem moderna (preservação e Fat Sliding):</strong> Em vez de remover toda a gordura — o que poderia deixar o olho fundo —, preferimos redistribuir ou reposicionar as bolsas de gordura para preencher o sulco das olheiras. Muitas vezes, fazemos a abordagem por via <em>transconjuntival</em> (pela parte interna da pálpebra), evitando cicatrizes externas.
      </p>

      <h2 id="ambas" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        3. Blefaroplastia completa (ambas as pálpebras)
      </h2>
      <p className="mb-6">
        É a opção recomendada quando o envelhecimento afeta tanto a parte superior quanto a inferior dos olhos. Ela proporciona um rejuvenescimento global e harmonioso do olhar. Convido você a conhecer os detalhes da{' '}
        <Link href="/procedimientos/blefaroplastia" className="text-blue-500 hover:underline font-semibold">
          cirurgia das pálpebras em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
