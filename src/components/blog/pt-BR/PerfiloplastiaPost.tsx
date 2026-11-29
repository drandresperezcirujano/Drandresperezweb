'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function PerfiloplastiaPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, bem-vindo. Acabei de tomar um cafezinho da manhã e coloquei nas mãos de Deus nosso dia e nosso conhecimento, para poder falar hoje de um conceito chave em harmonia facial: a perfiloplastia.
        </p>
        
        <p className="mb-6">
          A beleza do rosto não depende de uma única facção isolada, mas da proporção entre elas. A <strong>perfiloplastia em Bogotá</strong> combina rinoplastia e mentoplastia em um só tempo cirúrgico para balancear o perfil facial de forma espetacular.
        </p>
      </div>

      <h2 id="nariz-menton" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        A relação matemática entre nariz e queixo
      </h2>
      <p className="mb-6">
        Muitas vezes, os pacientes frequentam meu consultório em Bogotá sentindo que seu nariz é muito grande. No entanto, na análise tridimensional, descobrimos que o que realmente têm é uma grade retraída (retrognatismo ou queixo curto).
      </p>
      <p className="mb-6">
        Ao realizar uma mentoplastia de aumento em conjunto com a rinoplastia, conseguimos suavizar a projeção do nariz sem necessidade de fazer reduções agressivas ou antinaturais no septo nasal.
      </p>

      <h2 id="beneficios" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Vantagens de operar em um só tempo
      </h2>
      <p className="mb-6">
        Combinar ambos os procedimentos tem enormes vantagens logísticas e clínicas:
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600 font-sansation">
        <li><strong>Uma única anestesia e centro cirúrgico:</strong> Ahorro significativo em custos de direitos de sala de cirurgia em Bogotá.</li>
        <li><strong>Uma única recuperação:</strong> O pós-operatório passa de forma simultânea.</li>
        <li><strong>Resultado harmônico imediato:</strong> O balanço visual do perfil é registrado desde as primeiras semanas.</li>
      </ul>
      <p className="mb-6">
        Convido-te a informar-te na nossa página de{' '}
        <Link href="/procedimientos/mentoplastia" className="text-blue-500 hover:underline font-semibold">
          mentoplastia em Bogotá
        </Link>{' '}
        e ver casos clínicos relacionados.
      </p>
    </>
  );
}
