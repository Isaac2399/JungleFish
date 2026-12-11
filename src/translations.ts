export type Language = 'es' | 'en';

export const translations = {
  en: {
    header: {
      book_now: "Book Now",
    },
    hero: {
      badge: "Costa Rica",
      unlock: "Three pilots,",
      authentic: "right now",
      subtitle_1: "In Pérez Zeledón we are creating three pilots — Sky Camp, Disc Golf, and Adventure Stone Camp — ",
      powered_by: "tokenized on Stellar",
      discover: "See the pilots",
      how_it_works: "How It Works",
      scroll: "The pilots"
    },
    current_reality: {
      subtitle: "Pérez Zeledón",
      title_1: "Three pilots",
      title_2: "in Costa Rica",
      description: "Three different pilots are being created right now. Each one is a real property. The raise math comes later.",
      explore_btn: "In progress",
      sky: {
        title: "Sky Camp",
        desc: "A titled finca in San Luis Morete, Pérez Zeledón, owned by Carlet. Phase 1 puts the title in an irrevocable fideicomiso, then opens a USDC escrow on Soroban. No token yet. The raise math comes later."
      },
      disc: {
        title: "Disc Golf",
        desc: "A property in Pejiwalle, Pérez Zeledón, to be bought with the same escrow and opened as a disc golf playing zone. The math comes later."
      },
      stone: {
        title: "Adventure Stone Camp",
        desc: "Another property in the same pilot set. The math for this one comes later too."
      }
    },
    partners: {
      subtitle: "Partners",
      title: "Colombia",
      sentence: "Construimos sueños.",
      note: "The same USDC escrow, wrapped in a fiducia mercantil. Construimos Sueños is the local door in El Valle: families, notaries, and the agrarian process. The landowner keeps control. Once title exists, the investor's claim has three exits: subdivide, borrow against the new title, or sell a part."
    },
    toolkit: {
      subtitle: "Phase 1",
      title_1: "Escrow,",
      title_2: "not a token",
      lead: "A conditional purchase on Stellar. Land goes into a local trust. USDC is collected against a hard deadline. The purchase closes, or every dollar returns. No token is sold in phase 1.",
      law: "For SUGEVAL this is a supervised experiment inside the tokenization proof of concept, not a public offering under Law 7732. If the work looks like a virtual-asset business, Law 10961 (in force 19 September 2026) asks for preventive registration with SUGEF. That registration is not an operating license.",
      asset_label: "Costa Rica",
      asset_title: "Fideicomiso",
      asset_desc: "Title enters an irrevocable trust under the Commercial Code, held by a notary. Morete, already titled, is the first parcel used to prove the rails. The contract opens only after the title is in the trust.",
      pieces_label: "The money rules",
      pieces: [
        "Investors send USDC. A hard deadline, on the order of four months.",
        "Target hit: funds go to the seller under the trust terms.",
        "Deadline missed: every USDC returns on its own. Nobody decides.",
        "A dispute freezes the contract. Local courts decide the land. The chain only moves the money."
      ],
      grants_label: "Capital",
      scf_name: "Stellar Community Fund",
      scf_amount: "Up to US$150,000",
      scf_unit: "in XLM",
      scf_note: "Build Award in four tranches: 10% on acceptance, 20% on the MVP, 30% on testnet, 40% on mainnet. Round 46 closed in November 2026. The next round is the one to enter. The money builds the Soroban escrow, the notary handoff, and the investor view.",
      sh_name: "Stronghold",
      sh_amount: "Partner",
      sh_unit: "not a grant",
      sh_note: "Stronghold is not running a grant like the Community Fund. The conversation is payments and compliance rails, once the escrow is the product.",
      time_label: "How a round pays",
      steps: [
        { when: "Interest", what: "A form at the Community Fund. An invitation follows, into a specific round." },
        { when: "Acceptance", what: "10% when the award is accepted." },
        { when: "MVP, then testnet", what: "20% for the MVP. 30% when the escrow is on testnet, mapped to the notary steps." },
        { when: "Mainnet", what: "40% when the pilot is ready for mainnet and a regulator can watch it." }
      ],
      who: "The same Soroban contract travels. Costa Rica is the supervised path. Colombia, further down, is where the same rails meet many more families."
    },
    roadmap: {
      trust_subtitle: "Trust & Transparency",
      trust_title_1: "Real World",
      trust_title_2: "Backed Assets",
      trust_desc: "Every package is backed by tangible assets and revenue streams from our local partners. Paradise & Beyond transforms land and tradition into secure digital value.",
      whitepaper_btn: "Read our Whitepaper",
      perk_1_title: "Sky Camp",
      perk_1_desc: "Carlet's titled finca in San Luis Morete. Trust first, then a USDC escrow.",
      perk_2_title: "Disc Golf",
      perk_2_desc: "A playing zone in Pejiwalle, bought with the same escrow.",
      perk_3_title: "Adventure Stone Camp",
      perk_3_desc: "A third property. The numbers come later.",
      timeline_title: "Timeline to Expansion",
      phase_1: "Phase 1 - Q2 2026",
      phase_1_title: "Paradise & Beyond Launch",
      phase_1_desc: "Integration of founding partners and opening of the ecosystem portal on Stellar network.",
      phase_2: "Phase 2 - Q3 2026",
      phase_2_title: "Infrastructure Expansion",
      phase_2_desc: "Smart contracts for Sky Camp, Disc Golf, and Adventure Stone Camp. The raise math comes later.",
      phase_3: "Phase 3 - Q4 2026",
      phase_3_title: "Global Ecosystem",
      phase_3_desc: "Full opening of redemptions and onboarding of new local partners into the network.",
      backed_by: "Backed by Innovation",
      backed_desc: "Paradise & Beyond is built on the world's leading institutional blockchain infrastructure, ensuring security, transparency, and global reach."
    },
    partnership: {
      badge: "Infrastructure & Ecosystem",
      title_1: "Seamless Payments &",
      title_2: "Financial Sovereignty",
      desc: "Our infrastructure on the Stellar network guarantees low-cost transactions that act as a bridge for collective well-being. We serve as connectors by integrating Stronghold Pay technology into local businesses, providing them with on-chain auditability and connecting them with a global community focused on social impact and the common good.",
      steps: [
        {
          title: 'Explore the Ecosystem',
          description: 'Discover lodging, culture, and agriculture in our partner network.'
        },
        {
          title: 'Pay with Stronghold',
          description: 'Use your card or crypto quickly and securely. We manage the conversion.'
        },
        {
          title: 'Enjoy & Support',
          description: 'Instant, low-cost transactions that directly impact the local economy.'
        }
      ]
    },
    footer: {
      transparency: "Total Transparency",
      faqs: "Frequently Asked Questions",
      disclaimer_title: "Legal Disclaimer / Warning:",
      disclaimer_1: "Participation in the Paradise & Beyond ecosystem does not represent an investment in a regulated financial entity or a security in traditional jurisdictions.",
      disclaimer_2: "The services acquired grant usage rights at the Jungle Fish Eco-Resort in San Luis, Costa Rica, and our partnered businesses. Payments are processed through the Stronghold Pay infrastructure and settled on the Stellar network.",
      disclaimer_3: "By using our payment platform and booking experiences, you agree to the terms of service. Transfers are auditable on the blockchain and subject to Stronghold Pay's terms.",
      terms: "Terms",
      whitepaper: "Whitepaper"
    },
    faqs: [
      {
        q: "How do payments work in the ecosystem?",
        a: "We utilize Stronghold Pay's infrastructure and the Stellar network to process payments almost instantly (3-5 seconds) with minimal transaction costs. This allows us to connect local businesses directly with their customers."
      },
      {
        q: "Do I need crypto experience to pay?",
        a: "Not at all. Our integration with Stronghold Pay allows you to use your traditional debit/credit card or bank account. We manage all the blockchain technology transparently in the background."
      },
      {
        q: "Why do we use Stronghold Pay and the Stellar network?",
        a: "Stellar is the leading institutional network designed to move money quickly and securely. Stronghold Pay acts as the regulated bridge, ensuring your fiat payments are settled instantly on the network."
      },
      {
        q: "When can I enjoy the benefits at the eco-resort?",
        a: "Stays at the new Jungle Fish Sanctuary complex will open in Q4 2026. However, you can start using our network at partner businesses, such as Trapiche de Pemo, very soon."
      }
    ],
    whitepaper: {
      badge: "Institutional Document",
      title_1: "Paradise & Beyond",
      title_2: "Litepaper",
      sec_1_title: "1. Executive Summary",
      sec_1_desc: "Paradise & Beyond is not a speculative token or a simple booking platform. It is a bridge ecosystem designed to connect Costa Rica's physical, tourism, and agricultural economy with decentralized, global financial infrastructure. By integrating real businesses with near-instant settlements, we build a network where tradition and sustainability converge with blockchain transparency.",
      sec_2_title: "2. The Current Problem",
      sec_2_desc: "The tourism and commercial industry in developing regions faces immense friction barriers:",
      sec_2_li_1: "High Commissions: Tourism platforms (OTAs) and traditional payment processors retain between 15% and 30% of the value paid by the user, bleeding local businesses.",
      sec_2_li_2: "Settlement Speed: An international card payment can take days to settle and be deposited into the bank accounts of rural businesses.",
      sec_2_li_3: "Value Disconnect: Consumers seek authentic and sustainable experiences, but have no way of knowing if their money truly supports the producer or the local ecosystem.",
      sec_3_title: "3. The Technological Solution",
      sec_3_desc: "To solve these problems, Paradise & Beyond has discarded the issuance of volatile utility tokens in favor of robust, consumer-friendly (Web2.5) infrastructure:",
      sec_3_li_1: "Stellar Network: We use Stellar as our base settlement layer. Transactions are confirmed in 3-5 seconds, with fees representing fractions of a cent, enabling viable micro-payments.",
      sec_3_li_2: "Stronghold Pay: Acts as our regulated bridge (on/off ramp). Users pay with their traditional methods (cards, banks), and Stronghold processes, settles, and transfers the value to the ecosystem using USDC or Stellar balances invisibly to the user.",
      sec_3_li_3: "Soroban (Smart Contracts): As the ecosystem evolves, we will use Soroban to program loyalty, transparent rewards, and agricultural fund traceability, without requiring users to interact with complex wallets.",
      sec_4_title: "4. Our Integrated Ecosystem",
      sec_4_desc: "The value of Paradise & Beyond is backed by real-world operations (RWA - Real World Assets). Our founding partners include:",
      sec_5_title: "5. Future Vision",
      sec_5_desc: "Our 5-year goal is to standardize this 'Sovereign Tourism Stack'. Once the Jungle Fish model proves that hotel ecosystems can be financed and operated without extractive intermediaries, we will package our Stellar/Stronghold solution as a service (B2B) for other eco-resorts in Latin America.",
      quote: "\"True value is not minted in cyberspace; it is cultivated in the earth, served at the table, and experienced in nature. Blockchain is merely the hyper-efficient highway that allows us to connect it all.\"",
      start: "Start Exploring"
    }
  },
  es: {
    header: {
      book_now: "Reservar",
    },
    hero: {
      badge: "Costa Rica",
      unlock: "Tres pilotos,",
      authentic: "en este momento",
      subtitle_1: "En Pérez Zeledón estamos creando tres pilotos — Sky Camp, Disc Golf y Adventure Stone Camp — ",
      powered_by: "tokenizados en Stellar",
      discover: "Ver los pilotos",
      how_it_works: "Cómo Funciona",
      scroll: "Los pilotos"
    },
    current_reality: {
      subtitle: "Pérez Zeledón",
      title_1: "Tres pilotos",
      title_2: "en Costa Rica",
      description: "Tres pilotos distintos se están creando ahora. Cada uno es un terreno real. La matemática de la recaudación viene después.",
      explore_btn: "En curso",
      sky: {
        title: "Sky Camp",
        desc: "Una finca titulada en San Luis Morete, Pérez Zeledón, de Carlet. La fase 1 mete el título en un fideicomiso irrevocable y abre un depósito de USDC en Soroban. Todavía no hay token. La matemática viene después."
      },
      disc: {
        title: "Disc Golf",
        desc: "Una propiedad en Pejiwalle, Pérez Zeledón, que se comprará con el mismo depósito y se abrirá como zona de disc golf. La matemática viene después."
      },
      stone: {
        title: "Adventure Stone Camp",
        desc: "Otra propiedad del mismo conjunto de pilotos. La matemática de esta también viene después."
      }
    },
    partners: {
      subtitle: "Socios",
      title: "Colombia",
      sentence: "Construimos sueños.",
      note: "El mismo depósito en USDC, envuelto en una fiducia mercantil. Construimos Sueños es la puerta local en El Valle: familias, notarios y el proceso agrario. El dueño de la tierra conserva el control. Cuando existe título, el reclamo del inversionista tiene tres salidas: subdividir, prestar contra el título nuevo, o vender una parte."
    },
    toolkit: {
      subtitle: "Fase 1",
      title_1: "Fideicomiso,",
      title_2: "no un token",
      lead: "Una compra condicional en Stellar. La tierra entra a un fideicomiso local. Se junta USDC contra una fecha límite. La compra cierra, o cada dólar regresa. En la fase 1 no se vende un token.",
      law: "Ante SUGEVAL esto es un experimento supervisado dentro de su prueba de tokenización, no una oferta pública bajo la Ley 7732. Si el trabajo parece un negocio de activos virtuales, la Ley 10961 (vigente desde el 19 de septiembre de 2026) pide un registro preventivo ante SUGEF. Ese registro no es una licencia para operar.",
      asset_label: "Costa Rica",
      asset_title: "Fideicomiso",
      asset_desc: "El título entra a un fideicomiso irrevocable del Código de Comercio, a cargo de un notario. Morete, que ya tiene título, es la primera parcela para probar los rieles. El contrato se abre solo cuando el título ya está en el fideicomiso.",
      pieces_label: "Las reglas del dinero",
      pieces: [
        "Los inversionistas envían USDC. Hay una fecha límite, del orden de cuatro meses.",
        "Si se llega a la meta, los fondos van al vendedor según el fideicomiso.",
        "Si se vence el plazo, cada USDC regresa solo. Nadie decide.",
        "Una disputa congela el contrato. Los tribunales locales deciden la tierra. La cadena solo mueve el dinero."
      ],
      grants_label: "Capital",
      scf_name: "Stellar Community Fund",
      scf_amount: "Hasta US$150,000",
      scf_unit: "en XLM",
      scf_note: "Build Award en cuatro tramos: 10% al aceptar, 20% en el MVP, 30% en testnet, 40% en mainnet. La ronda 46 cerró en noviembre de 2026. La siguiente es la que hay que entrar. El dinero construye el depósito en Soroban, el pase con el notario y la vista del inversionista.",
      sh_name: "Stronghold",
      sh_amount: "Socio",
      sh_unit: "no es un fondo",
      sh_note: "Stronghold no tiene un fondo como el Community Fund. La conversación es de pagos y rieles de cumplimiento, cuando el producto sea el depósito.",
      time_label: "Cómo paga una ronda",
      steps: [
        { when: "Interés", what: "Un formulario en el Community Fund. Después llega la invitación a una ronda." },
        { when: "Aceptación", what: "10% cuando se acepta el premio." },
        { when: "MVP y testnet", what: "20% por el MVP. 30% cuando el depósito está en testnet, mapeado a los pasos del notario." },
        { when: "Mainnet", what: "40% cuando el piloto está listo para mainnet y un regulador puede observarlo." }
      ],
      who: "El mismo contrato de Soroban viaja. Costa Rica es el camino supervisado. Colombia, más abajo, es donde los mismos rieles encuentran a muchas más familias."
    },
    roadmap: {
      trust_subtitle: "Confianza y Transparencia",
      trust_title_1: "Respaldado por",
      trust_title_2: "Activos Reales",
      trust_desc: "Cada paquete está respaldado por activos tangibles y flujos de ingresos de nuestros socios locales. Paradise & Beyond transforma la tierra y la tradición en valor digital seguro.",
      whitepaper_btn: "Leer nuestro Whitepaper",
      perk_1_title: "Sky Camp",
      perk_1_desc: "La finca titulada de Carlet en San Luis Morete. Primero el fideicomiso, luego el depósito en USDC.",
      perk_2_title: "Disc Golf",
      perk_2_desc: "Una zona de juego en Pejiwalle, comprada con el mismo depósito.",
      perk_3_title: "Adventure Stone Camp",
      perk_3_desc: "Una tercera propiedad. Los números vienen después.",
      timeline_title: "Cronograma de Expansión",
      phase_1: "Fase 1 - Q2 2026",
      phase_1_title: "Lanzamiento de Paradise & Beyond",
      phase_1_desc: "Integración de socios fundadores y apertura del portal del ecosistema en la red Stellar.",
      phase_2: "Fase 2 - Q3 2026",
      phase_2_title: "Expansión de Infraestructura",
      phase_2_desc: "Contratos para Sky Camp, Disc Golf y Adventure Stone Camp. La matemática de la recaudación viene después.",
      phase_3: "Fase 3 - Q4 2026",
      phase_3_title: "Ecosistema Global",
      phase_3_desc: "Apertura total de canjes e integración de nuevos socios locales a la red.",
      backed_by: "Respaldado por la Innovación",
      backed_desc: "Paradise & Beyond está construido sobre la infraestructura blockchain institucional líder en el mundo, garantizando seguridad, transparencia y alcance global."
    },
    partnership: {
      badge: "Infrastructure & Ecosystem",
      title_1: "Pagos Fluidos &",
      title_2: "Soberanía Financiera",
      desc: "Nuestra infraestructura en la red Stellar garantiza transacciones de bajo costo que actúan como un puente para el bienestar colectivo. Servimos como conectores integrando la tecnología de Stronghold Pay en negocios locales, brindándoles auditabilidad en cadena y conectándolos con una comunidad global enfocada en el impacto social y el bien común.",
      steps: [
        {
          title: 'Explora el Ecosistema',
          description: 'Descubre hospedaje, cultura y agricultura en nuestra red de socios.'
        },
        {
          title: 'Paga con Stronghold',
          description: 'Usa tu tarjeta o cripto de forma rápida y segura. Nosotros gestionamos la conversión.'
        },
        {
          title: 'Disfruta & Apoya',
          description: 'Transacciones instantáneas de bajo costo que impactan directamente la economía local.'
        }
      ]
    },
    footer: {
      transparency: "Transparencia Total",
      faqs: "Preguntas Frecuentes",
      disclaimer_title: "Disclaimer Legal / Advertencia:",
      disclaimer_1: "La participación en el ecosistema Paradise & Beyond no representa una inversión en una entidad financiera regulada ni un valor bursátil en jurisdicciones tradicionales.",
      disclaimer_2: "Los servicios adquiridos otorgan derechos de uso en el Jungle Fish Eco-Resort en San Luis, Costa Rica y nuestros comercios aliados. Los pagos son procesados a través de la infraestructura de Stronghold Pay y liquidados en la red Stellar.",
      disclaimer_3: "Al utilizar nuestra plataforma de pagos y reservar experiencias, usted acepta los términos de servicio. Las transferencias son auditables en la cadena de bloques y sujetas a los términos de Stronghold Pay.",
      terms: "Términos",
      whitepaper: "Whitepaper"
    },
    faqs: [
      {
        q: "¿Cómo funcionan los pagos en el ecosistema?",
        a: "Utilizamos la infraestructura de Stronghold Pay y la red Stellar para procesar pagos de forma casi instantánea (3-5 segundos) y con costos de transacción mínimos. Esto nos permite conectar a comercios locales directamente con sus clientes."
      },
      {
        q: "¿Necesito experiencia en crypto para pagar?",
        a: "En absoluto. Nuestra integración con Stronghold Pay te permite usar tu tarjeta de débito/crédito tradicional o tu cuenta bancaria. Nosotros gestionamos toda la tecnología blockchain de forma transparente en el fondo."
      },
      {
        q: "¿Por qué utilizamos Stronghold Pay y la red Stellar?",
        a: "Stellar es la red líder institucional diseñada para mover dinero rápido y seguro. Stronghold Pay actúa como el puente regulado, garantizando que tus pagos fiat se liquiden instantáneamente en la red."
      },
      {
        q: "¿Cuándo podré disfrutar de los beneficios en el eco-resort?",
        a: "Las estancias en el nuevo complejo de Jungle Fish Sanctuary abrirán en Q4 2026. Sin embargo, puedes empezar a utilizar nuestra red en comercios aliados, como Trapiche de Pemo, muy pronto."
      }
    ],
    whitepaper: {
      badge: "Documento Institucional",
      title_1: "Paradise & Beyond",
      title_2: "Litepaper",
      sec_1_title: "1. Resumen Ejecutivo",
      sec_1_desc: "Paradise & Beyond no es un token especulativo ni una simple plataforma de reservas. Es un ecosistema puente diseñado para conectar la economía física, turística y agrícola de Costa Rica con la infraestructura financiera descentralizada y global. Al integrar comercios reales con liquidaciones casi instantáneas, construimos una red donde la tradición y la sustentabilidad convergen con la transparencia de blockchain.",
      sec_2_title: "2. El Problema Actual",
      sec_2_desc: "La industria turística y comercial en regiones en desarrollo enfrenta barreras de fricción inmensas:",
      sec_2_li_1: "Altas Comisiones: Plataformas de turismo (OTAs) y procesadores de pago tradicionales retienen entre el 15% y el 30% del valor pagado por el usuario, desangrando a los negocios locales.",
      sec_2_li_2: "Velocidad de Liquidación: Un pago internacional con tarjeta puede tardar días en liquidarse y depositarse en las cuentas bancarias de los comercios rurales.",
      sec_2_li_3: "Desconexión de Valor: Los consumidores buscan experiencias auténticas y sustentables, pero no tienen forma de saber si su dinero realmente apoya al productor o al ecosistema local.",
      sec_3_title: "3. La Solución Tecnológica",
      sec_3_desc: "Para resolver estos problemas, Paradise & Beyond ha descartado la emisión de tokens volátiles de utilidad a favor de una infraestructura robusta y amigable para el consumidor (Web2.5):",
      sec_3_li_1: "Stellar Network: Utilizamos Stellar como nuestra capa base de liquidación. Las transacciones se confirman en 3-5 segundos, con tarifas que representan fracciones de centavo, permitiendo micro-pagos viables.",
      sec_3_li_2: "Stronghold Pay: Actúa como nuestro puente regulado (on/off ramp). Los usuarios pagan con sus métodos tradicionales (tarjetas, bancos), y Stronghold procesa, liquida y transfiere el valor al ecosistema utilizando USDC o balances Stellar de forma invisible para el usuario.",
      sec_3_li_3: "Soroban (Smart Contracts): A medida que el ecosistema evoluciona, utilizaremos Soroban para programar lealtad, recompensas transparentes y trazabilidad de fondos agrícolas, sin requerir que los usuarios interactúen con billeteras complejas.",
      sec_4_title: "4. Nuestro Ecosistema Integrado",
      sec_4_desc: "El valor de Paradise & Beyond está respaldado por operaciones del mundo real (RWA - Real World Assets). Nuestros socios fundadores incluyen:",
      sec_5_title: "5. Visión a Futuro",
      sec_5_desc: "Nuestra meta a 5 años es estandarizar este 'Stack de Turismo Soberano'. Una vez que el modelo de Jungle Fish pruebe que los ecosistemas hoteleros pueden financiarse y operar sin intermediarios extractivos, empaquetaremos nuestra solución Stellar/Stronghold como un servicio (B2B) para otros eco-resorts en Latinoamérica.",
      quote: "\"El valor verdadero no se acuña en el ciberespacio; se cultiva en la tierra, se sirve en la mesa y se experimenta en la naturaleza. Blockchain es solo la carretera hiper-eficiente que nos permite conectarlo todo.\"",
      start: "Comenzar a Explorar"
    }
  }
};
