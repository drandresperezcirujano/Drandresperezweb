'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function PexiaMamariaQueEsPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, seja bem-vindo. Acabei de tomar um cafezinho e fiz uma breve oração para ajudar você a entender a cirurgia de elevação das mamas, ou mastopexia.
        </p>
        
        <p className="mb-6">
          Com o passar do tempo, as oscilações de peso, a amamentação ou o uso de implantes pesados, a gravidade estira os tecidos mamários e pode fazer com que a mama caia. A <strong>pexia mamária (ou mastopexia)</strong> é o procedimento cirúrgico destinado a devolver a mama a uma posição mais jovem.
        </p>
      </div>

      <h2 id="que-es" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        O que é a pexia mamária?
      </h2>
      <p className="mb-6">
        Diferentemente do aumento mamário simples, a pexia consiste em remover o excesso de pele flácida e remodelar a glândula mamária para elevar a aréola e o mamilo a uma posição mais alta e estética.
      </p>

      <h2 id="tecnicas" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Técnicas conforme o grau de queda (ptose)
      </h2>
      <p className="mb-6">
        O tipo de incisão é definido conforme o grau de queda das mamas:
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600 font-sansation">
        <li><strong>Pexia periareolar (cicatriz em donut):</strong> Para quedas muito leves. A incisão contorna apenas a borda externa da aréola.</li>
        <li><strong>Pexia vertical (cicatriz em raquete):</strong> Para quedas moderadas. Inclui uma incisão periareolar e outra vertical descendente.</li>
        <li><strong>Pexia em T invertido (âncora):</strong> Para quedas acentuadas. É a técnica mais confiável e permite dar às mamas um formato bonito, firme e arredondado.</li>
      </ul>
      <p className="mb-6">
        Convido você a conhecer melhor esse procedimento na seção de{' '}
        <Link href="/procedimientos/pexia" className="text-blue-500 hover:underline font-semibold">
          mastopexia em Bogotá
        </Link>{' '}
        ou saber mais sobre a retirada de próteses associada à pexia.
      </p>
    </>
  );
}
