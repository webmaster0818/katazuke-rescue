import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const SITE = "https://katazuke-rescue.com";
const PATH = "/kaigo-juukankyou-seiri/";
const TITLE = "介護に備える部屋の片付け｜動線・転倒対策を含む住環境の整え方";
const DESC =
  "在宅介護を始める前の住環境整理は、「物を減らすこと」より「安全な動線を作ること」が目的です。介護に備えた片付けの考え方、本人の気持ちを尊重した進め方、自力で進める5ステップ、避けるべき行動、業者やケアマネジャーに相談すべきサインまでを解説します。";
const PUBLISHED = "2026-08-13";
const UPDATED_ISO = "2027-01-02";
const UPDATED = "2027年1月2日";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const basics = [
  {
    title: "介護前の片付けの目的は「安全な動線づくり」",
    body: "介護に備えた住環境整理は、一般的な断捨離とは目的が異なります。ゴールは物を減らすことそのものではなく、本人が安全に移動できる動線と、介助者が動きやすい空間を確保することです。具体的には、ベッドからトイレ・洗面所・リビングまでの通路に物がない状態、夜間でも足元が見える状態、車いすや歩行器を使う可能性があるなら幅に余裕のある通路が目安になります。「何を動かし、何を残すか」は、この目的に照らして決めます。",
  },
  {
    title: "介護が必要になった原因の3位は「骨折・転倒」、自宅ではコードや段差でつまずいた例がある",
    body: "厚生労働省の2025（令和7）年国民生活基礎調査では、在宅で要支援・要介護の認定を受けた人の「介護が必要となった主な原因」は、認知症16.7%、高齢による衰弱15.6%に次いで「骨折・転倒」が14.6%でした。消費者庁は、自宅内でコードにつまずいて膝を骨折した70歳代の例や、自宅から庭に出る際に段差でつまずき大腿骨を骨折した80歳代の例を紹介しています。床に置いた物やコードを減らすことは、つまずく原因を取り除く片付けです。",
  },
  {
    title: "本人の暮らしの場であることを忘れない",
    body: "介護に備える片付けは、あくまで本人の生活の場を整える作業です。家族から見ると不要に見える物でも、本人にとっては長年の暮らしを支えてきた大切な物かもしれません。安全に関わる場所（通路・足元・火の周り）を優先して整え、それ以外の私物は本人の意思を尊重して急がないようにします。",
  },
];

const merits = [
  {
    title: "転倒の原因になる物を減らし、本人が移動しやすくする",
    body: "2025（令和7）年国民生活基礎調査で要介護者に限ると、介護が必要となった主な原因は認知症の23.6%に次いで「骨折・転倒」が14.8%です。片付けは「本人の行動を制限するため」ではなく、「本人が家の中を安全に移動するため」の準備として説明してください。",
  },
  {
    title: "介助する人の通り道と、用具を使う場所を作る",
    body: "介助が始まると、介助する人も本人と一緒に通路や部屋を移動します。介護保険の福祉用具は、要介護者等の自立の促進、または介助者の負担の軽減を図るものとされています（厚生労働省）。車いすや歩行器などの用具を使うには、通り道と置く場所が必要です。通路の物を片付け、介助に使う物の置き場所を決めておきます。",
  },
  {
    title: "介護用ベッドや福祉用具を置くスペースを先に確保できる",
    body: "介護保険の福祉用具は貸与が原則で、車いす、特殊寝台（介護用ベッド）、手すり、スロープ、歩行器などが対象です。腰掛便座や入浴用いすなどの入浴補助用具、簡易浴槽は、購入費が給付の対象になります。厚生労働省の資料では、購入費の支給限度基準額は原則として年間10万円です。導入が決まったら、福祉用具専門相談員やケアマネジャーに用具の寸法を聞き、置き場所と搬入経路を空けておきます。",
  },
];

