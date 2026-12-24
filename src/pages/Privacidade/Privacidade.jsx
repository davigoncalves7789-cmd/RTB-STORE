import { Link } from 'react-router-dom'

const EMAILS = ['rafafe2005@gmail.com', 'davigoncalves7789@gmail.com']

function Secao({ titulo, children }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-medium">{titulo}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-grafite">{children}</div>
    </section>
  )
}

export function Privacidade() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-4xl font-medium uppercase tracking-wide">
        Política de Privacidade
      </h1>
      <p className="mt-3 text-sm text-grafite">Última atualização: 24 de dezembro de 2026</p>

      <Secao titulo="Quem somos">
        <p>
          Esta é a loja virtual Raissa Thaynara Beauty (rtb-store.vercel.app). Somos
          responsáveis pelo tratamento dos dados descritos nesta página. Para falar sobre
          seus dados, escreva para:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          {EMAILS.map((email) => (
            <li key={email}>
              <a href={`mailto:${email}`} className="underline hover:text-dourado-escuro">
                {email}
              </a>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao titulo="Quais dados coletamos">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Login com Google:</strong> nome, e-mail e o endereço da foto de perfil da
            sua conta Google.
          </li>
          <li>
            <strong>Entrega:</strong> nome completo, telefone, CEP, rua, número, complemento,
            bairro, cidade e estado, que você informa ao finalizar a compra.
          </li>
          <li>
            <strong>Pagamento:</strong> e-mail e documento do pagador, digitados no formulário
            do Mercado Pago. Os dados do cartão não passam pelo nosso servidor.
          </li>
          <li>
            <strong>Dados técnicos:</strong> registros de acesso (como endereço IP e tipo de
            navegador) gerados pelos serviços de hospedagem.
          </li>
        </ul>
      </Secao>

      <Secao titulo="Dados recebidos do Google">
        <p>
          Ao finalizar uma compra, você entra com sua conta Google. O Google nos envia seu
          nome, seu e-mail e o endereço da foto de perfil que você já tem na conta. Usamos
          o nome e o e-mail apenas para identificar sua sessão e associar seus pedidos a
          você. Não pedimos, não exibimos e não usamos a foto de perfil.
        </p>
        <p>
          Não acessamos contatos, e-mails, arquivos ou qualquer outro dado da sua conta
          Google, e não vendemos esses dados.
        </p>
        <p>
          O uso e a transferência das informações recebidas das APIs do Google seguem a{' '}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-dourado-escuro"
          >
            Política de Dados do Usuário dos Serviços de API do Google
          </a>
          , incluindo os requisitos de uso limitado.
        </p>
      </Secao>

      <Secao titulo="Para que usamos seus dados">
        <ul className="list-disc space-y-1 pl-5">
          <li>Processar o pagamento e registrar o pedido.</li>
          <li>Entregar os produtos no endereço informado.</li>
          <li>Manter você identificado durante a compra.</li>
          <li>Atender dúvidas e solicitações sobre o pedido.</li>
          <li>Cumprir obrigações legais.</li>
        </ul>
      </Secao>

      <Secao titulo="Com quem compartilhamos">
        <p>Compartilhamos dados apenas com quem é necessário para a loja funcionar:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Mercado Pago, para processar o pagamento.</li>
          <li>Google, para o login.</li>
          <li>Supabase, que guarda os dados de login e do catálogo.</li>
          <li>Vercel e Render, que hospedam o site e o servidor.</li>
          <li>Correios ou transportadora, com nome, endereço e telefone, para a entrega.</li>
        </ul>
        <p>Não vendemos seus dados.</p>
      </Secao>

      <Secao titulo="O que fica guardado no seu aparelho">
        <p>
          Seu carrinho, seus favoritos e sua sessão de login ficam guardados no próprio
          navegador, para o site funcionar. Não usamos cookies de publicidade.
        </p>
      </Secao>

      <Secao titulo="Por quanto tempo guardamos">
        <p>
          Guardamos os dados pelo tempo necessário para concluir o pedido, atender você e
          cumprir obrigações legais. Depois disso, eles podem ser apagados ou anonimizados.
        </p>
      </Secao>

      <Secao titulo="Seus direitos">
        <p>
          Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir a confirmação de que
          tratamos seus dados, acesso, correção, exclusão, portabilidade e informações sobre
          com quem compartilhamos. Escreva para um dos e-mails acima.
        </p>
        <p>
          Para retirar a permissão que deu ao app no Google, acesse{' '}
          <a
            href="https://myaccount.google.com/permissions"
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-dourado-escuro"
          >
            myaccount.google.com/permissions
          </a>
          .
        </p>
      </Secao>

      <Secao titulo="Segurança">
        <p>
          O site usa conexão criptografada (HTTPS), o pagamento é processado pelo Mercado
          Pago e o acesso à administração da loja é restrito. Nenhum sistema é totalmente
          livre de riscos, e trabalhamos para proteger seus dados.
        </p>
      </Secao>

      <Secao titulo="Alterações">
        <p>
          Podemos atualizar esta política. A data da última atualização fica no topo desta
          página.
        </p>
      </Secao>

      <Link
        to="/"
        className="mt-12 inline-block text-sm text-grafite underline hover:text-dourado-escuro"
      >
        Voltar para a loja
      </Link>
    </div>
  )
}