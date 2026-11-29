'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function RecuperacionExplantacionPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, bem-vindo. Acabei de tomar meu cafezinho e fiz uma pequena oração para guiar-te no seu processo de recuperação física e emocional após a remoção de implantes.
        </p>
        
        <p className="mb-6">
          A recuperação de uma <strong>explantação mamária em Bogotá</strong> não é apenas física; é uma desintoxicação profunda do organismo. Eu te detalho o processo semana a semana.
        </p>
      </div>

      <h2 id="semana-1" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Semana 1: Reposo e cuidados de feridas
      </h2>
      <p className="mb-6">
        Durante os primeiros 7 dias, você deve manter um repouso relativo. Você sentirá opressão no peito e inflamação muscular.
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600 font-sansation">
        <li><strong>Soporte constante:</strong> Uso obrigatório e permanente do brasier pós-operatório especial.</li>
        <li><strong>Movilidade de braços:</strong> pode mover os braços para comer ou para searte, mas evita levantar os braços acima dos ombros ou carregar peso.</li>
        <li><strong>Drenagem:</strong> Se deixarmos drenagem, os retiramos usualmente entre o dia 3 e 5 no consultório.</li>
      </ul>

      <h2 id="semana-2" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Semana 2 a 4: Assentamento e desintoxicação
      </h2>
      <p className="mb-6">
        A inflamação aguda começa a descer de forma assimétrica (é comum ver um seio mais inflamado do que o outro, evita o <em>efeito lupa</em>). Se você sofria de síndrome ASIA, você notará melhorias progressivas na fadiga e neblina mental.
      </p>

      <h2 id="semana-5" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        A partir do segundo mês: Retorno ao esporte
      </h2>
      <p className="mb-6">
        Geralmente, a partir da sexta semana autorizamos o retorno gradual ao exercício de impacto e ginásio. Os tecidos continuarão a ser usados e ablandados até ao sexto mês. Para ler em profundidade sobre esta cirurgia, visite nossa seção de{' '}
        <Link href="/procedimientos/explantacion-mamaria" className="text-blue-500 hover:underline font-semibold">
          explantação mamária em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
