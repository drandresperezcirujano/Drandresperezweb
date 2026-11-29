'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function LiftingHamacaDeepPlanePost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, que alegria cumprimentá-los. Fico muito contente por nos encontrarmos neste espaço de aprendizado. Como de costume no consultório do Santa Ana Medical Center, em Bogotá, antes de começar tomamos um cafezinho para inspirar as ideias e entregamos nosso dia a Deus em uma oração matinal, pedindo que cada procedimento traga bem-estar e segurança.
        </p>
        
        <p className="mb-6">
          Hoje quero falar em profundidade sobre a filosofia da minha técnica autoral: o <strong>Lifting Facial Hamaca Deep Plane®</strong>. Esse conceito surgiu de uma observação clínica fundamental ao longo dos meus mais de 30 anos de experiência: a pele não sustenta o rosto; o suporte verdadeiro está em suas camadas profundas.
        </p>

        <div className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900">
          &quot;Não se trata de esticar a pele nem de criar rostos artificiais ou sem expressão. Trata-se de reconstruir e devolver a tensão à rede muscular profunda que cedeu com o tempo, recuperando o viço natural.&quot;
        </div>
      </div>

      <h2 id="que-es" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        A analogia da rede: como funciona no rosto?
      </h2>
      <p className="mb-6">
        Imagine uma rede bem presa entre duas árvores. Quando está esticada, ela sustenta peso com estabilidade. Com o passar dos anos e o uso, porém, as cordas perdem tensão e o centro começa a ceder. É isso que ocorre no rosto: o Sistema Músculo-Aponeurótico Superficial (SMAS) e os ligamentos de sustentação perdem firmeza.
      </p>
      
      <p className="mb-6">
        Com o <strong>Lifting Facial Hamaca Deep Plane®</strong>, atuamos diretamente nesse plano profundo. Liberamos os ligamentos que cederam e reposicionamos a musculatura em um vetor cruzado de suspensão bidirecional, reconstruindo essa &quot;rede&quot; interna. Quando a tensão é direcionada às camadas musculares, a pele fica relaxada e sem tração, favorecendo cicatrizes discretas e um resultado natural.
      </p>

      {/* Video Demostrativo */}
      <div className="my-8 max-w-xl mx-auto">
        <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-video bg-blue-950">
          <video 
            controls 
            playsInline 
            className="w-full h-full object-cover"
            poster="/images/todos/toma.webp"
          >
            <source src="/images/videos/efecto-hamaca-mejillas-cuello.mp4" type="video/mp4" />
            <source src="/images/videos/efecto-hamaca-mejillas-cuello.webm" type="video/webm" />
            Seu navegador não é compatível com o elemento de vídeo.
          </video>
        </div>
        <p className="text-xs text-center text-gray-500 mt-2">
          Vídeo explicativo: o Dr. Andrés Pérez Nieto detalha o efeito da rede de sustentação na reconstrução do pescoço e das bochechas.
        </p>
      </div>

      <h2 id="beneficios" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Benefícios estruturais do lifting em rede
      </h2>
      <p className="mb-6">
        Ao contrário das técnicas tradicionais de estiramento, essa abordagem reposiciona os tecidos como uma única unidade anatômica:
      </p>
      
      <ul className="space-y-4 mb-6 pl-6 border-l-2 border-blue-200 font-sansation">
        <li>
          <strong className="text-blue-950 block">Redefinição do contorno facial e mandibular:</strong> Remove os jowls e a sensação de peso no terço inferior do rosto desde a origem.
        </li>
        <li>
          <strong className="text-blue-950 block">Pescoço rejuvenescido e elegante:</strong> A suspensão do músculo platisma recria um ângulo cervical firme e definido.
        </li>
        <li>
          <strong className="text-blue-950 block">Expressão naturalmente descansada:</strong> Não altera seus traços; apenas recupera o viço que você tinha 10 ou 15 anos atrás.
        </li>
        <li>
          <strong className="text-blue-950 block">Resultados duradouros:</strong> Por ser uma fixação muscular estável, os resultados podem durar de 10 a 12 anos, de forma natural.
        </li>
      </ul>

      <h2 id="candidatos" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Quem é o candidato ideal?
      </h2>
      <p className="mb-6">
        Este procedimento foi desenvolvido especialmente para homens e mulheres com flacidez moderada a avançada nas bochechas e no pescoço, perda da definição mandibular ou que sentem que o reflexo no espelho revela cansaço constante.
      </p>
      
      <p className="mb-6">
        Se quiser saber mais sobre o processo e agendar uma avaliação personalizada em Bogotá, convido você a conhecer nossa página informativa sobre o{' '}
        <Link href="/procedimientos/lifting-facial-hamaca" className="text-blue-500 hover:underline font-semibold">
          lifting facial em rede em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
