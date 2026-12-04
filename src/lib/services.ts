import type { Locale } from "./site";

export interface LocalizedText {
  en: string;
  ja: string;
  ko: string;
  es: string;
}

export interface ServiceStep {
  title: LocalizedText;
  desc: LocalizedText;
}

export interface ServiceFaq {
  q: LocalizedText;
  a: LocalizedText;
}

export interface Service {
  slug: string;
  icon: "factory" | "doctor" | "supplier";
  title: LocalizedText;
  excerpt: LocalizedText;
  description: LocalizedText;
  includes: LocalizedText[];
  steps: ServiceStep[];
  faqs: ServiceFaq[];
  keywords: string[];
  color: string;
}

export const services: Service[] = [
  {
    slug: "factory-visit",
    icon: "factory",
    color: "blue",
    keywords: ["factory", "audit", "visit", "工厂", "工場", "공장", "fábrica"],
    title: {
      en: "Factory Visits",
      ja: "工場視察",
      ko: "공장 방문",
      es: "Visitas a fábricas",
    },
    excerpt: {
      en: "Verify a factory in person before you commit. We arrange, translate, and accompany you.",
      ja: "契約前に工場を直接確認。手配から通訳、同行まで対応します。",
      ko: "계약 전 공장을 직접 확인하세요. 준비, 통역, 동행까지 저희가 합니다.",
      es: "Verifica una fábrica en persona antes de comprometerte. Nosotros organizamos, traducimos y te acompañamos.",
    },
    description: {
      en: "Photos and certificates only tell part of the story. We take you inside the factory, arrange the schedule with management, translate on-site, and help you ask the questions that actually matter — production capacity, quality control, certifications, and real working conditions.",
      ja: "写真や証明書だけでは本当の姿はわかりません。工場内部をご案内し、経営陣との日程を調整し、その場で通訳し、生産能力、品質管理、認証、実際の労働環境など、本当に重要な質問をするお手伝いをします。",
      ko: "사진과 인증서만으로는 실제 모습을 알 수 없습니다. 공장 내부를 안내하고, 경영진과 일정을 조율하며, 현장에서 통역하고, 생산 능력, 품질 관리, 인증, 실제 근무 환경 등 중요한 질문을 할 수 있도록 돕습니다.",
      es: "Las fotos y los certificados solo cuentan una parte de la historia. Te llevamos dentro de la fábrica, coordinamos el horario con la dirección, traducimos en sitio y te ayudamos a hacer las preguntas que importan: capacidad de producción, control de calidad, certificaciones y condiciones reales de trabajo.",
    },
    includes: [
      {
        en: "Factory shortlisting and appointment scheduling",
        ja: "工場の絞り込みとアポイント調整",
        ko: "공장 선별 및 일정 조율",
        es: "Selección de fábricas y coordinación de citas",
      },
      {
        en: "On-site English interpretation",
        ja: "現地での英語通訳",
        ko: "현장 영어 통역",
        es: "Interpretación en inglés en la fábrica",
      },
      {
        en: "Guided tour of production lines and facilities",
        ja: "生産ラインと設備の案内",
        ko: "생산 라인 및 시설 안내",
        es: "Recorrido guiado por líneas de producción",
      },
      {
        en: "Notes and a summary report after the visit",
        ja: "视察後のメモとサマリーレポート",
        ko: "방문 후 메모 및 요약 보고서",
        es: "Notas e informe resumen tras la visita",
      },
    ],
    steps: [
      {
        title: {
          en: "Share your criteria",
          ja: "条件をお知らせ",
          ko: "조건을 알려주세요",
          es: "Comparte tus criterios",
        },
        desc: {
          en: "Tell us the product, region, and what you need to verify.",
          ja: "製品、地域、確認したいことをお知らせください。",
          ko: "제품, 지역, 확인할 내용을 알려주세요.",
          es: "Dinos el producto, la región y qué necesitas verificar.",
        },
      },
      {
        title: {
          en: "We arrange the visit",
          ja: "視察を手配",
          ko: "방문을 준비합니다",
          es: "Organizamos la visita",
        },
        desc: {
          en: "We confirm the factory, date, and agenda with management.",
          ja: "工場、日程、アジェンダを確認します。",
          ko: "공장, 일정, 안건을 확인합니다.",
          es: "Confirmamos la fábrica, la fecha y el temario.",
        },
      },
      {
        title: {
          en: "We visit together",
          ja: "一緒に視察",
          ko: "함께 방문합니다",
          es: "Visitamos juntos",
        },
        desc: {
          en: "Your buddy translates and guides you through the facility.",
          ja: "バディが通訳し、施設内をご案内します。",
          ko: "버디가 통역하고 시설을 안내합니다.",
          es: "Tu buddy traduce y te guía por las instalaciones.",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "How far in advance should I book?",
          ja: "いつまでに予約すべきですか？",
          ko: "얼마나 미리 예약해야 하나요?",
          es: "¿Con cuánta antelación debo reservar?",
        },
        a: {
          en: "Ideally 1–2 weeks. Urgent visits may be possible — contact us.",
          ja: "理想的には1〜2週間前。急なご相談もお気軽にどうぞ。",
          ko: "이상적으로는 1~2주 전입니다. 급한 경우에도 문의 주세요.",
          es: "Lo ideal es con 1–2 semanas. Visitas urgentes pueden ser posibles: contáctanos.",
        },
      },
      {
        q: {
          en: "Can you visit a factory on my behalf if I can't travel?",
          ja: "現地に行けない場合、代理で視察できますか？",
          ko: "제가 가지 못하면 대신 방문해 주실 수 있나요?",
          es: "¿Podéis visitar una fábrica por mí si no puedo viajar?",
        },
        a: {
          en: "Yes. We can conduct the visit, document it with photos and video, and report back.",
          ja: "はい。代理視察し、写真や動画で記録してご報告します。",
          ko: "네. 대신 방문하여 사진과 영상으로 기록하고 보고해 드립니다.",
          es: "Sí. Podemos hacer la visita, documentarla con fotos y vídeo, e informarte.",
        },
      },
    ],
  },
  {
    slug: "doctor-visit",
    icon: "doctor",
    color: "rose",
    keywords: ["doctor", "hospital", "medical", "clinic", "医院", "病院", "병원", "médico", "hospital"],
    title: {
      en: "Doctor & Hospital Visits",
      ja: "病院・診療サポート",
      ko: "병원 진료 동행",
      es: "Visitas médicas y hospitales",
    },
    excerpt: {
      en: "Navigate Chinese hospitals with a local companion who speaks your language and knows the system.",
      ja: "言語と制度に詳しい現地スタッフが病院をサポートします。",
      ko: "언어와 제도를 아는 현지 동행자가 병원 이용을 도와드립니다.",
      es: "Navega los hospitales chinos con un acompañante local que habla tu idioma y conoce el sistema.",
    },
    description: {
      en: "A medical appointment in a foreign country can be overwhelming — registration, queues, forms, and a doctor who may not speak your language. We help you find the right department, book the appointment, accompany you to the visit, interpret during the consultation, and help you understand the diagnosis and next steps.",
      ja: "海外での診療は、受付、順番待ち、書類、言語の壁など大変です。適切な診療科の案内、予約、同行、診察時の通訳、診断と次のステップの説明までサポートします。",
      ko: "해외에서 진료를 받는 것은 접수, 대기, 서류, 언어 장벽 때문에 힘들 수 있습니다. 적절한 진료과 안내, 예약, 동행, 진료 통역, 진단과 다음 단계 설명까지 도와드립니다.",
      es: "Una cita médica en otro país puede ser abrumadora: registro, colas, formularios y un médico que quizá no hable tu idioma. Te ayudamos a encontrar el departamento adecuado, reservar la cita, acompañarte, interpretar durante la consulta y entender el diagnóstico y los siguientes pasos.",
    },
    includes: [
      {
        en: "Finding the right hospital and department",
        ja: "適切な病院と診療科の案内",
        ko: "적절한 병원과 진료과 안내",
        es: "Búsqueda del hospital y departamento adecuados",
      },
      {
        en: "Appointment booking and registration help",
        ja: "予約と受付のサポート",
        ko: "예약 및 접수 지원",
        es: "Reserva de cita y ayuda con el registro",
      },
      {
        en: "On-site interpretation during consultation",
        ja: "診察時の通訳",
        ko: "진료 중 통역",
        es: "Interpretación durante la consulta",
      },
      {
        en: "Help understanding prescriptions and follow-up",
        ja: "処方内容と次のステップの説明",
        ko: "처방 및 후속 조치 안내",
        es: "Ayuda para entender recetas y seguimiento",
      },
    ],
    steps: [
      {
        title: {
          en: "Tell us what you need",
          ja: "症状をご相談",
          ko: "필요한 내용을 알려주세요",
          es: "Cuéntanos qué necesitas",
        },
        desc: {
          en: "Share your symptoms, preferred date, and language.",
          ja: "症状、希望日、言語をお知らせください。",
          ko: "증상, 희망 날짜, 언어를 알려주세요.",
          es: "Comparte tus síntomas, fecha preferida e idioma.",
        },
      },
      {
        title: {
          en: "We find and book",
          ja: "病院を探して予約",
          ko: "병원을 찾고 예약합니다",
          es: "Buscamos y reservamos",
        },
        desc: {
          en: "We identify the right department and confirm the appointment.",
          ja: "適切な診療科を特定し、予約を確認します。",
          ko: "적절한 진료과를 찾고 예약을 확인합니다.",
          es: "Identificamos el departamento adecuado y confirmamos la cita.",
        },
      },
      {
        title: {
          en: "We accompany you",
          ja: "同行・通訳",
          ko: "동행 및 통역",
          es: "Te acompañamos",
        },
        desc: {
          en: "Your buddy interprets and helps you navigate the whole visit.",
          ja: "バディが通訳し、診療全体をサポートします。",
          ko: "버디가 통역하고 진료 전체를 도와드립니다.",
          es: "Tu buddy interpreta y te guía durante toda la visita.",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Can you help with emergency situations?",
          ja: "緊急時にも対応できますか？",
          ko: "응급 상황에도 도움이 되나요?",
          es: "¿Podéis ayudar en situaciones de emergencia?",
        },
        a: {
          en: "For emergencies, call local emergency services first. We can then help with interpretation and follow-up care.",
          ja: "緊急時はまず現地の救急機関にご連絡ください。その後、通訳やアフターケアをサポートします。",
          ko: "응급 상황에서는 먼저 현지 응급 서비스에 연락하세요. 이후 통역과 사후 관리를 도와드립니다.",
          es: "En emergencias, llama primero a los servicios locales. Después podemos ayudar con la interpretación y el seguimiento.",
        },
      },
      {
        q: {
          en: "Do you provide medical advice?",
          ja: "医療アドバイスも提供しますか？",
          ko: "의학적 조언도 제공하나요?",
          es: "¿Ofrecéis consejos médicos?",
        },
        a: {
          en: "No. We provide language and logistical support only. All medical decisions should be made with a qualified doctor.",
          ja: "いいえ。言語と手配のサポートのみです。医療上の判断は必ず医師と行ってください。",
          ko: "아니요. 언어 및 절차 지원만 제공합니다. 의학적 결정은 반드시 의사와 하세요.",
          es: "No. Solo ofrecemos apoyo lingüístico y logístico. Las decisiones médicas deben tomarse con un médico cualificado.",
        },
      },
    ],
  },
  {
    slug: "supplier-sourcing",
    icon: "supplier",
    color: "amber",
    keywords: ["supplier", "sourcing", "manufacturer", "wholesale", "供应商", "サプライヤー", "공급업체", "proveedor"],
    title: {
      en: "Supplier Sourcing",
      ja: "サプライヤー探し",
      ko: "공급업체 찾기",
      es: "Búsqueda de proveedores",
    },
    excerpt: {
      en: "Find reliable manufacturers and suppliers in China, vetted for your product and budget.",
      ja: "製品と予算に合う信頼できるメーカー・サプライヤーを探します。",
      ko: "제품과 예산에 맞는 믿을 수 있는 제조사와 공급업체를 찾아드립니다.",
      es: "Encuentra fabricantes y proveedores fiables en China, evaluados para tu producto y presupuesto.",
    },
    description: {
      en: "Finding a supplier online is easy. Finding one that is reliable, fairly priced, and actually able to deliver is hard. We search our local network, shortlist candidates based on your specs, check credentials, and help you communicate clearly from the first inquiry to the first order.",
      ja: "サプライヤーをオンラインで見つけるのは簡単ですが、信頼でき、価格が適正で、実際に納品できる相手を見つけるのは困難です。現地ネットワークを活用し、仕様に合う候補を絞り込み、信用情報を確認し、初回問い合わせから初回注文まで明確なコミュニケーションを支援します。",
      ko: "온라인으로 공급업체를 찾는 것은 쉽지만, 믿을 수 있고 가격이 합리적이며 실제로 납품할 수 있는 곳을 찾기는 어렵습니다. 현지 네트워크를 활용해 조건에 맞는 후보를 선별하고, 신뢰도를 확인하며, 첫 문의부터 첫 주문까지 명확한 소통을 돕습니다.",
      es: "Encontrar un proveedor en internet es fácil. Encontrar uno fiable, con un precio justo y capaz de entregar es difícil. Buscamos en nuestra red local, seleccionamos candidatos según tus especificaciones, verificamos credenciales y te ayudamos a comunicarte con claridad desde la primera consulta hasta el primer pedido.",
    },
    includes: [
      {
        en: "Market and supplier research",
        ja: "市場・サプライヤー調査",
        ko: "시장 및 공급업체 조사",
        es: "Investigación de mercado y proveedores",
      },
      {
        en: "Shortlist with credentials and photos",
        ja: "資格・写真付きの候補リスト",
        ko: "인증 및 사진이 포함된 후보 목록",
        es: "Lista de candidatos con credenciales y fotos",
      },
      {
        en: "Price and sample negotiation support",
        ja: "価格・サンプル交渉のサポート",
        ko: "가격 및 샘플 협상 지원",
        es: "Apoyo en negociación de precios y muestras",
      },
      {
        en: "Translation for inquiries and contracts",
        ja: "問い合わせと契約の翻訳",
        ko: "문의 및 계약 번역",
        es: "Traducción de consultas y contratos",
      },
    ],
    steps: [
      {
        title: {
          en: "Define your product",
          ja: "製品を定義",
          ko: "제품을 정의하세요",
          es: "Define tu producto",
        },
        desc: {
          en: "Share specs, quantity, target price, and any deal-breakers.",
          ja: "仕様、数量、希望価格、必須条件をお知らせください。",
          ko: "사양, 수량, 목표 가격, 필수 조건을 알려주세요.",
          es: "Comparte especificaciones, cantidad, precio objetivo y requisitos.",
        },
      },
      {
        title: {
          en: "We research & shortlist",
          ja: "調査と絞り込み",
          ko: "조사 후 선별합니다",
          es: "Investigamos y seleccionamos",
        },
        desc: {
          en: "We present a shortlist of vetted suppliers with clear pros and cons.",
          ja: "確認済みの候補をメリット・デメリット付きでご紹介します。",
          ko: "검증된 후보를 장단점과 함께 소개합니다.",
          es: "Presentamos una lista de proveedores verificados con ventajas y desventajas.",
        },
      },
      {
        title: {
          en: "You connect & decide",
          ja: "やり取りと決定",
          ko: "소통하고 결정하세요",
          es: "Contactas y decides",
        },
        desc: {
          en: "We translate and support negotiations until you're ready to order.",
          ja: "注文に至るまで翻訳と交渉をサポートします。",
          ko: "주문할 때까지 번역과 협상을 지원합니다.",
          es: "Traducimos y apoyamos la negociación hasta que estés listo para pedir.",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Do you guarantee supplier quality?",
          ja: "サプライヤーの品質を保証しますか？",
          ko: "공급업체 품질을 보장하나요?",
          es: "¿Garantizáis la calidad de los proveedores?",
        },
        a: {
          en: "We verify credentials and arrange inspections, but final due diligence is always recommended before placing a large order.",
          ja: "資格確認と検査を手配しますが、大量注文前には最終的なデューデリジェンスをお勧めします。",
          ko: "인증을 확인하고 검사를 주선하지만, 대량 주문 전에는 최종 실사가 필요합니다.",
          es: "Verificamos credenciales y organizamos inspecciones, pero recomendamos siempre una última revisión antes de hacer un pedido grande.",
        },
      },
      {
        q: {
          en: "Which industries do you cover?",
          ja: "どの業界に対応していますか？",
          ko: "어떤 산업을 다루나요?",
          es: "¿Qué sectores cubrís?",
        },
        a: {
          en: "We cover a wide range of consumer and industrial products. Tell us your category and we'll confirm.",
          ja: "幅広い消費財・工業製品に対応しています。カテゴリーをお知らせください。",
          ko: "다양한 소비재 및 산업 제품을 다룹니다. 분야를 알려주세요.",
          es: "Cubrimos una amplia gama de productos de consumo e industriales. Dinos tu categoría y te lo confirmamos.",
        },
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServiceText(service: Service, field: "title" | "excerpt" | "description", locale: Locale): string {
  return service[field][locale];
}
