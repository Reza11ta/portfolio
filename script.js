"use strict";

const translations = {
  fa: {
    pageTitle: "رضا توکلی | پورتفولیو",
    skip: "پرش به محتوای اصلی",

    nav: {
      aria: "ناوبری اصلی",
      about: "درباره من",
      skills: "مهارت‌ها",
      experience: "مسیر من",
      projects: "پروژه‌ها",
      teaching: "تدریس",
      contact: "تماس",
      themeAria: "تغییر حالت روشن و تاریک",
      menuAria: "باز و بسته کردن منو",
      language: "انتخاب زبان",
    },

    hero: {
      kicker: "// full-stack dev · security · mentor",
      name: "رضا توکلی",
      role: "توسعه‌دهنده‌ی فول‌استک، عاشق امنیت، و منتور تیم‌های فنی",
      intro:
        "۱۹ سالمه، دانشجوی مهندسی کامپیوتر پیام‌نور اصفهان (یه  دانشجوی درس‌نخون !) و بنیان‌گذار جامبرس. بیشتر وقتم را صرف ساخت محصول، حل مسئله و کمک به رشد تیم‌ها می‌کنم.",
      ctaProjects: "ببین چیکار کردم",
      ctaContact: "بیا حرف بزنیم",
      imgAlt: "عکس پرتره رضا توکلی",
      badge1: "PHP",
      badge2: "Security",
      badge3: "Mentor",
      termAria: "کارت ترمینال با معرفی کوتاه",
      termTitle: "reza@jambrs — zsh",
      t1: "$ whoami",
      t2: "reza — full-stack dev & mentor",
      t3: "$ cat stack.txt",
      t4: "php · laravel · js · security",
      t5: "$ status",
      t6: "open to new ideas_",
    },

    counters: {
      aria: "آمار کلی",
      projects: "پروژه‌ی موفق",
      years: "سال برنامه‌نویسی",
      team: "نفر تیم",
      teaching: "حوزه‌ی تدریس",
    },

    about: {
      kicker: "// about",
      title: "درباره‌ی آدم پشت کد",
      p1: "من رضا هستم؛ دانشجوی مهندسی کامپیوتر و توسعه‌دهنده‌ای که از ساختن چیزهای کاربردی و تبدیل ایده‌ها به محصول لذت می‌بره. مسیرم با یادگیری و پروژه‌های واقعی شکل گرفته و هنوز هم هر پروژه چیز تازه‌ای یادم می‌ده.",
      p2: "امروز بنیان‌گذار و مدیر جامبرس (رایان تدبیر نقش جهان) هستم؛ کنار یک تیم ۱۵+ نفره روی محصول‌های واقعی کار می‌کنیم و از ایده‌پردازی تا انتشار و پشتیبانی، قدم‌به‌قدم جلو می‌ریم.",
      p3: "به کد تمیز، ارتباط شفاف و تیمی که با هم رشد می‌کنه اهمیت می‌دم. چالش فنی تازه؟ معمولاً جوابم «بزن بریمه».",
      jambrsLink: "سایت شرکت جامبرس",
      factsTitle: "spec.json",
      facts: [
        "age ......... 19",
        "city ........ Isfahan",
        "role ........ Founder @ Jambrs",
        "focus ....... Full-stack / Security",
      ],
    },

    skills: {
      kicker: "// skills",
      title: "با چی‌ها سر و کار دارم؟",
      sub: "این‌ها ابزارها و حوزه‌هایی‌اند که در پروژه‌های واقعی باهاشون کار می‌کنم؛ درصدها هم تخمینی از تجربه‌ی فعلی من هستند.",
      listAria: "فهرست مهارت‌های این دسته",
      catsAria: "دسته‌بندی مهارت‌ها",
      cats: {
        frontend: "فرانت‌اند",
        backend: "بک‌اند",
        infra: "امنیت و زیرساخت",
        soft: "رهبری و مهارت نرم",
      },
      max: "MAX",
      items: {
        html: { name: "HTML5", desc: "" },
        css: { name: "CSS3", desc: "" },
        js: { name: "JavaScript", desc: "" },
        bootstrap: { name: "Bootstrap", desc: "" },
        tailwind: { name: "Tailwind CSS", desc: "" },
        react: { name: "React.js", desc: "" },
        pwa: { name: "PWA", desc: "" },
        twa: { name: "TWA", desc: "" },
        php: { name: "PHP", desc: "" },
        laravel: { name: "Laravel", desc: "" },
        sql: { name: "SQL / MySQL", desc: "" },
        cyber: {
          name: "امنیت و تست نفوذ",
          desc: "شناسایی آسیب‌پذیری، تست نفوذ و امن‌سازی وب‌اپ‌ها",
        },
        hosting: {
          name: "هاستینگ و دیپلوی",
          desc: "سرویس کامل هاست، راه‌اندازی سرور، دیپلوی، دامنه، SSL و مانیتورینگ",
        },
        mentorBe: { name: "منتور بک‌اند", desc: "" },
        mentorFe: { name: "منتور فرانت‌اند", desc: "" },
        lead: { name: "تک‌لید", desc: "" },
        seo: { name: "SEO و تولید محتوا", desc: "" },
        uiux: { name: "UI Design و UX", desc: "" },
        english: { name: "زبان انگلیسی", desc: "" },
      },
    },

    experience: {
      kicker: "// journey",
      title: "مسیر من، خط‌به‌خط",
      sub: "چند قدم مهم از شروع مسیر برنامه‌نویسی تا ساخت محصول و همراهی یک تیم فنی.",
      items: {
        e1: {
          date: "قبل از مهر 1403",
          title: "سال‌های فوندیشن",
          org: "خودآموزی جدی",
          bullets: [
            "یادگیری جدی برنامه‌نویسی",
            "تمرین روزانه و پروژه‌های تمرینی",
            "شکستن و از نو بستن پروژه‌ها تا واقعاً جا بیفتد",
          ],
        },
        e2: {
          date: "مهر 1403 تا مهر 1404",
          title: "توسعه‌دهنده‌ی بک‌اند",
          org: "شرکت رضالی‌تک",
          bullets: [
            "کد بک‌اند برای پروژه‌های واقعی",
            "تک‌لید روی بعضی از پروژه‌ها",
            "منتور بک‌اند برای اعضای تیم",
          ],
        },
        e3: {
          date: "تیر 1405 تا امروز",
          title: "بنیان‌گذار و مدیر",
          org: "شرکت جامبرس — رایان تدبیر نقش جهان",
          link: "https://jambrs.ir",
          linkLabel: "jambrs.ir",
          bullets: [
            "توسعه‌ی فول‌استک پروژه‌ها",
            "تک‌لید تیم 15+ نفره",
            "منتور فرانت‌اند و بک‌اند",
          ],
        },
      },
    },

    projects: {
      kicker: "// projects",
      title: "چی ساختم؟",
      sub: "چند نمونه از محصول‌ها و وب‌سایت‌هایی که در طراحی، توسعه یا راه‌اندازی‌شان نقش داشته‌ام.",
      view: "مشاهده پروژه",
      opensNew: "(در تب جدید باز می‌شود)",
      groupA: "طراحی و توسعه کامل (از 0 تا 100، به‌همراه هاستینگ و دیپلوی)",
      groupB: "توسعه بک‌اند + هاستینگ و دیپلوی",
      items: {
        persianmenu: {
          title: "PersianMenu",
          desc: "یه سرویس SaaS برای کافه، رستوران و چای‌خونه: یه پلن ارزون بخر، منوی آنلاینت رو با QR Code بساز و سفارش‌ها رو آنلاین بگیر. طراحی، کد و هاستینگش همه از صفر تا صد دست خودم بود.",
          tags: "HTML · CSS · JavaScript · PHP",
        },
        jambrs: {
          title: "Jambrs",
          desc: "وب‌سایت معرفی جامبرس؛ جایی برای آشنایی با تیم، خدمات و پروژه‌هایی که با همکاری اعضای همین تیم اجرا می‌شوند.",
          tags: "HTML · CSS · JavaScript · PHP",
        },
        mzclinic: {
          title: "MZ Clinic",
          desc: "سایت معرفی و خدماتی یه کلینیک خودرو (مکانیکی) در اصفهان؛ خدمات، تعرفه‌ها و راه‌های ارتباطی، سبک و سریع.",
          tags: "PHP",
          status: "سایت دیگه در دسترس نیست",
        },
        sepahantak: {
          title: "Sepahan Tak",
          desc: "فروشگاه آنلاین نبات و محصولات زعفرانی اصفهان؛ معرفی محصولات و فراهم‌کردن راهی ساده برای ثبت سفارش.",
          tags: "HTML · CSS · JavaScript · PHP",
        },
        elham: {
          title: "Elham Davari Hair",
          desc: "سایت معرفی و خدماتی سالن تخصصی مو در اصفهان؛ خدمات، نمونه‌کارها و ارتباط سریع با مشتری.",
          tags: "PHP",
        },
        sarayoga: {
          title: "Sara Yoga",
          desc: "سایت معرفی و خدماتی سارا یوگا؛ معرفی کلاس‌ها و خدمات، طراحی و توسعه‌ی کامل با HTML، CSS و JavaScript، سبک و سریع.",
          tags: "HTML · CSS · JavaScript",
        },
      },
    },

    teaching: {
      kicker: "// teaching",
      title: "تدریس و همراهی در مسیر یادگیری",
      sub: "در کنار توسعه‌ی نرم‌افزار، خودم هم کلاس برگزار می‌کنم و هنرجوها را با تمرین و پروژه جلو می‌برم.",
      cards: {
        t1: {
          title: "زبان انگلیسی",
          meta: "۱.۵+ سال تدریس",
          desc: "خودم کلاس زبان برگزار می‌کنم و به نوجوانان و جوانان، از سطح پایه تا مکالمه، آموزش می‌دهم.",
        },
        t2: {
          title: "بک‌اند با PHP و MySQL",
          meta: "۱+ سال تدریس",
          desc: "به هنرجوها بک‌اند آموزش می‌دهم؛ از مبانی PHP و طراحی دیتابیس تا ساخت API و اجرای یک پروژه‌ی واقعی.",
        },
        t3: {
          title: "فرانت‌اند با HTML، CSS و JavaScript",
          meta: "۱+ سال تدریس",
          desc: "خودم مبانی فرانت‌اند را درس می‌دهم؛ هر مبحث را با تمرین عملی و ساخت رابط کاربری جا می‌اندازیم.",
        },
      },
      note: "در جامبرس هم به‌عنوان منتور کنار اعضای تیم هستم و در مسیر یادگیری فرانت‌اند و بک‌اند، مرحله‌به‌مرحله همراهی‌شان می‌کنم.",
    },

    contact: {
      kicker: "// contact",
      title: "بیا حرف بزنیم",
      sub: "برای همکاری، پرسش یا گپ فنی، از هرکدام از راه‌های زیر پیام بده؛ خوشحال می‌شوم صحبت کنیم.",
      email: "ایمیل",
      emailSub: "reza1110ta@gmail.com",
      telegram: "تلگرام",
      telegramSub: "@eareza11",
      instagram: "اینستاگرام",
      instagramSub: "@eareza11",
      jambrs: "سایت جامبرس",
      jambrsSub: "jambrs.ir",
      github: "گیت‌هاب",
      cta: "ایده‌ای برای ساختن یا بهترکردن یک محصول داری؟ برام بنویس تا درباره‌اش گپ بزنیم.",
    },

    footer: {
      creditBefore: "ساخته‌شده با",
      creditAfter: "توسط رضا توکلی",
      topAria: "بازگشت به بالای صفحه",
    },
  },
  en: {
    pageTitle: "Reza Tavakoli | Portfolio",
    skip: "Skip to main content",
    nav: {
      aria: "Main navigation",
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      teaching: "Teaching",
      contact: "Contact",
      themeAria: "Toggle light and dark theme",
      menuAria: "Open or close the menu",
      language: "Choose language",
    },
    hero: {
      kicker: "// full-stack dev · security · mentor",
      name: "Reza Tavakoli",
      role: "Full-stack developer, security enthusiast, and mentor to technical teams",
      intro:
        "I’m 19, a computer engineering student at Payame Noor University in Isfahan (yes, the famously laid-back student!) and the founder of Jambrs. Most of my time goes into building products, solving problems, and helping teams grow.",
      ctaProjects: "See what I’ve built",
      ctaContact: "Let’s talk",
      imgAlt: "Portrait of Reza Tavakoli",
      badge1: "PHP",
      badge2: "Security",
      badge3: "Mentor",
      termAria: "Terminal card with a short introduction",
      termTitle: "reza@jambrs — zsh",
      t1: "$ whoami",
      t2: "reza — full-stack dev & mentor",
      t3: "$ cat stack.txt",
      t4: "php · laravel · js · security",
      t5: "$ status",
      t6: "open to new ideas_",
    },
    counters: {
      aria: "At a glance",
      projects: "successful projects",
      years: "years coding",
      team: "team members",
      teaching: "teaching subjects",
    },
    about: {
      kicker: "// about",
      title: "A little about the person behind the code",
      p1: "I’m Reza, a computer engineering student and developer who enjoys building useful things and turning ideas into products. Real-world projects have shaped my learning so far, and every new one still teaches me something.",
      p2: "I’m currently the founder and CEO of Jambrs (Rayan Tadbir Naghsh Jahan). Alongside a team of 15+, we build real products and take them from the first idea through launch and ongoing support.",
      p3: "I care about clean code, clear communication, and teams that grow together. A new technical challenge? My usual answer is, “Let’s do it.”",
      jambrsLink: "Visit Jambrs",
      factsTitle: "spec.json",
      facts: [
        "age ......... 19",
        "city ........ Isfahan",
        "role ........ Founder @ Jambrs",
        "focus ....... Full-stack / Security",
      ],
    },
    skills: {
      kicker: "// skills",
      title: "What do I work with?",
      sub: "These are the tools and areas I use on real projects. The percentages are my own rough estimate of where I am today.",
      listAria: "Skills in this category",
      catsAria: "Skill categories",
      cats: {
        frontend: "Frontend",
        backend: "Backend",
        infra: "Security & Infrastructure",
        soft: "Leadership & People Skills",
      },
      max: "MAX",
      items: {
        html: { name: "HTML5", desc: "" },
        css: { name: "CSS3", desc: "" },
        js: { name: "JavaScript", desc: "" },
        bootstrap: { name: "Bootstrap", desc: "" },
        tailwind: { name: "Tailwind CSS", desc: "" },
        react: { name: "React.js", desc: "" },
        pwa: { name: "PWA", desc: "" },
        twa: { name: "TWA", desc: "" },
        php: { name: "PHP", desc: "" },
        laravel: { name: "Laravel", desc: "" },
        sql: { name: "SQL / MySQL", desc: "" },
        cyber: {
          name: "Security & Penetration Testing",
          desc: "Finding vulnerabilities, penetration testing, and securing web apps",
        },
        hosting: {
          name: "Hosting & Deployment",
          desc: "End-to-end hosting: server setup, deployment, domains, SSL, and monitoring",
        },
        mentorBe: { name: "Backend Mentoring", desc: "" },
        mentorFe: { name: "Frontend Mentoring", desc: "" },
        lead: { name: "Technical Leadership", desc: "" },
        seo: { name: "SEO & Content", desc: "" },
        uiux: { name: "UI & UX Design", desc: "" },
        english: { name: "English", desc: "" },
      },
    },
    experience: {
      kicker: "// journey",
      title: "My journey, one line at a time",
      sub: "A few key steps from learning to code to building products and helping a technical team grow.",
      items: {
        e1: {
          date: "Before Sep 2024",
          title: "The foundations",
          org: "Independent learning",
          bullets: [
            "A serious start in programming",
            "Daily practice and hands-on projects",
            "Taking projects apart and rebuilding them until the ideas really clicked",
          ],
        },
        e2: {
          date: "Sep 2024 – Sep 2025",
          title: "Backend Developer",
          org: "RezaliTech",
          bullets: [
            "Backend development for real-world projects",
            "Tech lead on selected projects",
            "Backend mentor for teammates",
          ],
        },
        e3: {
          date: "Jul 2026 – Present",
          title: "Founder & CEO",
          org: "Jambrs — Rayan Tadbir Naghsh Jahan",
          link: "https://jambrs.ir",
          linkLabel: "jambrs.ir",
          bullets: [
            "Full-stack development across projects",
            "Leading a team of 15+",
            "Mentoring teammates in frontend and backend development",
          ],
        },
      },
    },
    projects: {
      kicker: "// projects",
      title: "What have I built?",
      sub: "A few products and websites I helped design, develop, or launch.",
      view: "View project",
      opensNew: "(opens in a new tab)",
      groupA: "Full Design & Development (including hosting and deployment)",
      groupB: "Backend development + hosting and deployment",
      items: {
        persianmenu: {
          title: "PersianMenu",
          desc: "A SaaS service for cafés, restaurants, and teahouses. Pick an affordable plan, build an online menu with a QR code, and take orders online. I handled the design, development, and hosting from start to finish.",
          tags: "HTML · CSS · JavaScript · PHP",
        },
        jambrs: {
          title: "Jambrs",
          desc: "The Jambrs company website: meet the team, explore our services, and see projects delivered together by the people behind them.",
          tags: "HTML · CSS · JavaScript · PHP",
        },
        mzclinic: {
          title: "MZ Clinic",
          desc: "A website for an auto repair clinic in Isfahan, with a quick overview of services, pricing, and ways to get in touch.",
          tags: "PHP",
          status: "Site no longer available",
        },
        sepahantak: {
          title: "Sepahan Tak",
          desc: "An online shop for Isfahan rock candy and saffron products, showcasing the products and making it easy to place an order.",
          tags: "HTML · CSS · JavaScript · PHP",
        },
        elham: {
          title: "Elham Davari Hair",
          desc: "A website for a specialist hair salon in Isfahan, featuring its services, portfolio, and an easy way for clients to get in touch.",
          tags: "PHP",
        },
        sarayoga: {
          title: "Sara Yoga",
          desc: "An introductory and services website for Sara Yoga, showcasing classes and offerings — fully designed and built with HTML, CSS, and JavaScript: light and fast.",
          tags: "HTML · CSS · JavaScript",
        },
      },
    },
    teaching: {
      kicker: "// teaching",
      title: "Teaching and learning together",
      sub: "Alongside software development, I teach classes and help students make progress through practice and real projects.",
      cards: {
        t1: {
          title: "English",
          meta: "1.5+ years teaching",
          desc: "I teach English to teens and young adults, from the basics through to conversational skills.",
        },
        t2: {
          title: "Backend with PHP & MySQL",
          meta: "1+ year teaching",
          desc: "I teach backend development, from PHP fundamentals and database design to building APIs and shipping a real project.",
        },
        t3: {
          title: "Frontend with HTML, CSS & JavaScript",
          meta: "1+ year teaching",
          desc: "I teach frontend fundamentals, turning each topic into a hands-on exercise and a working interface.",
        },
      },
      note: "At Jambrs, I also mentor teammates as they learn frontend and backend development, supporting them step by step along the way.",
    },
    contact: {
      kicker: "// contact",
      title: "Let’s talk",
      sub: "For a collaboration, a question, or a bit of tech talk, reach out through any of these channels. I’d love to hear from you.",
      email: "Email",
      emailSub: "reza1110ta@gmail.com",
      telegram: "Telegram",
      telegramSub: "@eareza11",
      instagram: "Instagram",
      instagramSub: "@eareza11",
      jambrs: "Jambrs website",
      jambrsSub: "jambrs.ir",
      github: "GitHub",
      cta: "Have an idea for building or improving a product? Drop me a message and let’s chat about it.",
    },
    footer: {
      creditBefore: "Made with",
      creditAfter: "by Reza Tavakoli",
      topAria: "Back to top",
    },
  },
  de: {
    pageTitle: "Reza Tavakoli | Portfolio",
    skip: "Zum Hauptinhalt springen",
    nav: {
      aria: "Hauptnavigation",
      about: "Über mich",
      skills: "Skills",
      experience: "Werdegang",
      projects: "Projekte",
      teaching: "Unterricht",
      contact: "Kontakt",
      themeAria: "Zwischen hellem und dunklem Design wechseln",
      menuAria: "Menü öffnen oder schließen",
      language: "Sprache wählen",
    },
    hero: {
      kicker: "// full-stack · it-sicherheit · mentoring",
      name: "Reza Tavakoli",
      role: "Full-Stack-Entwickler mit einem Faible für IT-Sicherheit und Mentor für Entwicklerteams",
      intro:
        "Ich bin 19, studiere Computertechnik an der Payame-Noor-Universität in Isfahan (und bin nicht gerade der fleißigste Student!) und habe Jambrs gegründet. Die meiste Zeit tüftle ich an Produkten, löse Probleme und helfe Teams, sich weiterzuentwickeln.",
      ctaProjects: "Schau, was ich gebaut habe",
      ctaContact: "Lass uns reden",
      imgAlt: "Porträt von Reza Tavakoli",
      badge1: "PHP",
      badge2: "IT-Sicherheit",
      badge3: "Mentor",
      termAria: "Kurze Vorstellung im Terminal",
      termTitle: "reza@jambrs — zsh",
      t1: "$ whoami",
      t2: "reza — Full-Stack-Dev & Mentor",
      t3: "$ cat stack.txt",
      t4: "php · laravel · js · security",
      t5: "$ status",
      t6: "offen für neue Ideen_",
    },
    counters: {
      aria: "Auf einen Blick",
      projects: "erfolgreiche Projekte",
      years: "Jahre Programmierpraxis",
      team: "Leute im Team",
      teaching: "Unterrichtsfächer",
    },
    about: {
      kicker: "// über mich",
      title: "Wer steckt hinter dem Code?",
      p1: "Ich bin Reza, studiere Computertechnik und mache gern aus Ideen etwas, das man tatsächlich benutzen kann. Am meisten habe ich bei echten Projekten gelernt, und auch heute nehme ich aus jedem Projekt etwas Neues mit.",
      p2: "Bei Jambrs (Rayan Tadbir Naghsh Jahan), das ich gegründet habe und heute leite, sind wir über 15 Leute. Wir begleiten unsere Produkte von der ersten Idee bis zum Start und kümmern uns danach weiter um den Support.",
      p3: "Mir sind sauberer Code, klare Absprachen und ein Team wichtig, das gemeinsam besser wird. Eine neue technische Herausforderung? Da sage ich meistens einfach „Los geht’s!“",
      jambrsLink: "Zur Website von Jambrs",
      factsTitle: "spec.json",
      facts: [
        "alter ....... 19",
        "stadt ....... Isfahan",
        "rolle ....... Gründer @ Jambrs",
        "fokus ....... Full-Stack / IT-Sicherheit",
      ],
    },
    skills: {
      kicker: "// skills",
      title: "Womit arbeite ich so?",
      sub: "Das sind die Tools und Themen, mit denen ich in meinen Projekten zu tun habe. Die Prozentwerte sind meine grobe Einschätzung, wo ich gerade stehe.",
      listAria: "Skills in dieser Kategorie",
      catsAria: "Skill-Kategorien",
      cats: {
        frontend: "Frontend",
        backend: "Backend",
        infra: "Sicherheit & Infrastruktur",
        soft: "Teamleitung & Soft Skills",
      },
      max: "MAX",
      items: {
        html: { name: "HTML5", desc: "" },
        css: { name: "CSS3", desc: "" },
        js: { name: "JavaScript", desc: "" },
        bootstrap: { name: "Bootstrap", desc: "" },
        tailwind: { name: "Tailwind CSS", desc: "" },
        react: { name: "React.js", desc: "" },
        pwa: { name: "PWA", desc: "" },
        twa: { name: "TWA", desc: "" },
        php: { name: "PHP", desc: "" },
        laravel: { name: "Laravel", desc: "" },
        sql: { name: "SQL / MySQL", desc: "" },
        cyber: {
          name: "IT-Sicherheit & Pentests",
          desc: "Ich finde Schwachstellen, mache Pentests und sichere Web-Apps ab.",
        },
        hosting: {
          name: "Hosting & Deployment",
          desc: "Vom Einrichten des Servers bis zum laufenden Betrieb mit Deployment, Domains, SSL und Monitoring.",
        },
        mentorBe: { name: "Backend-Mentoring", desc: "" },
        mentorFe: { name: "Frontend-Mentoring", desc: "" },
        lead: { name: "Technische Leitung", desc: "" },
        seo: { name: "SEO & Content", desc: "" },
        uiux: { name: "UI- & UX-Design", desc: "" },
        english: { name: "Englisch", desc: "" },
      },
    },
    experience: {
      kicker: "// bisher",
      title: "Mein Weg, Zeile für Zeile",
      sub: "Ein paar Stationen auf meinem Weg von den ersten Zeilen Code bis zur Produktentwicklung und Teamleitung.",
      items: {
        e1: {
          date: "Vor September 2024",
          title: "Wie alles anfing",
          org: "Im Selbststudium",
          bullets: [
            "Mich intensiv ins Programmieren eingearbeitet",
            "Jeden Tag geübt und an eigenen Projekten ausprobiert, was ich gelernt habe",
            "Projekte auseinandergenommen und neu aufgebaut, bis es Klick gemacht hat",
          ],
        },
        e2: {
          date: "September 2024 bis September 2025",
          title: "Backend-Entwickler",
          org: "RezaliTech",
          bullets: [
            "Das Backend für echte Projekte entwickelt",
            "Bei einigen Projekten die technische Leitung übernommen",
            "Teammitglieder als Backend-Mentor begleitet",
          ],
        },
        e3: {
          date: "Seit Juli 2026",
          title: "Gründer und Geschäftsführer",
          org: "Jambrs — Rayan Tadbir Naghsh Jahan",
          link: "https://jambrs.ir",
          linkLabel: "jambrs.ir",
          bullets: [
            "Frontend und Backend für unsere Projekte entwickelt",
            "Technische Leitung für ein Team aus über 15 Leuten",
            "Teammitglieder im Frontend und Backend betreut",
          ],
        },
      },
    },
    projects: {
      kicker: "// projekte",
      title: "Was habe ich gebaut?",
      sub: "Ein paar Produkte und Websites, die ich mitgestaltet, entwickelt oder an den Start gebracht habe.",
      view: "Projekt ansehen",
      opensNew: "(öffnet sich in einem neuen Tab)",
      groupA: "Design und Entwicklung von A bis Z (mit Hosting und Deployment)",
      groupB: "Backend-Entwicklung, Hosting und Deployment",
      items: {
        persianmenu: {
          title: "PersianMenu",
          desc: "Ein SaaS-Angebot für Cafés, Restaurants und Teehäuser. Mit einem günstigen Tarif erstellst du eine digitale Speisekarte mit QR-Code und nimmst Bestellungen online an. Design, Code und Hosting habe ich von Anfang bis Ende selbst übernommen.",
          tags: "HTML · CSS · JavaScript · PHP",
        },
        jambrs: {
          title: "Jambrs",
          desc: "Auf unserer Firmenwebsite lernst du das Team kennen und siehst, was wir anbieten und welche Projekte wir gemeinsam umgesetzt haben.",
          tags: "HTML · CSS · JavaScript · PHP",
        },
        mzclinic: {
          title: "MZ Clinic",
          desc: "Eine schlanke, schnelle Website für eine Kfz-Werkstatt in Isfahan mit Leistungen, Preisen und Kontaktinfos.",
          tags: "PHP",
          status: "Website nicht mehr erreichbar",
        },
        sepahantak: {
          title: "Sepahan Tak",
          desc: "Ein Onlineshop für Kandiszucker und Safranprodukte aus Isfahan. Du kannst dir das Sortiment ansehen und direkt bestellen.",
          tags: "HTML · CSS · JavaScript · PHP",
        },
        elham: {
          title: "Elham Davari Hair",
          desc: "Auf der Website des Haarsalons in Isfahan findest du Infos zu den Leistungen und Beispiele für die Arbeit im Salon. Kontakt aufnehmen geht direkt über die Seite.",
          tags: "PHP",
        },
        sarayoga: {
          title: "Sara Yoga",
          desc: "Eine schlanke, schnelle Website für Sara Yoga mit Infos zu Kursen und Angeboten. Das Design stammt von mir, gebaut habe ich die Seite mit HTML, CSS und JavaScript.",
          tags: "HTML · CSS · JavaScript",
        },
      },
    },
    teaching: {
      kicker: "// unterricht",
      title: "Unterrichten und gemeinsam lernen",
      sub: "Neben der Softwareentwicklung gebe ich Kurse. Mit Übungen und echten Projekten kommen meine Schüler Schritt für Schritt weiter.",
      cards: {
        t1: {
          title: "Englisch",
          meta: "Über 1,5 Jahre Unterricht",
          desc: "Ich gebe Jugendlichen und jungen Erwachsenen Englischunterricht, von den ersten Grundlagen bis zum freien Sprechen.",
        },
        t2: {
          title: "Backend mit PHP und MySQL",
          meta: "Über ein Jahr Unterricht",
          desc: "In meinen Backend-Kursen lernst du PHP und den Aufbau einer Datenbank. Danach baust du eine API und setzt ein eigenes Projekt um.",
        },
        t3: {
          title: "Frontend mit HTML, CSS und JavaScript",
          meta: "Über ein Jahr Unterricht",
          desc: "Ich vermittle die Grundlagen fürs Frontend. Zu jedem Thema gibt’s eine praktische Übung, bei der eine funktionierende Oberfläche entsteht.",
        },
      },
      note: "Bei Jambrs helfe ich dem Team als Mentor dabei, sich Schritt für Schritt in Frontend und Backend einzuarbeiten.",
    },
    contact: {
      kicker: "// kontakt",
      title: "Lass uns reden",
      sub: "Du willst zusammenarbeiten, hast eine Frage oder möchtest einfach über Technik quatschen? Schreib mir, ich freu mich!",
      email: "E-Mail",
      emailSub: "reza1110ta@gmail.com",
      telegram: "Telegram",
      telegramSub: "@eareza11",
      instagram: "Instagram",
      instagramSub: "@eareza11",
      jambrs: "Website von Jambrs",
      jambrsSub: "jambrs.ir",
      github: "GitHub",
      cta: "Hast du eine Idee für ein neues Produkt oder dafür, wie man eins besser machen könnte? Schreib mir, dann reden wir drüber.",
    },
    footer: {
      creditBefore: "Gebaut mit",
      creditAfter: "von Reza Tavakoli",
      topAria: "Nach oben springen",
    },
  },
};

