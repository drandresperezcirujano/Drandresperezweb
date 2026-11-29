'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function ComoQuedanSenosPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, seja bem-vinda. Acabei de tomar meu cafezinho e coloquei nosso dia nas mãos de Deus. Quero responder com honestidade a um dos maiores receios estéticos: como os seios podem ficar após a retirada dos implantes.
        </p>
        
        <p className="mb-6">
          É totalmente compreensível sentir medo da mudança física. Muitas pacientes temem ficar com as mamas sem volume ou assimétricas. Hoje vamos explicar o que pode acontecer com os tecidos.
        </p>
      </div>

      <h2 id="retração" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        1. A capacidade de retração natural da sua pele
      </h2>
      <p className="mb-6">
        Após a retirada do implante, fica um espaço vazio. Nos primeiros 3 a 6 meses, a pele passa por um processo de retração progressiva. Se a pele tiver boa elasticidade, a mama poderá recuperar um volume natural mais compacto do que o esperado inicialmente.
      </p>

      <h2 id="mastopexia" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        2. O papel do levantamento (Mastopexia)
      </h2>
      <p className="mb-6">
        Em pacientes com flacidez acentuada ou que usaram implantes grandes, a pele pode não se retrair o suficiente por conta própria. Nesses casos, recorremos à mastopexia no mesmo procedimento. Removemos o excesso de pele e reposicionamos a glândula mamária para dar à mama um formato arredondado e firme, embora menor.
      </p>

      <h2 id="lipotransferencia" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        3. Restaurar o polo superior com sua própria gordura
      </h2>
      <p className="mb-6">
        Para evitar o aspecto &quot;vazio&quot; na parte superior das mamas, uma das técnicas utilizadas é injetar gordura purificada da própria paciente. Convido você a conhecer mais detalhes na seção de{' '}
        <Link href="/procedimientos/lipofilling-celulas-madre" className="text-blue-500 hover:underline font-semibold">
          lipoenxertia com células-tronco em Bogotá
        </Link>
        . Dessa forma, buscamos criar um colo natural sem usar prótese.
      </p>
    </>
  );
}
