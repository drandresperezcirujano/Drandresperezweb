'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function CombinacionProcedimientosPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, seja bem-vindo. Tomei meu cafezinho da manhã e fiz minha oração diária. Hoje, quero ajudar você a entender melhor a cirurgia estética combinada.
        </p>
        
        <p className="mb-6">
          O envelhecimento e as mudanças estéticas do rosto raramente ocorrem de forma isolada. Por isso, no rejuvenescimento facial moderno em Bogotá, a <strong>combinação de procedimentos</strong> costuma oferecer um resultado equilibrado, harmonioso e natural.
        </p>
      </div>

      <h2 id="combinaciones" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        As combinações mais frequentes
      </h2>
      <p className="mb-6">
        No centro cirúrgico, realizamos com frequência combinações de procedimentos:
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600 font-sansation">
        <li><strong>Lifting facial + blefaroplastia:</strong> reposiciona o contorno oval do rosto e trata o aspecto cansado do olhar ao mesmo tempo.</li>
        <li><strong>Lifting + lipoenxertia com células-tronco:</strong> restaura a sustentação profunda e repõe o volume perdido nas maçãs do rosto, nas olheiras e nos lábios com gordura da própria paciente.</li>
        <li><strong>Rinoplastia + mentoplastia (perfiloplastia):</strong> equilibra as proporções do nariz e do queixo.</li>
      </ul>

      <h2 id="seguridad" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Segurança acima de tudo
      </h2>
      <p className="mb-6">
        Combinar cirurgias pode reduzir custos (como os da sala cirúrgica e da anestesia) e unificar o período de recuperação. No entanto, a segurança vem em primeiro lugar. Definimos limites para o tempo cirúrgico conforme o estado de saúde do paciente.
      </p>
      <p className="mb-6">
        Convido você a saber mais em nossa página sobre{' '}
        <Link href="/procedimientos/lipofilling-celulas-madre" className="text-blue-500 hover:underline font-semibold">
          lipoenxertia com células-tronco em Bogotá
        </Link>{' '}
        e ver opções faciais.
      </p>
    </>
  );
}
