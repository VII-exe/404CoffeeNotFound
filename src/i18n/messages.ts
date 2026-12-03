import type { ProductId } from '@/types'

export type Lang = 'pt-BR' | 'en'

/** Brazilian Portuguese is the primary language; English is the secondary one. */
export const DEFAULT_LANG: Lang = 'pt-BR'
export const LANGUAGES: readonly Lang[] = ['pt-BR', 'en']

export interface ProductText {
  name: string
  description: string
  /** Alt text of the illustration shown on the front of the card. */
  imageAlt: string
  /** Alt text of the real photograph shown on the back of the card. */
  photoAlt: string
}

export type TerminalKind = 'command' | 'output' | 'status'

const ptBR = {
  htmlLang: 'pt-BR',
  intlLocale: 'pt-BR',
  ogLocale: 'pt_BR',

  meta: {
    title: '404COFFEENOTFOUND | Café Especial e Cafeteria Criativa',
    description:
      'Conheça a 404COFFEENOTFOUND, uma experiência criativa de café especial inspirada em interfaces retrô, ótimo café e ideias inesperadas.',
    shareDescription:
      'Café não encontrado. Por favor, passe outro. Uma cafeteria fictícia de café especial criada como uma página 404 retrô.',
  },

  skipLink: 'Pular para o conteúdo',

  language: {
    groupLabel: 'Idioma',
    ptName: 'Português (Brasil)',
    enName: 'English',
  },

  nav: {
    menu: 'Cardápio',
    about: 'Sobre',
    location: 'Localização',
    primaryLabel: 'Principal',
    mobileLabel: 'Móvel',
    footerLabel: 'Rodapé',
    orderCoffee: 'Pedir café',
    openOrder: (count: number) => `Abrir seu pedido, ${count === 1 ? '1 item' : `${count} itens`}`,
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    siteMenu: 'Menu do site',
    systemStatus: 'Status do sistema: café não encontrado',
    scrollProgress: 'Progresso da leitura',
  },

  hero: {
    /** The brand name, stacked: 404 COFFEE NOT FOUND. */
    title: ['404', 'COFFEE', 'NOT', 'FOUND'],
    status: 'Status do sistema: café não encontrado',
    tagline: 'Café não encontrado. Por favor, passe outro.',
    support: 'A página que você procura pode ter se perdido. Mas o seu café está bem aqui.',
    hours: 'Aberto de seg a sex a partir das 07:00',
    explore: 'Explorar cardápio',
    find: 'Encontrar nosso café',
    windowControls: {
      groupLabel: 'Controles da janela',
      minimize: 'Minimizar: ir para o cardápio',
      maximize: 'Tela cheia',
      close: 'Fechar janela',
    },
    closeDialog: {
      bar: 'Erro 404',
      heading: 'Esta janela não pode ser fechada.',
      p1: 'O café nunca fecha esta janela. A cafeteria fecha às 19:00, mas a página fica por aqui.',
      p2: 'Quando quiser, é só descer até o cardápio.',
    },
  },

  strip: {
    found: 'Café encontrado!',
  },

  menu: {
    title: 'Cardápio de cafés',
    add: (name: string) => `Adicionar ${name}`,
    added: 'Adicionado',
    showPhoto: (name: string) => `Ver a foto real de ${name}`,
    products: {
      espresso: {
        name: 'Espresso',
        description: 'Uma dose curta e densa, com final de avelã. 30 ml.',
        imageAlt: 'Xícara de espresso em pixel art, preta, sobre um pires',
        photoAlt: 'Espresso com crema visto de cima, em uma xícara branca sobre um pires preto',
      },
      cappuccino: {
        name: 'Cappuccino',
        description: 'Espresso, leite vaporizado e uma camada espessa de espuma. 180 ml.',
        imageAlt: 'Cappuccino em pixel art, com um coração na espuma',
        photoAlt: 'Cappuccino com desenho de folha na espuma, em uma xícara branca',
      },
      latte: {
        name: 'Latte',
        description: 'Duas doses em uma caneca alta de leite aveludado. 300 ml.',
        imageAlt: 'Latte em pixel art, em uma caneca alta preta com desenho de folha',
        photoAlt: 'Barista segurando uma xícara de latte com latte art em forma de coração',
      },
      'cold-brew': {
        name: 'Cold Brew',
        description: 'Extraído por 18 horas e servido com gelo. 350 ml.',
        imageAlt: 'Cold brew em pixel art, em um copo alto com gelo e canudo',
        photoAlt: 'Copo alto de café gelado com cubos de gelo e um canudo preto',
      },
    } satisfies Record<ProductId, ProductText>,
  },

  about: {
    lines: [
      'Alguns bugs precisam de café.',
      'Algumas ideias precisam de silêncio.',
      'Nós oferecemos os dois.',
    ],
    paragraphs: [
      'A 404COFFEENOTFOUND nasceu de uma página perdida e de um espresso muito bom. Alguns desenvolvedores, designers e uma barista teimosa criaram um lugar onde você senta, abre o notebook e finalmente encontra o que estava procurando.',
      'Torramos em pequenos lotes, coamos com cuidado e deixamos a música baixa. Sem notificações, sem reunião de status, sem abas abertas. Só uma mesa, uma xícara e uma pausa que vale a pena.',
    ],
    storefrontAlt:
      'Fachada do café em pixel art: um toldo listrado sob uma placa com o nome 404COFFEENOTFOUND, uma vitrine cheia de canecas e uma porta escura',
  },

  developers: {
    title: 'Café para desenvolvedores',
    text: 'Mesas compridas, uma tomada ao alcance de cada lugar e ninguém pedindo atualização de status. Traga o bug. Nós trazemos o espresso.',
    perks: [
      { term: 'Wi-Fi', detail: 'Grátis e rápido' },
      { term: 'Energia', detail: 'Uma tomada em cada mesa' },
      { term: 'Horário de silêncio', detail: '14:00 – 17:00' },
    ],
    terminalTitle: 'terminal — brew.sh',
    terminal: [
      { kind: 'command', text: 'brew fix --bugs' },
      { kind: 'output', text: 'Resolva seus bugs com café.' },
      { kind: 'command', text: 'curl -I /coffee' },
      { kind: 'status', text: 'HTTP/1.1 200 OK' },
      { kind: 'output', text: 'Problema 404, café 200 OK.' },
      { kind: 'command', text: 'brew compile --ideas' },
      { kind: 'output', text: 'Compile suas ideias.' },
      { kind: 'command', text: 'brew --powered-by' },
      { kind: 'output', text: 'Movido a cafeína.' },
    ] as readonly { kind: TerminalKind; text: string }[],
  },

  gallery: {
    title: 'Por dentro do café',
    text: 'Sofás para manhãs lentas, mesas compridas com tomadas e um balcão onde você vê o espresso sendo tirado.',
    scenes: [
      {
        caption: 'Um espaço aconchegante',
        alt: 'Um canto aconchegante em pixel art, com poltrona, abajur, mesa lateral e uma janela',
      },
      {
        caption: 'Mesas para trabalhar',
        alt: 'Uma mesa comprida com dois notebooks, canecas, uma régua de tomadas e luminárias pendentes',
      },
      {
        caption: 'Café sendo preparado',
        alt: 'Uma máquina de espresso extraindo duas doses atrás do balcão, com pacotes de café na prateleira',
      },
      {
        caption: 'Espaço para reuniões e estudo',
        alt: 'Uma mesa de reunião diante de um quadro branco cheio de post-its',
      },
    ],
  },

  location: {
    title: 'Localização e horários',
    address: ['Rua Status Code, 404', 'Vila Cache, São Paulo, Brasil'],
    hoursCaption: 'Horário de funcionamento',
    hours: [
      { days: 'Segunda a sexta', hours: '07:00 – 19:00' },
      { days: 'Sábado', hours: '08:00 – 18:00' },
      { days: 'Domingo', hours: 'Fechado' },
    ],
    openMap: 'Abrir mapa',
    whatsapp: 'Conversar no WhatsApp',
    demoNote: 'Conteúdo de demonstração: este café, o endereço e os contatos são fictícios.',
    mapAlt: 'Mapa em pixel art do bairro, com um alfinete marcando o café entre um parque e um rio',
    errorBar: 'Erro 404',
    close: 'Fechar',
    mapDialog: {
      heading: 'Mapa não encontrado.',
      p1: 'Isto é uma demonstração. O endereço é fictício, então não há um lugar real para abrir no mapa.',
      p2Before: 'Para levar este botão a um mapa real, defina ',
      p2After: ' no arquivo ',
      p2End: '.',
    },
    whatsappDialog: {
      heading: 'Chat não encontrado.',
      p1: 'Isto é uma demonstração. Nenhum número de WhatsApp real está configurado, então nenhuma mensagem pode ser enviada.',
      p2Before: 'Para conectar um número, defina ',
      p2After: ' no arquivo ',
      p2End: '.',
    },
  },

  footer: {
    tagline: 'Café não encontrado. Por favor, passe outro.',
    legal: (year: number, name: string) =>
      `© ${year} ${name}. Um café fictício criado como projeto de portfólio frontend: o endereço, os horários e os contatos são conteúdo de demonstração.`,
    photoCredits: 'Fotos dos cafés',
  },

  cart: {
    title: 'Seu pedido',
    close: 'Fechar pedido',
    emptyHeading: 'Pedido não encontrado.',
    emptyText: 'Seu pedido está vazio. Escolha uma bebida no cardápio e ela aparece aqui.',
    seeMenu: 'Ver o cardápio',
    receiptHeading: (code: string) => `Pedido ${code} recebido`,
    receiptText: (items: string, total: string) =>
      `Seu café foi encontrado: ${items}, total de ${total}. Isto é uma demonstração, então nada foi cobrado e nada será preparado.`,
    backToMenu: 'Voltar ao cardápio',
    quantityOf: (name: string) => `Quantidade de ${name}`,
    decrease: (name: string) => `Diminuir a quantidade de ${name}`,
    increase: (name: string) => `Aumentar a quantidade de ${name}`,
    removeFrom: (name: string) => `Remover ${name} do pedido`,
    remove: 'Remover',
    total: (items: string) => `Total, ${items}`,
    placeOrder: 'Fazer pedido',
    demoCheckout: 'Checkout de demonstração. Nada é cobrado.',
    clear: 'Limpar pedido',
    item: (count: number) => (count === 1 ? '1 item' : `${count} itens`),
    added: (name: string, items: string, total: string) =>
      `${name} adicionado. O pedido tem ${items}, total de ${total}.`,
    changed: (name: string, quantity: number, items: string, total: string) =>
      `A quantidade de ${name} agora é ${quantity}. O pedido tem ${items}, total de ${total}.`,
    removed: (name: string, items: string, total: string) =>
      `${name} removido. O pedido tem ${items}, total de ${total}.`,
  },

  backToTop: 'Voltar ao topo',
}