const steps = [
  {
    title: "本人・家族・ケアマネジャーと「どの部屋で過ごすか」を決める",
    body: "最初に、本人が主に過ごす部屋と、トイレ・洗面所・浴室・台所への動線を確認し、どこを重点的に整えるかを決めます。介護保険のサービスを利用している場合は、福祉用具や住宅改修も含めて担当のケアマネジャーに相談してください。まだ相談先がない場合は、市町村が設置する地域包括支援センターが、地域の高齢者の総合相談を受けています。令和7年4月末現在で、全国に5,487か所あります（厚生労働省）。",
  },
  {
    title: "動線上の床の物・コード・マットを撤去する",
    body: "ベッドからトイレまで、リビングから玄関までなど、本人が日常的に通る経路の床に置かれた物を片付けます。消費者庁は、床にはなるべく物を置かないこと、コードに足を取られないように電気製品を配置すること、めくれやすいカーペットの下に滑り止めを敷くことを挙げています。",
  },
  {
    title: "よく使う物を「立ったまま・座ったまま届く高さ」に集める",
    body: "毎日使う物は、かがんだり踏み台に乗ったりせずに届く場所に集めます。届く高さは人によって違うため、本人に実際に手を伸ばしてもらって決めてください。消費者庁は、椅子やソファから立ち上がるときなど、体勢を変えるときはゆっくり慎重に動き、安定した近くの物につかまるよう勧めています。使用頻度の低い物は、箱にまとめて別室や収納の奥へ移します。",
  },
  {
    title: "夜間の動線に照明を足し、寝室からトイレまでの経路を短くする",
    body: "消費者庁は、段差のある場所に手すりや滑り止めを設置することに加えて、足元を照らすランプや段差解消スロープを設置する方法を紹介しています。ベッドから起きてトイレに行くときも、ゆっくり慎重に動くよう呼びかけています。寝る場所をトイレに近い部屋に変えられるかも検討してください。手すりの取付けや段差の解消の工事は、介護保険の住宅改修費の対象です。原則として工事の前に市町村へ申請するため、契約や着工の前にケアマネジャーか自治体の窓口に相談します。",
  },
  {
    title: "空いた部屋・不要になった大型家具を整理し、福祉用具の置き場を作る",
    body: "使っていない大型家具や不用品を整理して、介護用ベッドや福祉用具の置き場、介助する人が動く場所を空けます。家族だけで運べない大型家具は、業者の利用を検討してください。処分ルートの選び方は不用品の処分ルート比較の記事にまとめています。本人の私物を処分する際は、必ず本人の同意を得てから進めます。",
  },
];

const ngActions = [
  {
    title: "本人に相談せず家族だけで一度に片付ける",
    body: "安全のためであっても、本人の同意なく持ち物を動かしたり処分したりしないでください。本人が置き場所を覚えている物は、動かすと探すことになります。目的を説明し、どこに置くかを本人と一緒に決めながら進めるのが原則です。",
  },
  {
    title: "「危ないから」と本人の物や活動を必要以上に取り上げる",
    body: "介護に備える片付けの目的は、本人ができることを減らすことではなく、安全に移動できる環境を作ることです。消費者庁は、体の機能の低下を防ぐために、個人に合った適度な運動を続け、日頃からこまめに体を動かすことも勧めています。心配な物は、撤去の前に置き場所や使い方の工夫で対応できないかを検討し、判断に迷う場合はケアマネジャーなどの専門職に相談してください。",
  },
  {
    title: "通路や出入口に物を戻してしまう生活動線のまま維持しようとする",
    body: "片付けた後に通路や部屋の出入口が「一時置き場」に戻ると、つまずく原因も元に戻ります。よく使う物の定位置を本人と一緒に決め、家族や介助する人も同じ場所に戻すようにしてください。",
  },
  {
    title: "大型家具の移動・搬出を高齢の本人や家族だけで行う",
    body: "タンスやベッドなどの大型家具を無理に動かすと、家具が倒れてけがをするおそれがあります。高齢のご本人やご家族だけで動かすのは避けてください。運べない大型家具の搬出・処分の選択肢は、大型家具の処分方法の記事で解説しています。搬出は業者に任せ、家族は仕分けの判断を担当する分担もできます。",
  },
];

const judgeSigns = [
  "動線を作りたいが、大型家具の移動・搬出が家族の手には負えない",
  "退院や介護サービス開始までの期限があり、短期間で環境を整える必要がある",
  "物量が多く、部屋を空ける作業が家族だけでは終わらない",
  "遠方に住んでいて、実家の環境整備に十分な時間を割けない",
  "長年物がたまった部屋を、仕分けから搬出まで一括で整えたい",
];

