'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function DeepPlaneVsSmasPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, sejam bem-vindos. É muito bom tê-los por aqui. Como de costume, antes das consultas tomo um cafezinho e faço uma oração, colocando nosso dia e nosso conhecimento nas mãos de Deus. Assim posso transmitir essas informações técnicas da forma mais simples, humana e transparente possível.
        </p>
        
        <p className="mb-6">
          Se você está pesquisando sobre rejuvenescimento facial em Bogotá ou na Colômbia, certamente já se deparou com termos como <strong>Deep Plane Facelift</strong>, <strong>lifting SMAS</strong> e <strong>minilifting</strong>. É natural sentir-se confuso diante de tanta terminologia técnica e comercial.
        </p>

        <div className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900">
          &quot;O rejuvenescimento do rosto não consiste em esticar a pele. O segredo do sucesso e de um resultado natural reside em como tratamos as estruturas profundas que sustentam o rosto.&quot;
        </div>
      </div>

      <h2 id="que-es-smas" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        1. Lifting SMAS Tradicional: Em que consiste?
      </h2>
      <p className="mb-6">
        O SMAS (Sistema Músculo-Aponeurótico Superficial) é a camada fibromuscular que recobre os músculos profundos do rosto. Na técnica tradicional de lifting SMAS, o cirurgião descola a pele, acessa essa camada muscular e a dobra ou tensiona com pontos de sutura, fixando-a a estruturas ósseas próximas à orelha.
      </p>
      <p className="mb-6">
        <strong>Vantagens:</strong> É uma técnica bem estabelecida e considerada segura, que oferece bons resultados em pacientes com flacidez moderada.
      </p>
      <p className="mb-6">
        <strong>Limitações:</strong> Como os ligamentos profundos de sustentação do rosto não são liberados, parte da tensão pode ser transmitida à pele. Em alguns casos, isso pode criar um aspecto de tração horizontal — o temido rosto &quot;repuxado&quot; ou artificial — e os resultados tendem a durar menos.
      </p>

      <h2 id="que-es-deep-plane" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        2. Deep Plane Facelift: A revolução da naturalidade
      </h2>
      <p className="mb-6">
        O <strong>Deep Plane Facelift</strong> (lifting em plano profundo) é considerado o &quot;padrão-ouro&quot; moderno da cirurgia de rejuvenescimento facial. Diferentemente da técnica tradicional, o cirurgião atua abaixo do SMAS e libera os ligamentos naturais que conectam os músculos aos ossos da face.
      </p>
      <p className="mb-6">
        Ao liberar esses ligamentos, a estrutura muscular e a gordura que desceram nas bochechas, na mandíbula e no pescoço podem ser reposicionadas verticalmente. <strong>A pele não é tensionada.</strong> Ela acompanha o movimento, e o excesso é retirado sem tração.
      </p>
      <p className="mb-6">
        <strong>Vantagens:</strong>
      </p>
      <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600">
        <li>Resultados naturais: a expressão facial é preservada, evitando o aspecto artificial de &quot;efeito acordeão&quot;.</li>
        <li>Maior duração: ao reposicionar os tecidos profundos e liberar as estruturas de sustentação, o resultado pode durar de 10 a 15 anos.</li>
        <li>Bom tratamento do pescoço e da linha mandibular (jowls).</li>
      </ul>

      <h2 id="que-es-mini-lifting" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        3. Mini Lifting: Para quem é?
      </h2>
      <p className="mb-6">
        O minilifting é uma versão simplificada do lifting facial, com incisões mais curtas (geralmente limitadas à região à frente da orelha) e dissecção de uma área menor de tecido.
      </p>
      <p className="mb-6">
        <strong>Indicação ideal:</strong> pacientes jovens (entre 35 e 45 anos) com sinais iniciais de flacidez no terço médio do rosto e sem necessidade de correção do pescoço. É uma cirurgia preventiva de manutenção, não uma solução definitiva para o envelhecimento avançado.
      </p>

      <h2 id="tabla-comparativa" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Tabela Comparativa: Deep Plane vs. SMAS vs. Mini Lifting
      </h2>
      <div className="overflow-x-auto my-6 font-sansation">
        <table className="w-full text-left border-collapse border border-gray-200">
          <thead>
            <tr className="bg-blue-900 text-white">
              <th className="p-3 border border-gray-200">Característica</th>
              <th className="p-3 border border-gray-200">Deep Plane</th>
              <th className="p-3 border border-gray-200">SMAS Tradicional</th>
              <th className="p-3 border border-gray-200">Mini Lifting</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            <tr>
              <td className="p-3 border border-gray-200 font-bold">Plano de trabalho</td>
              <td className="p-3 border border-gray-200">Sub-SMAS (Plano profundo)</td>
              <td className="p-3 border border-gray-200">Supra-SMAS com plicatura</td>
              <td className="p-3 border border-gray-200">Supra-SMAS limitado</td>
            </tr>
            <tr className="bg-slate-50">
              <td className="p-3 border border-gray-200 font-bold">Liberação de ligamentos</td>
              <td className="p-3 border border-gray-200">Sim (essencial para a naturalidade)</td>
              <td className="p-3 border border-gray-200">Não</td>
              <td className="p-3 border border-gray-200">Não</td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-200 font-bold">Tensão em pele</td>
              <td className="p-3 border border-gray-200">Nula (Resultado natural)</td>
              <td className="p-3 border border-gray-200">Baixa a moderada</td>
              <td className="p-3 border border-gray-200">Baixa</td>
            </tr>
            <tr className="bg-slate-50">
              <td className="p-3 border border-gray-200 font-bold">Duração estimada</td>
              <td className="p-3 border border-gray-200">10 a 15 anos</td>
              <td className="p-3 border border-gray-200">5 a 8 anos</td>
              <td className="p-3 border border-gray-200">2 a 4 anos</td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-200 font-bold">Candidato ideal</td>
              <td className="p-3 border border-gray-200">Flacidez moderada a grave (45+ anos)</td>
              <td className="p-3 border border-gray-200">Flacidez moderada (45-55 anos)</td>
              <td className="p-3 border border-gray-200">Flacidez leve / Preventivo (35-45 anos)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="decision" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Como saber qual técnica você precisa?
      </h2>
      <p className="mb-6">
        Não existe uma única técnica superior para todos os casos; a melhor cirurgia é aquela que se adapta à sua anatomia e ao grau de envelhecimento. Se você busca uma mudança estrutural profunda e duradoura, com expressão natural, a técnica Deep Plane pode ser uma opção.
      </p>
      <p className="mb-6">
        Convido você a conhecer melhor nossa técnica cirúrgica na seção de{' '}
        <Link href="/procedimientos/lifting-facial-hamaca" className="text-blue-500 hover:underline font-semibold">
          Lifting Facial em Hamaca em Bogotá
        </Link>
        , onde combinamos o plano profundo com vetores de elevação em hamaca para dar um suporte extraordinário ao pescoço.
      </p>
    </>
  );
}
