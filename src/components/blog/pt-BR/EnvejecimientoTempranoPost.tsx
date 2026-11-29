'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function EnvejecimientoTempranoPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá a todos, é uma alegria compartilhar este espaço com vocês. Hoje, antes de iniciar a jornada no Santa Ana Medical Center, tomamos um bom café da manhã para recarregar as energias e colocamos nosso trabalho nas mãos do Criador, buscando realizá-lo com cuidado e profissionalismo.
        </p>
        
        <p className="mb-6">
          Hoje quero falar sobre um tema recorrente e de grande interesse para muitos pacientes: <strong>quando é realmente o melhor momento para agir diante do envelhecimento facial?</strong> Existe a ideia de que devemos esperar até que os sinais da passagem do tempo estejam muito acentuados para considerar uma intervenção cirúrgica. No entanto, minha filosofia clínica é diferente.
        </p>

        <div className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900">
          &quot;Os melhores resultados são obtidos quando agimos no momento certo. Não se trata de operar antes de ser necessário, mas de preservar a arquitetura profunda natural antes que a descida dos tecidos se torne acentuada.&quot;
        </div>
      </div>

      <h2 id="sintomas" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Os primeiros sinais de alerta: como identificá-los?
      </h2>
      <p className="mb-6">
        O envelhecimento facial não começa na pele (na forma de rugas), mas nas estruturas de suporte mais profundas: os ligamentos faciais, os compartimentos de gordura e o sistema músculo-aponeurótico (SMAS). Os primeiros sinais costumam ser sutis e se manifestam como uma perda geral de frescor:
      </p>
      
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600">
        <li>Descida da cauda da sobrancelha, fazendo com que as pálpebras pareçam mais pesadas.</li>
        <li>Perda da projeção natural das bochechas ou maçãs do rosto.</li>
        <li>Aparecimento de pequenos &quot;jowls&quot; ou áreas de flacidez na linha mandibular.</li>
        <li>Aprofundamento gradual dos sulcos nasogenianos.</li>
        <li>Uma expressão persistente de cansaço, mesmo após descansar adequadamente.</li>
      </ul>

      {/* Video Demostrativo */}
      <div className="my-8 max-w-xl mx-auto">
        <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-video bg-blue-950">
          <video 
            controls 
            playsInline 
            className="w-full h-full object-cover"
            poster="/images/todos/toma.webp"
          >
            <source src="/images/videos/Miniliftingdeepplane.mp4" type="video/mp4" />
            <source src="/images/videos/Miniliftingdeepplane.webm" type="video/webm" />
            O seu navegador não suporta o elemento de vídeo.
          </video>
        </div>
        <p className="text-xs text-center text-gray-500 mt-2">
          Vídeo explicativo: o Dr. Andrés Pérez Nieto explica o minilifting e o rejuvenescimento estrutural precoce.
        </p>
      </div>

      <h2 id="lifting-preventivo" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Por que intervir a tempo marca a diferença?
      </h2>
      <p className="mb-6">
        Quando os tecidos ainda conservam uma excelente elasticidade intrínseca, os procedimentos de reposicionamento profundo são muito mais precisos e menos invasivos. A anatomia original é preservada com maior facilidade, a recuperação pós-operatória é significativamente mais rápida e os resultados a longo prazo parecem extremamente harmônicos e estáveis.
      </p>

      <h2 id="rejuvenecimiento-tardio" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        A importância da naturalidade
      </h2>
      <p className="mb-6">
        Nosso objetivo nunca é mudar as expressões nem a identidade de nossos pacientes. Como sempre digo: <em>&quot;O melhor rejuvenescimento é aquele que ninguém percebe como uma cirurgia, mas todos notam como uma versão mais descansada e jovial de você.&quot;</em>
      </p>
      <p className="mb-6">
        Se você notar alguns desses sinais precoces e quiser fazer uma análise personalizada do seu rosto, convido você a conhecer mais sobre nossa técnica especializada de{' '}
        <Link href="/procedimientos/lifting-facial-hamaca" className="text-blue-500 hover:underline font-semibold">
          Lifting Facial em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
