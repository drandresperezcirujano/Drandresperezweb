'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function MentoplastiaAumentoPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, seja bem-vindo. Acabei de tomar meu cafezinho e fiz uma oração sincera para ajudar você a entender a cirurgia de aumento do queixo.
        </p>
        
        <p className="mb-6">
          Um queixo bem projetado define a mandíbula, estiliza o pescoço e dá força ao rosto. Para pacientes com queixo retraído em Bogotá, discutimos duas opções cirúrgicas de aumento: <strong>implante de silicone sólido ou avanço ósseo (osteotomia)</strong>.
        </p>
      </div>

      <h2 id="implante" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        1. Implante de queixo: Simples e Rápido
      </h2>
      <p className="mb-6">
        O procedimento consiste em colocar uma prótese de silicone sólido ou de polietileno poroso (Medpor) sobre o osso da mandíbula. Geralmente, é feito por meio de uma pequena incisão escondida dentro da boca (intraoral) ou abaixo do queixo.
      </p>
      <p className="mb-6">
        <strong>Vantagens:</strong> É uma cirurgia ambulatorial breve (30 minutos), com recuperação rápida e excelentes resultados.
      </p>

      <h2 id="avance" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        2. Avanço Óseo (Osteotomia): Estrutural e sem prótese
      </h2>
      <p className="mb-6">
        É uma técnica em que fazemos um corte preciso no osso do queixo, avançando-o e fixando-o com segurança por meio de pequenas placas e parafusos de titânio.
      </p>
      <p className="mb-6">
        <strong>Vantagens:</strong> Não utiliza materiais estranhos ao corpo e permite corrigir assimetrias ou modificar a altura vertical do queixo.
      </p>
      <p className="mb-6">
        Convido você a saber mais sobre a{' '}
        <Link href="/procedimientos/mentoplastia" className="text-blue-500 hover:underline font-semibold">
          mentoplastia em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
