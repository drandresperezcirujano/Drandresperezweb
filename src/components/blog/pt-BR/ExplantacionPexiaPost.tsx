'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function ExplantacionPexiaPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, seja bem-vindo. Acabei de tomar um cafezinho e fiz minha oração diária para que estas informações ajudem você a tomar uma decisão consciente sobre a reconstrução mamária.
        </p>
        
        <p className="mb-6">
          Um dos dilemas mais comuns na consulta após a decisão de retirar os implantes é: <strong>preciso fazer uma explantação com lifting das mamas (mastopexia) ou minha pele vai se acomodar naturalmente?</strong> Aqui analisamos os principais critérios médicos.
        </p>
      </div>

      <h2 id="con-pexia" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Explantação com mastopexia: quando ela é necessária?
      </h2>
      <p className="mb-6">
        A mastopexia, ou pexia mamária, é a cirurgia que remove o excesso de pele e reposiciona a aréola e o mamilo em uma posição mais elevada. Ela é quase indispensável nos seguintes casos:
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600">
        <li><strong>Graus de ptose (queda):</strong> quando o mamilo aponta para baixo ou está abaixo do sulco inframamário.</li>
        <li><strong>Implantes grandes:</strong> quando a paciente usou próteses volumosas (mais de 300 cc) por muitos anos, estirando excessivamente a pele e reduzindo sua elasticidade (efeito de mola vencida).</li>
        <li><strong>Pele fina e estrias:</strong> tecidos com pouca sustentação, que podem não retrair sozinhos após a retirada dos implantes.</li>
      </ul>

      <h2 id="sin-pexia" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Explantação simples (sem mastopexia): para quem é indicada?
      </h2>
      <p className="mb-6">
        A retirada simples das próteses pode ser uma opção se você:
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600">
        <li>Usou implantes pequenos por um período curto.</li>
        <li>Tem pele de boa qualidade, sem estrias e com boa elasticidade.</li>
        <li>Tem a aréola e o mamilo em posição anatomicamente elevada e adequada.</li>
      </ul>

      <h2 id="lipofilling" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Lipoenxertia como alternativa para restaurar o volume
      </h2>
      <p className="mb-6">
        Independentemente de você precisar ou não de mastopexia, a explantação pode ser complementada com gordura do próprio corpo para preencher áreas com perda de volume. Convido você a conhecer melhor nossa técnica de{' '}
        <Link href="/procedimientos/lipofilling-celulas-madre" className="text-blue-500 hover:underline font-semibold">
          lipoenxertia com células-tronco
        </Link>
        .
      </p>
    </>
  );
}
