'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function RecuperacionRinoplastiaPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, seja bem-vindo. Tomei meu cafezinho e coloquei nosso dia e conhecimento nas mãos de Deus. Quero ajudar você a entender o processo de recuperação após a rinoplastia.
        </p>
        
        <p className="mb-6">
          A <strong>recuperação de uma rinoplastia em Bogotá</strong> exige paciência. Embora a cirurgia seja rápida, o inchaço dos tecidos nasais pode levar meses para diminuir completamente. Vou explicar o que esperar passo a passo.
        </p>
      </div>

      <h2 id="mes-1" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Primeiro mês: redução inicial do inchaço e retirada da tala
      </h2>
      <p className="mb-6">
        Durante a primeira semana, você usará uma tala termoplástica rígida para proteger o nariz. Os pontos são retirados por volta do sétimo dia. A maior parte do inchaço visível costuma diminuir em três semanas.
      </p>

      <h2 id="mes-3" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Meses 2 a 6: acomodação e suavização da ponta
      </h2>
      <p className="mb-6">
        A ponta nasal é a última região a desinchar. Você poderá sentir o nariz um pouco rígido ao sorrir; isso é esperado e tende a melhorar progressivamente e de forma simétrica.
      </p>

      <h2 id="mes-12" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Um ano: o resultado definitivo
      </h2>
      <p className="mb-6">
        O processo de cicatrização e remodelação das cartilagens nasais leva cerca de um ano. Nesse momento, avaliamos o resultado definitivo. Se quiser saber mais sobre o procedimento, visite a seção{' '}
        <Link href="/procedimientos/rinoplastia" className="text-blue-500 hover:underline font-semibold">
          rinoplastia em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
