'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function BreastExplantColEnPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, sejam bem-vindos. Tomei meu cafezinho e fiz uma oração pedindo orientação para explicar por que tantos pacientes dos Estados Unidos e do Canadá viajam a Bogotá para fazer a explantação mamária.
        </p>

        <p className="mb-6">
          A doença dos implantes mamários (BII) e os sintomas autoimunes sistêmicos levam muitas mulheres a optar pela remoção definitiva dos implantes. Bogotá, na Colômbia, é um destino reconhecido para realizar uma explantação segura com cirurgiões certificados.
        </p>
      </div>

      <h2 id="safety" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Segurança clínica em Bogotá
      </h2>
      <p className="mb-6">
        A segurança é nossa prioridade absoluta. Realizamos todas as explantações em clínicas credenciadas e de alta complexidade em Bogotá. O Dr. Andrés Pérez Nieto é certificado pela Sociedade Colombiana de Cirurgia Plástica (SCCP) e membro da ISAPS, seguindo protocolos internacionais de segurança.
      </p>

      <h2 id="capsulectomy" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Capsulectomia total e técnica en bloc
      </h2>
      <p className="mb-6">
        Para pacientes com sintomas autoimunes, é essencial realizar uma <strong>capsulectomia total</strong>, removendo todo o tecido cicatricial que envolve o implante. Sempre que for clinicamente seguro e indicado, utilizamos a técnica <strong>en bloc</strong>, retirando o implante e a cápsula intactos como uma única peça para evitar vazamento de silicone.
      </p>

      <h2 id="logistics" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Logística da viagem para explante mamário
      </h2>
      <p className="mb-6">
        Pacientes internacionais devem planejar uma estadia de 12 a 14 dias em Bogotá. Esse período permite realizar a avaliação pré-operatória e a cirurgia, retirar os drenos cirúrgicos entre o 3º e o 5º dia e obter a liberação médica final antes do voo de volta. Saiba mais em nossa{' '}
        <Link href="/procedimientos/explantacion-mamaria" className="text-blue-500 hover:underline font-semibold">
          página sobre explantação mamária
        </Link>
        .
      </p>
    </>
  );
}
