'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function PrecioLiftingPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, sejam bem-vindos a este artigo informativo. Acabei de tomar um cafezinho para começar o dia e, como sempre, entreguei meu trabalho a Deus em uma oração sincera para oferecer informações transparentes e honestas sobre o custo de um lifting facial.
        </p>
        
        <p className="mb-6">
          Se você está pesquisando sobre rejuvenescimento facial, uma das principais perguntas provavelmente será: <strong>quanto custa um lifting facial em Bogotá em 2026?</strong>. Como em qualquer procedimento cirúrgico de alto padrão, o custo varia conforme as técnicas utilizadas e as necessidades anatômicas do paciente.
        </p>

        <div className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900">
          &quot;Um lifting facial é um investimento em sua segurança, sua autoimagem e sua tranquilidade. Priorizar o menor preço em cirurgias faciais complexas costuma ser um grave erro clínico.&quot;
        </div>
      </div>

      <h2 id="factores" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        O que determina o preço de um lifting facial?
      </h2>
      <p className="mb-6">
        O orçamento final de uma ritidoplastia ou lifting facial na Colômbia depende de vários fatores importantes:
      </p>
      
      <ul className="space-y-4 mb-6 pl-6 border-l-2 border-blue-200 font-sansation">
        <li>
          <strong className="text-blue-950 block">Técnica cirúrgica:</strong> Um mini lifting é mais rápido e econômico do que um <em>Deep Plane Facelift (plano profundo)</em>, que exige a liberação de ligamentos profundos da face e do pescoço e demanda mais tempo cirúrgico.
        </li>
        <li>
          <strong className="text-blue-950 block">Procedimentos associados:</strong> Frequentemente combinamos o lifting com blefaroplastia (cirurgia das pálpebras), elevação das sobrancelhas ou lipofilling facial para restaurar os volumes do rosto de forma harmoniosa.
        </li>
        <li>
          <strong className="text-blue-950 block">Despesas hospitalares e anestesia:</strong> O uso do centro cirúrgico em clínicas acreditadas de alta complexidade e a presença de um anestesiologista certificado fazem parte dos custos e protocolos de segurança.
        </li>
      </ul>

      <h2 id="precios" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Faixas de preços estimadas em Bogotá (2026)
      </h2>
      <p className="mb-6">
        Como referência, as faixas de preço em nosso consultório variam entre:
      </p>

      <div className="grid md:grid-cols-2 gap-6 my-8 font-sansation">
        <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 shadow-sm text-center">
          <h4 className="font-prototype text-base text-blue-950 mb-2">Faixas na Colômbia</h4>
          <span className="text-2xl font-bold text-blue-900 block my-2">18.000.000 - 35.000.000 COP</span>
          <p className="text-xs text-gray-500">
            Varia conforme a técnica (SMAS, Deep Plane, Hamaca) e a associação com cirurgia das pálpebras ou enxerto de gordura com células-tronco.
          </p>
        </div>
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm text-center">
          <h4 className="font-prototype text-base text-blue-950 mb-2">Comparação internacional (EUA)</h4>
          <span className="text-2xl font-bold text-gray-700 block my-2">US$ 5.500 - 8.500</span>
          <p className="text-xs text-gray-500">
            Nos EUA ou no Canadá, um Deep Plane Facelift varia entre US$ 15.000 e US$ 30.000. A economia na Colômbia pode chegar a 70%.
          </p>
        </div>
      </div>

      <h2 id="valoracion" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Como obter um orçamento?
      </h2>
      <p className="mb-6">
        A única forma responsável de fornecer um orçamento é por meio de uma avaliação médica. Analisaremos seu rosto, a qualidade da pele e suas expectativas. Convidamos você a agendar uma consulta. Se quiser saber mais sobre nossa técnica autoral, leia a seção sobre{' '}
        <Link href="/procedimientos/lifting-facial-hamaca" className="text-blue-500 hover:underline font-semibold">
          lifting facial Hamaca em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
