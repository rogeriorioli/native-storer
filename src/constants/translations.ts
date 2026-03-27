export const translations = {
  common: {
    total: 'Total',
    loading: 'Carregando...',
    retry: 'Tentar novamente',
    ok: 'OK',
    error: 'Erro',
  },
  tabs: {
    store: 'Loja',
    cart: 'Carrinho',
  },
  screens: {
    store: {
      title: 'Loja',
      failed: 'Falha ao carregar produtos',
      add: 'Adicionar',
    },
    cart: {
      title: 'Meu Carrinho',
      empty: 'Seu carrinho está vazio',
      browse: 'Ver Produtos',
      checkout: 'Finalizar Pedido',
    },
    productDetail: {
      title: 'Detalhes do Produto',
      notFound: 'Produto não encontrado',
      reviews: 'avaliações',
      addToCart: 'Adicionar ao Carrinho',
    },
    checkout: {
      title: 'Finalizar Pedido',
      webTitle: 'Checkout Web',
      sync: 'Carrinho sincronizado com o App!',
      waiting: 'Aguardando dados do carrinho...',
      payNow: 'Pagar Agora',
      simulateError: 'Simular mensagem de erro',
      successHeader: 'Pedido concluído!',
      successBody: 'Compra realizada. ID: ',
      errorHeader: 'Erro no pagamento',
    },
    offline: {
      banner: 'Você está sem conexão. Exibindo dados em cache.',
    },
  },
  toast: {
    added: 'adicionado ao carrinho',
  },
};

export type Translations = typeof translations;
