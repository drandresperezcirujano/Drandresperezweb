'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function DeepPlaneFaceliftColEnPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, sejam bem-vindos. Tomei meu cafezinho e fiz uma oração pedindo orientação para explicar por que tantos pacientes internacionais escolhem Bogotá, na Colômbia, para fazer um lifting facial Deep Plane.
        </p>

        <p className="mb-6">
          Nos últimos anos, a Colômbia se consolidou como um polo internacional de excelência em cirurgia plástica avançada. Pacientes dos Estados Unidos e do Canadá viajam até aqui para receber atendimento especializado de cirurgiões certificados por uma fração do custo.
        </p>
      </div>

      <h2 id="why-colombia" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Por que escolher Bogotá para o seu lifting facial Deep Plane?
      </h2>
      <p className="mb-6">
        Bogotá conta com instituições médicas altamente credenciadas e equipadas com tecnologia de ponta. O Dr. Andrés Pérez Nieto combina mais de 30 anos de experiência cirúrgica com formação internacional reconhecida:
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600 font-sansation">
        <li><strong>Formação nos EUA:</strong> realizou estágios como observador em cirurgia estética facial na University of Illinois (Chicago) e no Manhattan Eye &amp; Ear Hospital (Nova York).</li>
        <li><strong>Familiaridade com os padrões dos EUA:</strong> compreendemos os padrões de qualidade e segurança esperados por pacientes norte-americanos.</li>
      </ul>

      <h2 id="deep-plane" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        A vantagem do lifting facial Deep Plane
      </h2>
      <p className="mb-6">
        Diferentemente dos liftings tradicionais, que tracionam a pele e podem criar um aspecto tenso ou artificial, o <strong>lifting facial Deep Plane</strong> eleva a camada muscular profunda (SMAS) sem tensionar a pele. Essa técnica reposiciona os tecidos profundos das bochechas, da linha da mandíbula e do pescoço, restaurando uma estrutura facial jovem e com aparência natural.
      </p>

      <h2 id="travel" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Segurança e logística
      </h2>
      <p className="mb-6">
        Oferecemos um serviço completo de acompanhamento para pacientes internacionais: consultas por vídeo, serviços de tradução, casas de recuperação privativas e avaliações médicas antes do retorno. Saiba mais em nossa página sobre{' '}
        <Link href="/procedimientos/lifting-facial-hamaca" className="text-blue-500 hover:underline font-semibold">
          procedimento de lifting facial em Bogotá
        </Link>{' '}
        .
      </p>
    </>
  );
}
