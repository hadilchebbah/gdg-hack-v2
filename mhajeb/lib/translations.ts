export type Language = 'en' | 'fr' | 'ar';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const translations: Record<Language, any> = {
  en: {
    nav: {
      home: 'Home',
      learning: 'Learning',
      interactive: 'Interactive',
      aboutUs: 'About Us',
      faq: 'FAQ',
      contact: 'Contact',
      language: 'Language',
    },
    landing: {
      tagline: 'Master Algorithms Through Interactive Learning',
      description: 'Learn data structures and algorithms with drag-and-drop challenges, visual explanations, and gamified progress tracking.',
      startLearning: 'Start Learning',
      tryInteractiveDemo: 'Try Interactive Demo',
      stats: {
        algorithms: 'Algorithms',
        lessons: 'Interactive Lessons',
        students: 'Active Learners',
        completion: 'Average Completion',
      },
      features: {
        dragDrop: {
          title: 'Drag & Drop Learning',
          description: 'Arrange algorithm steps visually to understand execution flow',
        },
        progress: {
          title: 'Progress Tracking',
          description: 'Track your learning journey with levels, stars, and achievements',
        },
        gamified: {
          title: 'Gamified Experience',
          description: 'Earn XP, unlock levels, and compete on leaderboards',
        },
        interactive: {
          title: 'Interactive Challenges',
          description: 'Solve real-time problems with instant feedback',
        },
        visual: {
          title: 'Visual Explanations',
          description: 'See algorithms in action with animated visualizations',
        },
        mobile: {
          title: 'Mobile Friendly',
          description: 'Learn on any device, anywhere, anytime',
        },
      },
      about: {
        title: 'Why Choose Structura?',
        mission: 'Our Mission',
        missionText: 'Make algorithm learning accessible, engaging, and effective for everyone.',
        vision: 'Our Vision',
        visionText: 'Build a global community of problem solvers and innovators.',
        approach: 'Our Approach',
        approachText: 'Interactive, visual, and hands-on learning through real challenges.',
        impact: 'Our Impact',
        impactText: '10,000+ students mastering algorithms every month.',
      },
      faq: {
        title: 'Frequently Asked Questions',
        questions: [
          {
            question: 'Who is this for?',
            answer: 'Structura is perfect for students, job seekers, and professionals preparing for technical interviews or improving their problem-solving skills.',
          },
          {
            question: 'Do I need coding experience?',
            answer: 'No! Our visual and drag-and-drop approach makes it perfect for beginners. We also have advanced lessons for experienced developers.',
          },
          {
            question: 'How long does each lesson take?',
            answer: 'Most lessons take 10-15 minutes. You can learn at your own pace with no time limits.',
          },
          {
            question: 'Are there certificates?',
            answer: 'Yes! Upon completing all lessons, you receive a certificate of achievement.',
          },
          {
            question: 'Can I download lessons?',
            answer: 'Currently, lessons are web-based. But you can take screenshots and save your progress.',
          },
          {
            question: 'Is there a community?',
            answer: 'Yes! Join our Discord community to discuss problems and connect with other learners.',
          },
        ],
      },
      contact: {
        title: 'Get in Touch',
        subtitle: 'Have questions or feedback? We\'d love to hear from you!',
        name: 'Name',
        namePlaceholder: 'Your name',
        email: 'Email',
        emailPlaceholder: 'your@email.com',
        message: 'Message',
        messagePlaceholder: 'Your message...',
        subject: 'Subject',
        subjectPlaceholder: 'What is this about?',
        sendMessage: 'Send Message',
        support: 'Support',
        supportText: 'Our support team typically responds within 24 hours',
        available: 'Available 24/7',
        tips: 'Quick Tips',
        tip1: 'Check our FAQ section for common questions',
        tip2: 'Include specific details about your question',
        tip3: 'We welcome feedback and suggestions!',
      },
      cta: {
        title: 'Ready to Start Your Journey?',
        subtitle: 'Join thousands of learners mastering algorithms through interactive gaming experiences',
        learnMore: 'Learn More',
      },
      footer: {
        tagline: 'Algorithm Adventure',
        description: 'Master algorithms through interactive games and challenges.',
        product: 'Product',
        features: 'Features',
        about: 'About Us',
        faq: 'FAQ',
        pricing: 'Pricing',
        resources: 'Resources',
        documentation: 'Documentation',
        blog: 'Blog',
        community: 'Community',
        support: 'Support',
        connect: 'Connect',
        copyright: 'Structura. All rights reserved.',
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
      },
    },
    learning: {
      title: 'Your Learning Path',
      subtitle: 'Progress through algorithms step by step',
      currentLevel: 'Current Level',
      yourProgress: 'Your Progress',
    },
    lessons: {
      title: 'Algorithm Lessons',
      subtitle: 'Master 10 essential algorithms',
    },
    interactive: {
      title: 'Interactive Challenges',
      subtitle: 'Test your knowledge with real-time challenges',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      learning: 'Apprentissage',
      interactive: 'Interactif',
      aboutUs: 'A propos',
      faq: 'FAQ',
      contact: 'Contact',
      language: 'Langue',
    },
    landing: {
      tagline: 'Maitrisez les algorithmes par apprentissage interactif',
      description: 'Apprenez les structures de donnees et les algorithmes avec des defis glisser-deposer, des explications visuelles et un suivi de progression ludifie.',
      startLearning: 'Commencer',
      tryInteractiveDemo: 'Essayer la demo interactive',
      stats: {
        algorithms: 'Algorithmes',
        lessons: 'Lecons interactives',
        students: 'Apprenants actifs',
        completion: 'Taux d\'achevement',
      },
      features: {
        dragDrop: {
          title: 'Apprentissage par glisser-deposer',
          description: 'Organisez les etapes d\'algorithme visuellement pour comprendre le flux d\'execution',
        },
        progress: {
          title: 'Suivi de la progression',
          description: 'Suivez votre parcours d\'apprentissage avec niveaux, etoiles et realisations',
        },
        gamified: {
          title: 'Experience ludifiee',
          description: 'Gagnez des XP, derrouillez des niveaux et concourez sur les classements',
        },
        interactive: {
          title: 'Defis interactifs',
          description: 'Resolvez des problemes en temps reel avec retour instantane',
        },
        visual: {
          title: 'Explications visuelles',
          description: 'Voyez les algorithmes en action avec des visualisations animees',
        },
        mobile: {
          title: 'Adapte aux mobiles',
          description: 'Apprenez sur n\'importe quel appareil, n\'importe ou, n\'importe quand',
        },
      },
      about: {
        title: 'Pourquoi choisir Structura ?',
        mission: 'Notre mission',
        missionText: 'Rendre l\'apprentissage des algorithmes accessible, engageant et efficace pour tous.',
        vision: 'Notre vision',
        visionText: 'Construire une communaute mondiale de resolveurs de problemes et d\'innovateurs.',
        approach: 'Notre approche',
        approachText: 'Apprentissage interactif, visuel et pratique par le biais de defis reels.',
        impact: 'Notre impact',
        impactText: '10 000+ etudiants maitrisantles algorithmes chaque mois.',
      },
      faq: {
        title: 'Questions frequemment posees',
        questions: [
          {
            question: 'Pour qui est-ce ?',
            answer: 'Structura est parfait pour les etudiants, les chercheurs d\'emploi et les professionnels se preparant aux entretiens techniques.',
          },
          {
            question: 'Ai-je besoin d\'experience en codage ?',
            answer: 'Non ! Notre approche visuelle et glisser-deposer est parfaite pour les debutants. Nous avons aussi des lecons avancees.',
          },
          {
            question: 'Combien de temps dure chaque lecon ?',
            answer: 'La plupart des lecons prennent 10-15 minutes. Vous pouvez apprendre a votre rythme sans limites de temps.',
          },
          {
            question: 'Y a-t-il des certificats ?',
            answer: 'Oui ! En completant toutes les lecons, vous recevez un certificat d\'accomplissement.',
          },
          {
            question: 'Puis-je telecharger les lecons ?',
            answer: 'Actuellement, les lecons sont basees sur le web. Vous pouvez faire des captures d\'ecran et sauvegarder votre progression.',
          },
          {
            question: 'Y a-t-il une communaute ?',
            answer: 'Oui ! Rejoignez notre communaute Discord pour discuter de problemes et vous connecter avec d\'autres apprenants.',
          },
        ],
      },
      contact: {
        title: 'Nous contacter',
        subtitle: 'Des questions ou commentaires ? Nous serions heureux de vous entendre !',
        name: 'Nom',
        namePlaceholder: 'Votre nom',
        email: 'E-mail',
        emailPlaceholder: 'votre@email.com',
        message: 'Message',
        messagePlaceholder: 'Votre message...',
        subject: 'Sujet',
        subjectPlaceholder: 'De quoi s\'agit-il ?',
        sendMessage: 'Envoyer le message',
        support: 'Support',
        supportText: 'Notre equipe d\'assistance repond generalement dans les 24 heures',
        available: 'Disponible 24h/24',
        tips: 'Conseils rapides',
        tip1: 'Consultez notre section FAQ pour les questions courantes',
        tip2: 'Incluez des details specifiques sur votre question',
        tip3: 'Nous accueillons les commentaires et les suggestions !',
      },
      cta: {
        title: 'Pret a commencer votre parcours ?',
        subtitle: 'Rejoignez des milliers d\'apprenants maitrisantles algorithmes grace a des experiences de jeu interactif',
        learnMore: 'En savoir plus',
      },
      footer: {
        tagline: 'Aventure algorithmique',
        description: 'Maitrisez les algorithmes par des jeux et des defis interactifs.',
        product: 'Produit',
        features: 'Caracteristiques',
        about: 'A propos',
        faq: 'FAQ',
        pricing: 'Tarification',
        resources: 'Ressources',
        documentation: 'Documentation',
        blog: 'Blog',
        community: 'Communaute',
        support: 'Support',
        connect: 'Connecter',
        copyright: 'Structura. Tous droits reserves.',
        privacy: 'Politique de confidentialite',
        terms: 'Conditions d\'utilisation',
      },
    },
    learning: {
      title: 'Votre chemin d\'apprentissage',
      subtitle: 'Progressez a travers les algorithmes etape par etape',
      currentLevel: 'Niveau actuel',
      yourProgress: 'Votre progression',
    },
    lessons: {
      title: 'Lecons d\'algorithmes',
      subtitle: 'Maitrisez 10 algorithmes essentiels',
    },
    interactive: {
      title: 'Defis interactifs',
      subtitle: 'Testez vos connaissances avec des defis en temps reel',
    },
  },
  ar: {
    nav: {
      home: 'الصفحة الرئيسية',
      learning: 'التعليم',
      interactive: 'تفاعلي',
      aboutUs: 'معلومات',
      faq: 'الأسئلة الشائعة',
      contact: 'اتصل',
      language: 'اللغة',
    },
    landing: {
      tagline: 'إتقان الخوارزميات من خلال التعلم التفاعلي',
      description: 'تعلم هياكل البيانات والخوارزميات من خلال تحديات السحب والإفلات وشرح بصري وتتبع تقدم مُلعب.',
      startLearning: 'ابدأ التعليم',
      tryInteractiveDemo: 'جرب العرض التوضيحي التفاعلي',
      stats: {
        algorithms: 'الخوارزميات',
        lessons: 'دروس تفاعلية',
        students: 'المتعلمون النشطون',
        completion: 'متوسط الإكمال',
      },
      features: {
        dragDrop: {
          title: 'تعلم السحب والإفلات',
          description: 'ترتيب خطوات الخوارزمية بصريًا لفهم تدفق التنفيذ',
        },
        progress: {
          title: 'تتبع التقدم',
          description: 'تتبع رحلتك التعليمية بمستويات ونجوم وإنجازات',
        },
        gamified: {
          title: 'تجربة مُلعبة',
          description: 'اكسب XP وافتح مستويات وتنافس على لوحات الترتيب',
        },
        interactive: {
          title: 'تحديات تفاعلية',
          description: 'حل المشاكل في الوقت الفعلي مع تعليقات فورية',
        },
        visual: {
          title: 'شروحات بصرية',
          description: 'انظر إلى الخوارزميات في العمل مع التصورات المتحركة',
        },
        mobile: {
          title: 'متوافق مع الجوال',
          description: 'تعلم على أي جهاز وفي أي مكان وفي أي وقت',
        },
      },
      about: {
        title: 'لماذا تختار Structura؟',
        mission: 'مهمتنا',
        missionText: 'جعل تعلم الخوارزميات في متناول الجميع وجذابًا وفعالًا للجميع.',
        vision: 'رؤيتنا',
        visionText: 'بناء مجتمع عالمي من حل المشاكل والمبتكرين.',
        approach: 'نهجنا',
        approachText: 'التعلم التفاعلي والبصري والعملي من خلال تحديات حقيقية.',
        impact: 'تأثيرنا',
        impactText: '10000+ طالب يتقنون الخوارزميات كل شهر.',
      },
      faq: {
        title: 'الأسئلة الشائعة',
        questions: [
          {
            question: 'لمن هذا موجه؟',
            answer: 'Structura مثالي للطلاب والباحثين عن عمل والمهنيين الذين يستعدون للمقابلات التقنية.',
          },
          {
            question: 'هل أحتاج إلى خبرة في الترميز؟',
            answer: 'لا! نهجنا البصري والسحب والإفلات مثالي للمبتدئين. لدينا أيضًا دروس متقدمة.',
          },
          {
            question: 'كم من الوقت يستغرق كل درس؟',
            answer: 'تستغرق معظم الدروس 10-15 دقيقة. يمكنك التعلم بسرعتك الخاصة بدون حدود زمنية.',
          },
          {
            question: 'هل هناك شهادات؟',
            answer: 'نعم! عند إكمال جميع الدروس، تحصل على شهادة الإنجاز.',
          },
          {
            question: 'هل يمكنني تحميل الدروس؟',
            answer: 'حاليًا، الدروس قائمة على الويب. يمكنك التقاط لقطات شاشة وحفظ تقدمك.',
          },
          {
            question: 'هل هناك مجتمع؟',
            answer: 'نعم! انضم إلى مجتمع Discord الخاص بنا لمناقشة المشاكل والتواصل مع المتعلمين الآخرين.',
          },
        ],
      },
      contact: {
        title: 'تواصل معنا',
        subtitle: 'هل لديك أسئلة أو تعليقات؟ نود أن نسمع منك!',
        name: 'الاسم',
        namePlaceholder: 'اسمك',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'بريدك@البريد.com',
        message: 'الرسالة',
        messagePlaceholder: 'رسالتك...',
        subject: 'الموضوع',
        subjectPlaceholder: 'عن ماذا يدور هذا؟',
        sendMessage: 'إرسال الرسالة',
        support: 'الدعم',
        supportText: 'يرد فريق الدعم لدينا عادة في غضون 24 ساعة',
        available: 'متاح 24/7',
        tips: 'نصائح سريعة',
        tip1: 'تحقق من قسم الأسئلة الشائعة لديك للأسئلة الشائعة',
        tip2: 'أضف تفاصيل محددة حول سؤالك',
        tip3: 'نرحب بالتعليقات والاقتراحات!',
      },
      cta: {
        title: 'هل أنت مستعد لبدء رحلتك؟',
        subtitle: 'انضم إلى آلاف المتعلمين الذين يتقنون الخوارزميات من خلال تجارب لعبة تفاعلية',
        learnMore: 'تعرف على المزيد',
      },
      footer: {
        tagline: 'مغامرة الخوارزمية',
        description: 'إتقان الخوارزميات من خلال الألعاب والتحديات التفاعلية.',
        product: 'المنتج',
        features: 'المميزات',
        about: 'معلومات',
        faq: 'الأسئلة الشائعة',
        pricing: 'التسعير',
        resources: 'الموارد',
        documentation: 'الوثائق',
        blog: 'المدونة',
        community: 'المجتمع',
        support: 'الدعم',
        connect: 'تواصل',
        copyright: 'Structura. جميع الحقوق محفوظة.',
        privacy: 'سياسة الخصوصية',
        terms: 'شروط الخدمة',
      },
    },
    learning: {
      title: 'مسار التعليم الخاص بك',
      subtitle: 'التقدم من خلال الخوارزميات خطوة بخطوة',
      currentLevel: 'المستوى الحالي',
      yourProgress: 'تقدمك',
    },
    lessons: {
      title: 'دروس الخوارزميات',
      subtitle: 'إتقان 10 خوارزميات أساسية',
    },
    interactive: {
      title: 'تحديات تفاعلية',
      subtitle: 'اختبر معرفتك بتحديات في الوقت الفعلي',
    },
  },
};

export function getTranslation(lang: Language, key: string): string {
  const keys = key.split('.');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let value: any = translations[lang];
  
  for (const k of keys) {
    if (typeof value === 'object' && value !== null && k in value) {
      value = value[k];
    } else {
      return key;
    }
  }
  
  return typeof value === 'string' ? value : key;
}

export function useTranslation(lang: Language) {
  return {
    t: (key: string) => getTranslation(lang, key),
    locale: lang,
    isArabic: lang === 'ar',
    isRTL: lang === 'ar',
  };
}
