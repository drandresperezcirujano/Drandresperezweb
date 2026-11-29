'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function BotoxVsAhVsBlefaroPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, seja bem-vindo. Já tomei meu cafezinho da manhã e fiz minha oração diária. Hoje quero conversar com você, com toda honestidade, sobre o rejuvenescimento do olhar.
        </p>
        
        <p className="mb-6">
          Quando alguém percebe cansaço nos olhos, rugas ou flacidez, costuma se perguntar: <strong>preciso de Botox, ácido hialurônico ou cirurgia das pálpebras (blefaroplastia)?</strong> Cada tratamento tem indicações anatômicas diferentes.
        </p>
      </div>

      <h2 id="botox" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        1. Toxina botulínica (Botox): para rugas de expressão
      </h2>
      <p className="mb-6">
        O Botox relaxa temporariamente os músculos responsáveis pelas rugas de expressão. É indicado para tratar os chamados &quot;pés de galinha&quot; e elevar sutilmente a cauda da sobrancelha ao relaxar o músculo orbicular.
      </p>
      <p className="mb-6">
        <strong>Limitações:</strong> não elimina o excesso de pele nem as bolsas de gordura da pálpebra inferior.
      </p>

      <h2 id="acido-hialuronico" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        2. Ácido hialurônico: para preencher o sulco lacrimal
      </h2>
      <p className="mb-6">
        Os preenchimentos injetáveis devolvem volume à região da olheira (sulco lacrimal), disfarçando o aspecto de cansaço.
      </p>
      <p className="mb-6">
        <strong>Limitações:</strong> se você tem bolsas de gordura proeminentes, aplicar preenchimento acima delas pode agravar o problema ou causar retenção de líquidos (edema).
      </p>

      <h2 id="blefaroplastia" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        3. Blefaroplastia: a solução definitiva para bolsas e excesso de pele
      </h2>
      <p className="mb-6">
        É um procedimento cirúrgico definitivo. Remove o excesso de pele da pálpebra superior e retira ou reposiciona as bolsas de gordura inferiores. Convido você a conhecer nossa página sobre a{' '}
        <Link href="/procedimientos/blefaroplastia" className="text-blue-500 hover:underline font-semibold">
          cirurgia das pálpebras em Bogotá
        </Link>{' '}
        para entender os detalhes da recuperação.
      </p>
    </>
  );
}