let currentLang = "fa";
const langPicker = document.getElementById("langPicker");
const langBtn = document.getElementById("langBtn");
const langCode = document.getElementById("langCode");
const langOptions = document.getElementById("langOptions");
const langChoices = langOptions.querySelectorAll("button");

function t(key) {
  const val = key
    .split(".")
    .reduce((o, k) => (o ? o[k] : undefined), translations[currentLang]);
  return val === undefined ? key : val;
}

function normalizeDigits() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest("script, style")) continue;
    node.nodeValue = node.nodeValue.replace(/[۰-۹٠-٩]/g, (digit) =>
      String("۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩".indexOf(digit) % 10),
    );
  }
}

function setLanguage(lang) {
  currentLang = Object.hasOwn(translations, lang) ? lang : "fa";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "fa" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = t(el.getAttribute("data-i18n"));
    if (typeof val === "string") el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    el.getAttribute("data-i18n-attr")
      .split(",")
      .forEach((pair) => {
        const idx = pair.indexOf(":");
        if (idx < 0) return;
        const attr = pair.slice(0, idx).trim();
        const val = t(pair.slice(idx + 1).trim());
        if (attr && typeof val === "string") el.setAttribute(attr, val);
      });
  });

  renderSkills();
  document.title = t("pageTitle");
  langChoices.forEach((choice) => {
    if (choice.lang === currentLang) {
      choice.setAttribute("aria-current", "true");
      langCode.textContent = choice.dataset.code;
      langBtn.setAttribute(
        "aria-label",
        t("nav.language") + " (" + choice.textContent.trim() + ")",
      );
    } else {
      choice.removeAttribute("aria-current");
    }
  });
  normalizeDigits();
  refreshIcons();
}

