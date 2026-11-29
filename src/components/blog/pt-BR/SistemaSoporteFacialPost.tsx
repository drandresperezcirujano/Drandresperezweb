'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function SistemaSoporteFacialPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá a todos, é uma alegria compartilhar um novo artigo com vocês. Hoje, antes de iniciar nossa agenda cirúrgica no Santa Ana Medical Center, em Bogotá, tomamos um cafezinho para despertar e colocamos o dia nas mãos de Deus em nossa oração da manhã, pedindo destreza para realizar nosso trabalho com segurança.
        </p>
        
        <p className="mb-6">
          Hoje vamos explorar o núcleo da minha filosofia e prática cirúrgica: <strong>o sistema de sustentação facial e a ciência por trás do Método Hamaca®</strong>. Para entender por que um rosto parece cansado ou envelhecido, é importante compreender sua complexa arquitetura interna. Se essa estrutura cede, a aparência externa também muda.
        </p>

        <blockquote className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900 font-sansation">
          &quot;Não estico rostos. Restauro o sistema de sustentação facial.&quot;
        </blockquote>
      </div>

      <h2 id="que-es" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        O que é o sistema de suporte facial e como é composto?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        O sistema de sustentação facial é uma complexa rede anatômica tridimensional, formada pela base óssea, pelos ligamentos de retenção, pelos compartimentos de gordura e pelo plano músculo-aponeurótico (SMAS). Sua função principal é manter os tecidos moles sustentados diante dos efeitos da gravidade.
      </p>
      <p className="mb-6">
        Estudos clássicos do Dr. Bryan Mendelson sobre a anatomia do lifting explicam que as estruturas faciais estão dispostas em camadas bem delimitadas. Com o tempo, o envelhecimento não ocorre apenas pelo excesso de pele: a base óssea é reabsorvida, e os ligamentos fibrosos que sustentam os compartimentos de gordura se alongam. Quando esses ligamentos cedem, a gordura das maçãs do rosto se desloca, causando sulcos e flacidez na linha da mandíbula.
      </p>

      <h2 id="beneficios" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Como funciona a analogia da hamaca no suporte profundo?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        A analogia da rede ilustra como, por meio de vetores de tração cruzados e estratégicos, suspendemos o músculo platisma e o SMAS profundo. Isso recria uma rede biológica de sustentação que redefine o pescoço e o contorno oval do rosto.
      </p>
      <p className="mb-6">
        Quando colocamos uma rede no jardim, fixamos dois pontos estáveis para sustentá-la. No rosto e no pescoço, aplicamos um princípio semelhante com o Método Hamaca®. Dissecamos o plano profundo sub-SMAS para liberar as bandas do platisma, cruzamos as fibras musculares em duas direções e as ancoramos às estruturas ósseas e fasciais fixas atrás da orelha. Isso eleva o pescoço e trata a papada sem tracionar lateralmente a pele do rosto.
      </p>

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
            O seu navegador não suporta o elemento de vídeo.
          </video>
        </div>
        <p className="text-xs text-center text-gray-500 mt-2">
          Vídeo explicativo: o Dr. Andrés Pérez Nieto detalha a rede de suspensão do músculo platisma (efeito Hamaca).
        </p>
      </div>

      <h2 id="candidatos" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Qual é o papel dos compartimentos de gordura nessa estrutura?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        Os compartimentos de gordura do rosto se dividem anatomicamente em superficiais e profundos. Ambos fornecem volume e projeção tridimensional, que podem ser restaurados ou reposicionados cirurgicamente durante o lifting, evitando que o rosto adquira um aspecto plano ou artificial.
      </p>
      <p className="mb-6">
        Pesquisas dos Drs. Joel Pessa e Val Lambros indicam que a perda de volume e a atrofia da gordura na região orbitária e nas têmporas acentuam o aspecto cansado e encovado. Ao restaurar o suporte profundo com o lifting, frequentemente associamos a lipoenxertia com células-tronco para restaurar a projeção das maçãs do rosto e preencher as têmporas. Isso equilibra luzes e sombras, devolvendo ao rosto um aspecto mais fresco e rejuvenescido.
      </p>

      <blockquote className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900 font-sansation">
        &quot;Não procuro parecer uma pessoa diferente. Procuro que você volte a parecer.&quot;
      </blockquote>

      <hr className="my-10 border-gray-200" />

      <div className="bg-gray-100 p-8 rounded-3xl font-sansation">
        <h3 className="font-prototype text-lg text-blue-950 mb-4">Referências científicas</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li>
            <strong>[1] Rohrich RJ, Pessa JE.</strong> <em>The fat compartments of the face: anatomy and clinical implications for cosmetic surgery.</em> Plastic and Reconstructive Surgery. 2007 Jun;119(7):2219-2227. PMID: 17519724.
          </li>
          <li>
            <strong>[2] Mendelson BC.</strong> <em>Facelift anatomy, SMAS, retaining ligaments and facial spaces.</em> In: Aesthetic Plastic Surgery of the East Asian Face. 2009. BMJ Publishing Group.
          </li>
          <li>
            <strong>[3] Silva FBR, et al.</strong> <em>Facial retention ligaments: a clinical considerations review.</em> Research, Society and Development. 2022;11(12):e45111231588. JOI: <a href="https://doi.org/10.33448/rsd-v11i12.31588" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">10.33448/rsd-v11i12.31588</a>.
          </li>
        </ul>
      </div>
    </>
  );
}