const faqs = [
  {
    q: "介護に備える片付けは、何から始めればよいですか？",
    a: "本人が主に過ごす部屋からトイレ・洗面所までの通路から始めてください。床の物を片付け、コードに足を取られないように電気製品を配置し、めくれやすいカーペットの下に滑り止めを敷きます（消費者庁が挙げている注意点です）。全体の計画は、担当のケアマネジャーや地域包括支援センターに、福祉用具や住宅改修も含めて相談しながら立てます。",
  },
  {
    q: "本人が片付けを嫌がる場合はどうすればよいですか？",
    a: "「捨てるための片付け」ではなく「安全に暮らすための環境づくり」であることを伝え、通路と足元に範囲を絞って提案してみてください。本人の物を勝手に動かさず、残すかどうかは本人に決めてもらいます。家族だけで話が進まない場合は、ケアマネジャーや地域包括支援センターに相談してください。",
  },
  {
    q: "手すりの設置や段差の解消も自分たちで行うべきですか？",
    a: "工事の前に、ケアマネジャーか自治体の介護保険窓口に相談してください。要支援・要介護の認定を受けている場合、手すりの取付け、段差の解消、滑りの防止などのための床材の変更、引き戸等への扉の取替え、洋式便器等への便器の取替えは、介護保険の住宅改修費の対象です。支給限度基準額は20万円で、厚生労働省の資料では改修費の9割相当額（上限18万円）が工事の後に支給されます。やむを得ない事情がある場合を除き、着工前の申請が必要です。自分に適用される割合と必要書類は、窓口で確認してください。",
  },
  {
    q: "介護前の片付けを業者に依頼すると費用はどのくらいかかりますか？",
    a: "費用は物量・間取り・搬出条件・作業範囲（仕分けの立ち会い、大型家具の搬出、処分の量など）によって大きく異なるため、一律にいくらとは言えません。複数社から見積もりを取り、作業範囲と内訳を比較して判断するのが確実です。費用の考え方は当サイトの費用相場ページで解説しています。",
  },
];

const related = [
  { href: "/jikka-katazuke/", label: "実家の片付けの進め方", desc: "親と合意しながら進める段取り" },
  { href: "/seizen-seiri/", label: "生前整理のやり方", desc: "元気なうちに進める持ち物と情報の整理" },
  { href: "/shisetsu-nyukyomae-kazai-seiri/", label: "施設入居前の家財整理", desc: "持ち込む物の選定と残す家財の整理" },
  { href: "/oogata-kagu-shobun/", label: "大型家具の処分方法", desc: "運べない家具の搬出と処分の選択肢" },
  { href: "/service/katazuke-daikou/", label: "片付け代行サービスの選び方", desc: "仕分けから搬出まで任せられる業者" },
  { href: "/cost/price/", label: "片付け・不用品回収の費用相場", desc: "間取り・作業別の費用の考え方" },
  { href: "/nyuin-taiin-ie-seiri/", label: "入院前・退院前に家を整える", desc: "留守中と退院後に備えた片付け" },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "介護に備える部屋の片付け" },
  ],
};
const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  author: { "@type": "Organization", name: "片付けレスキュー編集部" },
  publisher: { "@type": "Organization", name: "片付けレスキュー" },
  datePublished: PUBLISHED,
  dateModified: UPDATED_ISO,
  mainEntityOfPage: `${SITE}${PATH}`,
};

function H2({ id, num, children }: { id: string; num: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-20 text-xl sm:text-2xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5 mt-14">
      <span className="mono text-primary mr-2">{num}</span>
      {children}
    </h2>
  );
}