function initLanguage() {
  let savedLang = "fa";
  try {
    savedLang = localStorage.getItem("rt-lang") || "fa";
  } catch (e) {
  }
  setLanguage(savedLang);

  const setOpen = (open) => {
    langOptions.hidden = !open;
    langBtn.setAttribute("aria-expanded", String(open));
  };

  langBtn.addEventListener("click", () => {
    const open = langOptions.hidden;
    if (open) closeMenu();
    setOpen(open);
  });
  langChoices.forEach((choice) => {
    choice.addEventListener("click", () => {
      if (choice.lang !== currentLang) {
        setLanguage(choice.lang);
        initSkillRings();
      }
      try {
        localStorage.setItem("rt-lang", currentLang);
      } catch (e) {
      }
      setOpen(false);
      langBtn.focus({ preventScroll: true });
    });
  });
  langPicker.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !langOptions.hidden) {
      event.preventDefault();
      setOpen(false);
      langBtn.focus({ preventScroll: true });
    }
  });
  langPicker.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !langPicker.contains(event.relatedTarget)) {
      setOpen(false);
    }
  });
  document.addEventListener("click", (event) => {
    if (!langOptions.hidden && !langPicker.contains(event.target)) {
      setOpen(false);
    }
  });
}

const SKILL_CATS = ["frontend", "backend", "infra", "soft"];

