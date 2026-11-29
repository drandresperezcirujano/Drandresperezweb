'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function EdadIdealLiftingPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, bem-vindos. Tomei meu cafezinho e fiz uma oração para poder responder com total honestidade uma pergunta recorrente: quando é o momento adequado para um lifting?
        </p>
        
        <p className="mb-6">
          Existe o mito de que o <strong>lifting facial</strong> é um procedimento exclusivo para pessoas da terceira idade. No entanto, na cirurgia plástica moderna de 2026, a idade cronológica importa muito menos que a idade biológica de seus tecidos.
        </p>
      </div>

      <h2 id="sintomas" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Sinais anatômicos de que é o momento ideal
      </h2>
      <p className="mb-6">
        Além de quantos anos você cumpre, você deve avaliar se você apresenta esses sinais de envelhecimento estrutural no espelho:
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600 font-sansation">
        <li><strong>Pérdida do óvalo mandibular:</strong> Formação de sacos de flacidez para os lados da grade (os chamados <em>jowls</em>).</li>
        <li><strong>Caída do terço médio:</strong> Aplanamento das bochechas e aprofundamento do sulco nasogeniano.</li>
        <li><strong>Flacidez cervical:</strong> Bandas musculares visíveis no pescoço e perda de definição do ângulo do pescoço.</li>
      </ul>

      <h2 id="lifting-preventivo" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Lifting preventivo (35 a 45 anos): A tendência actual
      </h2>
      <p className="mb-6">
        Cada vez mais pacientes jovens nos visitam em Bogotá buscando liftings leves ou de plano profundo incipiente. A vantagem de operar nesta idade é que os tecidos têm excelente colágeno, a recuperação é extremamente rápida e o resultado passa totalmente despercebido como um simples aspecto fresco e descansado.
      </p>

      <h2 id="rejuvenecimiento-tardio" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Lifting corrector (50 anos em diante)
      </h2>
      <p className="mb-6">
        A partir dos 50 anos, a flacidez é mais avançada. Aqui realizamos reposicionamentos estruturais completos (como a técnica Deep Plane) que devolvem a frescura sem alterar sua identidade. Se você deseja conhecer detalhadamente o procedimento, leia sobre o{' '}
        <Link href="/procedimientos/lifting-facial-hamaca" className="text-blue-500 hover:underline font-semibold">
          lifting facial em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
