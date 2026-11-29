'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function LipLiftCicatrizPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, sejam bem-vindos. Já tomei meu cafezinho e coloquei nosso dia e conhecimento nas mãos de Deus. Hoje vou falar sobre um procedimento de que gosto muito: o Lip Lift.
        </p>
        
        <p className="mb-6">
          O <strong>Lip Lift</strong> (ou elevação do lábio superior) é uma opção de rejuvenescimento facial em Bogotá. Muitas pessoas acreditam que a única forma de obter lábios com aparência jovem e volumosa é usar preenchimentos de ácido hialurônico, mas, em muitos casos, a questão é estrutural.
        </p>
      </div>

      <h2 id="que-es" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        O que é o Lip Lift e em que consiste?
      </h2>
      <p className="mb-6">
        Com o passar dos anos, o lábio superior se alonga e pode cobrir os dentes superiores ao falar ou sorrir. O Lip Lift consiste em remover uma pequena faixa de pele logo abaixo do nariz, em formato de chifres de touro (&quot;bullhorn&quot;), para encurtar a distância entre o nariz e o lábio.
      </p>
      <p className="mb-6">
        Isso permite elevar o lábio superior, everter a mucosa vermelha (expor mais a parte vermelha do lábio) e rejuvenescer o sorriso, mostrando sutilmente os dentes superiores.
      </p>

      <h2 id="cicatriz" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        A cicatriz do Lip Lift é visível?
      </h2>
      <p className="mb-6">
        Uma das grandes preocupações das minhas pacientes é: <span className="italic text-blue-950 font-semibold">&quot;Doutor, vai ficar uma cicatriz no meio do rosto?&quot;</span>.
      </p>
      <p className="mb-6">
        A resposta é <strong>não, quando realizada com técnica cuidadosa</strong>. A incisão é desenhada seguindo as dobras naturais da base do nariz e das narinas. Depois de algumas semanas, com a maturação dos tecidos, a cicatriz pode se tornar clinicamente imperceptível.
      </p>

      <h2 id="vs-relleno" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Diferença com o enchimento de lábios comum
      </h2>
      <p className="mb-6">
        Os preenchimentos injetáveis dão volume, mas não encurtam um lábio longo. Aplicar ácido hialurônico em um lábio muito longo pode produzir o chamado &quot;lábio de pato&quot;. O Lip Lift é uma solução estrutural. Convido você a conhecer nossa página sobre o{' '}
        <Link href="/procedimientos/lip-lift" className="text-blue-500 hover:underline font-semibold">
          procedimento de Lip Lift em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
