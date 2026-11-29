'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function LaPielNoSostieneRostroPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, que bom ter você por aqui novamente nesta biblioteca de conhecimento. Como é de costume no consultório do Santa Ana Medical Center, em Bogotá, tomamos um cafezinho pela manhã para começar o dia e colocamos nossa jornada nas mãos do Altíssimo em uma oração sincera, pedindo clareza e serenidade para cuidar de nossos pacientes com excelência.
        </p>
        
        <p className="mb-6">
          Hoje vamos abordar um dos maiores mitos da cirurgia plástica e estética: a ideia de que a pele é a estrutura que sustenta o rosto. Muitas pacientes vêm à minha consulta e dizem: <em>&quot;Doutor, coloque fios ou estique minha pele porque ela está flácida&quot;</em>. Hoje vou explicar por que <strong>a pele não é a estrutura de sustentação, mas a cobertura</strong>.
        </p>

        <blockquote className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900 font-sansation">
          &quot;Não procuro parecer uma pessoa diferente. Procuro que você volte a parecer.&quot;
        </blockquote>
      </div>

      <h2 id="con-pexia" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Por que o envelhecimento ocorre debaixo da pele?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        O envelhecimento facial ocorre principalmente nas camadas abaixo da pele — o plano muscular do SMAS e os ligamentos de retenção — que enfraquecem e cedem com o passar dos anos. A pele superficial acompanha essa mudança e pode se dobrar sobre si mesma.
      </p>
      <p className="mb-6">
        Na literatura científica de cirurgia estética, autores como o Dr. Fred Fedok, em seus guias de planejamento do rosto envelhecido (<em>Otolaryngologic Clinics of North America</em>), apontam que a pele é um tecido elástico que se adapta às estruturas abaixo dela. Se a base profunda perde volume e tensão, pode haver excesso de pele. Por isso, tentar corrigir a flacidez facial esticando apenas a pele superficial pode produzir o aspecto repuxado e artificial associado a técnicas antigas.
      </p>

      <h2 id="sin-pexia" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Qual é o papel dos ligamentos de retenção faciais?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        Os ligamentos de retenção facial funcionam como pilares de colágeno que conectam o periósteo do osso à pele. Essas estruturas atuam como âncoras que estabilizam as camadas profundas e ajudam a impedir que os compartimentos de gordura facial e a musculatura sobrejacente deslizem verticalmente pela ação da gravidade.
      </p>
      <p className="mb-6">
        À medida que envelhecemos, esses ligamentos (como o zigomático ou o massetérico) se alongam e perdem firmeza. Quando isso ocorre, os tecidos de gordura e músculo da maçã do rosto podem descer para a frente e para baixo, acumulando-se nos sulcos nasogenianos e na borda da mandíbula. A técnica Lifting Hamaca Deep Plane® busca liberar esses ligamentos e reposicionar o complexo muscular sem tracionar a pele.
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
          Vídeo explicativo: o suporte profundo e o restabelecimento do contorno oval do rosto sem tensão na pele.
        </p>
      </div>

      <h2 id="lipofilling" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        O que é o SMAS e por que é chave no lifting moderno?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        O SMAS (sistema músculo-aponeurótico superficial) é uma rede contínua de tecido muscular e fibroso que recobre o rosto e se ancora ao pescoço. Junto com a reabsorção óssea, a frouxidão desse sistema altera o suporte profundo; por isso, seu reposicionamento é importante para rejuvenescer com naturalidade.
      </p>
      <p className="mb-6">
        Em vez de tracionar a pele, os cirurgiões plásticos faciais modernos trabalham nessa estrutura profunda. Ao realizar uma dissecção sub-SMAS (abaixo desse sistema muscular), liberam as ancoragens rígidas e suspendem o músculo por meio de vetores de tração vertical. A pele acompanha esse reposicionamento com menos tensão, o que pode permitir que as incisões cicatrizem planas e finas, tornando-se discretas atrás das dobras da orelha.
      </p>

      <blockquote className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900 font-sansation">
        &quot;Não estico rostos. Restauro o sistema de sustentação facial.&quot;
      </blockquote>

      <hr className="my-10 border-gray-200" />

      <div className="bg-gray-100 p-8 rounded-3xl font-sansation">
        <h3 className="font-prototype text-lg text-blue-950 mb-4">Referências científicas</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li>
            <strong>[1] Fedok FG.</strong> <em>Evaluation and Treatment Planning for the Aging Face.</em> Otolaryngologic Clinics of North America. 2020 Apr;53(2):181-197. JOI: <a href="https://doi.org/10.1016/j.otc.2019.11.002" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">10.1016/j.otc.2019.11.002</a>. PMID: 32088035.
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
