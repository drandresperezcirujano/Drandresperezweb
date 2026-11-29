'use client';

import React from 'react';
import { Link } from '@/navigation';

export default function EnBlocVsCapsulectomiaPost() {
  return (
    <>
      <div id="introduccion" className="scroll-mt-32">
        <p className="text-xl leading-relaxed text-blue-950 font-medium mb-6">
          Olá, sejam bem-vindos. Tomei meu cafezinho e fiz uma oração para que estas informações sobre técnicas de capsulectomia ajudem você a entender melhor o assunto e se sentir mais seguro.
        </p>
        
        <p className="mb-6">
          Ao pesquisar sobre a retirada de próteses em Bogotá, especialmente em casos relacionados à síndrome ASIA ou à ruptura do implante, é comum encontrar termos técnicos complexos. Hoje, explicamos a diferença entre <strong>explantação en bloc (em bloco)</strong> e <strong>capsulectomia total</strong>.
        </p>
      </div>

      <h2 id="en-bloc" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        O que é a explantação en bloc (em bloco)?
      </h2>
      <p className="mb-6">
        A técnica <strong>en bloc</strong> consiste em retirar o implante e a cápsula cicatricial circundante juntos, como uma única peça fechada, sem abri-la em nenhum momento dentro do corpo.
      </p>
      <p className="mb-6">
        <strong>Principal indicação clínica:</strong> é a técnica indicada quando o implante está rompido ou há suspeita de linfoma (BIA-ALCL), para evitar que o silicone livre ou fragmentos da cápsula entrem em contato direto com os tecidos saudáveis da paciente. É uma técnica exigente porque a cápsula pode estar aderida às costelas e à pleura pulmonar.
      </p>

      <h2 id="capsulectomia-total" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        O que é a capsulectomia total?
      </h2>
      <p className="mb-6">
        Na <strong>capsulectomia total</strong>, o cirurgião remove toda a cápsula, mas não necessariamente em uma única peça fechada. Pode primeiro abrir o espaço, retirar o implante e depois dissecar e remover a cápsula em partes.
      </p>
      <p className="mb-6">
        <strong>Quando é preferida:</strong> pode ser utilizada quando a cápsula é extremamente fina ou está aderida a estruturas vasculares importantes, e tentar removê-la &quot;en bloc&quot; colocaria a vida da paciente em risco.
      </p>

      <h2 id="seguridad" className="font-prototype text-2xl text-blue-900 mt-10 mb-4 scroll-mt-32">
        Minha recomendação profissional em Bogotá
      </h2>
      <p className="mb-6">
        Cada técnica tem indicações específicas. O importante é remover todo o tecido capsular doente para conter o estímulo imunológico. Se quiser conhecer nosso protocolo completo, leia a página sobre{' '}
        <Link href="/procedimientos/explantacion-mamaria" className="text-blue-500 hover:underline font-semibold">
          explantação mamária em Bogotá
        </Link>
        .
      </p>
    </>
  );
}
