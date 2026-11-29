'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function RecuperacionLiftingPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, seja bem-vindo. Já tomei meu cafezinho e fiz uma oração para ajudar você a entender o processo de recuperação após um lifting facial.
        </p>
        
        <p className="mb-6">
          O sucesso de um <strong>lifting facial em Bogotá</strong> depende em 50% do trabalho minucioso do cirurgião na sala cirúrgica e em outro 50% de seus cuidados e paciência em casa. Eu te explico o que esperar dia a dia.
        </p>
      </div>

      <h2 id="primeros-dias" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Dias 1 a 3: A fase de maior inflamação
      </h2>
      <p className="mb-6">
        Durante os primeiros três dias, o inchaço (edema) e os possíveis hematomas podem atingir o ponto máximo. Você sentirá repuxamento ao redor das orelhas e no pescoço.
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600 font-sansation">
        <li><strong>Posição ao dormir:</strong> Durma com o tronco elevado, usando dois travesseiros grandes para facilitar a drenagem linfática.</li>
        <li><strong>Frio local:</strong> Aplique compressas frias nas bochechas de forma intermitente. Evite o calor e a exposição direta ao sol.</li>
      </ul>

      <h2 id="primera-semana" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Dias 4 a 7: retirada dos pontos e redução do inchaço
      </h2>
      <p className="mb-6">
        O inchaço começará a diminuir. No sexto ou sétimo dia, iremos ao consultório em Bogotá para retirar os pontos mais finos ao redor das orelhas. Você sentirá mais alívio, e os hematomas poderão mudar de cor e ficar amarelados.
      </p>

      <h2 id="segunda-semana" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Dias 8 a 14: retorno gradual à vida social
      </h2>
      <p className="mb-6">
        A partir do décimo dia, a maioria dos meus pacientes pode retomar atividades leves de escritório e o trabalho remoto. As cicatrizes podem ser disfarçadas com o cabelo solto.
      </p>
      <p className="mb-6">
        Lembre-se de evitar esforços físicos e academia por pelo menos três semanas. Para conhecer os detalhes da técnica profunda, leia sobre o{' '}
        <Link href="/procedimientos/lifting-facial-hamaca" className="text-blue-500 hover:underline font-semibold">
          lifting facial em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
