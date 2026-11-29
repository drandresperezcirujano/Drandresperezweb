'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function QueEsRealmenteDeepPlanePost() {
  return (
    <>
      {/* ── FAQ Schema JSON-LD ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "¿Qué es un Deep Plane Facelift?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Es una técnica quirúrgica de rejuvenecimiento facial que trabaja por debajo del músculo SMAS y libera los ligamentos de sustentação para elevar todà estructura facial en bloque, sin tensar la piel. Los resultados son naturales y pueden durar entre 10 y 15 años."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "¿Cuál es la diferencia entre el Deep Plane y el lifting SMAS clásico?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "El SMAS clásico tensà capa muscular superficialmente sin liberar los ligamentos profundos. El Deep Plane entra por debajo del SMAS y libera los ligamentos cigomáticos y masetéricos, permitiendo elevar los tejidos sin ninguna tracción en la piel."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "¿Por qué no se estirà piel en el Deep Plane?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Porque al reposicionar la capa muscular profunda (SMAS) de forma vertical, la piel acompañao movimiento sin tensión horizontal. Esto eliminao aspecto jalado o de máscara que caracteriza a las técnicas superficiales."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "¿Cuánto duran los resultados de un Deep Plane Facelift?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Al trabajar sobre estructuras musculares y ligamentosas en lugar de la piel, los resultados son significativamente más estables. La mayoría de los pacientes mantiene resultados visibles entre 10 y 15 años, dependiendo de su genética y estilo de vida."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "¿Quién es candidato ideal para un Deep Plane Facelift?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Personas con flacidez moderada a severa en mejillas, perda de definición del óvalo facial, papada o bandas del cuello. También quienes buscan resultados naturales duraderos y no desean retocarse frecuentemente con rellenos o procedimientos superficiales."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "¿Cuánto durà recuperación del Deep Plane Facelift?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "La fase aguda de inflamación dura de 10 a 14 días. La mayoría de los pacientes retoma sus actividades sociales y de oficina haciao día 14. El resultado definitivo se aprecia entre los 3 y 6 meses."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "¿Cuánto cuesta un Deep Plane Facelift en Bogotá, Colombia?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "El costo de un Deep Plane Facelift en Bogotá oscila entre USD 5,500 y USD 8,500, incluyendo honorarios quirúrgicos, anestesia y controles postoperatorios. Esto representa un ahorro del 60–70% frente a los precios de Estados Unidos o Europa, con el mismo nivel de calidad y seguridad."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "¿Qué ligamentos se liberan en un Deep Plane Facelift?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Se liberan los ligamentos cigomático (en el área del maçã do rosto) y masetérico (en la mejilla), que son los principales anclajes de colágeno que, al ceder con la edad, producen el descenso de los tejidos y los sulcos profundos."
                    }
                  }
                ]
              },
              {
                "@type": "VideoObject",
                "name": "Deep Plane Facelift explicado pelo Dr. Andrés Pérez Nieto",
                "description": "El Dr. Andrés Pérez Nieto explicao abordaje en plano profundo, la liberación de ligamentos y el reposicionamiento muscular en el Santa Ana Medical Center, Bogotá.",
                "thumbnailUrl": "https://www.drandrespereznieto.com/images/todos/toma.webp",
                "contentUrl": "https://www.drandrespereznieto.com/images/videos/Miniliftingdeepplane.mp4",
                "uploadDate": "2026-07-06",
                "author": {
                  "@type": "Person",
                  "name": "Dr. Andrés Pérez Nieto",
                  "jobTitle": "Cirujano Plástico Estético y Reconstructivo",
                  "worksFor": {
                    "@type": "MedicalOrganization",
                    "name": "Santa Ana Medical Center",
                    "address": {
                      "@type": "PostalAddress",
                      "addressLocality": "Bogotá",
                      "addressCountry": "CO"
                    }
                  }
                }
              }
            ]
          })
        }}
      />

      {/* ── INTRO ── */}
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Bom dia. Como todas as manhãs no Santa Ana Medical Center, em Bogotá, começamos o dia com um cafezinho e uma oração de gratidão antes de entrar na sala de cirurgia. Hoje quero dedicar este espaço a uma pergunta que me fazem com frequência, tanto pacientes da Colômbia quanto dos Estados Unidos, do México e da Espanha: <strong>o que é realmente um Deep Plane Facelift e em que ele se diferencia de um lifting convencional?</strong>
        </p>

        <p className="mb-6">
          O termo &quot;Deep Plane&quot; é usado hoje de forma leviana nas redes sociais e em clínicas de todo o mundo, mas por trás dele existe uma técnica de alta precisão anatômica que <strong>redefine a durabilidade e a naturalidade do rejuvenescimento facial</strong>. Neste artigo, vou explicar a anatomia, as diferenças em relação a outras técnicas, quem pode ser candidato, como é a recuperação e por que você pode realizar esse procedimento em Bogotá, na Colômbia, com a mesma qualidade encontrada em centros de referência mundiais.
        </p>

        <blockquote className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900 font-sansation">
          &quot;Não estico rostos. Restauro o sistema de sustentação facial que o tempo foi enfraquecendo.&quot; — Dr. Andrés Pérez Nieto
        </blockquote>
      </div>

      {/* ── O QUE É ── */}
      <h2 id="que-es" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        O que é exatamente um Deep Plane Facelift ou lifting de plano profundo?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-4">
        O <strong>Deep Plane Facelift</strong> é uma técnica cirúrgica que atua no espaço anatômico abaixo do <strong>SMAS (Sistema Músculo-Aponeurótico Superficial)</strong> e dos músculos da mímica facial. Essa dissecção permite mobilizar em bloco a gordura profunda, os músculos e os tecidos que cederam, sem exercer tensão sobre a pele.
      </p>
      <p className="mb-6">
        A técnica foi descrita originalmente pelo Dr. Sam Hamra em 1990, em sua publicação clássica na revista <em>Plastic and Reconstructive Surgery</em> (DOI: 10.1097/00006534-199007000-00009), e desde então evoluiu até se tornar o padrão-ouro do rejuvenescimento facial estrutural. Na minha prática no Santa Ana Medical Center, desenvolvi o <strong>Método Hamaca®</strong>, uma variação que incorpora vetores cruzados de tensão no músculo platisma para alcançar um resultado mais estável e natural no pescoço e na mandíbula.
      </p>
      <p className="mb-6">
        A dissecção sub-SMAS permite acessar os <strong>ligamentos de sustentação facial</strong>, especificamente os ligamentos zigomático e massetérico. Eles são pilares de colágeno que, ao cederem com o passar dos anos, contribuem para a descida dos tecidos e o aparecimento de sulcos nasogenianos, perda de definição na linha da mandíbula (jowls) e papada. Ao liberá-los cirurgicamente, os tecidos podem ser reposicionados verticalmente de forma livre e natural.
      </p>

      {/* ── VIDEO ── */}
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
          O Dr. Andrés Pérez Nieto explica a abordagem em plano profundo e a liberação de ligamentos no Santa Ana Medical Center, Bogotá, Colômbia.
        </p>
      </div>

      {/* ── DIFERENÇAS ── */}
      <h2 id="diferencias" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Quais são as diferenças entre o Deep Plane, o SMAS clássico, o minilifting e os fios tensores?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-6">
        Nem todas as técnicas de lifting são equivalentes. A diferença fundamental está no plano anatômico em que se atua e em liberar ou não os ligamentos de sustentação. Essa distinção influencia a naturalidade, a durabilidade e a segurança do resultado final.
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-blue-900 text-white">
              <th className="p-3 text-left">Técnica</th>
              <th className="p-3 text-left">Plano de trabalho</th>
              <th className="p-3 text-left">Ligamentos</th>
              <th className="p-3 text-left">Duração</th>
              <th className="p-3 text-left">Naturalidade</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-blue-50 border-b border-blue-100">
              <td className="p-3 font-bold text-blue-900">Deep Plane / Método Hamaca®</td>
              <td className="p-3">Sub-SMAS profundo</td>
              <td className="p-3">Liberados totalmente</td>
              <td className="p-3">10–15 anos</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
            </tr>
            <tr className="bg-white border-b border-blue-100">
              <td className="p-3 font-bold">Plicatura clássica do SMAS</td>
              <td className="p-3">Sobre o SMAS</td>
              <td className="p-3">Não liberados</td>
              <td className="p-3">5–8 anos</td>
              <td className="p-3">⭐⭐⭐</td>
            </tr>
            <tr className="bg-blue-50 border-b border-blue-100">
              <td className="p-3 font-bold">Minilifting superficial</td>
              <td className="p-3">Subcutâneo / pele</td>
              <td className="p-3">Não liberados</td>
              <td className="p-3">2–4 anos</td>
              <td className="p-3">⭐ ⭐</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 font-bold">Fios de sustentação</td>
              <td className="p-3">Subcutâneo</td>
              <td className="p-3">Não</td>
              <td className="p-3">6–18 meses</td>
              <td className="p-3">⭐ ⭐</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mb-6">
        Nas técnicas superficiais, o cirurgião traciona a pele diretamente para os lados. Isso gera tensão constante, que deforma o sorriso, estica os lóbulos das orelhas e cria o estigma de rosto &quot;operado&quot;. No Deep Plane, ao dissecar e liberar os ligamentos de sustentação — descritos em detalhes na literatura de StatPearls (Raggio & Patel, 2023) —, a musculatura desliza verticalmente sem resistência, e a pele repousa de forma relaxada e natural sobre seu novo suporte.
      </p>

      {/* ── CANDIDATOS ── */}
      <h2 id="candidatos" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Quem é o candidato ideal para um Deep Plane Facelift?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-4">
        Esta técnica é ideal para pacientes com sinais de envelhecimento <strong>moderados a acentuados</strong> nas estruturas profundas do rosto. A decisão não se baseia na idade cronológica, mas no grau de descida dos tecidos profundos.
      </p>
      <p className="mb-4">Você pode ser candidato se apresentar:</p>
      <ul className="list-disc ml-6 mb-6 space-y-2 text-gray-700">
        <li>Flacidez nas bochechas e perda de volume nas maçãs do rosto</li>
        <li>Sulcos nasogenianos marcados que não respondem a preenchimentos temporários</li>
        <li>Perda de definição do ângulo mandibular (jowls)</li>
        <li>Bandas verticais no pescoço (platisma) e papada submentoniana</li>
        <li>Olhar constantemente cansado ou expressão de tristeza</li>
        <li>Pacientes que buscam resultados duradouros e naturais, sem retoques frequentes</li>
      </ul>
      <p className="mb-6">
        Não é necessariamente a melhor opção para casos de flacidez leve ou para pessoas muito jovens. Nesses casos, um lifting preventivo menos invasivo pode ser mais apropriado. A avaliação personalizada em consulta é sempre o primeiro passo.
      </p>

      <blockquote className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900 font-sansation">
        &quot;A cirurgia mais bonita é aquela que ninguém identifica como cirurgia. O paciente deve parecer descansado, não diferente.&quot; — Dr. Andrés Pérez Nieto
      </blockquote>

      {/* ── RECUPERAÇÃO ── */}
      <h2 id="recuperacion" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Como é a recuperação de um Deep Plane Facelift passo a passo?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-4">
        A recuperação do Deep Plane é mais extensa do que a de técnicas superficiais, pois o procedimento é realizado em um plano mais profundo. Ainda assim, os benefícios em durabilidade e naturalidade compensam amplamente esse período de recuperação.
      </p>

      <div className="bg-blue-50 rounded-2xl p-6 mb-6 space-y-4">
        <div className="flex gap-4">
          <div className="w-16 h-16 bg-blue-900 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">Dias 1–3</div>
          <div>
            <p className="font-semibold text-blue-900">Pico de inflamação e repouso ativo</p>
            <p className="text-sm text-gray-600">Pico do inchaço, hematomas ao redor dos olhos e drenos, quando indicados. Cabeça elevada a 30°, dieta pastosa e gelo suave.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="w-16 h-16 bg-blue-700 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">Dias 4–7</div>
          <div>
            <p className="font-semibold text-blue-900">Início da melhora</p>
            <p className="text-sm text-gray-600">O inchaço começa a diminuir. Os drenos são retirados e começam os primeiros curativos. O paciente se levanta e caminha em casa.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">Dia 10–14</div>
          <div>
            <p className="font-semibold text-blue-900">Retirada dos pontos e retomada da vida social</p>
            <p className="text-sm text-gray-600">As suturas são retiradas. A maioria dos pacientes pode retomar atividades de escritório e sair socialmente usando maquiagem.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">Meses 3–6</div>
          <div>
            <p className="font-semibold text-blue-900">Resultado definitivo</p>
            <p className="text-sm text-gray-600">O inchaço profundo desaparece por completo. As cicatrizes amadurecem, e o resultado final se revela com uma expressão natural.</p>
          </div>
        </div>
      </div>

      {/* ── RESULTADOS ── */}
      <h2 id="resultados" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Por que o Deep Plane oferece resultados que duram 10 a 15 anos?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-4">
        Ao reposicionar as estruturas musculares profundas e liberar os ligamentos de sustentação, o suporte estrutural do rosto é restabelecido de forma sólida e fisiológica. Isso pode prolongar a estabilidade dos resultados estéticos por um período estimado de 10 a 15 anos.
      </p>
      <p className="mb-6">
        A pele tem memória elástica e cede rapidamente quando submetida à tensão, o que explica por que os miniliftings superficiais perdem o efeito em poucos meses. Já os tecidos musculares suspensos e fixados no plano profundo aderem firmemente à nova posição durante a cicatrização interna. Um estudo de Jacono et al. (Aesthetic Surgery Journal, 2020, PMID: 32866975) demonstrou que, após cinco anos, pacientes submetidos ao Deep Plane apresentam maior satisfação e durabilidade dos resultados do que aqueles submetidos à técnica SMAS convencional.
      </p>

      {/* ── BOGOTÁ ── */}
      <h2 id="bogota" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Por que escolher o Deep Plane Facelift em Bogotá, Colômbia?
      </h2>
      <p className="text-lg leading-relaxed text-blue-950 font-medium mb-4">
        A Colômbia tornou-se um dos principais destinos de turismo médico da América Latina para procedimentos faciais complexos. O <strong>Santa Ana Medical Center, em Bogotá</strong>, cumpre os padrões de habilitação do Ministério da Saúde da Colômbia e segue protocolos de segurança equivalentes aos de centros de referência nos Estados Unidos ou na Europa.
      </p>
      <p className="mb-6">
        O custo de um Deep Plane Facelift em Bogotá varia entre <strong>US$ 5.500 e US$ 8.500</strong> (incluindo honorários, anestesia e consultas de acompanhamento), o que representa uma economia de 60% a 70% em relação aos preços nos Estados Unidos (US$ 12.000 a US$ 30.000) ou na Europa, sem comprometer a qualidade cirúrgica. Muitos dos meus pacientes vêm de Miami, Nova York, Cidade do México, Medellín e Cali justamente pela combinação de experiência técnica e acessibilidade econômica.
      </p>

      <div className="bg-blue-900 text-white rounded-2xl p-6 mb-8 text-center">
        <p className="font-prototype text-xl mb-3">Você é candidato a um Deep Plane Facelift?</p>
        <p className="text-blue-200 text-sm mb-4">Agende uma avaliação personalizada no Santa Ana Medical Center, em Bogotá.</p>
        <Link href="/procedimientos/lifting-facial-hamaca" className="inline-block bg-white text-blue-900 font-bold px-6 py-3 rounded-full hover:bg-blue-50 transition-colors">
          Conheça o procedimento Lifting Hamaca
        </Link>
      </div>

      {/* ── FAQ ── */}
      <h2 id="faq" className="font-prototype text-2xl text-blue-900 mt-10 mb-6 scroll-mt-32">
        Perguntas frequentes sobre o Deep Plane Facelift
      </h2>

      <div className="space-y-5 mb-10">
        {[
          {
            q: 'O que é um Deep Plane Facelift?',
            a: 'É uma técnica cirúrgica de rejuvenescimento facial que atua abaixo do músculo SMAS e libera os ligamentos de sustentação para elevar toda a estrutura facial em bloco, sem tensionar a pele. Os resultados são naturais e podem durar de 10 a 15 anos.'
          },
          {
            q: 'Qual é a diferença entre o Deep Plane e o lifting SMAS clássico?',
            a: 'O SMAS clássico tensiona superficialmente a camada muscular, sem liberar os ligamentos profundos. O Deep Plane atua abaixo do SMAS e libera os ligamentos zigomáticos e massetéricos, permitindo elevar os tecidos sem tracionar a pele e alcançar resultados mais naturais e duradouros.'
          },
          {
            q: 'Por que a pele não é esticada no Deep Plane?',
            a: 'Porque, ao reposicionar verticalmente a camada muscular profunda (SMAS), a pele acompanha o movimento sem tensão horizontal. Isso elimina o aspecto repuxado ou de máscara característico dos liftings superficiais.'
          },
          {
            q: 'Quanto tempo duram os resultados?',
            a: 'Como a técnica atua nas estruturas musculares e ligamentares, os resultados são significativamente mais estáveis. A maioria dos pacientes mantém resultados visíveis por 10 a 15 anos, dependendo da genética e do estilo de vida.'
          },
          {
            q: 'Quem é um candidato ideal?',
            a: 'Pessoas com flacidez moderada a acentuada nas bochechas, perda de definição do contorno facial, papada ou bandas no pescoço. Também podem ser candidatas aquelas que buscam resultados naturais e duradouros e não querem fazer retoques frequentes com preenchimentos ou procedimentos superficiais.'
          },
          {
            q: 'Quanto tempo dura a recuperação?',
            a: 'A fase aguda do inchaço dura de 10 a 14 dias. A maioria dos pacientes retoma as atividades sociais e de escritório por volta do 14º dia. O resultado definitivo e o desaparecimento completo do inchaço são observados entre 3 e 6 meses.'
          },
          {
            q: 'Quanto custa em Bogotá, na Colômbia?',
            a: 'O custo varia entre US$ 5.500 e US$ 8.500, incluindo honorários cirúrgicos, anestesia e consultas pós-operatórias. Isso representa uma economia de 60% a 70% em relação aos preços dos Estados Unidos ou da Europa, com o mesmo nível de qualidade e segurança.'
          },
          {
            q: 'É possível combinar com blefaroplastia ou lipoenxertia?',
            a: 'Sim. Para um rejuvenescimento global, frequentemente combinamos o Deep Plane, na mesma cirurgia, com blefaroplastia (cirurgia das pálpebras), lipoenxertia facial (restauração do volume com gordura do próprio paciente) e elevação das sobrancelhas, buscando harmonia e naturalidade em todo o terço facial.'
          }
        ].map(({ q, a }, i) => (
          <div key={i} className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
            <p className="font-bold text-blue-900 mb-2">{q}</p>
            <p className="text-gray-700 text-sm leading-relaxed">{a}</p>
          </div>
        ))}
      </div>

      {/* ── AUTHOR BIO (E-E-A-T) ── */}
      <div className="bg-blue-950 text-white rounded-2xl p-6 mb-8 flex gap-5 items-start">
        <img
          src="/images/todos/toma.webp"
          alt="Dr. Andrés Pérez Nieto, Cirurgião plástico em Bogotá"
          className="w-16 h-16 rounded-full object-cover flex-shrink-0 border-2 border-blue-400"
        />
        <div>
          <p className="font-bold text-lg">Dr. Andrés Pérez Nieto</p>
          <p className="text-blue-300 text-sm mb-2">Cirurgião plástico, estético e reconstrutivo · Santa Ana Medical Center, Bogotá, Colômbia</p>
          <p className="text-blue-200 text-xs leading-relaxed">
            Especialista em técnicas de plano profundo (Deep Plane) e criador do <strong>Método Hamaca®</strong>. Certificado pela Sociedade Colombiana de Cirurgia Plástica (SCCP). Com mais de 15 anos de experiência em rejuvenescimento facial estrutural, atende pacientes nacionais e internacionais no Santa Ana Medical Center de Bogotá.
          </p>
        </div>
      </div>

      {/* ── LINKS INTERNOS ── */}
      <div className="bg-gray-50 rounded-2xl p-6 mb-8">
        <p className="font-prototype text-blue-900 mb-3">Artigos relacionados na Academia Dr. Face</p>
        <ul className="space-y-2 text-sm">
          <li>→ <Link href="/blog/deep-plane-vs-smas-vs-mini-lifting" className="text-blue-600 hover:underline">Deep Plane vs. SMAS vs. Minilifting: qual é melhor para você?</Link></li>
          <li>→ <Link href="/blog/ligamentos-faciales-grandes-olvidados-envejecimiento" className="text-blue-600 hover:underline">Os ligamentos faciais: grandes esquecidos do envelhecimento</Link></li>
          <li>→ <Link href="/blog/sistema-soporte-facial-metodo-hamaca" className="text-blue-600 hover:underline">O sistema de suporte facial e o Método Hamaca®</Link></li>
          <li>→ <Link href="/procedimientos/lifting-facial-hamaca" className="text-blue-600 hover:underline">Ver procedimento completo: Lifting Hamaca Deep Plane®</Link></li>
        </ul>
      </div>

      {/* ── REFERENCES ── */}
      <hr className="my-10 border-gray-200" />
      <div className="bg-gray-100 p-8 rounded-3xl font-sansation">
        <h3 className="font-prototype text-lg text-blue-950 mb-4">Referências científicas</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li>
            <strong>[1] Hamra ST.</strong> <em>The deep-plane rhytidectomy.</em> Plastic and Reconstructive Surgery. 1990 Jul;86(1):53-61. JOI: <a href="https://doi.org/10.1097/00006534-199007000-00009" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">10.1097/00006534-199007000-00009</a>. PMID: 2356277.
          </li>
          <li>
            <strong>[2] Raggio BS, Patel BC.</strong> <em>Deep Plane Facelift.</em> StatPearls Publishing. 2023 Jan. PMID: 31536277. Available at: <a href="https://www.ncbi.nlm.nih.gov/books/NBK545277/" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">NCBI Bookshelf</a>.
          </li>
          <li>
            <strong>[3] Jacono A, et al.</strong> <em>A prospective, randomized, double-blinded comparison of superficial musculoaponeurotic system plication vs deep plane facelift.</em> Aesthetic Surgery Journal. 2020. PMID: 32866975.
          </li>
          <li>
            <strong>[4] Mendelson BC, Wong CH.</strong> <em>Changes in the facial skeleton with aging: implications and clinical applications in facial rejuvenation.</em> Aesthetic Plastic Surgery. 2012;36(4):753-760. JOI: <a href="https://doi.org/10.1007/s00266-012-9904-3" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">10.1007/s00266-012-9904-3</a>.
          </li>
        </ul>
      </div>
    </>
  );
}
