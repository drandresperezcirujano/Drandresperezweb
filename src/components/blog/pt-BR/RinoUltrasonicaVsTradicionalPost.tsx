'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function RinoUltrasonicaVsTradicionalPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, seja bem-vindo. Tomei meu cafezinho e fiz minha oração diária para ajudar você a entender as diferenças entre a rinoplastia ultrassônica e o método tradicional.
        </p>
        
        <p className="mb-6">
          Se você está pensando em fazer uma rinoplastia em Bogotá, provavelmente já ouviu falar do <strong>piezótomo ou da rinoplastia ultrassônica</strong>. Vamos analisar os benefícios dessa tecnologia em comparação com o uso tradicional de raspas e martelo.
        </p>
      </div>

      <h2 id="ultrasonica" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Rinoplastia ultrassônica: precisão milimétrica
      </h2>
      <p className="mb-6">
        A rinoplastia ultrassônica utiliza um dispositivo piezoelétrico de alta frequência. Este instrumento corta e modela seletivamente o osso denso sem lesionar os tecidos moles adjacentes (mucosa, vasos sanguíneos e pele).
      </p>
      <p className="mb-6">
        <strong>Vantagens:</strong> permite fazer cortes precisos, reduzindo significativamente o sangramento, os hematomas ao redor dos olhos e o inchaço.
      </p>

      <h2 id="tradicional" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Rinoplastia tradicional: o método mecânico
      </h2>
      <p className="mb-6">
        A técnica convencional utiliza instrumentos manuais (raspas, limas e osteótomos). Embora seja eficaz nas mãos de um cirurgião especialista, pode causar mais trauma aos tecidos moles ao redor e resultar em uma recuperação com mais hematomas.
      </p>
      <p className="mb-6">
        Se quiser saber mais sobre como planejamos sua cirurgia, convido você a visitar a seção de{' '}
        <Link href="/procedimientos/rinoplastia" className="text-blue-500 hover:underline font-semibold">
          rinoplastia em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