const SKILLS = [
  {
    cat: "frontend",
    id: "html",
    level: 100,
    icon: "devicon",
    cls: "devicon-html5-plain",
  },
  {
    cat: "frontend",
    id: "css",
    level: 100,
    icon: "devicon",
    cls: "devicon-css3-plain",
  },
  {
    cat: "frontend",
    id: "js",
    level: 100,
    icon: "devicon",
    cls: "devicon-javascript-plain",
  },
  {
    cat: "frontend",
    id: "bootstrap",
    level: 100,
    icon: "devicon",
    cls: "devicon-bootstrap-plain",
  },
  {
    cat: "frontend",
    id: "tailwind",
    level: 100,
    icon: "devicon",
    cls: "devicon-tailwindcss-plain",
  },
  {
    cat: "frontend",
    id: "react",
    level: 10,
    icon: "devicon",
    cls: "devicon-react-original",
  },
  { cat: "frontend", id: "pwa", level: 100, icon: "lucide", cls: "smartphone" },
  { cat: "frontend", id: "twa", level: 100, icon: "lucide", cls: "app-window" },
  {
    cat: "backend",
    id: "php",
    level: 100,
    icon: "devicon",
    cls: "devicon-php-plain",
  },
  {
    cat: "backend",
    id: "laravel",
    level: 60,
    icon: "devicon",
    cls: "devicon-laravel-plain",
  },
  {
    cat: "backend",
    id: "sql",
    level: 100,
    icon: "devicon",
    cls: "devicon-mysql-plain",
  },
  { cat: "infra", id: "cyber", level: 90, icon: "lucide", cls: "shield-check" },
  { cat: "infra", id: "hosting", level: 100, icon: "lucide", cls: "server" },
  {
    cat: "soft",
    id: "mentorBe",
    level: 100,
    icon: "lucide",
    cls: "graduation-cap",
  },
  { cat: "soft", id: "mentorFe", level: 100, icon: "lucide", cls: "book-open" },
  { cat: "soft", id: "lead", level: 90, icon: "lucide", cls: "users" },
  { cat: "soft", id: "seo", level: 70, icon: "lucide", cls: "search" },
  { cat: "soft", id: "uiux", level: 50, icon: "lucide", cls: "palette" },
  { cat: "soft", id: "english", level: 90, icon: "lucide", cls: "languages" },
];

