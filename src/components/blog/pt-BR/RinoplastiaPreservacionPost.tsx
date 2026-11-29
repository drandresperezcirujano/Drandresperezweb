'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function RinoplastiaPreservacionPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, seja bem-vindo. Acabei de tomar meu cafezinho e fiz uma oração sincera. Quero ajudar você a entender as técnicas modernas de rinoplastia.
        </p>
        
        <p className="mb-6">
          A <strong>rinoplastia de preservação</strong> (ou técnica Preserve/Let Down) é uma abordagem da cirurgia nasal que, ao contrário do método tradicional de limar ou fraturar o osso do dorso, busca mantê-lo intacto.
        </p>
      </div>

      <h2 id="que-es" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        O que é e como funciona a preservação nasal?
      </h2>
      <p className="mb-6">
        Em vez de abrir o teto do nariz para remover uma giba, são feitos cortes precisos na parte profunda do septo nasal para enfraquecê-lo de forma controlada. Isso permite rebaixar o dorso nasal como uma única unidade estrutural.
      </p>

      <h2 id="beneficios" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Benefícios sobre a rinoplastia tradicional
      </h2>
      <p className="mb-6">
        Ao manter o dorso nasal natural (a cartilagem e o osso sem limá-los), conseguimos:
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600 font-sansation">
        <li><strong>Resultados naturais:</strong> as linhas estéticas originais do nariz são preservadas.</li>
        <li><strong>Função respiratória:</strong> ajuda a evitar o colapso das válvulas nasais internas.</li>
        <li><strong>Menos inchaço:</strong> o pós-operatório pode ser mais confortável e rápido.</li>
      </ul>

      <h2 id="candidatos" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Quem é candidata a esta técnica?
      </h2>
      <p className="mb-6">
        É indicada para pacientes com giba moderada que nunca fizeram cirurgias nasais. Se você deseja conhecer melhor o procedimento, visite nossa seção de{' '}
        <Link href="/procedimientos/rinoplastia" className="text-blue-500 hover:underline font-semibold">
          rinoplastia em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
