'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function ParpadosCaidosPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, seja bem-vindo. Acabei de tomar um cafezinho e entreguei nosso dia e nosso trabalho a Deus. Espero ajudar você a entender melhor a cirurgia das pálpebras.
        </p>
        
        <p className="mb-6">
          As <strong>pálpebras caídas</strong> não apenas envelhecem e deixam o olhar com aspecto constantemente cansado; em casos mais avançados, podem se tornar um problema funcional que limita o campo visual.
        </p>
      </div>

      <h2 id="causas" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Por que as pálpebras caem?
      </h2>
      <p className="mb-6">
        A queda da pálpebra superior geralmente se deve a dois fatores principais, que devem ser diferenciados durante a consulta médica em Bogotá:
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600 font-sansation">
        <li><strong>Dermatocalásia:</strong> Excesso e flacidez da pele da pálpebra devido à perda de colágeno e à ação da gravidade. É a causa estética mais comum.</li>
        <li><strong>Ptose palpebral:</strong> Enfraquecimento ou alongamento do músculo elevador da pálpebra. Nesses casos, a pálpebra pode cair e cobrir a pupila.</li>
      </ul>

      <h2 id="estetico-vs-funcional" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Quando o problema é estético e quando é funcional
      </h2>
      <p className="mb-6">
        Consideramos a cirurgia <strong>estética</strong> quando o paciente deseja reduzir o aspecto cansado e a sensação de peso, além de rejuvenescer o olhar.
      </p>
      <p className="mb-6">
        É <strong>funcional</strong> quando o excesso de pele é tão acentuado que ultrapassa a linha dos cílios, reduz o campo visual superior e obriga o paciente a levantar as sobrancelhas constantemente ou inclinar a cabeça para trás para enxergar melhor, o que geralmente causa fadiga muscular e dores de cabeça recorrentes.
      </p>

      <h2 id="solucion" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        A blefaroplastia como solução
      </h2>
      <p className="mb-6">
        A blefaroplastia superior permite tratar esses problemas removendo o excesso de pele e, se necessário, ajustando o músculo elevador. Convido você a conhecer nossa página sobre{' '}
        <Link href="/procedimientos/blefaroplastia" className="text-blue-500 hover:underline font-semibold">
          cirurgia das pálpebras em Bogotá
        </Link>{' '}
        para saber como realizamos esse procedimento com anestesia local e inflamação mínima.
      </p>
    </>
  );
}