const RING_R = 52;
const RING_C = 2 * Math.PI * RING_R; 
let skillObserver = null;

function skillIconHtml(sk) {
  return sk.icon === "devicon"
    ? `<i class="${sk.cls}" aria-hidden="true"></i>`
    : `<i data-lucide="${sk.cls}" aria-hidden="true"></i>`;
}

function renderSkills() {
  SKILL_CATS.forEach((cat) => {
    const panel = document.getElementById("panel-" + cat);
    if (!panel) return;

    panel.innerHTML = SKILLS.filter((sk) => sk.cat === cat)
      .map((sk) => {
        const meta = t("skills.items." + sk.id) || {};
        const isMax = sk.level >= 100;
        const desc = meta.desc ? `<p class="skill-desc">${meta.desc}</p>` : "";
        const maxFlag = isMax
          ? `<span class="max-flag mono">${t("skills.max")}</span>`
          : "";
        return `
        <article class="skill${isMax ? " is-max" : ""}" data-level="${sk.level}"
                 aria-label="${(meta && meta.name) || sk.id} — ${sk.level}%">
          <span class="skill-badge mono" aria-hidden="true"><span class="sb-num">0</span>${isMax ? "+" : ""}</span>
          <div class="skill-visual">
            <svg class="skill-ring" viewBox="0 0 120 120" aria-hidden="true">
              <circle class="ring-track" cx="60" cy="60" r="${RING_R}"></circle>
              <circle class="ring-progress" cx="60" cy="60" r="${RING_R}"
                      stroke-dasharray="${RING_C.toFixed(1)}"
                      stroke-dashoffset="${RING_C.toFixed(1)}"></circle>
            </svg>
            <div class="skill-logo">${skillIconHtml(sk)}</div>
          </div>
          <h4 class="skill-name">${(meta && meta.name) || sk.id}</h4>
          ${desc}
          ${maxFlag}
        </article>`;
      })
      .join("");
  });
}

