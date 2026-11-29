'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function LiftingSinCirugiaPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, bem-vindo. Eu já tomei o meu cafezinho e coloquei nas mãos de Deus nosso dia e nosso conhecimento, para poder falar hoje sobre as diferenças reais entre o lifting cirúrgico e as opções não invasivas.
        </p>
        
        <p className="mb-6">
          A publicidade moderna de tratamentos como fios tensores, ultrassonografia focalizada (HIFU/Ultherapy) ou radiofrequência fracionada (Morpheus) promete frequentemente um &quot;lifting sem cirurgia&quot;. Analisamos o que conseguem realmente e quais são seus limites.
        </p>
      </div>

      <h2 id="no-quirurgico" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Tratamentos não invasivos: Bioestimulação
      </h2>
      <p className="mb-6">
        Os dispositivos não invasivos e injetáveis são fantásticos para melhorar a qualidade da pele, fechar poros, atenuar linhas de expressão finas e estimular colágeno novo.
      </p>
      <p className="mb-6">
        <strong>Quando servem:</strong> Em pacientes jovens (com menos de 40 anos de idade) com flacidez muito incipiente que procuram apenas prevenção ou manutenção.
      </p>

      <h2 id="quirurgico" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        O lifting cirúrgico: Reposicionamento profundo
      </h2>
      <p className="mb-6">
        Nenhum dispositivo externo pode remover o excesso de pele flácida ou tensionar a musculatura profunda caída (SMAS). Quando há perda do contorno oval da mandíbula (jowls) ou flacidez cervical acentuada, a solução efetiva e duradoura é a cirurgia.
      </p>
      <p className="mb-6">
        Convido você a explorar os detalhes científicos da nossa técnica autoral na seção de{' '}
        <Link href="/procedimientos/lifting-facial-hamaca" className="text-blue-500 hover:underline font-semibold">
          lifting facial em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