export type Messages = typeof ptBR

const en: Messages = {
  htmlLang: 'en',
  intlLocale: 'en-US',
  ogLocale: 'en_US',

  meta: {
    title: '404COFFEENOTFOUND | Specialty Coffee & Creative Café',
    description:
      'Discover 404COFFEENOTFOUND, a creative specialty coffee experience inspired by retro interfaces, great coffee and unexpected ideas.',
    shareDescription:
      'Coffee not found. Please brew again. A fictional specialty café built as a retro 404 page.',
  },

  skipLink: 'Skip to content',

  language: {
    groupLabel: 'Language',
    ptName: 'Português (Brasil)',
    enName: 'English',
  },

  nav: {
    menu: 'Menu',
    about: 'About',
    location: 'Location',
    primaryLabel: 'Primary',
    mobileLabel: 'Mobile',
    footerLabel: 'Footer',
    orderCoffee: 'Order coffee',
    openOrder: (count: number) => `Open your order, ${count === 1 ? '1 item' : `${count} items`}`,
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    siteMenu: 'Site menu',
    systemStatus: 'System status: coffee not found',
    scrollProgress: 'Reading progress',
  },

  hero: {
    title: ['404', 'COFFEE', 'NOT', 'FOUND'],
    status: 'System status: coffee not found',
    tagline: 'Coffee not found. Please brew again.',
    support: 'The page you’re looking for may be lost. But your coffee is right here.',
    hours: 'Open Mon–Fri from 07:00',
    explore: 'Explore menu',
    find: 'Find our coffee',
    windowControls: {
      groupLabel: 'Window controls',
      minimize: 'Minimize: go to the menu',
      maximize: 'Full screen',
      close: 'Close window',
    },
    closeDialog: {
      bar: 'Error 404',
      heading: 'This window cannot be closed.',
      p1: 'The coffee never closes this window. The café closes at 19:00, but the page stays right here.',
      p2: 'Whenever you are ready, just scroll down to the menu.',
    },
  },

  strip: {
    found: 'Coffee found!',
  },

  menu: {
    title: 'Coffee menu',
    add: (name: string) => `Add ${name}`,
    added: 'Added',
    showPhoto: (name: string) => `See the real photo of ${name}`,
    products: {
      espresso: {
        name: 'Espresso',
        description: 'A short, dense shot with a hazelnut finish. 30 ml.',
        imageAlt: 'Pixel-art espresso in a black cup on a saucer',
        photoAlt: 'Top view of an espresso with crema in a white cup on a black saucer',
      },
      cappuccino: {
        name: 'Cappuccino',
        description: 'Espresso, steamed milk and a thick cap of foam. 180 ml.',
        imageAlt: 'Pixel-art cappuccino with a heart in the foam',
        photoAlt: 'Cappuccino with leaf latte art in a white cup',
      },
      latte: {
        name: 'Latte',
        description: 'Two shots in a tall mug of silky milk. 300 ml.',
        imageAlt: 'Pixel-art latte with leaf art in a tall black mug',
        photoAlt: 'A barista holding a latte with heart-shaped latte art',
      },
      'cold-brew': {
        name: 'Cold Brew',
        description: 'Steeped for 18 hours and served over ice. 350 ml.',
        imageAlt: 'Pixel-art cold brew over ice in a tall glass with a straw',
        photoAlt: 'Tall glass of iced coffee with ice cubes and a black straw',
      },
    },
  },

  about: {
    lines: ['Some bugs need coffee.', 'Some ideas need silence.', 'We provide both.'],
    paragraphs: [
      '404COFFEENOTFOUND started with a missing page and a very good espresso. A few developers, designers and one stubborn barista built a place where you can sit down, open a laptop and finally find what you were looking for.',
      'We roast in small batches, pour with care and keep the music low. No notifications, no stand-ups, no tabs left open. Just a table, a cup and a pause worth taking.',
    ],
    storefrontAlt:
      'The café storefront in pixel art: a striped awning under a sign that reads 404COFFEENOTFOUND, a window full of mugs and a dark door',
  },

  developers: {
    title: 'Coffee for developers',
    text: 'Long tables, a power outlet within reach of every seat and nobody asking for a status update. Bring the bug. We bring the espresso.',
    perks: [
      { term: 'Wi-Fi', detail: 'Free and fast' },
      { term: 'Power', detail: 'An outlet at every table' },
      { term: 'Quiet hours', detail: '14:00 – 17:00' },
    ],
    terminalTitle: 'terminal — brew.sh',
    terminal: [
      { kind: 'command', text: 'brew fix --bugs' },
      { kind: 'output', text: 'Fix your bugs with coffee.' },
      { kind: 'command', text: 'curl -I /coffee' },
      { kind: 'status', text: 'HTTP/1.1 200 OK' },
      { kind: 'output', text: '404 problems, 200 OK coffee.' },
      { kind: 'command', text: 'brew compile --ideas' },
      { kind: 'output', text: 'Compile your ideas.' },
      { kind: 'command', text: 'brew --powered-by' },
      { kind: 'output', text: 'Powered by caffeine.' },
    ],
  },

  gallery: {
    title: 'Inside the café',
    text: 'Sofas for slow mornings, long tables with outlets, and a bar where you can watch the shot being pulled.',
    scenes: [
      {
        caption: 'A cozy space',
        alt: 'A cozy pixel-art corner with an armchair, a floor lamp, a side table and a window',
      },
      {
        caption: 'Tables for working',
        alt: 'A long table with two laptops, mugs, a power strip and pendant lamps',
      },
      {
        caption: 'Coffee being brewed',
        alt: 'An espresso machine pulling two shots behind the counter, with coffee bags on a shelf',
      },
      {
        caption: 'Room for meetings and study',
        alt: 'A meeting table in front of a whiteboard covered in sticky notes',
      },
    ],
  },

  location: {
    title: 'Location and hours',
    address: ['Rua Status Code, 404', 'Vila Cache, São Paulo, Brazil'],
    hoursCaption: 'Opening hours',
    hours: [
      { days: 'Monday to Friday', hours: '07:00 – 19:00' },
      { days: 'Saturday', hours: '08:00 – 18:00' },
      { days: 'Sunday', hours: 'Closed' },
    ],
    openMap: 'Open map',
    whatsapp: 'Chat on WhatsApp',
    demoNote: 'Demo content: this café, its address and its contacts are fictional.',
    mapAlt:
      'Pixel-art map of the neighbourhood with a pin marking the café between a park and a river',
    errorBar: 'Error 404',
    close: 'Close',
    mapDialog: {
      heading: 'Map not found.',
      p1: 'This is a demo. The address is fictional, so there is no real place to open on a map.',
      p2Before: 'To send this button to a real map, set ',
      p2After: ' in the ',
      p2End: ' file.',
    },
    whatsappDialog: {
      heading: 'Chat not found.',
      p1: 'This is a demo. No real WhatsApp number is configured, so no message can be sent.',
      p2Before: 'To connect a number, set ',
      p2After: ' in the ',
      p2End: ' file.',
    },
  },

  footer: {
    tagline: 'Coffee not found. Please brew again.',
    legal: (year: number, name: string) =>
      `© ${year} ${name}. A fictional café built as a frontend portfolio project: the address, hours and contacts are demonstration content.`,
    photoCredits: 'Coffee photos',
  },

  cart: {
    title: 'Your order',
    close: 'Close order',
    emptyHeading: 'Order not found.',
    emptyText: 'Your order is empty. Pick a drink from the menu and it will show up here.',
    seeMenu: 'See the menu',
    receiptHeading: (code: string) => `Order ${code} received`,
    receiptText: (items: string, total: string) =>
      `Your coffee has been found: ${items}, total ${total}. This is a demo, so nothing was charged and nothing will be brewed.`,
    backToMenu: 'Back to the menu',
    quantityOf: (name: string) => `Quantity of ${name}`,
    decrease: (name: string) => `Decrease quantity of ${name}`,
    increase: (name: string) => `Increase quantity of ${name}`,
    removeFrom: (name: string) => `Remove ${name} from order`,
    remove: 'Remove',
    total: (items: string) => `Total, ${items}`,
    placeOrder: 'Place order',
    demoCheckout: 'Demo checkout. Nothing is charged.',
    clear: 'Clear order',
    item: (count: number) => (count === 1 ? '1 item' : `${count} items`),
    added: (name: string, items: string, total: string) =>
      `${name} added. Order has ${items}, total ${total}.`,
    changed: (name: string, quantity: number, items: string, total: string) =>
      `${name} quantity is now ${quantity}. Order has ${items}, total ${total}.`,
    removed: (name: string, items: string, total: string) =>
      `${name} removed. Order has ${items}, total ${total}.`,
  },

  backToTop: 'Back to top',
}

export const messages: Record<Lang, Messages> = { 'pt-BR': ptBR, en }