const prefersReduced = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const rootEl = document.documentElement;
const themeBtn = document.getElementById("themeBtn");
let themeTimer = 0;

function applyTheme(theme, save) {
  rootEl.classList.add("theme-anim");
  rootEl.setAttribute("data-theme", theme);
  if (save) {
    try {
      localStorage.setItem("rt-theme", theme);
    } catch (e) {
    }
  }
  window.clearTimeout(themeTimer);
  themeTimer = window.setTimeout(
    () => rootEl.classList.remove("theme-anim"),
    450,
  );
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem("rt-theme");
  } catch (e) {
  }
  const theme = saved === "dark" ? "dark" : "light";
  rootEl.setAttribute("data-theme", theme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(
        rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark",
        true,
      );
    });
  }
}

const navEl = document.querySelector(".nav");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  navLinks.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

function initNav() {
  const onScroll = () =>
    navEl.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  });

  navLinks
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", closeMenu));

  const links = [...navLinks.querySelectorAll("a")];
  const secIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) =>
          l.classList.toggle(
            "active",
            l.getAttribute("href") === "#" + en.target.id,
          ),
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );

  ["about", "skills", "experience", "projects", "teaching", "contact"].forEach(
    (id) => {
      const sec = document.getElementById(id);
      if (sec) secIo.observe(sec);
    },
  );
}

