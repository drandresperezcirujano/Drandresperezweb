'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function PrecioExplantacionPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, sejam bem-vindos a este artigo informativo. Acabei de tomar meu cafezinho para começar o dia e, como sempre, entreguei meu trabalho a Deus em uma oração sincera para oferecer informações transparentes e honestas sobre um tema importante: o custo da retirada de implantes.
        </p>
        
        <p className="mb-6">
          Se você está pensando em retirar seus implantes, uma das principais perguntas será: <strong>quanto custa uma explantação mamária em Bogotá em 2026?</strong>. É importante entender que o preço não é padronizado, pois depende da complexidade cirúrgica de cada caso.
        </p>

        <div className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900">
          &quot;Na cirurgia plástica, o preço nunca deve ser o único fator de decisão. A segurança do centro cirúrgico, a experiência do cirurgião e o rigor da técnica são fatores que protegem sua saúde e sua vida.&quot;
        </div>
      </div>

      <h2 id="factores" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Fatores que determinam o custo da explantação mamária
      </h2>
      <p className="mb-6">
        O orçamento de uma cirurgia de remoção de implantes na Colômbia é composto por vários elementos cirúrgicos e institucionais:
      </p>
      
      <ul className="space-y-4 mb-6 pl-6 border-l-2 border-blue-200 font-sansation">
        <li>
          <strong className="text-blue-950 block">Tipo de capsulectomia:</strong> Se a cápsula estiver fina, pode ser realizada uma capsulectomia parcial. Em casos de suspeita de ruptura, siliconomas ou síndrome ASIA, pode ser necessária uma <em>capsulectomia total em bloco (en bloc)</em>. Essa técnica é mais complexa e minuciosa, o que aumenta o tempo de cirurgia e os honorários.
        </li>
        <li>
          <strong className="text-blue-950 block">Necessidade de lifting (mastopexia):</strong> Ao retirar o volume do implante, a pele costuma ficar flácida ou caída. Para obter um contorno mamário estético e firme, quase sempre é necessário associar uma elevação das mamas no mesmo procedimento.
        </li>
        <li>
          <strong className="text-blue-950 block">Reconstrução com gordura (lipotransferência):</strong> Muitas pacientes escolhem transferir gordura do próprio corpo para preencher e dar forma natural às mamas após a retirada dos implantes.
        </li>
        <li>
          <strong className="text-blue-950 block">Taxas da clínica e da anestesia:</strong> As taxas do centro cirúrgico em clínicas acreditadas de alta complexidade e a presença de um anestesiologista certificado fazem parte dos fatores de segurança.
        </li>
        <li>
          <strong className="text-blue-950 block">Exame anatomopatológico:</strong> É obrigatório enviar as cápsulas retiradas para análise anatomopatológica, a fim de investigar possíveis alterações celulares ou malignidade, como o linfoma BIA-ALCL.
        </li>
      </ul>

      <h2 id="precios" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Faixas de preços estimadas em Bogotá (2026)
      </h2>
      <p className="mb-6">
        Para dar uma ideia clara e honesta, as faixas de preços em Bogotá para este ano variam entre:
      </p>

      <div className="grid md:grid-cols-2 gap-6 my-8 font-sansation">
        <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 shadow-sm text-center">
          <h4 className="font-prototype text-base text-blue-950 mb-2">Explantação de simples a complexa</h4>
          <span className="text-2xl font-bold text-blue-900 block my-2">14.000.000 - 25.000.000 COP</span>
          <p className="text-xs text-gray-500">
            Varia conforme a necessidade de capsulectomia em bloco, mastopexia e lipotransferência de gordura autóloga.
          </p>
        </div>
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm text-center">
          <h4 className="font-prototype text-base text-blue-950 mb-2">Comparação internacional (EUA)</h4>
          <span className="text-2xl font-bold text-gray-700 block my-2">US$ 3.500 - 6.500</span>
          <p className="text-xs text-gray-500">
            Nos EUA ou no Canadá, essa mesma cirurgia varia entre US$ 10.000 e US$ 18.000. Isso representa uma economia de até 70% para quem viaja à Colômbia.
          </p>
        </div>
      </div>

      <h2 id="valoracion" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Como obter um orçamento exato?
      </h2>
      <p className="mb-6">
        A única forma de oferecer um orçamento preciso é por meio de uma avaliação médica. Analisaremos seu histórico médico, o estado dos tecidos e suas expectativas estéticas para definir o plano de reconstrução mais adequado.
      </p>
      <p className="mb-6">
        Convidamos você a agendar uma consulta virtual ou presencial. Se quiser conhecer em detalhes as etapas do procedimento, recomendo a leitura da nossa página principal sobre{' '}
        <Link href="/procedimientos/explantacion-mamaria" className="text-blue-500 hover:underline font-semibold">
          explantação mamária em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
