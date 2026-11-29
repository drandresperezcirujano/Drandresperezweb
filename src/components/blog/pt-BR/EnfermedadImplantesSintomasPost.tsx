'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function EnfermedadImplantesSintomasPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, sejam bem-vindos. Como de costume, antes de me sentar para escrever ou entrar na sala de cirurgia, já tomei um cafezinho e fiz uma oração sincera para que estas informações tragam luz, paz e clareza à sua vida.
        </p>
        
        <p className="mb-6">
          A <strong>doença associada a implantes mamários (BII, na sigla em inglês)</strong> ou a <strong>síndrome ASIA</strong> (síndrome autoimune/inflamatória induzida por adjuvantes) é um tema cada vez mais presente nas consultas médicas em Bogotá. Muitas mulheres convivem durante anos com sintomas debilitantes e sem explicação, até descobrirem uma possível relação com suas próteses.
        </p>

        <div className="border-l-4 border-blue-400 bg-blue-50/50 p-6 rounded-r-2xl my-6 italic text-blue-900">
          &quot;Compreendo perfeitamente a névoa mental, a fadiga crônica e a dor que muitas de vocês enfrentam. Vocês não estão sozinhas. Vou explicar, com ciência e honestidade, o que pode estar acontecendo no corpo.&quot;
        </div>
      </div>

      <h2 id="que-es" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        O que são a síndrome ASIA e a doença associada a implantes mamários (BII)?
      </h2>
      <p className="mb-6">
        Embora a literatura médica discuta esses termos de forma independente, na prática clínica a BII e a síndrome ASIA descrevem uma reação autoimune e inflamatória do organismo diante de um corpo estranho — neste caso, o silicone do implante.
      </p>
      <p className="mb-6">
        O corpo é sábio. Ao receber um implante de silicone, ele cria ao redor dele uma barreira natural chamada cápsula. No entanto, em algumas pacientes com suscetibilidade genética, a exposição prolongada ao silicone — mesmo sem ruptura do implante — pode ativar de forma persistente o sistema imunológico. Isso desencadeia uma sequência de sintomas inflamatórios sistêmicos que afetam gravemente a qualidade de vida da paciente.
      </p>

      <h2 id="sintomas" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Os 10 sintomas mais comuns da doença associada a implantes mamários
      </h2>
      <p className="mb-6">
        Os sintomas podem surgir meses ou até muitos anos depois da cirurgia de aumento das mamas. Os mais frequentes relatados por minhas pacientes em Bogotá são:
      </p>
      
      <div className="grid md:grid-cols-2 gap-6 my-8 font-sansation">
        <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 shadow-sm">
          <h4 className="font-prototype text-sm text-blue-950 mb-2">Sintomas cognitivos e relacionados à energia</h4>
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
            <li><strong>Névoa mental (brain fog):</strong> Dificuldade para se concentrar ou lembrar palavras simples.</li>
            <li><strong>Fadiga crônica:</strong> Cansaço extremo que não melhora com o sono ou o repouso.</li>
            <li><strong>Ansiedade e depressão:</strong> Alterações drásticas do humor sem causa aparente.</li>
            <li><strong>Distúrbios do sono:</strong> Insônia persistente e despertares com sensação de cansaço.</li>
          </ul>
        </div>
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h4 className="font-prototype text-sm text-blue-950 mb-2">Sintomas físicos e alérgicos</h4>
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
            <li><strong>Dor articular e muscular:</strong> Dores semelhantes às da fibromialgia.</li>
            <li><strong>Queda de cabelo:</strong> Queda difusa e enfraquecimento dos folículos capilares.</li>
            <li><strong>Problemas de pele:</strong> Erupções, ressecamento intenso ou novas alergias.</li>
            <li><strong>Desconfortos digestivos:</strong> Síndrome do intestino irritável e intolerâncias alimentares de início súbito.</li>
          </ul>
        </div>
      </div>

      <h2 id="diagnostico" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Como é diagnosticada a doença associada a implantes mamários?
      </h2>
      <p className="mb-6">
        Atualmente, <strong>não existe um exame laboratorial único nem um teste diagnóstico definitivo</strong> para a BII ou a síndrome ASIA. O diagnóstico clínico é feito por exclusão.
      </p>
      <p className="mb-6">
        Quando uma paciente chega ao meu consultório em Bogotá com essa suspeita, fazemos um exame físico minucioso e solicitamos um perfil imunológico completo (exames de anticorpos e marcadores inflamatórios, como PCR e VSG, entre outros) para descartar doenças autoimunes clássicas, como lúpus ou artrite reumatoide. Se os exames forem normais, mas a paciente apresentar os sintomas e tiver implantes, consideramos a BII uma possível causa do mal-estar.
      </p>

      <h2 id="explantacion" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Explantação mamária como único tratamento efetivo
      </h2>
      <p className="mb-6">
        A única maneira de interromper o estímulo imunológico constante é remover o agente causal. Isso é feito por meio de uma cirurgia de <strong>explantação mamária com capsulectomia total ou em bloco (en bloc)</strong>.
      </p>
      <p className="mb-6">
        É fundamental procurar um cirurgião plástico experiente que conheça a técnica. Retirar o implante sem remover a cápsula, onde podem se depositar microresíduos de silicone, pode fazer com que os sintomas persistam. Se quiser saber como realizamos esse procedimento cirúrgico, convido você a ler nosso guia sobre{' '}
        <Link href="/procedimientos/explantacion-mamaria" className="text-blue-500 hover:underline font-semibold">
          explantação mamária em Bogotá
        </Link>
        .
      </p>

      <h2 id="recuperacion" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        A montanha-russa do pós-operatório e a desintoxicação
      </h2>
      <p className="mb-6">
        Após a retirada dos implantes, a recuperação não é linear. Você passará pelo que descrevo como a <em>montanha-russa do processo inflamatório</em> e o <em>luto emocional pelo volume perdido</em>.
      </p>
      <p className="mb-6">
        Muitas pacientes relatam melhora acentuada da névoa mental e da dor articular quase imediatamente após despertar da anestesia. No entanto, o sistema imunológico pode levar meses para se estabilizar por completo. Pode haver semanas de desintoxicação com leves recaídas inflamatórias antes de se alcançar o bem-estar total. Tenha paciência: seu corpo está se recuperando de dentro para fora.
      </p>
    </>
  );
}
