'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function RecuperacionBlefaroPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, seja bem-vindo. Tomei meu cafezinho e fiz uma oração para ajudar você a entender o processo de recuperação após uma blefaroplastia.
        </p>
        
        <p className="mb-6">
          A <strong>cirurgia das pálpebras (blefaroplastia)</strong> é uma das cirurgias estéticas faciais com recuperação mais rápida, mas exige disciplina e paciência para favorecer a cicatrização.
        </p>
      </div>

      <h2 id="primeros-dias" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Dias 1 a 3: Tratamento da inflamação
      </h2>
      <p className="mb-6">
        É esperado haver inchaço (edema) e hematomas (equimoses) de intensidade variável nas pálpebras. As principais recomendações para esta etapa são:
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600 font-sansation">
        <li><strong>Compressas frias:</strong> aplique bolsas de gel frio ou gazes estéreis frias durante 15 minutos a cada hora para reduzir o inchaço.</li>
        <li><strong>Posição ao dormir:</strong> durma com a cabeça elevada, usando dois travesseiros grandes, para evitar o acúmulo de líquidos nas pálpebras.</li>
      </ul>

      <h2 id="puntos" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Dias 5 a 7: retirada dos pontos
      </h2>
      <p className="mb-6">
        Nesse período, iremos ao consultório em Bogotá para retirar os pontos finos da blefaroplastia superior. A partir daí, o inchaço diminui mais rapidamente, e as cicatrizes vão clareando gradualmente.
      </p>

      <h2 id="cuidados" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Recomendações gerais
      </h2>
      <p className="mb-6">
        Evite o uso de lentes de contato e maquiagem durante as primeiras duas semanas.         É fundamental usar óculos escuros e protetor solar. Saiba mais sobre o procedimento na seção de{' '}
        <Link href="/procedimientos/blefaroplastia" className="text-blue-500 hover:underline font-semibold">
          blefaroplastia em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