function initReveal() {
  const els = [...document.querySelectorAll("[data-reveal]")];

  els.forEach((el) => {
    const sibs = [...el.parentElement.children].filter((c) =>
      c.hasAttribute("data-reveal"),
    );
    const idx = Math.max(sibs.indexOf(el), 0);
    el.style.transitionDelay = Math.min(idx, 6) * 70 + "ms";
  });

  if (prefersReduced) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );

  els.forEach((el) => io.observe(el));
}

function initCounters() {
  const run = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || "";
    if (prefersReduced) {
      el.textContent = target + suffix;
      return;
    }

    const dur = 1500;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          run(en.target);
          obs.unobserve(en.target);
        }
      });
    },
    { threshold: 0.6 },
  );

  document.querySelectorAll(".counter-num").forEach((el) => io.observe(el));
}

function animateSkill(tile) {
  if (tile.dataset.animated === "1") return;
  tile.dataset.animated = "1";

  const level = parseInt(tile.dataset.level, 10) || 0;
  const circle = tile.querySelector(".ring-progress");
  const numEl = tile.querySelector(".sb-num");

  if (circle) {
    circle.style.strokeDashoffset = String(RING_C * (1 - level / 100));
  }

  if (numEl) {
    if (prefersReduced) {
      numEl.textContent = String(level);
    } else {
      const dur = 1500;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        numEl.textContent = String(Math.round(level * eased));
        if (p < 1) requestAnimationFrame(step);
        else numEl.textContent = String(level);
      };
      requestAnimationFrame(step);
    }
  }

  tile.classList.add("in");
  window.setTimeout(() => {
    tile.style.transitionDelay = "";
  }, 950);
}