export default function Page() {
  const toc = [
    { href: "#kiso", label: "1｜介護に備える片付けの基礎知識" },
    { href: "#merit", label: "2｜住環境を整える3つの意味" },
    { href: "#houshin", label: "3｜進め方の全体方針" },
    { href: "#steps", label: "4｜自力で進める住環境整理の5ステップ" },
    { href: "#ng", label: "5｜避けるべき4つの行動" },
    { href: "#gyousha", label: "6｜業者への相談を検討すべき状況" },
    { href: "#faq", label: "7｜よくある質問" },
    { href: "#related", label: "8｜関連記事" },
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <Breadcrumb items={[{ label: "介護に備える部屋の片付け" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">片付けの基礎知識</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">
          介護に備える部屋の片付け｜動線・転倒対策を含む住環境の整え方
        </h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={PUBLISHED}>公開：2026年8月13日</time>
          <span className="w-px h-3 bg-border" />
          <time dateTime={UPDATED_ISO}>更新：{UPDATED}</time>
          <span className="w-px h-3 bg-border" />
          <span>片付けレスキュー編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          親の退院までに家を整えたい、在宅介護が始まる前に転倒しにくい部屋にしておきたいなど、介護をきっかけとした片付けは、通常の片付けと違い、安全な動線づくりと本人の気持ちへの配慮という2つの視点が欠かせません。
        </p>
        <p className="mt-4 text-[15px] leading-8 text-text-secondary">
          この記事では、介護に備える住環境整理の目的と考え方を整理したうえで、自力で進める5つのステップ、本人との関係を損なわないための注意点、業者や専門職に相談すべきサインまでを解説します。これから在宅介護に備えるご家族に役立つ内容です。
        </p>
      </header>

      {/* 結論先出し */}
      <div className="my-8 rounded-2xl border-2 border-primary bg-blue-50 p-5 sm:p-6">
        <p className="font-bold text-primary mb-2">この記事の要点</p>
        <ul className="space-y-2 text-[15px] leading-8 text-text-secondary list-disc pl-5">
          <li>介護前の片付けの目的は物を減らすことではなく「安全な動線」を作ること</li>
          <li>通路の床の物・コード・めくれやすいマットの撤去を最優先とし、費用をかけずに転倒を防止</li>
          <li>本人の同意なく物を動かさない・処分しないのが大原則</li>
          <li>福祉用具や住宅改修が関わる判断は、ケアマネジャー・地域包括支援センターに相談する</li>
        </ul>
      </div>

      <nav aria-label="目次" className="my-10 rounded-2xl border border-border bg-surface-alt p-5 sm:p-6">
        <p className="font-bold text-primary mb-3">Contents</p>
        <ol className="space-y-2 text-sm">
          {toc.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-primary hover:underline font-medium">{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <H2 id="kiso" num="1">介護に備える片付けの基礎知識</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        まず、介護に備える片付けが通常の片付け・断捨離とどう違うのかを整理しておいてください。目的の違いが分かると、優先順位のつけ方が明確になります。
      </p>
      <div className="space-y-6 mb-4">
        {basics.map((c) => (
          <section key={c.title}>
            <h3 className="font-bold text-text-primary mb-2">{c.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{c.body}</p>
          </section>
        ))}
      </div>

      <H2 id="merit" num="2">住環境を整える3つの意味</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        介護前の住環境整理には、本人・介助者・これからの介護生活のそれぞれにとって意味があります。主な意義は次の3つです。
      </p>
      <div className="space-y-4 mb-4">
        {merits.map((m) => (
          <div key={m.title} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">{m.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{m.body}</p>
          </div>
        ))}
      </div>

      <H2 id="houshin" num="3">進め方の全体方針</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        介護に備える片付けの大原則は、「安全に直結する場所を優先し、本人の同意を得ながら、専門職と連携して進める」ことです。家全体を一度に整えようとせず、まず本人が過ごす部屋と動線に範囲を絞ります。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        また、この片付けは家族だけで抱え込む必要はありません。介護保険のサービスを利用している場合は担当のケアマネジャーに、まだの場合は地域包括支援センターに相談してください。物量が多い場合の進め方は<Link href="/jikka-katazuke/" className="text-primary underline underline-offset-2">実家の片付けの進め方</Link>の記事が、本人が元気なうちの整理は<Link href="/seizen-seiri/" className="text-primary underline underline-offset-2">生前整理のやり方</Link>が参考になります。
      </p>

      <H2 id="steps" num="4">自力で進める住環境整理の5ステップ</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        ここからは、実際に手を動かす手順を5つのステップで紹介します。動線を先に整え、収納は後に回し、大型の物は無理に動かさないことが重要です。
      </p>
      <div className="space-y-5 mb-4">
        {steps.map((s, i) => (
          <div key={s.title}>
            <h3 className="font-bold text-text-primary mb-2 flex items-start gap-2">
              <span className="mono text-primary">{String(i + 1).padStart(2, "0")}</span>
              <span>{s.title}</span>
            </h3>
            <p className="text-[15px] leading-8 text-text-secondary pl-7">{s.body}</p>
          </div>
        ))}
      </div>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        整理で出た不用品の手放し方は<Link href="/fuyohin-shobun-route/" className="text-primary underline underline-offset-2">不用品の処分ルート比較</Link>で、自治体の粗大ごみ収集の使い方は<Link href="/guide/municipal-service/" className="text-primary underline underline-offset-2">自治体サービス活用ガイド</Link>で解説しています。粗大ごみの出し方・料金・対象品目は自治体により異なるため、必ずお住まいの市区町村の公式サイトで確認してください。
      </p>

      <H2 id="ng" num="5">避けるべき4つの行動</H2>
      <div className="space-y-4 mb-4">
        {ngActions.map((n) => (
          <div key={n.title} className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
            <h3 className="font-bold text-text-primary mb-2">{n.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{n.body}</p>
          </div>
        ))}
      </div>

      <p className="text-xs leading-6 text-text-secondary mb-4">
        出典：<a href="https://www.mhlw.go.jp/toukei/saikin/hw/k-tyosa/k-tyosa25/dl/05.pdf" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">厚生労働省「2025（令和7）年 国民生活基礎調査の概況」介護の状況（PDF）</a>、<a href="https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20260911/" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">消費者庁「高齢者の家庭内での転倒事故に注意しましょう!」（Vol.696）</a>、<a href="https://www.mhlw.go.jp/content/12300000/000904815.pdf" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">厚生労働省「福祉用具・住宅改修の概要」（令和4年3月・PDF）</a>、<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/kaigo_koureisha/chiiki-houkatsu/index.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">厚生労働省「地域包括ケアシステム」</a>をもとに編集部が要約・作成（2027年1月2日確認）
      </p>

      <H2 id="gyousha" num="6">業者への相談を検討すべき状況</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        次のいずれかに当てはまる場合は、家族だけで無理をせず、片付け業者への相談をご検討ください。仕分けの判断は家族が行い、搬出・処分を業者に任せる分担ができます。
      </p>
      <ul className="space-y-2 mb-6 text-[15px] leading-8 text-text-secondary">
        {judgeSigns.map((s) => (
          <li key={s} className="flex gap-2">
            <span className="text-primary font-bold shrink-0">✓</span>
            <span>{s}</span>
          </li>
        ))}
      </ul>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        業者選びでは、立ち会いのもとで仕分けに対応してくれるかをご確認ください。<Link href="/review/otasuke-usagi/" className="text-primary underline underline-offset-2">お助けうさぎ</Link>などの片付け業者が候補になります。名古屋など各都市の業者は<Link href="/area/nagoya/" className="text-primary underline underline-offset-2">名古屋の片付け業者比較</Link>で紹介しています。
      </p>
      <div className="rounded-2xl border border-border bg-surface-alt p-6 text-center mb-6">
        <p className="text-sm text-text-secondary mb-4">
          依頼先の業者を検討する際は、編集部が特徴・口コミを比較したランキングと費用相場のページもご参照ください。
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-orange-500 text-white font-bold hover:bg-orange-600 transition-colors">
            片付け業者ランキングを見る
          </Link>
          <Link href="/cost/price/" className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-blue-300 text-blue-700 font-bold hover:bg-blue-50 transition-colors">
            費用相場を確認する
          </Link>
        </div>
      </div>

      <H2 id="faq" num="7">よくある質問</H2>
      <div className="space-y-4 mb-4">
        {faqs.map((f) => (
          <div key={f.q} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">Q. {f.q}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">A. {f.a}</p>
          </div>
        ))}
      </div>

      <H2 id="related" num="8">関連記事</H2>
      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        {related.map((r) => (
          <Link key={r.href} href={r.href} className="rounded-2xl border border-border bg-surface p-5 hover:border-primary transition-colors">
            <p className="font-bold text-primary mb-1">{r.label}</p>
            <p className="text-sm text-text-secondary">{r.desc}</p>
          </Link>
        ))}
      </div>

      <p className="text-xs text-text-muted">
        本記事は一般的な知識の提供を目的としたもので、介護・医療・介護保険制度に関する個別の助言を行うものではありません。福祉用具・住宅改修・介護サービスに関わる判断は、担当のケアマネジャー、地域包括支援センター、またはお住まいの自治体の介護保険窓口にご相談ください。粗大ごみの出し方・料金・対象品目は自治体により異なるため、必ずお住まいの市区町村の案内をご確認ください。
      </p>
    </article>
  );
}
