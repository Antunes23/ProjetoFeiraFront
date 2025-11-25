'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function TermosPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'termos' | 'privacidade'>('termos');

  const handleBack = () => {
    router.back(); // Volta para /registro
  };

  const termosContent = `1. Termos do site Semenata, concorda em cumprir estes termos de serviço, 
  ao acessar e regulamentar, concorda em cumprir estes termos de serviço, 
  compreende que todos as leis locais aplicáveis. Se você não concordar 
  com algum destes termos, está proibido de usar ou acessar este site. Os materiais 
  contidos neste site são protegidos pelas leis de direitos autorais e marcas 
  comerciais aplicáveis.

  2. Uso de Licença (concedida apenas para baixar temporariamente uma cópia dos materiais 
  (informações ou software) no site Semenata para visualização transitória 
  (informações ou software) não comercial. Semennta, aparece para visualização, não uma 
  transferência de título, sob esta licença, você não pode: 
  1. modificar ou copiar os materiais; 
  2. (comercial ou não comercial); 
  3. tentar descompilar ou fazer engenharia reversa de qualquer software contido 
  no site Semenata; 
  4. remover quaisquer direitos autorais ou outras notas de propriedade dos 
  materiais; 
  5. transferir os materiais para outra pessoa ou "espelhe" os materiais em 
  qualquer outro servidor.

  Esta licença será automaticamente rescindida se você violar alguma destas 
  restrições e poderá ser rescindida por Semennta a qualquer momento. Ao 
  encerrar a visualização destes materiais ou após o término desta licença, você 
  deve apagar os materiais baixados em sua posse, seja em formato 
  eletrônico ou impresso.`;

  const privacidadeContent = `Política de Privacidade
  A sua privacidade é importante para nós. É política do Semennta respeitar a sua 
  privacidade em relação a qualquer informação sua que possamos coletar no 
  site Semennta, e outros sites que possuirmos e operamos.

  Solicitamos que leia os termos de serviço, sobre-nos e quaisquer meios relativos e legais, com os delas 
  para o conhecimento do consentimento. Também informamos por que estes são 
  coletando e como será usado. Também informamos por que estes são 
  coletados e como será usado.

  Apenas retemos as informações coletadas pelo tempo necessário para fornecer 
  o serviço solicitado e apenas armazenos dados de proteção de demais 
  comercialmente aceitáveis para evitar perdas e roubos, bem como, 
  divulgação, cópia, uso ou modificação não autorizada.

  Não compartilhamos informações de identificação pessoal publicamente ou com terceiros 
  exceto quando exigido por lei.

  O nosso site pode conter links para sites externos que não são operados por nós. 
  Esteja ciente de que não temos controle sobre o conteúdo e práticas desses sites 
  e não podemos aceitar responsabilidade por suas respectivas políticas de 
  privacidade:

  Você é livre para recusar a nossa solicitação de informações pessoais, 
  entendendo que talvez não possamos fornecer alguns dos serviços desejados. 
  O uso continuado de nosso site após quaisquer atualizações da Política de Privacidade 
  implicará o aceite de qualquer alteração. Se tiver alguma dúvida sobre como lidamos com os dados do usuário e informações pessoais, entre 
  em contato conosco.

  Compromisso do Usuário 
  O usuário se compromete a fazer uso adequado dos conteúdos e da informação 
  que o Semennta oferece no site e com caráter enunciativo, mas não limitativo:`;

  return (
    <main className='page-termos'>

    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom right, #166534, #1e3a8a, #7c3aed)',
        backgroundImage: "url('/images/fundo-fazenda.jpg')", // Adicione a imagem em public/images/
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.9, // Overlay sutil no fundo
      }}
    >
      <div
        className="relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        style={{ border: '1px solid rgba(255,255,255,0.2)' }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between p-6 border-b border-gray-200"
          style={{ borderBottom: '1px solid #e5e7eb' }}
        >
          <button
            onClick={handleBack}
            className="text-2xl text-gray-600 hover:text-gray-800 transition-colors"
            style={{ fontSize: '24px', color: '#4b5563' }}
          >
            ←
          </button>
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('termos')}
              className={`pb-2 border-b-2 transition-colors ${
                activeTab === 'termos'
                  ? 'border-green-600 text-green-600 font-semibold'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              style={{
                paddingBottom: '8px',
                borderBottomWidth: '2px',
                fontWeight: activeTab === 'termos' ? '600' : '400',
              }}
            >
              Termos de Uso
            </button>
            <button
              onClick={() => setActiveTab('privacidade')}
              className={`pb-2 border-b-2 transition-colors ${
                activeTab === 'privacidade'
                  ? 'border-green-600 text-green-600 font-semibold'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              style={{
                paddingBottom: '8px',
                borderBottomWidth: '2px',
                fontWeight: activeTab === 'privacidade' ? '600' : '400',
              }}
            >
              Política de Privacidade
            </button>
          </div>
          <div className="w-8" /> {/* Espaço para alinhar */}
        </div>

        {/* Conteúdo */}
        <div
          className="p-6 text-gray-800 leading-relaxed text-sm"
          style={{ padding: '24px', lineHeight: '1.6', fontSize: '14px' }}
        >
          {activeTab === 'termos' ? (
            <div
              dangerouslySetInnerHTML={{
                __html: termosContent.replace(/\n/g, '<br/>'),
              }}
            />
          ) : (
            <div
              dangerouslySetInnerHTML={{
                __html: privacidadeContent.replace(/\n/g, '<br/>'),
              }}
            />
          )}
        </div>
      </div>
    </div>
    </main>
  );
}