function initSkillRings() {
  skillObserver?.disconnect();
  skillObserver = null;

  const tiles = [...document.querySelectorAll(".skill")];

  if (prefersReduced) {
    tiles.forEach(animateSkill);
    return;
  }

  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          animateSkill(en.target);
          obs.unobserve(en.target);
        }
      });
    },
    { threshold: 0.3 },
  );
  skillObserver = io;

  tiles.forEach((tile, i) => {
    tile.style.transitionDelay = Math.min(i, 7) * 60 + "ms";
    io.observe(tile);
  });
}

function initTabs() {
  const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
  if (!tabs.length) return;

  const select = (tab) => {
    tabs.forEach((tb) => {
      const on = tb === tab;
      tb.setAttribute("aria-selected", String(on));
      tb.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(tb.getAttribute("aria-controls"));
      if (panel) panel.hidden = !on;
    });
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (e) => {
      const step = rootEl.dir === "rtl" ? -1 : 1;
      let next = null;
      if (e.key === "ArrowLeft")
        next = tabs[(i - step + tabs.length) % tabs.length];
      if (e.key === "ArrowRight")
        next = tabs[(i + step + tabs.length) % tabs.length];
      if (e.key === "Home") next = tabs[0];
      if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        select(next);
        next.focus();
      }
    });
  });
}

function initEffects() {
  const canHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;
  if (!canHover || prefersReduced) return;

  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".spot, .skill");
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    card.style.setProperty("--mx", x.toFixed(2) + "%");
    card.style.setProperty("--my", y.toFixed(2) + "%");
  });

  document.querySelectorAll("[data-magnetic]").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.22;
      const y = (e.clientY - r.top - r.height / 2) * 0.3;
      btn.style.transform =
        "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });

  const photo = document.getElementById("photoWrap");
  if (photo) {
    let ticking = false;
    const update = () => {
      const y = Math.min(window.scrollY, 700);
      photo.style.transform =
        "translate3d(0," + (y * 0.06).toFixed(1) + "px,0)";
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true },
    );
  }
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

function init() {
  initTheme();
  initLanguage();
  initNav();
  initReveal();
  initCounters();
  initTabs();
  initSkillRings();
  initEffects();
  refreshIcons();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
