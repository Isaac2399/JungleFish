export type Language = 'es' | 'en';

export const translations = {
  en: {
    header: {
      book_now: "Book Now",
    },
    hero: {
      badge: "Costa Rica",
      unlock: "Paradise",
      authentic: "and Beyond",
      subtitle_1: "In Pérez Zeledón, Sky Camp already has title and a revenue token. Disc Golf and Adventure Stone Camp are ",
      powered_by: "conditional purchases",
      discover: "See the pilots",
      how_it_works: "How It Works",
      scroll: "The pilots"
    },
    current_reality: {
      subtitle: "Pérez Zeledón",
      title_1: "Three pilots",
      title_2: "in Costa Rica",
      description: "They are not the same deal. Sky Camp, Carl Nielsen's, already has clear title, and a Stellar token shares the future revenue. Disc Golf in Pejiwalle and Adventure Stone Camp are conditional purchases: USDC is held as security, there is no token, and a third party holds the title until March 1.",
      explore_btn: "In progress",
      sky: {
        title: "Sky Camp",
        track: "Clear title · revenue token",
        desc: "Carl Nielsen already holds clear title in San Luis Morete. The camp is 10 to 12 cabins, a pool, a language-school area, and parking. A token called Sky Camp, on Stellar, makes holders part-owners of that future revenue."
      },
      disc: {
        title: "Disc Golf",
        track: "Conditional purchase · no token",
        desc: "Pejiwalle. The land is not paid yet. A notary or lawyer holds the title. A Soroban contract holds USDC as security, and there is no token. On March 1, if the funds suffice, the seller is paid and the title transfers. If not, the title returns to the seller. Partial payments can be negotiated. The plan is 4 or 5 cabins and an open center with a restaurant and a bar."
      },
      stone: {
        title: "Adventure Stone Camp",
        track: "Conditional purchase · no token",
        desc: "Jesús. The property is not fully paid. Same path as Disc Golf: from day one a notary, a title company, or a lawyer holds the title. USDC sits in the Soroban contract as security, with no token. On March 1 the title transfers if the funds suffice, and otherwise it returns to the seller. Partial payments can be negotiated."
      }
    },
    partners: {
      subtitle: "Partners",
      title: "Colombia",
      sentence: "Construimos sueños.",
      note: "The same USDC escrow, inside a fiducia mercantil. Construimos Sueños is the company on the ground. The lawyer has already been speaking with families in El Valle.",
      stake: "Much of rural Colombia sits outside the registry. Those families cannot sell, borrow, or subdivide. The escrow funds that formalization. The landowner keeps control. If a dispute appears, the contract freezes and a local agrarian or civil process decides.",
      exits_label: "Once title exists, three exits",
      exits: [
        "Subdivide, and deed a fraction to the investors.",
        "Borrow against the new title, and repay them from the loan.",
        "Sell a part, and distribute the proceeds."
      ],
      closer: "Costa Rica proves the mechanism: Sky Camp already has title, and Disc Golf and Adventure Stone Camp are the two purchases. Colombia is where that lock is heaviest. Formalizing the land does not create the value. It unlocks it."
    },
    toolkit: {
      subtitle: "Pilots 2 and 3",
      title_1: "Purchase,",
      title_2: "not a token",
      lead: "This escrow is only for Disc Golf and Adventure Stone Camp. A notary or lawyer holds the title. USDC sits in a Soroban contract until March 1. If the funds suffice, the seller is paid and the title transfers. If not, the title returns to the seller. No token. Sky Camp is the other path: Carl Nielsen already has title, and that pilot uses a revenue token.",
      law: "For SUGEVAL this is a supervised experiment inside the tokenization proof of concept, not a public offering under Law 7732. The automatic refund limits exposure to March 1. It does not replace that review. If the work looks like a virtual-asset business, Law 10961 (in force 19 September 2026) asks for preventive registration with SUGEF. That registration is not an operating license.",
      asset_label: "Costa Rica",
      asset_title: "Third-party title",
      asset_desc: "From day one the title sits with a notary, a title company, or a lawyer, not with the buyer. It moves only when the Soroban contract ends and the USDC is enough. Partial payments can be negotiated on both properties.",
      pieces_label: "The money rules",
      pieces: [
        "The contract holds USDC as security. There is no token in the purchase.",
        "Deadline: March 1. Partial payments can be negotiated.",
        "Enough funds: the seller is paid and the title transfers. Holders can then vote on building, or on a token. That vote is not part of the purchase.",
        "Not enough: the contract ends and the title returns to the seller.",
        "The floor is the land, already with the notary. The worst case is the USDC comes back.",
        "A dispute freezes the contract. A local court decides the land. The chain only moves the money."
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
      who: "Sky Camp does not use this escrow. Carl Nielsen already holds title, so that pilot is a revenue token now. Disc Golf and Adventure Stone Camp each run their own purchase. Colombia, further down, uses the same money rules where most of the land has no title."
    },
    roadmap: {
      trust_subtitle: "Trust & Transparency",
      trust_title_1: "Real World",
      trust_title_2: "Backed Assets",
      trust_desc: "Every package is backed by tangible assets and revenue streams from our local partners. Paradise & Beyond transforms land and tradition into secure digital value.",
      whitepaper_btn: "Read our Whitepaper",
      perk_1_title: "Sky Camp",
      perk_1_desc: "Carl Nielsen already holds title. A Stellar token shares the future revenue.",
      perk_2_title: "Disc Golf",
      perk_2_desc: "Pejiwalle. USDC as security, no token, title with a notary until March 1.",
      perk_3_title: "Adventure Stone Camp",
      perk_3_desc: "Jesús. Same conditional purchase as Disc Golf. Partial payments can be negotiated.",
      timeline_title: "Timeline to Expansion",
      phase_1: "Phase 1 - Q2 2026",
      phase_1_title: "Paradise & Beyond Launch",
      phase_1_desc: "Integration of founding partners and opening of the ecosystem portal on Stellar network.",
      phase_2: "Phase 2 - Q3 2026",
      phase_2_title: "Infrastructure Expansion",
      phase_2_desc: "Sky Camp's revenue token, and the March 1 escrow for Disc Golf and Adventure Stone Camp.",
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
      unlock: "Paradise",
      authentic: "and Beyond",
      subtitle_1: "En Pérez Zeledón, Sky Camp ya tiene título y un token sobre los ingresos. Disc Golf y Adventure Stone Camp son ",
      powered_by: "compras condicionales",
      discover: "Ver los pilotos",
      how_it_works: "Cómo Funciona",
      scroll: "Los pilotos"
    },
    current_reality: {
      subtitle: "Pérez Zeledón",
      title_1: "Tres pilotos",
      title_2: "en Costa Rica",
      description: "No son el mismo trato. Sky Camp, de Carl Nielsen, ya tiene título claro, y un token en Stellar reparte los ingresos futuros. Disc Golf en Pejiwalle y Adventure Stone Camp son compras condicionales: el USDC queda como garantía, no hay token, y un tercero tiene el título hasta el 1 de marzo.",
      explore_btn: "En curso",
      sky: {
        title: "Sky Camp",
        track: "Título claro · token de ingresos",
        desc: "Carl Nielsen ya tiene el título claro en San Luis Morete. El campamento es de 10 a 12 cabañas, una piscina, un área de escuela de idiomas y parqueo. Un token llamado Sky Camp, en Stellar, hace a quienes lo tienen copropietarios de esos ingresos futuros."
      },
      disc: {
        title: "Disc Golf",
        track: "Compra condicional · sin token",
        desc: "Pejiwalle. La tierra todavía no está pagada. Un notario o un abogado tiene el título. Un contrato en Soroban guarda USDC como garantía, y no hay token. El 1 de marzo, si alcanza el dinero, se paga al vendedor y el título se traspasa. Si no, el título vuelve al vendedor. Se pueden negociar pagos parciales. El plan es de 4 o 5 cabañas y un centro abierto con restaurante y bar."
      },
      stone: {
        title: "Adventure Stone Camp",
        track: "Compra condicional · sin token",
        desc: "Jesús. La propiedad no está pagada del todo. El mismo camino que Disc Golf: desde el primer día un notario, una empresa de títulos o un abogado tiene el título. El USDC queda en el contrato de Soroban como garantía, sin token. El 1 de marzo el título se traspasa si alcanza el dinero, y si no, vuelve al vendedor. Se pueden negociar pagos parciales."
      }
    },
    partners: {
      subtitle: "Socios",
      title: "Colombia",
      sentence: "Construimos sueños.",
      note: "El mismo depósito en USDC, dentro de una fiducia mercantil. Construimos Sueños es la empresa en el terreno. El abogado ya ha estado hablando con familias en El Valle.",
      stake: "Gran parte del campo en Colombia está fuera del registro. Esas familias no pueden vender, pedir prestado ni subdividir. El depósito financia esa formalización. El dueño conserva el control. Si aparece una disputa, el contrato se congela y decide un proceso agrario o civil local.",
      exits_label: "Cuando hay título, tres salidas",
      exits: [
        "Subdividir, y escriturar una fracción a los inversionistas.",
        "Prestar contra el título nuevo, y pagarles con ese préstamo.",
        "Vender una parte, y repartir lo que entre."
      ],
      closer: "Costa Rica prueba el mecanismo: Sky Camp ya tiene título, y Disc Golf y Adventure Stone Camp son las dos compras. Colombia es donde ese candado pesa más. Formalizar la tierra no crea el valor. Lo abre."
    },
    toolkit: {
      subtitle: "Pilotos 2 y 3",
      title_1: "Compra,",
      title_2: "no un token",
      lead: "Este depósito es solo para Disc Golf y Adventure Stone Camp. Un notario o un abogado tiene el título. El USDC queda en un contrato de Soroban hasta el 1 de marzo. Si alcanza, se paga al vendedor y el título se traspasa. Si no, el título vuelve al vendedor. No hay token. Sky Camp es el otro camino: Carl Nielsen ya tiene el título, y ese piloto usa un token de ingresos.",
      law: "Ante SUGEVAL esto es un experimento supervisado dentro de su prueba de tokenización, no una oferta pública bajo la Ley 7732. El reembolso automático limita la exposición al 1 de marzo. No reemplaza esa revisión. Si el trabajo parece un negocio de activos virtuales, la Ley 10961 (vigente desde el 19 de septiembre de 2026) pide un registro preventivo ante SUGEF. Ese registro no es una licencia para operar.",
      asset_label: "Costa Rica",
      asset_title: "Título en tercero",
      asset_desc: "Desde el primer día el título está con un notario, una empresa de títulos o un abogado, no con el comprador. Solo se mueve cuando termina el contrato de Soroban y el USDC alcanza. En las dos propiedades se pueden negociar pagos parciales.",
      pieces_label: "Las reglas del dinero",
      pieces: [
        "El contrato guarda USDC como garantía. En la compra no hay token.",
        "Fecha límite: 1 de marzo. Se pueden negociar pagos parciales.",
        "Si alcanza: se paga al vendedor y el título se traspasa. Después pueden votar si construyen, o si lanzan un token. Ese voto no es parte de la compra.",
        "Si no alcanza: el contrato termina y el título vuelve al vendedor.",
        "El piso es la tierra, que ya está con el notario. Lo peor es que el USDC regresa.",
        "Una disputa congela el contrato. Un tribunal local decide la tierra. La cadena solo mueve el dinero."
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
      who: "Sky Camp no usa este depósito. Carl Nielsen ya tiene el título, así que ese piloto es un token de ingresos ahora. Disc Golf y Adventure Stone Camp hacen cada uno su propia compra. Colombia, más abajo, usa las mismas reglas del dinero donde la mayor parte de la tierra no tiene título."
    },
    roadmap: {
      trust_subtitle: "Confianza y Transparencia",
      trust_title_1: "Respaldado por",
      trust_title_2: "Activos Reales",
      trust_desc: "Cada paquete está respaldado por activos tangibles y flujos de ingresos de nuestros socios locales. Paradise & Beyond transforma la tierra y la tradición en valor digital seguro.",
      whitepaper_btn: "Leer nuestro Whitepaper",
      perk_1_title: "Sky Camp",
      perk_1_desc: "Carl Nielsen ya tiene el título. Un token en Stellar reparte los ingresos futuros.",
      perk_2_title: "Disc Golf",
      perk_2_desc: "Pejiwalle. USDC como garantía, sin token, título con un notario hasta el 1 de marzo.",
      perk_3_title: "Adventure Stone Camp",
      perk_3_desc: "Jesús. La misma compra condicional que Disc Golf. Se pueden negociar pagos parciales.",
      timeline_title: "Cronograma de Expansión",
      phase_1: "Fase 1 - Q2 2026",
      phase_1_title: "Lanzamiento de Paradise & Beyond",
      phase_1_desc: "Integración de socios fundadores y apertura del portal del ecosistema en la red Stellar.",
      phase_2: "Fase 2 - Q3 2026",
      phase_2_title: "Expansión de Infraestructura",
      phase_2_desc: "El token de ingresos de Sky Camp, y el depósito del 1 de marzo para Disc Golf y Adventure Stone Camp.",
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
