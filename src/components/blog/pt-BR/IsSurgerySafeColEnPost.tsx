'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function IsSurgerySafeColEnPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá e sejam bem-vindos. Acabei de tomar meu café da manhã e fiz uma oração pedindo orientação para abordar a principal dúvida dos pacientes internacionais: a cirurgia plástica na Colômbia é segura?
        </p>

        <p className="mb-6">
          É completamente normal sentir preocupação ao viajar para o exterior para fazer uma cirurgia. Hoje, quero compartilhar informações médicas honestas e baseadas em fatos para ajudar você a verificar os padrões de segurança e tomar uma decisão consciente.
        </p>
      </div>

      <h2 id="accreditation" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        1. Verificação do registro profissional
      </h2>
      <p className="mb-6">
        Nunca faça uma cirurgia com um médico sem credenciamento adequado. Na Colômbia, você deve verificar se o cirurgião:
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600 font-sansation">
        <li>Está registrado no banco de dados <strong>RETHUS</strong>, o registro oficial dos profissionais de saúde na Colômbia.</li>
        <li>É membro certificado da <strong>Sociedad Colombiana de Cirugía Plástica (SCCP)</strong>.</li>
      </ul>

      <h2 id="facilities" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        2. Clínicas credenciadas de alta complexidade
      </h2>
      <p className="mb-6">
        Sempre pergunte onde a cirurgia será realizada. Uma cirurgia segura deve ser feita em clínicas devidamente licenciadas e de alta complexidade, autorizadas pelo Ministério da Saúde, nunca em consultórios particulares ou residências.
      </p>

      <h2 id="risks" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        3. Comunicação clara sobre os riscos
      </h2>
      <p className="mb-6">
        Um cirurgião honesto explica as limitações e os riscos potenciais da cirurgia com base no seu histórico médico, em vez de prometer resultados perfeitos e sem riscos em 100% dos casos. Se você deseja conferir minhas credenciais profissionais ou conhecer minha trajetória de 30 anos, visite a{' '}
        <Link href="/conoce-doctor" className="text-blue-500 hover:underline font-semibold">
          página para conhecer o médico
        </Link>
        .
      </p>
    </>
  );
}
