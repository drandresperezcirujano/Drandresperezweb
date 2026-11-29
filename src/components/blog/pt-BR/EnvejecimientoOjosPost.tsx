'use client';

import React from 'react';

export default function EnvejecimientoOjosPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá a todos, que alegria saudar novamente neste espaço da Academia Dr. Face. Hoje, como já é costume em nossas manhãs no Santa Ana Medical Center de Bogotá, iniciamos o dia compartilhando um cafezinho quente com a equipe de trabalho e elevamos nossa oração da manhã para pedir que a sabedoria de Deus guie cada decisão médica e cirúrgica em favor da saúde daqueles que confiam em nós.
        </p>
        
        <p className="mb-6">
          Os olhos são a janela da alma e, ao mesmo tempo, uma das primeiras regiões do rosto a refletir sinais de cansaço e envelhecimento. Muitas vezes pensamos que bolsas e flacidez são problemas exclusivos da maturidade, mas a região ao redor dos olhos passa por mudanças estruturais muito antes. Hoje vamos analisar como a perda de sustentação, a atrofia da gordura e a distinção clínica entre alterações musculares e cutâneas são importantes para o diagnóstico.
        </p>

        <blockquote className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900 font-sansation">
          &quot;Um olhar cansado nem sempre é falta de sono; também pode estar relacionado à perda de volume e à redução das estruturas ao redor dos olhos.&quot;
        </blockquote>
      </div>

      <h2 id="primeros-signos" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Quais são os primeiros sinais do envelhecimento periorbital?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        O envelhecimento do olhar pode começar com uma sutil perda de volume ao redor dos olhos, o aparecimento de rugas dinâmicas finas e um aspecto cansado. Essas mudanças precoces podem se manifestar antes dos 30 anos e afetar a expressão de vitalidade do rosto.
      </p>
      <p className="mb-6">
        Com o passar do tempo, a pele fina das pálpebras perde colágeno e elastina. Isso, somado ao movimento constante do músculo orbicular dos olhos ao sorrir ou gesticular, dá origem aos chamados &quot;pés de galinha&quot;. Ao mesmo tempo, a reabsorção do compartimento de gordura suborbicular pode acentuar a cavidade dos olhos e o sulco lacrimal.
      </p>

      <h2 id="ptosis-vs-dermatocalasis" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Qual é a diferença entre ptose palpebral e dermatocálase?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        A dermatocálase consiste no excesso de pele flácida na pálpebra superior, que pode cair sobre os cílios, enquanto a ptose palpebral é a queda da borda da pálpebra devido à fraqueza do músculo elevador. Distinguir as duas condições é essencial para definir o tratamento adequado.
      </p>
      <p className="mb-6">
        A dermatocálase é principalmente um problema cutâneo, que pode ser tratado com a remoção do excesso de pele por meio de uma blefaroplastia convencional. Já a ptose é um problema funcional e muscular que pode exigir o reparo ou o encurtamento da aponeurose do músculo elevador da pálpebra superior. Confundir essas condições pode levar a uma cirurgia ineficaz ou à remoção excessiva de pele sem corrigir a verdadeira causa da queda da pálpebra.
      </p>

      <h2 id="perdida-volumen" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Por que a perda de volume acentua o aspecto de cansaço ocular?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        A atrofia da gordura ao redor dos olhos e a reabsorção óssea da órbita criam sombras escuras e sulcos profundos. Esse vazio estrutural reflete menos luz e pode dar uma aparência de cansaço crônico e envelhecimento que não desaparece apenas com descanso ou cremes cosméticos superficiais.
      </p>
      <p className="mb-6">
        O tratamento moderno do envelhecimento ao redor dos olhos não busca simplesmente &quot;esvaziar&quot; as pálpebras, removendo as bolsas de gordura, mas preservar e redistribuir os tecidos. O reposicionamento da gordura palpebral e a injeção de microenxertos de gordura ricos em células-tronco no sulco lacrimal restauram o volume perdido, reduzem as sombras escuras e devolvem o frescor de forma natural.
      </p>

      <blockquote className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900 font-sansation">
        &quot;O rejuvenescimento do olhar exige entender a fronteira entre o estético cutâneo e o funcional muscular.&quot;
      </blockquote>

      <hr className="my-10 border-gray-200" />

      <div className="bg-gray-100 p-8 rounded-3xl font-sansation">
        <h3 className="font-prototype text-lg text-blue-950 mb-4">Referências científicas</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li>
            <strong>[1] Goldberg RA.</strong> <em>The Anatomy of the Periorbital Area and its Aging Process.</em> Facial Plastic Surgery Clinics. 2015.
          </li>
          <li>
            <strong>[2] Fagien S.</strong> <em>Eyebrow and Eyelid Rejuvenation: Distinguishing Ptosis from Dermatochalasis.</em> Plastic and Reconstructive Surgery. 2018.
          </li>
          <li>
            <strong>[3] Lambros V.</strong> <em>Volumetric Changes of the Aging Face and the Role of Fat Preservation Blepharoplasty.</em> Aesthetic Surgery Journal. 2020.
          </li>
        </ul>
      </div>
    </>
  );
}
