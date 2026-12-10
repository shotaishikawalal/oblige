/* ═══════════════════════════════════════════════════════
   oblige! — i18n translations
   Languages: ja (Japanese), en (English), zh (Simplified Chinese)
   ═══════════════════════════════════════════════════════ */

export const translations = {
  /* ───────────────────── JAPANESE ───────────────────── */
  ja: {
    // Navigation
    nav: {
      business: "Business",
      about: "About",
      column: "Column",
      company: "Company",
      contact: "Contact",
      cta: "無料で相談する",
    },

    // Hero (TopPage)
    hero: {
      title: "NIGHT TIME PRODUCTION",
      sub: "SPACE DESIGN & BRANDING",
      headlineLine1: "夜の店を、",
      headlineLine2: "企画から設計する。",
      headlineAccent: "。",
      precisionEn: "Precision",
      precisionTail: "creates value.",
      description: "銀座・北新地を中心に、クラブ・ラウンジ・バーの内装設計とブランディングを手がけています。\n立地や客層の整理から、空間設計、開業後の集客まで一貫してご相談いただけます。",
      cards: [
        { label: "物件取得", desc: "立地・条件・法規を\n事業目線で整理" },
        { label: "空間設計", desc: "内装・照明・動線を\nブランドから設計" },
        { label: "開業準備", desc: "施工会社の紹介や現場監理、\n開業準備までサポート" },
        { label: "集客運用", desc: "SNS・広告・AI活用で\n開業後の集客を支援" },
      ],
      ctaPrimary: "VIEW BUSINESS",
      ctaSecondary: "GET IN TOUCH",
      bubble: "まず、場所と\n客層から。",
      bubbleAccent: "場所",
      missNote: "ここかな?",
      hitNote: "ここです。",
      proofEyebrow: "Our Approach",
      proofTitle: "図面の前に、店の軸を決める。",
      stats: [
        { num: "調べる", suffix: "", label: "Research", subLabel: "立地と条件を見極める" },
        { num: "決める", suffix: "", label: "Define", subLabel: "誰に届く店かを絞る" },
        { num: "形にする", suffix: "", label: "Design", subLabel: "設計から開業後まで向き合う" },
      ],
      tagline: "5 BUSINESSES. ONE WINDOW.",
      taglineSub: "銀座・北新地のクラブ、ラウンジ、バーを中心に。\n立地や客層の整理から、内装設計、ブランドづくりまで手がけています。",
      statement: "物件探しから内装設計、店名やロゴづくり、開業後の集客まで。\n夜の店づくりに関わる相談を、ひとつの窓口でお受けします。",
      pills: ["考え方", "事業内容", "無料で相談する"],
      vertical: "OBLIGE INC.",
      // ファーストビューの二択（2026-12-10 心理学コンサル：押すとフォームの1問目が選ばれた状態で開く）
      askLead: "いま、どちらですか？",
      askOpts: ["これから店を開く", "いまの店を直したい"],
      gunze: {
        orbitTile: "OBLIGE · INTERIOR DESIGN · BRANDING · GINZA & KITASHINCHI · ",
        hiddenMessage: "よく見つけましたね",
        headlinePre: "夜の店を",
        headlineAccent: "企画から設計する",
        headlinePost: "。",
        dartNote: "ここです。",
      },
      awayTitle: "",
      scrollWords: ["立地を見る", "客層を読む", "動線を引く", "光を組む", "店をつくる"],
    },

    // Philosophy
    philosophy: {
      sectionEn: "Philosophy",
      sectionJa: "哲学",
      target: {
        label: "的を射る",
        sub: "Precision",
        benefit: "「場所を間違えた」を出店前に防ぐ。",
        desc: "図面を描く前に、\n立地と客層を整理する",
        detail: "立地や客層、法規、採算まで整理してから、\n店づくりの方向を決めます。",
      },
      surprise: {
        label: "狙いを変える",
        sub: "Reframe",
        benefit: "「どこかで見た店」にしない。",
        desc: "決まりきった型を外し、\n選ばれる理由をつくる",
        detail: "内装やブランド、集客をまとめて考え、\n近隣の店に埋もれない個性を形にします。",
      },
      loop: {
        label: "義務を果たす",
        sub: "Commitment",
        benefit: "開業して終わりにしない。",
        desc: "引渡しのあとも、\n店の変化に向き合い続ける",
        detail: "obligeは「義務を負う」という意味。\n開店後の調整や運営の相談まで応えます。",
      },
      tagline: "企画から空間まで、筋の通った店づくりを。",
      taglineSub: "obligeとは「義務を負う」「人の喜ぶことをする」という意味。\n夜の店づくりを企画から空間設計まで手がける会社です。",
    },

    // Business section
    works: {
      sectionEn: "Works",
      sectionJa: "設計実績",
      more: "内装デザインの実績を見る",
      likeBtn: "この店のような空間を相談する",
      lead: "クラブ・ラウンジ・バーの空間設計事例です。",
    },

    // 契約前の相談をすすめる帯（2026-12-10 心理学コンサル：先送りを止める。事実でないことは書かない）
    lossBand: {
      eyebrow: "Before You Sign",
      heading: "物件を契約してからでは、\n直せないことがあります。",
      body: "立地、客層、法規、採算。契約のあとで合わないと分かると、戻すのに費用も時間もかかります。\n物件を決める前の段階から、ご相談いただけます。ご相談・お見積りは無料です。",
      btn: "契約の前に相談する",
    },

    business: {
      sectionEn: "Business",
      sectionJa: "事業内容",
      quietNote: "個別にご相談ください",
    },

    // Division names & taglines & content
    divisions: {
      "real-estate": {
        nameJa: "不動産事業",
        tagline: "立地・法規・採算を踏まえた物件探し。",
        description: "夜の店に合う物件は、図面だけではわからない。立地や人通り、契約条件、風営法などの法規、収支の見込みまで確認し、出店に適した物件を探します。",
        strengths: [
          { title: "夜の店目線での物件確認", desc: "立地や周辺環境、契約条件が夜の営業に合うかを、契約前に確認します。" },
          { title: "改装前提での物件提案", desc: "そのままでは使いづらい物件も、内装の工夫で活かせる形をご提案します。" },
          { title: "民泊物件の企画・運用相談", desc: "旅行者の需要を見据えた民泊物件の企画や運用立ち上げにも対応しています。" },
          { title: "物件探しから設計まで一貫相談", desc: "物件選びの段階から内装設計や開業準備まで、同じ窓口で進められます。" },
        ],
        process: [
          { step: "01", title: "ヒアリング", desc: "業態や希望エリア、ご予算を伺い、物件探しの条件を整理します。" },
          { step: "02", title: "物件リサーチ", desc: "業界内のネットワークも活かし、条件に合う候補物件を探します。" },
          { step: "03", title: "内見・法規確認", desc: "現地に同行し、設備状況や営業許可・法規上の注意点を確認します。" },
          { step: "04", title: "契約サポート", desc: "契約条件の確認や交渉から締結までサポートします。" },
          { step: "05", title: "内装設計・開業準備へ", desc: "契約後はそのまま内装設計や開業準備へスムーズにつなげます。" },
        ],
        faq: [
          { q: "対応エリアはどこですか？", a: "銀座・北新地を中心に、全国の物件探しに対応しています。" },
          { q: "民泊の運用サポートもしていますか？", a: "はい。物件の企画・改装から立ち上げ後の運用サポートまでご相談いただけます。" },
          { q: "居抜き物件の紹介もありますか？", a: "はい。クラブ・ラウンジ・バーなどの居抜き物件もご紹介しています。" },
        ],
      },
      "interior-design": {
        nameJa: "インテリア設計事業",
        tagline: "照明・素材・動線まで、夜の営業に合わせて設計します。",
        description: "誰に来てほしい店かを先に決め、空間に落とし込む。銀座・北新地を中心に、クラブ・ラウンジ・バーの照明、素材、席の配置、動線まで一貫して設計します。",
        strengths: [
          { title: "夜の営業に合わせた空間設計", desc: "照明の明るさ、音の響き、スタッフと客の動線を、実際の営業シーンを想定して決めます。" },
          { title: "コンセプトから素材と光を選ぶ", desc: "誰に来てほしい店かを先に整理し、それに合う素材や照明、家具を選びます。" },
          { title: "設計者が現場まで確認する", desc: "施工会社への図面説明から工事中の現場確認まで、設計者自身が立ち会います。" },
          { title: "開店後の調整にも対応", desc: "営業を始めて気づいた使い勝手や照明の微調整など、引渡し後のご相談にも対応します。" },
        ],
        process: [
          { step: "01", title: "ヒアリング・現地調査", desc: "お店の方向性やご予算、スケジュールを伺い、物件の状態を現地で確認します。" },
          { step: "02", title: "コンセプト・基本設計", desc: "空間の方向性をまとめ、レイアウト図と3Dパースで完成イメージをご提案します。" },
          { step: "03", title: "実施設計・現場監理", desc: "工事用の詳細な図面を作成し、着工後は現場で仕上がりと納まりを確認します。" },
          { step: "04", title: "引渡し・アフターフォロー", desc: "完成・お引渡しのあとも、家具の追加や照明調整などのご相談を受け付けます。" },
        ],
        faq: [
          { q: "対応エリアはどこですか？", a: "銀座・北新地を中心に、全国のクラブ・ラウンジ・バーなどの空間設計に対応しています。" },
          { q: "施工の依頼はできますか？", a: "自社での施工は行っていませんが、夜の店の工事経験が豊富な施工会社をご紹介できます。工事中は設計者として現場監理に入ります。" },
          { q: "予算はどのくらいかかりますか？", a: "広さや席数、居抜き物件かスケルトンか、仕上げの仕様によって変わります。ご予算の目安を伺えれば、条件に合う進め方をご提案します。" },
          { q: "これまでの設計事例は見られますか？", a: "はい。このページのWorksで公開しているほか、お打ち合わせの際にも詳しくご紹介しています。" },
          { q: "相談したら、依頼しなければいけませんか？", a: "いいえ。ご相談とお見積りは無料です。お見積りの内容をご覧いただいてから、ご判断ください。" },
        ],
      },
      "food-beverage": {
        nameJa: "飲食事業",
        tagline: "キッチンカーで届けるグリーンスムージー。",
        description: "キッチンカーで、新鮮なグリーンスムージーを届ける。イベント出店や、店舗・ブランドとのコラボレーションメニューの開発にも対応しています。",
        strengths: [
          { title: "キッチンカーでの柔軟な出店", desc: "場所を選ばず動けるキッチンカーの強みを活かし、イベントや商業地に出店します。" },
          { title: "素材にこだわったグリーンスムージー", desc: "青果のプロと組み、飲みやすさと鮮度にこだわったメニューを展開します。" },
          { title: "イベント出店への対応", desc: "ナイトイベントや各種フェスなど、時間帯や雰囲気に合わせた出店に対応します。" },
          { title: "コラボメニューの開発", desc: "店舗やブランドのコンセプトに合わせたオリジナルドリンクを開発します。" },
        ],
        process: [
          { step: "01", title: "お問い合わせ", desc: "イベント出店やコラボレーションのご希望を伺います。" },
          { step: "02", title: "企画・調整", desc: "メニュー内容や出店場所、当日のスケジュールを詰めます。" },
          { step: "03", title: "出店・運営", desc: "仕込みから当日の販売・運営まで対応します。" },
        ],
        faq: [
          { q: "イベント出店の依頼はできますか？", a: "はい。規模やエリア、開催時間に合わせてご相談いただけます。" },
          { q: "コラボメニューの開発もできますか？", a: "はい。お店やブランドのテーマに合わせたオリジナルメニューの開発に対応しています。" },
        ],
      },
      marketing: {
        nameJa: "デジタル・AI事業",
        tagline: "SNS・Web広告にAIを取り入れた集客支援。",
        description: "夜の店の集客と運用を、人の手とAIで支える。SNS運用やWeb広告、サイト制作に加え、LINEの自動応答や口コミ返信の効率化など、日々の手間を減らす仕組みをつくります。",
        strengths: [
          { title: "夜の客層に合わせたSNS運用", desc: "夜の店を探す人が見る時間帯や媒体に合わせて、発信内容を組み立てます。" },
          { title: "Web広告の運用", desc: "GoogleやMetaなどの広告を使い、来てほしいエリア・客層に向けて届けます。" },
          { title: "ウェブサイト制作", desc: "店の雰囲気が正しく伝わり、予約や問い合わせにつながるサイトを制作します。" },
          { title: "AIを使った運用効率化", desc: "LINEのチャット対応や動画編集、画像制作、口コミ返信の補助など、現場の作業負担を減らします。" },
          { title: "数字をもとに改善を続ける", desc: "毎月のアクセス数や反応を振り返り、次の打ち手を一緒に見直します。" },
        ],
        process: [
          { step: "01", title: "ヒアリング・現状確認", desc: "現在の集客方法やSNSの運用状況、課題を整理します。" },
          { step: "02", title: "方針づくり", desc: "届けたい客層、使う媒体、追いかける指標を決めます。" },
          { step: "03", title: "制作・運用開始", desc: "必要なサイトや投稿素材を用意し、運用を始めます。" },
          { step: "04", title: "振り返り・改善", desc: "毎月の結果をもとに、発信内容や広告を調整し続けます。" },
        ],
        faq: [
          { q: "SNS運用だけの依頼もできますか？", a: "はい。SNS運用のみのご相談にも対応しています。" },
          { q: "どのSNSに対応していますか？", a: "Instagram、TikTok、X、LINE公式アカウントなどに対応しています。" },
          { q: "AIを使った集客や業務効率化の相談もできますか？", a: "はい。LINEでの自動応答や口コミ返信の補助、画像・動画制作の効率化など、店舗の運営に合う範囲でご提案します。" },
          { q: "最低契約期間はありますか？", a: "効果を見ながら改善するため、3ヶ月以上でのご相談をおすすめしています。" },
        ],
      },
      branding: {
        nameJa: "ブランディング戦略",
        tagline: "店名やロゴから空間の方向性まで、ひとつの軸でそろえます。",
        description: "誰に選ばれたい店かを決め、全体の軸をつくる。コンセプトづくりから店名・ロゴ・色の設計、空間や販促物への展開まで、店の印象がぶれないように整えます。",
        strengths: [
          { title: "周辺の店を踏まえたコンセプトづくり", desc: "街の客層や近隣の店を調べたうえで、埋もれない立ち位置とコンセプトを組み立てます。" },
          { title: "ロゴから空間・販促物まで統一", desc: "店名・ロゴ・色・書体のルールを決め、内装やWeb、名刺やメニューまで同じトーンでそろえます。" },
          { title: "必要な専門家をまとめて進行", desc: "設計、施工、集客、メニュー開発など、計画に必要なパートナーを集めて全体を進行します。" },
          { title: "開店後の見直しまで対応", desc: "営業を始めてからの反応や数字を見ながら、打ち出し方やツールの改善を続けます。" },
        ],
        process: [
          { step: "01", title: "ヒアリング・周辺調査", desc: "事業の目標や想いを伺い、出店エリアの客層や近隣の店を調べます。" },
          { step: "02", title: "コンセプトの決定", desc: "どの客層に向けて、どんな価値を届ける店にするかを明文化します。" },
          { step: "03", title: "デザイン・各ツールへの展開", desc: "ロゴや名刺、Web、空間デザインまで、決めたコンセプトに沿って形にします。" },
          { step: "04", title: "開業後のフォロー", desc: "開店後の集客状況や評判を踏まえ、必要な調整や次の施策をご提案します。" },
        ],
        faq: [
          { q: "ブランディングだけの依頼はできますか？", a: "はい。コンセプトづくりやロゴ制作など、ブランディングのみのご依頼も承っています。" },
          { q: "今あるお店のリブランディングもできますか？", a: "はい。現在の課題や客層を整理したうえで、コンセプトやデザインの見直しに対応しています。" },
          { q: "費用の目安はどのくらいですか？", a: "ロゴとコンセプトのみか、内装やWeb・印刷物まで含めるかによって変わります。ご予算に合わせて対応範囲をご提案しますので、まずはご相談ください。" },
          { q: "相談したら、依頼しなければいけませんか？", a: "いいえ。ご相談とお見積りは無料です。お見積りの内容をご覧いただいてから、ご判断ください。" },
        ],
      },
    },

    // Strength section
    strength: {
      sectionEn: "Strength",
      sectionJa: "選ばれる理由",
      seal: "相談・見積り\n無料",
      items: [
        {
          num: "01",
          title: "物件探しから開業後まで、ひとつの窓口で",
          desc: "物件選び、内装設計、店名やロゴづくり、集客まで、会社ごとに何度も同じ説明をする手間が省けます。インテリア設計とブランディングを軸に、必要な領域をまとめてご相談いただけます。",
        },
        {
          num: "02",
          title: "夜の店ならではの条件を押さえている",
          desc: "深夜営業に関わる風営法などの法規、照明を落とした空間のつくり方、夜の客層に合った集客方法。昼の飲食店とは勝手が違うポイントを、現場の経験と人脈を踏まえて設計に活かします。",
        },
        {
          num: "03",
          title: "見た目の前に、店のコンセプトを決める",
          desc: "まず「誰に来てほしい店か」「どんな過ごし方をしてほしいか」を言葉にします。その軸をもとに、照明や素材、席の配置、動線まで一貫して組み立てます。",
        },
      ],
    },

    // Company section
    company: {
      sectionEn: "Company",
      sectionJa: "会社概要",
      rows: [
        ["会社名", "株式会社オブライジ"],
        ["英文名", "Oblige Co., Ltd."],
        ["代表者", "香山 達也"],
        ["所在地", "〒542-0081 大阪市中央区南船場4-13-12 南船場OMビル6階"],
        ["事業内容", "インテリア設計 / ブランディング / 不動産 / デジタル・AI（SNS・WEB） / 飲食"],
        ["対応エリア", "銀座・北新地を中心に全国対応"],
      ],
    },

    // Contact CTA
    contact: {
      heading: "まずはご相談ください。",
      desc: "物件がまだ決まっていない段階でも大丈夫です。\n立地やコンセプトの整理から一緒に考えます。ご相談・お見積りは無料です。",
      email: "info@oblige-design.com",
      note: "一言からで構いません。2営業日以内にご連絡します。",
    },

    // About page
    about: {
      heroTitle: "夜の店を企画から設計する。",
      message: {
        sectionEn: "Message",
        sectionJa: "代表挨拶",
        paragraphs: [
          "クラブやラウンジ、バーといった夜の店は、一度開けてしまうと場所や間取りを簡単に変えられません。だからこそ私たちは、図面を引き始める前に、立地や客層、事業の成り立ちを整理するところから向き合います。",
          "obligeは、インテリア設計とブランディングを軸に、不動産、デジタル・AI、飲食の5つの領域で夜の店づくりに関わっています。見た目を整えるだけでなく、お店が長く続いていくための土台を一緒につくることが私たちの仕事です。",
          "社名の「oblige」には、義務を負う、人の喜ぶことをする、という意味があります。提案して終わりではなく、開店したあとも責任を持って相談に乗り続ける。その姿勢を忘れないために、この名前をつけました。",
          "銀座や北新地をはじめ、夜の街で培ってきた経験とつながりを活かして、物件選びから空間設計、開業後の集客までひとつの窓口でお受けしています。まだ構想段階でも構いませんので、ぜひ一度お話を聞かせてください。",
        ],
        ceoLabel: "CEO / Founder",
        ceoName: "香山 達也",
        ceoNameEn: "Tatsuya Kayama",
      },
      philosophy: {
        sectionEn: "Philosophy",
        tagline: "図面の前に、街と人を見る。",
        desc: "立地や人の流れ、客層、採算のバランスまで整理してから、\n空間とブランドを形にします。",
      },
      company: {
        sectionEn: "Company",
        sectionJa: "会社概要",
      },
    },

    // Column page
    column: {
      title: "コラム",
      allCategory: "すべて",
      emptyMessage: "このカテゴリーの記事はまだありません。",
      readTime: "読了目安",
      backToList: "← コラム一覧に戻る",
      backToColumn: "Back to Column",
      notFound: "記事が見つかりません",
      related: "Related Articles",
    },

    // Contact page
    contactPage: {
      eyebrow: "Contact",
      // 2段のフォーム（2026-12-10 心理学コンサル：1段目はタップだけ、2段目は連絡先。必須は名前とメール）
      step1: {
        count: "1 / 2",
        lead: "2つ選ぶだけで、ご相談の半分は終わりです。",
        q1: "いま、どの段階ですか？",
        q1opts: ["これから店を開く", "いまの店を直したい", "まだ考え中"],
        q2: "場所はどのあたりですか？",
        q2opts: ["北新地", "銀座", "そのほか・未定"],
        next: "次へ",
        note: "次で終わりです。あとは連絡先だけです。",
      },
      step2: {
        count: "2 / 2",
        lead: "あとは連絡先だけです。",
        back: "選び直す",
        optional: "任意",
        topics: "気になること（いくつでも）",
        topicOpts: ["内装・設計", "店名・ロゴ", "物件", "集客・SNS", "キッチンカー・飲食"],
        messageLabel: "ひとこと",
        puzzleLabel: "最後に、ピースをはめてください",
        puzzleNote: "ロボットでないことの確認です。つまみを右へ動かすだけです。",
      },
      summary: { stage: "段階", area: "場所", topics: "気になること", noMessage: "（ひとことの記入なし）" },
      likeNames: { "club-shuki": "クラブ朱妃", "collectons-bar": "コレクトンズ バー" },
      likeText: (name) => `${name}のような店を考えています。`,
      heading: "無料相談・お問い合わせ",
      desc: "決まっていることだけお知らせください。\n場所やご予算が未定の段階でも、お気軽にご相談いただけます。",
      labels: {
        company: "会社名・店名",
        name: "お名前",
        email: "メールアドレス",
        phone: "電話番号",
        category: "ご相談の種類",
        message: "ご相談内容",
        spam: "スパム防止",
        spamNote: "このフォームは、ロボットによる送信を防ぐため Cloudflare Turnstile を使っています。",
        required: "*",
      },
      placeholders: {
        company: "任意（これから開業される方は空欄で構いません）",
        name: "例）山田 太郎",
        email: "例）name@example.com",
        phone: "任意（お電話での連絡をご希望の方のみ）",
        selectCategory: "ご相談の種類を選んでください",
        message: "例）北新地で20席ほどのラウンジを開きたい。物件はまだ探していません。",
        answer: "答え",
      },
      categories: [
        "まだ決まっていない・まとめて相談したい",
        "内装・空間デザインについて",
        "店名・ロゴ・ブランディングについて",
        "物件探し・不動産について",
        "SNS・Web・AI集客について",
        "キッチンカー・飲食について",
        "その他",
      ],
      errors: {
        tooFast: "送信が早すぎます。少し時間をおいて、もう一度お試しください。",
        hasUrl: "URLを含むメッセージは送信できません。",
        wrongAnswer: "計算の答えが正しくありません。",
        puzzle: "パズルのピースを、くぼみにはめてください。",
        verifying: "確認中です。数秒待ってから、もう一度送信してください。",
        botCheck: "ロボットの確認が通りませんでした。ページを開き直して、もう一度お試しください。",
        sendFailed: "送信できませんでした。お手数ですが info@oblige-design.com へ直接メールでお送りください。",
      },
      puzzle: { hint: "つまみを右へ動かして、ピースをはめる", ok: "確認できました", aria: "パズルのピースを動かすつまみ" },
      send: "無料で相談する",
      sendNote: "相談・見積りは無料です。内容を確認のうえ、2営業日以内にご連絡します。",
      success: {
        heading: "ご相談を受け付けました。",
        body: "お問い合わせありがとうございます。\n内容を確認のうえ、2営業日以内にご連絡いたします。",
        prepLead: "お返事までに、分かる範囲で3つだけ。",
        prep: ["開きたい時期", "ご予算の上限", "物件の住所か図面（あれば）"],
        prepNote: "無くても大丈夫です。",
        toWorks: "実績を見て待つ",
        toInsta: "Instagramを見る",
      },
      directLabels: {
        email: "Email",
        instagram: "Instagram",
        address: "Address",
      },
      addressFull: "〒542-0081\n大阪市中央区南船場4-13-12\n南船場OMビル6階",
    },

    // Privacy policy
    privacy: {
      eyebrow: "Policy",
      heading: "Privacy Policy",
      subtitle: "個人情報保護方針",
      intro: "株式会社オブライジ(以下「当社」)は、お客様の個人情報の保護を重要な責務と認識し、以下のとおりプライバシーポリシーを定め、個人情報の適切な管理・保護に努めてまいります。",
      contactTitle: "お問い合わせ窓口",
      contactBody: "株式会社オブライジ\n〒542-0081 大阪市中央区南船場4-13-12 南船場OMビル6階\nEmail: info@oblige-design.com",
      policies: [
        {
          title: "個人情報の収集について",
          body: "当社は、お客様の個人情報を収集する場合、利用目的を明示し、適法かつ公正な手段によって収集いたします。収集する個人情報の範囲は、利用目的を達成するために必要な範囲に限定いたします。",
        },
        {
          title: "個人情報の利用目的",
          body: "当社は、お客様からお預かりした個人情報を、以下の目的で利用いたします。\n\n・お問い合わせへの回答およびご連絡\n・サービスの提供・改善・開発\n・各種ご案内やお知らせの送付\n・契約の履行および管理\n・その他、上記利用目的に付随する業務",
        },
        {
          title: "個人情報の第三者提供",
          body: "当社は、以下の場合を除き、お客様の個人情報を第三者に提供することはありません。\n\n・お客様の同意がある場合\n・法令に基づく場合\n・人の生命、身体または財産の保護のために必要がある場合\n・業務委託先に対して、利用目的の達成に必要な範囲で提供する場合",
        },
        {
          title: "個人情報の安全管理",
          body: "当社は、お客様の個人情報の漏洩、紛失、破壊、改ざんおよび不正なアクセスを防止するため、必要かつ適切なセキュリティ対策を実施し、個人情報の安全管理に努めます。",
        },
        {
          title: "個人情報の開示・訂正・削除",
          body: "お客様ご自身の個人情報について、開示・訂正・追加・削除・利用停止等のご要望がある場合は、所定の手続きに基づき、速やかに対応いたします。下記のお問い合わせ窓口までご連絡ください。",
        },
        {
          title: "Cookieの使用について",
          body: "当社のウェブサイトでは、お客様の利便性向上およびアクセス解析のためにCookieを使用しています。Cookieによって個人を特定できる情報は取得しておりません。ブラウザの設定によりCookieの受け取りを拒否することも可能ですが、一部サービスが正常に機能しない場合があります。",
        },
        {
          title: "ロボット対策（Cloudflare Turnstile）について",
          body: "当社のお問い合わせフォームでは、ロボットによる不正な送信を防ぐため、Cloudflare, Inc. が提供する「Cloudflare Turnstile」を使用しています。送信の確認のため、お使いの端末やブラウザの情報が Cloudflare に送られ、同社のプライバシーポリシーに従って取り扱われます。",
        },
        {
          title: "SSL暗号化通信について",
          body: "当社のウェブサイトでは、お客様の個人情報を保護するため、SSL(Secure Sockets Layer)暗号化通信を採用しています。入力された情報は暗号化されて送信されるため、第三者に情報が傍受される心配はありません。",
        },
        {
          title: "プライバシーポリシーの改定",
          body: "当社は、法令の変更や事業内容の変更等に伴い、本プライバシーポリシーを改定することがあります。改定した場合は、当ウェブサイトにて公表いたします。",
        },
      ],
    },

    // Partnership (food-beverage division)
    partnership: {
      eyebrow: "● New Partnership",
      comingBadge: "Coming Summer 2026",
      comingSub: "— リリース予定",
      category: "Partnership · Green Smoothie",
      scope: "F&B Partnership",
      titleEn: "TAIHO SEIKA",
      titleSubJa: "大宝青果 × oblige",
      location: "Osaka · Coming Summer 2026",
      tagline: "青果店の素材でつくる、グリーンスムージー。",
      description: "大阪の老舗青果店「大宝青果」の素材を使ったグリーンスムージーを、obligeのキッチンカーで展開予定です。青果店が目利きした新鮮な野菜や果物を使い、夜の街でも気軽に楽しめる一杯を目指しています。",
      dataLabels: {
        location: "Location",
        type: "Type",
        release: "Release",
        scope: "Scope",
      },
      dataValues: {
        location: "大阪 / Osaka",
        type: "Green Smoothie",
        release: "Summer 2026",
      },
      brandIdentity: "/ Brand Identity",
      logoNote: "Logo · 大宝青果",
    },

    // Division page
    division: {
      anchorNav: {
        overview: "Overview",
        strengths: "Strengths",
        flow: "Flow",
        faq: "FAQ",
      },
      sections: {
        overview: { en: "Overview", ja: "事業概要" },
        strengths: { en: "Strengths", ja: "私たちの強み" },
        flow: { en: "Flow", ja: "プロジェクトの流れ" },
        faq: { en: "FAQ", ja: "よくあるご質問" },
        related: { en: "Related", ja: "関連事業" },
      },
      cta: {
        heading: (nameJa) => `${nameJa}についてのご相談`,
        desc: "物件がまだ決まっていない段階でも大丈夫です。立地やコンセプトの整理から一緒に考えます。ご相談・お見積りは無料です。",
        contactBtn: "Contact",
        faqBtn: "予算の上限だけ伝えて、できることを聞く",
        allBusinessBtn: "All Business",
      },
    },

    // Footer
    footer: {
      tagline: "夜の店の空間設計・\nブランディング",
      copyright: `\u00A9 ${new Date().getFullYear()} Oblige Co., Ltd.`,
      address: "〒542-0081 大阪市中央区南船場4-13-12 南船場OMビル6階",
      addressShort: "大阪市中央区南船場4-13-12",
      contactLabel: "Contact",
      businessLabel: "Business",
    },
  },

  /* ───────────────────── ENGLISH ───────────────────── */
  en: {
    nav: {
      business: "Business",
      about: "About",
      column: "Column",
      company: "Company",
      contact: "Contact",
      cta: "Free consultation",
    },

    hero: {
      title: "NIGHT TIME PRODUCTION",
      sub: "SPACE DESIGN & BRANDING",
      headlineLine1: "Planning & Designing",
      headlineLine2: "Nightlife Spaces.",
      headlineAccent: ".",
      precisionEn: "Precision",
      precisionTail: "creates value.",
      description: "Centered on Ginza and Kitashinchi, we handle interior design and branding for clubs, lounges, and bars.\nFrom site and audience research to spatial design and post-opening promotion, you can consult us through a single window.",
      cards: [
        { label: "Property", desc: "Location, terms, and\nlegal fit reviewed" },
        { label: "Space Design", desc: "Interior, lighting, and\nflow from the brand" },
        { label: "Opening Prep", desc: "Contractor referrals,\nsite checks, and setup" },
        { label: "Growth Ops", desc: "Social, web ads, and AI\nsupport after launch" },
      ],
      ctaPrimary: "VIEW BUSINESS",
      ctaSecondary: "GET IN TOUCH",
      bubble: "Start with site\nand audience.",
      bubbleAccent: "site",
      missNote: "Here?",
      hitNote: "Right here.",
      proofEyebrow: "Our Approach",
      proofTitle: "Set the concept before drawing plans.",
      stats: [
        { num: "Research", suffix: "", label: "Site", subLabel: "Verify location and terms first" },
        { num: "Define", suffix: "", label: "Concept", subLabel: "Clarify who the venue is for" },
        { num: "Design", suffix: "", label: "Space", subLabel: "See it through past opening" },
      ],
      tagline: "5 BUSINESSES. ONE WINDOW.",
      taglineSub: "Clubs, lounges, and bars in Ginza and Kitashinchi.\nFrom site and audience planning to interior design and branding.",
      statement: "From property search and interior design to naming, logo design, and post-opening marketing.\nOne point of contact for building a nightlife venue.",
      pills: ["Approach", "Business", "Free consultation"],
      vertical: "OBLIGE INC.",
      askLead: "Which are you?",
      askOpts: ["Opening a new venue", "Renewing my venue"],
      gunze: {
        orbitTile: "OBLIGE · INTERIOR DESIGN · BRANDING · GINZA & KITASHINCHI · ",
        hiddenMessage: "You found it.",
        headlinePre: "Planning & Designing ",
        headlineAccent: "Nightlife Spaces",
        headlinePost: ".",
        dartNote: "Right here.",
      },
      awayTitle: "",
      scrollWords: ["Site", "Audience", "Flow", "Lighting", "Build the Space"],
    },

    philosophy: {
      sectionEn: "Philosophy",
      sectionJa: "Philosophy",
      target: {
        label: "Hit the Mark",
        sub: "Precision",
        benefit: "Avoid picking the wrong site before you open.",
        desc: "Review site and clientele\nbefore drawing plans",
        detail: "We check location, clientele, regulations, and budgets\nbefore setting the direction of the venue.",
      },
      surprise: {
        label: "Reframe the Angle",
        sub: "Reframe",
        benefit: "Never just another venue you've seen before.",
        desc: "Step outside the usual mold\nto give guests a reason to visit",
        detail: "We align interior, brand, and promotion together\nso your venue stands out in its neighborhood.",
      },
      loop: {
        label: "Follow Through",
        sub: "Commitment",
        benefit: "Opening day is not the finish line.",
        desc: "Stay responsive after handover\nas the venue evolves",
        detail: "'Oblige' means to take on responsibility.\nWe remain available for adjustments and advice after opening.",
      },
      tagline: "Consistent venue building, from concept to space.",
      taglineSub: "'Oblige' means to take on a duty and bring value to others.\nWe handle planning, branding, and interior design for nightlife venues.",
    },

    works: {
      sectionEn: "Works",
      sectionJa: "Selected Interiors",
      more: "View interior design works",
      likeBtn: "Ask about a space like this",
      lead: "Interior design projects for clubs, lounges, and bars.",
    },

    lossBand: {
      eyebrow: "Before You Sign",
      heading: "Some things can't be fixed\nafter the lease is signed.",
      body: "Location, clientele, regulations, numbers. Finding a mismatch after signing costs money and time to undo.\nYou can talk to us before you choose a property. Consultations and estimates are free.",
      btn: "Talk to us before you sign",
    },

    business: {
      sectionEn: "Business",
      sectionJa: "Our Business",
      quietNote: "By consultation",
    },

    divisions: {
      "real-estate": {
        nameJa: "Real Estate",
        tagline: "Property search grounded in site, regulations, and numbers.",
        description: "A floor plan alone cannot tell if a site fits a nightlife venue. We review location, foot traffic, lease terms, licensing regulations, and projected numbers to find suitable spaces.",
        strengths: [
          { title: "Nightlife-Focused Vetting", desc: "We check before signing whether the location, surroundings, and lease terms fit evening operations." },
          { title: "Renovation-Ready Proposals", desc: "Even difficult layouts can be evaluated with interior adjustments in mind." },
          { title: "Short-Term Rental Planning", desc: "We also advise on planning and setting up vacation-rental properties for inbound travelers." },
          { title: "Seamless Handoff to Design", desc: "From property selection through interior design and opening prep via one point of contact." },
        ],
        process: [
          { step: "01", title: "Consultation", desc: "We review your concept, target area, and budget to organize search criteria." },
          { step: "02", title: "Property Search", desc: "We look for matching properties, including options through our local industry network." },
          { step: "03", title: "Viewing & Compliance Check", desc: "We visit sites with you to check utilities, permits, and regulatory requirements." },
          { step: "04", title: "Lease Support", desc: "We assist from term review and negotiation through contract signing." },
          { step: "05", title: "Design & Opening Prep", desc: "Once leased, we transition directly into interior design and opening preparations." },
        ],
        faq: [
          { q: "Which areas do you cover?", a: "We search for properties nationwide, centered on Ginza and Kitashinchi." },
          { q: "Do you also support vacation rentals?", a: "Yes. We can advise from planning and renovation through launch and operational setup." },
          { q: "Do you introduce fitted-out (turnkey) properties?", a: "Yes. We also introduce existing club, lounge, and bar spaces available for takeover." },
        ],
      },
      "interior-design": {
        nameJa: "Interior Design",
        tagline: "Lighting, materials, and layout designed around actual night service.",
        description: "Decide who the venue is for before shaping the room. Centered on Ginza and Kitashinchi, we design lighting, materials, seating layouts, and staff flow for clubs, lounges, and bars.",
        strengths: [
          { title: "Designed Around Night Service", desc: "We plan lighting levels, acoustics, and circulation based on how staff and guests move during service." },
          { title: "Materials & Light Chosen from Concept", desc: "We clarify who you want to welcome first, then select finishes, lighting, and furniture to match." },
          { title: "Designer On-Site Supervision", desc: "From briefing the contractor on drawings to checking site progress, the designer stays involved." },
          { title: "Post-Opening Adjustments", desc: "After opening, we also help fine-tune lighting, furniture placement, and usability." },
        ],
        process: [
          { step: "01", title: "Hearing & Site Survey", desc: "We discuss your direction, budget, and schedule, then inspect the site in person." },
          { step: "02", title: "Concept & Schematic Design", desc: "We define the spatial direction and present layout plans alongside 3D renderings." },
          { step: "03", title: "Detailed Drawings & Site Checks", desc: "We prepare construction drawings and visit the site during works to verify details and finishes." },
          { step: "04", title: "Handover & Aftercare", desc: "Even after completion and handover, we remain available for lighting or furniture adjustments." },
        ],
        faq: [
          { q: "Which areas do you cover?", a: "Centered on Ginza and Kitashinchi, we design clubs, lounges, and bars nationwide." },
          { q: "Can you also handle construction?", a: "We do not perform construction in-house, but we can introduce contractors experienced in nightlife venues and supervise the works as the designer." },
          { q: "How much budget is typically needed?", a: "It depends on floor area, seating capacity, whether the unit is fitted-out or shell-and-core, and finish levels. Share your target budget and we can suggest a realistic scope." },
          { q: "Can I see past design projects?", a: "Yes. In addition to the projects shown in Works on this page, we walk through further details during a meeting." },
          { q: "If I consult you, do I have to hire you?", a: "No. Consultations and estimates are free. Please decide after you have seen the estimate." },
        ],
      },
      "food-beverage": {
        nameJa: "Food & Beverage",
        tagline: "Fresh green smoothies served from a food truck.",
        description: "Fresh green smoothies served directly from our food truck. We also participate in night events and develop collaboration drinks with venues and brands.",
        strengths: [
          { title: "Flexible Food-Truck Operations", desc: "Using the mobility of a food truck, we operate at events and commercial spots." },
          { title: "Ingredient-First Green Smoothies", desc: "Working with produce specialists, we focus on freshness and easy drinkability." },
          { title: "Event Appearances", desc: "We cater to night events and festivals, adapting setup to the time and crowd." },
          { title: "Collaboration Menus", desc: "We develop original drinks tailored to partner venues and brand themes." },
        ],
        process: [
          { step: "01", title: "Inquiry", desc: "Tell us about your event or collaboration idea." },
          { step: "02", title: "Planning", desc: "We align on menu items, setup location, and event schedule." },
          { step: "03", title: "Service & Operations", desc: "We handle prep through day-of sales and operations." },
        ],
        faq: [
          { q: "Can we invite your truck to an event?", a: "Yes. We can discuss options based on event scale, location, and hours." },
          { q: "Can you create collaboration menus?", a: "Yes. We develop original drinks matched to your venue or brand theme." },
        ],
      },
      marketing: {
        nameJa: "Digital & AI",
        tagline: "Customer acquisition combining hands-on marketing with AI.",
        description: "Supporting nightlife promotion with both human judgment and AI tools. Alongside social media, web ads, and websites, we set up LINE auto-replies and review-response workflows to save daily staff effort.",
        strengths: [
          { title: "Nightlife-Timed Social Media", desc: "We plan posts around the hours and platforms evening guests actually browse." },
          { title: "Web Advertising", desc: "Targeted Google and Meta campaigns aimed at the areas and guests you want to reach." },
          { title: "Website Production", desc: "Sites that convey your venue's atmosphere clearly and guide visitors to inquire or reserve." },
          { title: "Practical AI Automation", desc: "LINE chat replies, video editing, visual generation, and review-reply drafts that cut routine workload." },
          { title: "Monthly Review & Iteration", desc: "We review traffic and responses each month to refine the next round of promotions." },
        ],
        process: [
          { step: "01", title: "Hearing & Current Review", desc: "We review how you currently attract guests and where the bottlenecks are." },
          { step: "02", title: "Plan & Targets", desc: "We decide who to reach, which channels to use, and which numbers to track." },
          { step: "03", title: "Production & Launch", desc: "We prepare the website, visuals, and posting assets, then start running campaigns." },
          { step: "04", title: "Review & Adjustment", desc: "Based on monthly results, we continuously adjust content and ad settings." },
        ],
        faq: [
          { q: "Can we request social media management only?", a: "Yes. We also take inquiries for social media management alone." },
          { q: "Which platforms do you work with?", a: "Instagram, TikTok, X, and LINE Official Accounts, among others." },
          { q: "Can you help with AI tools for marketing and operations?", a: "Yes. We propose practical setups—such as LINE auto-replies, review-reply support, and content workflows—fitted to your venue." },
          { q: "Is there a minimum contract period?", a: "We recommend at least 3 months so we can measure results and refine campaigns." },
        ],
      },
      branding: {
        nameJa: "Branding Strategy",
        tagline: "Aligning name, logo, and spatial direction around one clear core.",
        description: "Define who should choose your venue, then build a clear core around it. From concept and naming to logos, colors, interiors, and print materials, we keep every touchpoint consistent.",
        strengths: [
          { title: "Concepts Grounded in the Area", desc: "We study local clientele and neighboring venues to define a clear, distinctive position." },
          { title: "Unified from Logo to Space", desc: "We set rules for name, logo, color, and type so interior, web, cards, and menus share one tone." },
          { title: "Coordinating the Right Specialists", desc: "We bring together designers, contractors, marketers, and menu developers to move the project forward." },
          { title: "Post-Opening Refinement", desc: "Watching guest feedback and sales after launch, we continue refining messaging and materials." },
        ],
        process: [
          { step: "01", title: "Hearing & Area Research", desc: "We learn your business goals and research the area's clientele and nearby venues." },
          { step: "02", title: "Concept Definition", desc: "We put into clear words who the venue serves and what experience it offers." },
          { step: "03", title: "Design & Rollout", desc: "We translate the concept into the logo, print collateral, website, and interior direction." },
          { step: "04", title: "Post-Opening Follow-up", desc: "Based on reception after opening, we suggest adjustments and next steps." },
        ],
        faq: [
          { q: "Can we request branding only?", a: "Yes. We accept standalone requests for concept work, naming, and logo design." },
          { q: "Do you also handle rebranding for existing venues?", a: "Yes. We review your current audience and challenges before updating the concept and visuals." },
          { q: "What is the rough budget?", a: "It depends on whether we cover concept and logo alone or extend to interiors, web, and print materials. Share your budget and we can suggest a suitable scope." },
          { q: "If I consult you, do I have to hire you?", a: "No. Consultations and estimates are free. Please decide after you have seen the estimate." },
        ],
      },
    },

    strength: {
      sectionEn: "Strength",
      sectionJa: "Why Choose Us",
      seal: "Consultation\n& estimate",
      items: [
        {
          num: "01",
          title: "One Point of Contact, Start to Finish",
          desc: "Property search, interior design, naming, logo work, and promotion—without repeating the same brief to separate vendors. Centered on interior design and branding, you can consult us across the stages you need.",
        },
        {
          num: "02",
          title: "Built for Nightlife Conditions",
          desc: "Late-night licensing rules, low-lit spatial design, and promotion tailored to evening guests. We bring firsthand industry experience and networks to the details that separate nightlife venues from daytime dining.",
        },
        {
          num: "03",
          title: "Concept Before Aesthetics",
          desc: "First we put into words who you want to welcome and how they should spend their evening. From that foundation, we build lighting, materials, seating layouts, and flow consistently.",
        },
      ],
    },

    company: {
      sectionEn: "Company",
      sectionJa: "Company Info",
      rows: [
        ["Company Name", "Oblige Co., Ltd."],
        ["Japanese Name", "株式会社オブライジ"],
        ["CEO", "Tatsuya Kayama"],
        ["Address", "Minamisenba OM Bldg. 6F, 4-13-12 Minamisenba, Chuo-ku, Osaka 542-0081"],
        ["Services", "Interior Design / Branding / Real Estate / Digital & AI / F&B"],
        ["Service Area", "Nationwide, centered on Ginza and Kitashinchi"],
      ],
    },

    contact: {
      heading: "Get in Touch.",
      desc: "You can reach out even before a property is decided.\nWe can start from location and concept planning. Consultations and estimates are free.",
      email: "info@oblige-design.com",
      note: "One line is enough. We reply within 2 business days.",
    },

    about: {
      heroTitle: "Planning & Designing Nightlife Spaces.",
      message: {
        sectionEn: "Message",
        sectionJa: "CEO Message",
        paragraphs: [
          "Once a club, lounge, or bar opens, changing its location or floor layout is rarely easy. That is why we start by organizing the site conditions, target clientele, and business basics before drawing a single line.",
          "With interior design and branding at our core, oblige works across five areas—including real estate, digital & AI, and food & beverage—to support nightlife venues. Beyond appearance, our job is to help build a foundation that lets a venue last.",
          "The word 'oblige' carries the sense of taking on responsibility and doing something helpful for others. We chose this name as a reminder not to stop at proposals, but to stay accountable and responsive even after opening day.",
          "Drawing on our experience and network in Ginza, Kitashinchi, and beyond, we act as a single point of contact from property search and spatial design to post-opening promotion. Even if your plan is still at an early stage, we would be glad to hear from you.",
        ],
        ceoLabel: "CEO / Founder",
        ceoName: "Tatsuya Kayama",
        ceoNameEn: "香山 達也",
      },
      philosophy: {
        sectionEn: "Philosophy",
        tagline: "Read the street and its guests first.",
        desc: "We look closely at location, foot traffic, audience, and budget balance\nbefore shaping the space and brand.",
      },
      company: {
        sectionEn: "Company",
        sectionJa: "Company Info",
      },
    },

    column: {
      title: "Column",
      allCategory: "All",
      emptyMessage: "No articles in this category yet.",
      readTime: "Read",
      backToList: "← Back to Column",
      backToColumn: "Back to Column",
      notFound: "Article not found",
      related: "Related Articles",
    },

    contactPage: {
      eyebrow: "Contact",
      step1: {
        count: "1 / 2",
        lead: "Pick two answers and you're halfway done.",
        q1: "Where are you now?",
        q1opts: ["Opening a new venue", "Renewing my venue", "Still thinking"],
        q2: "Which area?",
        q2opts: ["Kitashinchi", "Ginza", "Elsewhere / not decided"],
        next: "Next",
        note: "One more step — just your contact details.",
      },
      step2: {
        count: "2 / 2",
        lead: "Just your contact details now.",
        back: "Change answers",
        optional: "Optional",
        topics: "What's on your mind? (any number)",
        topicOpts: ["Interior design", "Name & logo", "Property", "Marketing & social", "Food truck / F&B"],
        messageLabel: "A few words",
        puzzleLabel: "Last step: fit the piece",
        puzzleNote: "This confirms you're not a robot. Just slide the knob to the right.",
      },
      summary: { stage: "Stage", area: "Area", topics: "Topics", noMessage: "(no message)" },
      likeNames: { "club-shuki": "Club Shuki", "collectons-bar": "Collectons Bar" },
      likeText: (name) => `I'm thinking of a venue like ${name}.`,
      heading: "Free Consultation",
      desc: "Share only what you have decided so far.\nYou are welcome to reach out even if your location or budget is still open.",
      labels: {
        company: "Company / Venue Name",
        name: "Name",
        email: "Email",
        phone: "Phone",
        category: "Inquiry Type",
        message: "Message",
        spam: "Verification",
        spamNote: "This form uses Cloudflare Turnstile to block automated submissions.",
        required: "*",
      },
      placeholders: {
        company: "Optional (leave blank if not yet opened)",
        name: "e.g. Taro Yamada",
        email: "e.g. name@example.com",
        phone: "Optional (only if you prefer a phone call)",
        selectCategory: "Select an inquiry type",
        message: "e.g. We want to open a 20-seat lounge in Kitashinchi. We haven't started looking for a property yet.",
        answer: "Answer",
      },
      categories: [
        "Not decided yet / several topics",
        "Interior & spatial design",
        "Naming, logo & branding",
        "Property search & real estate",
        "Social media, web & AI marketing",
        "Food truck & F&B",
        "Other",
      ],
      errors: {
        tooFast: "Submission too fast. Please wait a moment and try again.",
        hasUrl: "Messages containing URLs cannot be sent.",
        wrongAnswer: "Incorrect answer to the math question.",
        puzzle: "Please slide the piece into the gap.",
        verifying: "Still verifying. Please wait a few seconds and send again.",
        botCheck: "The robot check did not pass. Please reload the page and try again.",
        sendFailed: "We could not send your message. Please email us directly at info@oblige-design.com.",
      },
      puzzle: { hint: "Slide to fit the piece", ok: "Verified", aria: "Slider that moves the puzzle piece" },
      send: "Free consultation",
      sendNote: "Consultations and estimates are free. We will reply within 2 business days.",
      success: {
        heading: "Inquiry Received.",
        body: "Thank you for contacting us.\nWe will review your message and get back to you within 2 business days.",
        prepLead: "Before we reply, three things — if you know them.",
        prep: ["When you want to open", "Your budget ceiling", "The property address or plans (if any)"],
        prepNote: "It's fine if you don't have them yet.",
        toWorks: "See our works",
        toInsta: "See Instagram",
      },
      directLabels: {
        email: "Email",
        instagram: "Instagram",
        address: "Address",
      },
      addressFull: "Minamisenba OM Bldg. 6F\n4-13-12 Minamisenba, Chuo-ku\nOsaka 542-0081, Japan",
    },

    privacy: {
      eyebrow: "Policy",
      heading: "Privacy Policy",
      subtitle: "Personal Information Protection",
      intro: "Oblige Co., Ltd. (hereinafter 'the Company') recognizes the protection of our customers' personal information as a critical responsibility, and establishes this Privacy Policy to ensure proper management and protection of personal information.",
      contactTitle: "Contact for Inquiries",
      contactBody: "Oblige Co., Ltd.\nMinamisenba OM Bldg. 6F, 4-13-12 Minamisenba, Chuo-ku, Osaka 542-0081\nE-mail: info@oblige-design.com",
      policies: [
        {
          title: "Collection of Personal Information",
          body: "When collecting personal information, the Company clearly states the purpose of use and collects information through lawful and fair means. The scope of personal information collected is limited to what is necessary to achieve the stated purpose.",
        },
        {
          title: "Purpose of Use",
          body: "The Company uses personal information entrusted by customers for the following purposes:\n\n・Responding to inquiries and communications\n・Providing, improving, and developing services\n・Sending various notifications and announcements\n・Performance and management of contracts\n・Other operations incidental to the above purposes",
        },
        {
          title: "Provision to Third Parties",
          body: "The Company does not provide personal information to third parties except in the following cases:\n\n・With the customer's consent\n・As required by law\n・When necessary to protect life, body, or property\n・When providing to business partners within the scope necessary to achieve the purpose of use",
        },
        {
          title: "Security Management",
          body: "The Company implements necessary and appropriate security measures to prevent leakage, loss, destruction, falsification, and unauthorized access to customers' personal information, and strives for the safe management of personal information.",
        },
        {
          title: "Disclosure, Correction, and Deletion",
          body: "If customers request disclosure, correction, addition, deletion, or suspension of use of their own personal information, we will respond promptly based on the prescribed procedures. Please contact the inquiry desk below.",
        },
        {
          title: "Use of Cookies",
          body: "This website uses cookies to improve user convenience and for access analysis. Cookies do not collect personally identifiable information. You can refuse to accept cookies through your browser settings, but some services may not function correctly.",
        },
        {
          title: "Bot Protection (Cloudflare Turnstile)",
          body: "Our contact form uses Cloudflare Turnstile, provided by Cloudflare, Inc., to prevent automated submissions. To verify a submission, information about your device and browser is sent to Cloudflare and handled in accordance with its privacy policy.",
        },
        {
          title: "SSL Encrypted Communication",
          body: "This website uses SSL (Secure Sockets Layer) encryption to protect customers' personal information. Information entered is transmitted in encrypted form, so there is no concern about interception by third parties.",
        },
        {
          title: "Revision of Privacy Policy",
          body: "The Company may revise this Privacy Policy in accordance with changes in laws or business content. Any revisions will be announced on this website.",
        },
      ],
    },

    partnership: {
      eyebrow: "● New Partnership",
      comingBadge: "Coming Summer 2026",
      comingSub: "— Planned release",
      category: "Partnership · Green Smoothie",
      scope: "F&B Partnership",
      titleEn: "TAIHO SEIKA",
      titleSubJa: "Taiho Seika × oblige",
      location: "Osaka · Coming Summer 2026",
      tagline: "Green smoothies made with produce chosen by a greengrocer.",
      description: "We plan to serve fresh green smoothies made with produce from Osaka's long-established greengrocer Taiho Seika via oblige's food truck. Using carefully selected vegetables and fruit, we aim to offer an easy, refreshing glass even in nightlife districts.",
      dataLabels: {
        location: "Location",
        type: "Type",
        release: "Release",
        scope: "Scope",
      },
      dataValues: {
        location: "Osaka, Japan",
        type: "Green Smoothie",
        release: "Summer 2026",
      },
      brandIdentity: "/ Brand Identity",
      logoNote: "Logo · Taiho Seika",
    },

    division: {
      anchorNav: {
        overview: "Overview",
        strengths: "Strengths",
        flow: "Flow",
        faq: "FAQ",
      },
      sections: {
        overview: { en: "Overview", ja: "Overview" },
        strengths: { en: "Strengths", ja: "Our Strengths" },
        flow: { en: "Flow", ja: "Project Flow" },
        faq: { en: "FAQ", ja: "Frequently Asked Questions" },
        related: { en: "Related", ja: "Related Services" },
      },
      cta: {
        heading: (nameJa) => `Inquiries about ${nameJa}`,
        desc: "You can reach out even before a property is decided. We can start from location and concept planning. Consultations and estimates are free.",
        contactBtn: "Contact",
        faqBtn: "Tell us your budget ceiling and ask what's possible",
        allBusinessBtn: "All Business",
      },
    },

    footer: {
      tagline: "Interior Design & Branding\nfor Nightlife Venues",
      copyright: `\u00A9 ${new Date().getFullYear()} Oblige Co., Ltd.`,
      address: "Minamisenba OM Bldg. 6F, 4-13-12 Minamisenba, Chuo-ku, Osaka 542-0081",
      addressShort: "4-13-12 Minamisenba, Chuo-ku, Osaka",
      contactLabel: "Contact",
      businessLabel: "Business",
    },
  },

  /* ───────────────────── CHINESE (Simplified) ───────────────────── */
  zh: {
    nav: {
      business: "Business",
      about: "About",
      column: "Column",
      company: "Company",
      contact: "Contact",
      cta: "免费咨询",
    },

    hero: {
      title: "NIGHT TIME PRODUCTION",
      sub: "SPACE DESIGN & BRANDING",
      headlineLine1: "从企划到设计，",
      headlineLine2: "打造夜间店铺。",
      headlineAccent: "。",
      precisionEn: "Precision",
      precisionTail: "creates value.",
      description: "以银座、北新地为核心，承接俱乐部、酒廊与酒吧的室内设计与品牌打造。\n从地段与客群梳理，到空间设计及开业后的集客推广，均可由同一窗口咨询。",
      cards: [
        { label: "物件取得", desc: "以经营视角整理\n地段・条件・法规" },
        { label: "空间设计", desc: "围绕品牌方向设计\n内装・照明・动线" },
        { label: "开业准备", desc: "介绍施工方、现场监理\n与开业准备支持" },
        { label: "集客运营", desc: "结合SNS・广告与AI\n支援开业后的集客" },
      ],
      ctaPrimary: "VIEW BUSINESS",
      ctaSecondary: "GET IN TOUCH",
      bubble: "先从选址与\n客群看起。",
      bubbleAccent: "选址",
      missNote: "是这里吗?",
      hitNote: "就是这里。",
      proofEyebrow: "Our Approach",
      proofTitle: "画图纸之前，先定好店铺方向。",
      stats: [
        { num: "调研", suffix: "", label: "Research", subLabel: "核实立地与物件条件" },
        { num: "定位", suffix: "", label: "Define", subLabel: "明确面向哪类客人" },
        { num: "落地", suffix: "", label: "Design", subLabel: "从设计跟进到开业后" },
      ],
      tagline: "5 BUSINESSES. ONE WINDOW.",
      taglineSub: "以银座、北新地的俱乐部、酒廊与酒吧为核心。\n从地段与客群梳理，到室内设计与品牌打造。",
      statement: "从选址、室内设计、店名与标识设计，到开业后的集客推广。\n与夜间开店相关的咨询，皆由同一窗口为您对应。",
      pills: ["理念", "事业内容", "免费咨询"],
      vertical: "OBLIGE INC.",
      askLead: "您现在是哪一种？",
      askOpts: ["准备开新店", "想改造现有的店"],
      gunze: {
        orbitTile: "OBLIGE · INTERIOR DESIGN · BRANDING · GINZA & KITASHINCHI · ",
        hiddenMessage: "你找到了",
        headlinePre: "从企划到设计，",
        headlineAccent: "打造夜间店铺",
        headlinePost: "。",
        dartNote: "就是这里。",
      },
      awayTitle: "",
      scrollWords: ["看地段", "看客群", "理动线", "调灯光", "造空间"],
    },

    philosophy: {
      sectionEn: "Philosophy",
      sectionJa: "哲学",
      target: {
        label: "切中要害",
        sub: "Precision",
        benefit: "在开店之前，避免选错地段。",
        desc: "画图纸之前，\n先梳理地段与客群",
        detail: "先梳理地段、客群、法规与收支，\n再决定店铺的整体方向。",
      },
      surprise: {
        label: "转换视角",
        sub: "Reframe",
        benefit: "不做似曾相识的店铺。",
        desc: "跳出固有模板，\n做出被选择的理由",
        detail: "将空间、品牌与集客一并规划，\n做出不易被周边淹没的店铺特色。",
      },
      loop: {
        label: "履行责任",
        sub: "Commitment",
        benefit: "开业不是结束。",
        desc: "交付之后，\n继续回应店铺的变化",
        detail: "oblige 意为承担责任。\n开业后的调整与经营咨询，我们同样持续回应。",
      },
      tagline: "从企划到空间，做出逻辑一致的店铺。",
      taglineSub: "oblige 意为「承担义务」「做让他人喜悦的事」。\n专注夜间店铺的企划与空间设计。",
    },

    works: {
      sectionEn: "Works",
      sectionJa: "设计案例",
      more: "查看室内设计案例",
      likeBtn: "咨询类似这家店的空间",
      lead: "俱乐部、酒廊与酒吧的空间设计案例。",
    },

    lossBand: {
      eyebrow: "Before You Sign",
      heading: "签下物件之后，\n有些事就改不了了。",
      body: "地段、客群、法规、收支。签约后才发现不合适，要花钱也要花时间才能挽回。\n在决定物件之前就可以咨询。咨询与报价均免费。",
      btn: "签约之前先咨询",
    },

    business: {
      sectionEn: "Business",
      sectionJa: "事业内容",
      quietNote: "欢迎个别咨询",
    },

    divisions: {
      "real-estate": {
        nameJa: "房地产事业",
        tagline: "结合地段、法规与收支条件寻找合适物业。",
        description: "适合夜间店铺的物件，只看平面图无法判断。我们会综合核查地段、人流、租约条件、风营法等相关法规及收支预期，为您寻找合适的开店物业。",
        strengths: [
          { title: "从夜间经营视角核查物业", desc: "签约前先确认地段、周边环境与租赁条件是否适合夜间营业。" },
          { title: "以改装为前提的选址建议", desc: "即使现状不易使用，也会结合室内设计方案评估可改造空间。" },
          { title: "民宿物件的企划与运营咨询", desc: "面向访日旅客需求，提供民宿物业的企划与运营筹备咨询。" },
          { title: "从选址到设计同一窗口衔接", desc: "从找物业阶段起即可无缝对接室内设计与开业准备。" },
        ],
        process: [
          { step: "01", title: "需求洽谈", desc: "了解业态、目标区域与预算，整理找房条件。" },
          { step: "02", title: "物件筛选", desc: "结合行业人脉与渠道，寻找符合条件的候选物业。" },
          { step: "03", title: "现场看房与法规核查", desc: "陪同实地查看，确认设备条件与营业许可相关注意事项。" },
          { step: "04", title: "签约支持", desc: "协助核对租赁条款，跟进谈判直至签约。" },
          { step: "05", title: "衔接设计与开业准备", desc: "签约后直接进入室内设计与开业筹备阶段。" },
        ],
        faq: [
          { q: "服务区域有哪些？", a: "以银座、北新地为中心，对应全日本范围的物件寻找。" },
          { q: "也提供民宿运营支持吗？", a: "是的。从物件企划、改装到上线后的运营支持均可咨询。" },
          { q: "是否介绍带装修的转租物业？", a: "是的。我们也介绍俱乐部、酒廊、酒吧等带装修物件。" },
        ],
      },
      "interior-design": {
        nameJa: "室内设计事业",
        tagline: "围绕夜间营业场景，设计照明、材质与动线。",
        description: "先明确希望迎来怎样的客人，再落入空间设计。以银座、北新地为中心，统筹规划俱乐部、酒廊与酒吧的照明、材质、席位布局与动线。",
        strengths: [
          { title: "贴合夜间营业的空间设计", desc: "以实际营业状态为前提，决定照明亮度、声学环境以及员工与客人的动线。" },
          { title: "从定位出发选择材质与光线", desc: "先明确面向的客群，再挑选相匹配的饰面材料、灯具与家具。" },
          { title: "设计师亲自跟进现场", desc: "从向施工方交底图纸到施工期间的现场核查，均由设计师本人到场确认。" },
          { title: "开业后的微调也持续对应", desc: "开始营业后若发现使用细节或灯光需要调整，交付后也随时接受咨询。" },
        ],
        process: [
          { step: "01", title: "洽谈与现场勘查", desc: "了解店铺方向、预算与日程，并实地确认物件现状。" },
          { step: "02", title: "概念与方案设计", desc: "梳理空间方向，通过平面布局图与3D效果图提案。" },
          { step: "03", title: "施工图与现场监理", desc: "绘制详细施工图纸，开工后在现场确认做法与完成效果。" },
          { step: "04", title: "交付与售后跟进", desc: "完工交付之后，也持续受理家具增配与照明微调等咨询。" },
        ],
        faq: [
          { q: "服务区域有哪些？", a: "以银座、北新地为中心，承接全日本俱乐部、酒廊、酒吧等空间设计。" },
          { q: "可以委托施工吗？", a: "本公司不直接承接施工，但可介绍熟悉夜间店铺工程的施工公司，并在施工期间由设计师负责现场监理。" },
          { q: "预算大约需要多少？", a: "视面积、席位数、毛坯或带装修状况以及材质规格而定。告知预算范围后，我们会提出契合条件的推进方式。" },
          { q: "可以查看过往设计案例吗？", a: "可以。除本页 Works 公开的案例外，面谈时也会为您详细介绍。" },
          { q: "咨询之后，一定要委托吗？", a: "不需要。咨询与报价均免费，请在看过报价内容之后再做决定。" },
        ],
      },
      "food-beverage": {
        nameJa: "餐饮事业",
        tagline: "以移动餐车供应新鲜绿色蔬果昔。",
        description: "以移动餐车供应新鲜现制的绿色蔬果昔。同时也承接各类活动出店，以及与店铺、品牌合作的联名饮品开发。",
        strengths: [
          { title: "移动餐车的灵活出店", desc: "发挥餐车不受固定场地限制的优势，灵活参与活动与商业区域出店。" },
          { title: "严选食材的绿色蔬果昔", desc: "与青果专业团队合作，兼顾食材新鲜度与顺口风味。" },
          { title: "各类活动出店对应", desc: "可配合夜间活动及音乐节等不同时段与氛围进行出店。" },
          { title: "联名菜单开发", desc: "根据合作店铺或品牌的主题，开发专属原创饮品。" },
        ],
        process: [
          { step: "01", title: "咨询沟通", desc: "了解您的活动出店或联名合作需求。" },
          { step: "02", title: "企划与排期", desc: "确定饮品菜单、出店位置及当日执行日程。" },
          { step: "03", title: "出店与现场运营", desc: "从备料准备到当日销售与现场运营一并负责。" },
        ],
        faq: [
          { q: "可以委托活动出店吗？", a: "可以。可根据活动规模、区域及举办时间商议安排。" },
          { q: "可以开发联名菜单吗？", a: "可以。可根据店铺或品牌的主题开发原创饮品。" },
        ],
      },
      marketing: {
        nameJa: "数字·AI事业",
        tagline: "结合人工运营与AI工具的集客支援。",
        description: "以人工判断结合AI工具，支持夜间店铺的集客与日常运营。除SNS运营、网络广告与网站制作外，也协助搭建LINE自动回复与点评回复等减负流程。",
        strengths: [
          { title: "贴合夜间客群的SNS运营", desc: "结合夜间客人浏览信息的时段与平台习惯规划内容发布。" },
          { title: "网络广告投放", desc: "通过 Google 与 Meta 等广告渠道，向目标区域与客群精准触达。" },
          { title: "官方网站制作", desc: "清晰传达店铺氛围，并引导访客预约或咨询的网站建设。" },
          { title: "用AI减轻日常运营负担", desc: "引入LINE自动回复、视频剪辑辅助、图像生成及点评回复辅助，减少现场事务工时。" },
          { title: "依据数据持续改善", desc: "每月复盘访问量与反响数据，一起调整下一步推广动作。" },
        ],
        process: [
          { step: "01", title: "洽谈与现状梳理", desc: "整理目前的集客方式、SNS运营情况及面临课题。" },
          { step: "02", title: "制定方向", desc: "明确目标客群、投放渠道以及需要跟踪的核心指标。" },
          { step: "03", title: "制作与启动运营", desc: "准备网站与内容素材，正式启动运营与投放。" },
          { step: "04", title: "复盘与调整", desc: "根据每月的实际数据持续优化内容与广告策略。" },
        ],
        faq: [
          { q: "可以只委托SNS运营吗？", a: "可以。我们也受理仅SNS运营的咨询。" },
          { q: "支持哪些社交平台？", a: "支持 Instagram、TikTok、X、LINE 官方账号等主流平台。" },
          { q: "可以咨询AI集客与效率化方案吗？", a: "可以。我们会结合店铺实际运营情况，提出LINE自动回复、点评回复辅助、图文视频制作提效等方案。" },
          { q: "有最短合作期限吗？", a: "为了观察效果并持续优化，建议以3个月以上为周期洽谈。" },
        ],
      },
      branding: {
        nameJa: "品牌战略",
        tagline: "从店名、标识到空间方向，保持同一条主线。",
        description: "先明确想被谁选择，再建立整家店的主轴。从概念梳理、店名与标识色彩设计，到空间与宣传物落地，让店铺形象始终一致。",
        strengths: [
          { title: "立足周边环境的定位规划", desc: "调研所在街区的客群与周边店铺，确定不易被淹没的定位与概念。" },
          { title: "从标识到空间与物料统一", desc: "制定店名、标识、色彩与字体规范，让内装、网站、名片与菜单呈现统一质感。" },
          { title: "统筹项目所需的专业伙伴", desc: "协调设计、施工、集客与菜单开发等相关合作方，推动整体项目前进。" },
          { title: "开业后的持续复盘优化", desc: "结合开业后的客流反响与经营数据，持续优化对外表达与工具物料。" },
        ],
        process: [
          { step: "01", title: "洽谈与周边调研", desc: "了解经营目标与构想，调研出店区域的客群与周边店铺。" },
          { step: "02", title: "确立核心概念", desc: "明确面向哪类客群、提供怎样的体验，并将其文字化。" },
          { step: "03", title: "设计与多媒介落地", desc: "沿着确定的概念推进标识、印刷品、网站及空间方向的制作。" },
          { step: "04", title: "开业后跟进", desc: "根据开业后的集客与口碑情况，提出所需调整与下一步举措。" },
        ],
        faq: [
          { q: "可以只委托品牌企划吗？", a: "可以。我们也承接概念梳理、命名或标识设计等单项委托。" },
          { q: "现有店铺也可以做品牌重塑吗？", a: "可以。在梳理现有课题与客群后，协助调整概念与视觉设计。" },
          { q: "费用大概需要多少？", a: "取决于仅做概念与标识，还是延伸至室内、网站与印刷物料。我们可根据预算建议对应范围，欢迎先咨询。" },
          { q: "咨询之后，一定要委托吗？", a: "不需要。咨询与报价均免费，请在看过报价内容之后再做决定。" },
        ],
      },
    },

    strength: {
      sectionEn: "Strength",
      sectionJa: "选择我们的理由",
      seal: "咨询·报价\n免费",
      items: [
        {
          num: "01",
          title: "从选址到开业后，一个窗口对接",
          desc: "选址、室内设计、店名标识与集客推广，不必向多家公司反复说明同样的需求。以室内设计与品牌打造为核心，可按需在同一窗口一并咨询。",
        },
        {
          num: "02",
          title: "熟悉夜间店铺特有的条件",
          desc: "深夜营业相关的风营法等法规、低照度空间的营造方式，以及贴合夜间客群的集客方法。我们将一线经验与人脉落实在异于日间餐饮的各项细节中。",
        },
        {
          num: "03",
          title: "先定概念，再定外观",
          desc: "先明确「想邀请怎样的客人」「希望客人如何度过时间」，再围绕这条主线统筹规划照明、材质、席位布局与动线。",
        },
      ],
    },

    company: {
      sectionEn: "Company",
      sectionJa: "公司概要",
      rows: [
        ["公司名称", "株式会社Oblige"],
        ["英文名称", "Oblige Co., Ltd."],
        ["代表人", "香山 达也"],
        ["地址", "〒542-0081 大阪市中央区南船场4-13-12 南船场OM大厦6层"],
        ["事业内容", "室内设计 / 品牌战略 / 房地产 / 数字·AI（SNS·网络） / 餐饮"],
        ["服务区域", "以银座·北新地为中心，覆盖全日本"],
      ],
    },

    contact: {
      heading: "欢迎随时咨询。",
      desc: "即使尚未确定物件，也可以先联系我们。\n从地段与概念梳理开始一起商议。咨询与报价均为免费。",
      email: "info@oblige-design.com",
      note: "一句话也可以。我们将在2个工作日内与您联系。",
    },

    about: {
      heroTitle: "从企划到设计，打造夜间店铺。",
      message: {
        sectionEn: "Message",
        sectionJa: "代表致辞",
        paragraphs: [
          "俱乐部、酒廊、酒吧这类夜间店铺，一旦开业便很难轻易更换地段或格局。因此，我们在动手画图之前，会先从梳理立地、客群与经营结构开始认真面对。",
          "oblige 以室内设计与品牌打造为核心，同时在房地产、数字·AI与餐饮共五个领域参与夜间开店工作。我们的职责不仅是修饰外观，更是一起搭好让店铺长久经营的基础。",
          "公司名「oblige」意为承担责任、做让他人喜悦的事。不止于提出方案，在开业之后也依然负责任地持续回应咨询。取这个名字，正是为了始终牢记这份态度。",
          "依托在银座、北新地等夜间街区积累的经验与人脉，我们以同一窗口对应从选址、空间设计到开业后集客的各类咨询。哪怕仍在构想阶段，也欢迎随时与我们交流。",
        ],
        ceoLabel: "CEO / Founder",
        ceoName: "香山 达也",
        ceoNameEn: "Tatsuya Kayama",
      },
      philosophy: {
        sectionEn: "Philosophy",
        tagline: "画图之前，先看街区与人。",
        desc: "先梳理好立地、人流、客群与收支平衡，\n再将空间与品牌落成具体形态。",
      },
      company: {
        sectionEn: "Company",
        sectionJa: "公司概要",
      },
    },

    column: {
      title: "专栏",
      allCategory: "全部",
      emptyMessage: "该分类暂无文章。",
      readTime: "阅读",
      backToList: "← 返回专栏列表",
      backToColumn: "Back to Column",
      notFound: "未找到该文章",
      related: "Related Articles",
    },

    contactPage: {
      eyebrow: "Contact",
      step1: {
        count: "1 / 2",
        lead: "只要选两项，咨询就完成了一半。",
        q1: "您现在处于哪个阶段？",
        q1opts: ["准备开新店", "想改造现有的店", "还在考虑"],
        q2: "大概在哪个区域？",
        q2opts: ["北新地", "银座", "其他·未定"],
        next: "下一步",
        note: "下一步就结束，只需填写联系方式。",
      },
      step2: {
        count: "2 / 2",
        lead: "只剩联系方式了。",
        back: "重新选择",
        optional: "选填",
        topics: "关心的内容（可多选）",
        topicOpts: ["内装·设计", "店名·logo", "物件", "集客·SNS", "餐车·餐饮"],
        messageLabel: "留言",
        puzzleLabel: "最后，请把拼图块放进缺口",
        puzzleNote: "用于确认您不是机器人。只需向右滑动滑块。",
      },
      summary: { stage: "阶段", area: "区域", topics: "关心的内容", noMessage: "（未填写留言）" },
      likeNames: { "club-shuki": "朱妃俱乐部", "collectons-bar": "Collectons 酒吧" },
      likeText: (name) => `我们想做一家像${name}那样的店。`,
      heading: "免费咨询与联系",
      desc: "只需告知目前已经确定的信息即可。\n即使地点或预算尚未确定，也欢迎随时咨询。",
      labels: {
        company: "公司名称・店名",
        name: "姓名",
        email: "电子邮箱",
        phone: "电话号码",
        category: "咨询类型",
        message: "咨询内容",
        spam: "防垃圾信息验证",
        spamNote: "本表单使用 Cloudflare Turnstile 防止自动提交。",
        required: "*",
      },
      placeholders: {
        company: "选填（尚未开店可留空）",
        name: "例：山田 太郎",
        email: "例：name@example.com",
        phone: "选填（仅在希望电话联系时填写）",
        selectCategory: "请选择咨询类型",
        message: "例：想在北新地开一家20席左右的酒廊，还没有开始找物件。",
        answer: "答案",
      },
      categories: [
        "尚未确定・想一并咨询",
        "室内与空间设计相关",
        "店名・标识・品牌打造相关",
        "选址与房地产相关",
        "SNS・网站・AI集客相关",
        "移动餐车与餐饮相关",
        "其他",
      ],
      errors: {
        tooFast: "提交过快，请稍后再试。",
        hasUrl: "包含URL的消息无法发送。",
        wrongAnswer: "计算答案不正确。",
        puzzle: "请将拼图块滑入缺口。",
        verifying: "正在验证，请稍等几秒后再次发送。",
        botCheck: "未通过机器人验证。请刷新页面后重试。",
        sendFailed: "发送失败。请直接发送邮件至 info@oblige-design.com。",
      },
      puzzle: { hint: "向右滑动，把拼图块放进缺口", ok: "验证通过", aria: "移动拼图块的滑块" },
      send: "免费咨询",
      sendNote: "咨询与报价均免费。我们将在2个工作日内与您联系。",
      success: {
        heading: "已收到您的咨询。",
        body: "感谢您的联系。\n我们将在确认内容后于2个工作日内回复您。",
        prepLead: "在回复之前，如果方便，请先想好这3点。",
        prep: ["希望开业的时间", "预算上限", "物件地址或图纸（如有）"],
        prepNote: "没有也没关系。",
        toWorks: "先看看案例",
        toInsta: "看 Instagram",
      },
      directLabels: {
        email: "Email",
        instagram: "Instagram",
        address: "Address",
      },
      addressFull: "〒542-0081\n大阪市中央区南船场4-13-12\n南船场OM大厦6层",
    },

    privacy: {
      eyebrow: "Policy",
      heading: "Privacy Policy",
      subtitle: "个人信息保护方针",
      intro: "株式会社oblige(以下简称「本公司」)将保护客户个人信息视为重要职责，特制定以下隐私政策，致力于个人信息的妥善管理与保护。",
      contactTitle: "咨询窗口",
      contactBody: "株式会社oblige\n〒542-0081 大阪市中央区南船场4-13-12 南船场OM大厦6层\nE-mail: info@oblige-design.com",
      policies: [
        {
          title: "关于个人信息的收集",
          body: "本公司在收集客户个人信息时，将明示使用目的，并以合法且公正的方式进行收集。所收集的个人信息范围，仅限于为达成使用目的所必需的范围。",
        },
        {
          title: "个人信息的使用目的",
          body: "本公司将客户提供的个人信息用于以下目的:\n\n・回复咨询及联络\n・服务的提供、改善与开发\n・各类通知与信息发送\n・合同的履行与管理\n・其他与上述目的相关的业务",
        },
        {
          title: "向第三方提供个人信息",
          body: "除以下情况外，本公司不会向第三方提供客户的个人信息:\n\n・已获得客户同意\n・依据法令规定\n・为保护人的生命、身体或财产所必要\n・在为达成使用目的所必需的范围内，向业务委托方提供",
        },
        {
          title: "个人信息的安全管理",
          body: "本公司为防止客户个人信息的泄漏、遗失、破坏、篡改及非法访问，将实施必要且适当的安全对策，致力于个人信息的安全管理。",
        },
        {
          title: "个人信息的公开、更正、删除",
          body: "客户如需对自己的个人信息进行公开、更正、追加、删除、停止使用等，本公司将根据规定流程迅速处理。请联系下方咨询窗口。",
        },
        {
          title: "关于Cookie的使用",
          body: "本公司网站为提升用户便利性及进行访问分析而使用Cookie。通过Cookie不会获取可识别个人的信息。您可以通过浏览器设置拒绝接收Cookie，但部分服务可能无法正常使用。",
        },
        {
          title: "关于防机器人措施（Cloudflare Turnstile）",
          body: "本公司的咨询表单使用 Cloudflare, Inc. 提供的“Cloudflare Turnstile”，以防止机器人的不正当提交。为确认提交，您的设备及浏览器信息会发送至 Cloudflare，并依照该公司的隐私政策进行处理。",
        },
        {
          title: "SSL加密通信",
          body: "本公司网站为保护客户的个人信息，采用SSL(Secure Sockets Layer)加密通信。输入的信息以加密形式发送，不必担心被第三方截获。",
        },
        {
          title: "隐私政策的修订",
          body: "本公司可能会随法令变更或业务内容变化修订本隐私政策。修订后将在本网站上公布。",
        },
      ],
    },

    partnership: {
      eyebrow: "● New Partnership",
      comingBadge: "Coming Summer 2026",
      comingSub: "— 计划发布",
      category: "Partnership · Green Smoothie",
      scope: "F&B Partnership",
      titleEn: "TAIHO SEIKA",
      titleSubJa: "大宝青果 × oblige",
      location: "Osaka · Coming Summer 2026",
      tagline: "以青果店严选食材打造的绿色蔬果昔。",
      description: "计划通过 oblige 移动餐车，推出采用大阪老牌青果店「大宝青果」食材制作的绿色蔬果昔。选用专业青果店挑选的新鲜蔬果，打造在夜间街区也能轻松享用的饮品。",
      dataLabels: {
        location: "Location",
        type: "Type",
        release: "Release",
        scope: "Scope",
      },
      dataValues: {
        location: "大阪 / Osaka",
        type: "Green Smoothie",
        release: "Summer 2026",
      },
      brandIdentity: "/ Brand Identity",
      logoNote: "Logo · 大宝青果",
    },

    division: {
      anchorNav: {
        overview: "Overview",
        strengths: "Strengths",
        flow: "Flow",
        faq: "FAQ",
      },
      sections: {
        overview: { en: "Overview", ja: "事业概要" },
        strengths: { en: "Strengths", ja: "我们的优势" },
        flow: { en: "Flow", ja: "项目流程" },
        faq: { en: "FAQ", ja: "常见问题" },
        related: { en: "Related", ja: "相关事业" },
      },
      cta: {
        heading: (nameJa) => `关于${nameJa}的咨询`,
        desc: "即使尚未确定物件，也可以先联系我们。从地段与概念梳理开始一起商议。咨询与报价均为免费。",
        contactBtn: "Contact",
        faqBtn: "只告诉我们预算上限，问问能做到什么",
        allBusinessBtn: "All Business",
      },
    },

    footer: {
      tagline: "夜间店铺的空间设计与\n品牌打造",
      copyright: `\u00A9 ${new Date().getFullYear()} Oblige Co., Ltd.`,
      address: "〒542-0081 大阪市中央区南船场4-13-12 南船场OM大厦6层",
      addressShort: "大阪市中央区南船场4-13-12",
      contactLabel: "Contact",
      businessLabel: "Business",
    },
  },
};
