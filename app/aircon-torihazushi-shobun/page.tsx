import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const SITE = "https://katazuke-rescue.com";
const PATH = "/aircon-torihazushi-shobun/";
const TITLE = "エアコンの取り外しと処分の流れ｜自分で行う範囲と業者に任せる範囲";
const DESC =
  "エアコンは家電リサイクル法の対象品目で、取り外しには冷媒ガスの回収作業（ポンプダウン）が必要なため、原則として専門業者への依頼が安全です。処分ルート（買い替え時の販売店引き取り・指定引取場所・取り外し込みの回収業者）の違い、依頼前に自分でできる準備の5ステップ、避けるべき行動、業者選びの注意点までを解説します。";
const PUBLISHED = "2026-08-16";
const UPDATED = "2026-12-05";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const basics = [
  {
    title: "エアコンは家電リサイクル法の対象。粗大ごみには出せない",
    body: "家電リサイクル法（特定家庭用機器再商品化法）は、家庭用の「エアコン」「テレビ」「電気冷蔵庫・電気冷凍庫」「電気洗濯機・衣類乾燥機」の4品目をリサイクルの対象としています。名古屋市は、この4品目を市では収集しないと案内しています。同市の案内では、壁掛式・床置式・マルチエアコン（いずれも室外機を含む）とウインド型エアコンが対象で、天井や壁に埋め込む型、天吊り型、パッケージエアコンなどは対象外です。法律は、排出する消費者に、収集・運搬や再商品化等をする者へ適切に引き渡し、求めに応じて料金を支払うことを求めています（第6条）。リサイクル料金はメーカーや品目により異なるため、具体的な金額は公式の案内や見積もりで確認してください。制度全体の枠組みは家電リサイクル法対象品目の処分方法の記事で解説しています。",
  },
  {
    title: "取り外しには冷媒ガスの回収作業（ポンプダウン）が必要",
    body: "製品評価技術基盤機構（NITE）は、エアコンの移設などの工事では、配管や室内機に残っている冷媒ガスを室外機に集めて一時的に保管する作業（ポンプダウン）を行うと説明しています。十分な知識を持たずにこの作業を行うと、室外機のコンプレッサーに空気が混入して異常な高温高圧となり、室外機が破裂するおそれ、潤滑油が発火（爆発）するおそれがあるとしています。NITEは、設置・整備・移設・撤去の工事は専門の知識や資格を持った業者に依頼するよう呼びかけています。この記事で「自分で行う」と位置づけるのは、工事ではなく依頼前の準備です。",
  },
  {
    title: "処分ルートは「買い替え時の販売店」「指定引取場所」「取り外し込みの回収業者」の3系統",
    body: "エアコンの主な手放し方は3つあります。1つ目は、買い替え時に新しいエアコンを購入する販売店や、そのエアコンを購入した販売店に引き取りを依頼する方法です。2つ目は、郵便局で家電リサイクル券の手続きをして、自分で指定引取場所へ持ち込む方法で、取り外し工事は別に手配します。購入店に依頼できない場合の処分方法は、市区町村が案内しています。3つ目は、取り外しから収集までを一括で任せられる業者への依頼です。この場合は、家庭の廃棄物を回収するのに必要な市区町村の許可や委託があるかを確認してください。それぞれ手間と費用の負担が異なるため、状況に応じてお選びください。",
  },
];

const merits = [
  {
    title: "買い替えなら「販売店に取り外し・引き取りまで依頼」が基本",
    body: "新しいエアコンへの買い替えと同時に処分する場合は、購入する販売店に古いエアコンの引き取りを依頼できます。家電リサイクル法第9条は、小売業者は、対象機器の小売販売に際して同じ種類の機器の廃棄物の引き取りを求められたときは、正当な理由がある場合を除き、排出する場所で引き取らなければならないと定めています。取り外し工事をあわせて頼めるかは販売店に確認してください。手続きや費用の内訳は販売店により異なるため、購入時に見積もりでご確認ください。",
  },
  {
    title: "処分だけなら「取り外し工事の手配」を忘れずに",
    body: "買い替えを伴わず処分だけしたい場合は、取り外し工事を誰が行うかを先に決める必要があります。家電リサイクル法第9条は、小売業者は自らが過去に販売した機器の廃棄物の引き取りを求められたときも引き取らなければならないと定めているため、まず購入した販売店に相談できます。ほかに、エアコン工事業者に取り外しのみを依頼する、取り外し込みで回収する許可のある業者に任せる、といった選択肢があります。リサイクルの引き渡しだけ自分で行う場合も、「取り外し→引き渡し」の順番で段取りを組んでください。",
  },
  {
    title: "引っ越し・退去・部屋の片付けと重なるなら一括依頼が効率的",
    body: "退去期限が迫っている、部屋全体の不用品も処分したい、といった状況では、エアコンの取り外しと他の不用品の回収をまとめて依頼できる業者を選ぶと手配が1回で済みます。引っ越し前の荷物整理は引っ越し前の断捨離の記事、退去時の段取りは退去前の片付けの記事で詳しく解説しています。まとめて依頼する場合も、家庭の廃棄物の回収には市区町村の一般廃棄物処理業の許可や委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できない（環境省）ことを踏まえ、業者の許可をご確認ください。",
  },
];

const steps = [
  {
    title: "メーカー・型番・設置年数を確認する",
    body: "室内機の下面や側面に貼られたシールで、メーカー名・型番・製造年を確認します。リサイクル料金はメーカーや品目により異なり、家電リサイクル券センターのサイトではメーカーや品目から料金を検索できます。見積もりを依頼するときも型番を伝えてください。買取を検討する場合に備えて、動作状況（冷える・異音の有無など）もあわせてメモしておいてください。",
  },
  {
    title: "買い替えか処分のみかを決め、依頼ルートを整理する",
    body: "「新しいエアコンに買い替える」のか「処分だけしたい」のかで、最適な依頼先が変わります。買い替えなら販売店への一括依頼が基本、処分のみなら取り外し工事と引き渡しの組み合わせを考えます。方針が決まらないまま問い合わせると、見積もりの前提が揃わず、適切に比較できません。家族と共有している部屋であれば、この段階で処分の合意も取っておいてください。",
  },
  {
    title: "室内機・室外機の設置状況を写真に撮る",
    body: "室内機の設置位置（高さ・周囲の家具）と、室外機の設置場所（ベランダ置き・壁掛け・屋根置き・地面置き）を写真に撮ります。設置状況は見積もりの前提になるため、写真とあわせて事前に伝えてください。配管が通っている壁の穴の位置や、室外機までの距離も分かる範囲で控えておくと伝えやすくなります。",
  },
  {
    title: "依頼先を比較する",
    body: "販売店・エアコン工業者・不用品回収業者など、候補となる依頼先に型番と設置状況の写真を添えて見積もりを依頼し、比較します。確認すべきは、取り外し工事費・リサイクルに関わる費用・収集運搬の扱いが見積もりにどう含まれているか、追加費用が発生する条件（高所作業・配管の状況など）は何か、という内訳です。金額の総額だけでなく、内訳が明確かどうかも比べてください。",
  },
  {
    title: "作業当日の立ち会い準備をする",
    body: "取り外し当日は、作業者が室内機と室外機の両方にアクセスできるよう、周辺の物を片付けておきます。ベランダの室外機周りに植木鉢や物置がある場合は移動しておいてください。作業後は、壁の配管穴の処理（キャップやパテ埋め）がされているか、その場で確認してください。",
  },
];

const ngActions = [
  {
    title: "知識のないまま配管を切断・取り外しする",
    body: "NITEは、使用者がエアコンを取り外していたところ室外機が破裂し負傷した事故を紹介し、室外機のコンプレッサーに空気が混入して破裂したものと説明しています。エアコンの工事には専門の知識や電気工事士の資格を要するものがあり、NITEは、専門の知識を持たない人が「無謀なDIY」で作業すると破裂や発火などの事故に至るおそれがあるとしています。取り外しは専門業者に依頼してください。",
  },
  {
    title: "冷媒ガスを大気中に放出する",
    body: "NITEは、家庭用エアコンの冷媒ガスに使われているフロン類はオゾン層破壊や地球温暖化に悪影響を与えるため、家電リサイクル法において回収が義務づけられているとしています。環境省も、環境対策を行わずに廃家電を壊すと、フロンガスや鉛などの有害物質が環境中に放出されると注意を呼びかけています。冷媒を逃がさない取り外しは、購入先の販売店やメーカーのサービス窓口、専門の業者に相談してください。",
  },
  {
    title: "取り外した室外機・室内機を屋外に放置する",
    body: "「とりあえず外してベランダや庭に置いておく」ことは避け、取り外しと引き渡しは間を空けず、一連の段取りとして計画してください。買取を考えている場合は、雨風にさらさないようにしてください。ベランダの安全確保についてはベランダ片付けの記事も参考になります。",
  },
  {
    title: "「無料回収」をうたう業者に安易に引き渡す",
    body: "環境省は、無許可の廃棄物回収業者が回収した廃家電や粗大ごみが不法投棄された事例が報告されていること、高額な処理料金を請求された事例もあることを挙げ、無許可の回収業者を利用しないよう呼びかけています。家庭の廃棄物を回収するには、市区町村の一般廃棄物処理業の許可や委託が必要です。不安を感じたら、消費者ホットライン188や自治体の窓口に相談できます。詳しくは無料回収の注意点の記事にまとめています。",
  },
];

const judgeSigns = [
  "エアコンの取り外しが必要だが、工事の経験がない",
  "室外機が壁掛け・屋根置きなど高所にあり、自分では手が出せない",
  "退去や引っ越しの期限までに、取り外しと処分を終える必要がある",
  "エアコン以外の不用品もまとめて処分したい",
  "古いエアコンが複数台あり、手配を1回で済ませたい",
];

const faqs = [
  {
    q: "エアコンは自分で取り外して粗大ごみに出せますか？",
    a: "エアコンは家電リサイクル法の対象品目のため、粗大ごみとしては出せません。名古屋市のように、市では収集しないと案内している自治体もあります。また、NITEは、知識のないままポンプダウン作業を行うと室外機が破裂するおそれがあるとして、取り外しなどの工事は専門の知識や資格を持った業者に依頼するよう呼びかけています。処分は販売店への引き取り依頼や、リサイクルの手続きをしたうえでの引き渡しなど、制度に沿ったルートで行ってください。",
  },
  {
    q: "処分費用はいくらかかりますか？",
    a: "リサイクルに関わる費用はメーカーや手続きの窓口により異なり、取り外し工事費も設置状況（高所作業や配管の状態など）で変わるため、一律の金額は示せません。買い替えなら販売店に、処分のみなら工業者や回収業者に、型番と設置状況を伝えて見積もりを取るのが確実です。内訳（工事費・リサイクル関連費・収集運搬）が明確な見積もりを比較してください。費用の考え方は費用相場ページも参考にしてください。",
  },
  {
    q: "まだ使えるエアコンは売れますか？",
    a: "年式が新しく動作に問題がないエアコンは、リサイクルショップや買取業者で買取対象になる場合があります。ただし取り外し工事が必要な点は同じで、買取時の取り外し対応は業者により異なります。査定時に「設置中か取り外し済みか」を必ず伝えてください。買取と処分を組み合わせる考え方は、片付けと買取の併用の記事で解説しています。",
  },
  {
    q: "引っ越しでエアコンを移設するか処分するか迷っています。",
    a: "移設には取り外し・運搬・再設置の工事が必要です。使用年数・新居の設置環境・移設と買い替えの総費用を比較して判断してください。判断に迷う場合は、引っ越し業者やエアコン工業者に両方の見積もりを出してもらい比較してください。引っ越し前の荷物整理全体は引っ越し前の断捨離の記事が参考になります。",
  },
];

const related = [
  { href: "/kaden-recycle-shobun/", label: "家電リサイクル法対象品目の処分", desc: "冷蔵庫・洗濯機など4品目の処分ルート" },
  { href: "/fuyohin-shobun-route/", label: "不用品の処分ルート比較", desc: "売る・譲る・回収の使い分け" },
  { href: "/muryou-kaishuu-chuui/", label: "無料回収の注意点", desc: "無許可業者のリスクと相談先" },
  { href: "/service/hikkoshi/", label: "引っ越し時の不用品処分", desc: "退去までに間に合わせる段取り" },
  { href: "/review/kurashi-market/", label: "くらしのマーケットの評判", desc: "エアコン取り外し工事の比較にも" },
  { href: "/area/nagoya/", label: "名古屋の片付け業者比較", desc: "名古屋から依頼できる業者の比較" },
  { href: "/kisetsu-kaden-hokan-shobun/", label: "季節家電を保管するか手放すかの判断", desc: "しまう前の見直しと手放し方" },
];

const sources = [
  { href: "https://laws.e-gov.go.jp/law/410AC0000000097", label: "e-Gov法令検索「特定家庭用機器再商品化法」第6条・第9条" },
  { href: "https://www.city.nagoya.jp/kurashi/gomi/1012183/1035059/1012216/1012224.html", label: "名古屋市「家電リサイクル法対象機器」" },
  { href: "https://www.rkc.aeha.or.jp/consumer/", label: "一般財団法人家電製品協会 家電リサイクル券センター「消費者の方へ」" },
  { href: "https://www.nite.go.jp/data/000141374.pdf", label: "製品評価技術基盤機構（NITE）「「無謀な DIY」が招く危険 ～ エアコンと除湿機の事故 ～」（2022年6月30日・PDF）" },
  { href: "https://www.env.go.jp/recycle/kaden/tv-recycle/qa.html", label: "環境省「廃棄物の処分に「無許可」の回収業者を利用しないでください！」" },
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
    { "@type": "ListItem", position: 2, name: "エアコンの取り外しと処分の流れ" },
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
  dateModified: UPDATED,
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
    { href: "#kiso", label: "1｜エアコン処分の基礎知識" },
    { href: "#merit", label: "2｜状況別・処分ルートの選び方" },
    { href: "#houshin", label: "3｜取り外し・処分の全体方針" },
    { href: "#steps", label: "4｜依頼前に自分でできる準備5ステップ" },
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

      <Breadcrumb items={[{ label: "エアコンの取り外しと処分の流れ" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">片付けの基礎知識</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">
          エアコンの取り外しと処分の流れ｜自分で行う範囲と業者に任せる範囲
        </h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={PUBLISHED}>公開：2026年8月16日</time>
          <span className="w-px h-3 bg-border" />
          <time dateTime={UPDATED}>更新：2026年12月5日</time>
          <span className="w-px h-3 bg-border" />
          <span>片付けレスキュー編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          エアコンの処分は、他の家電と異なり「取り外し工事」の工程が必ず必要になります。取り外しには冷媒ガスの回収という専門作業が伴い、また家電リサイクル法の対象品目であるため、粗大ごみとして出すこともできません。
        </p>
        <p className="mt-4 text-[15px] leading-8 text-text-secondary">
          この記事では、エアコン処分の制度上の位置づけ、取り外しを業者に任せるべき理由、状況別の処分ルートの選び方、依頼前に自分でできる準備、避けるべき行動までを解説します。
        </p>
      </header>

      {/* 結論先出し */}
      <div className="my-8 rounded-2xl border-2 border-primary bg-blue-50 p-5 sm:p-6">
        <p className="font-bold text-primary mb-2">この記事の要点</p>
        <ul className="space-y-2 text-[15px] leading-8 text-text-secondary list-disc pl-5">
          <li>エアコンは家電リサイクル法の対象品目であり、粗大ごみには出せず、制度に沿った引き渡しが必要</li>
          <li>取り外しは冷媒ガスの回収（ポンプダウン）を伴う専門作業のため、工事は専門業者に依頼</li>
          <li>買い替えなら販売店へ一括依頼、処分のみなら「取り外し工事＋引き渡し」の段取りを組む</li>
          <li>依頼者が行うのは準備（型番の確認・設置状況の撮影・依頼先の比較）</li>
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

      <H2 id="kiso" num="1">エアコン処分の基礎知識</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        まず、エアコンの処分が制度上どう位置づけられているか、取り外しが専門作業とされる理由をご説明します。
      </p>
      <div className="space-y-6 mb-4">
        {basics.map((c) => (
          <section key={c.title}>
            <h3 className="font-bold text-text-primary mb-2">{c.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{c.body}</p>
          </section>
        ))}
      </div>

      <H2 id="merit" num="2">状況別・処分ルートの選び方</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        買い替えか、処分のみか、部屋全体の片付けと重なるかによって、適したルートが異なります。ご自身の状況に照らしてご確認ください。
      </p>
      <div className="space-y-4 mb-4">
        {merits.map((m) => (
          <div key={m.title} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">{m.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{m.body}</p>
          </div>
        ))}
      </div>

      <H2 id="houshin" num="3">取り外し・処分の全体方針</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        基本方針は、取り外し工事を専門業者に依頼し、処分は家電リサイクル法の枠組みに沿って引き渡すことです。依頼者は情報の整理と依頼先の比較を担います。この方針に沿って進めることで、事故のリスクと制度上のトラブルを避けられます。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        家電リサイクル法の対象4品目（エアコン・テレビ・冷蔵庫/冷凍庫・洗濯機/衣類乾燥機）に共通する処分の枠組みは<Link href="/kaden-recycle-shobun/" className="text-primary underline underline-offset-2">家電リサイクル法対象品目の処分方法</Link>で解説しています。エアコン以外の不用品も含めた処分ルート全体の整理は<Link href="/fuyohin-shobun-route/" className="text-primary underline underline-offset-2">不用品の処分ルート比較</Link>を、業者と自治体の使い分けは<Link href="/jichitai-gyousha-tsukaiwake/" className="text-primary underline underline-offset-2">自治体回収と業者回収の使い分け</Link>を参考にしてください。
      </p>

      <H2 id="steps" num="4">依頼前に自分でできる準備5ステップ</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        取り外し工事は業者に依頼する一方、依頼前の準備はご自身で進められます。この準備によって、見積もりの精度と当日の作業の円滑さが左右されます。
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

      <H2 id="ng" num="5">避けるべき4つの行動</H2>
      <div className="space-y-4 mb-4">
        {ngActions.map((n) => (
          <div key={n.title} className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
            <h3 className="font-bold text-text-primary mb-2">{n.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{n.body}</p>
          </div>
        ))}
      </div>

      <H2 id="gyousha" num="6">業者への相談を検討すべき状況</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        次のいずれかに当てはまる場合は、業者への相談をご検討ください。型番と設置状況の写真があれば、電話やフォームからでも具体的な相談ができます。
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
        エアコンの取り外し工事を単体で依頼したい場合は、地域の業者を口コミで比較できる<Link href="/review/kurashi-market/" className="text-primary underline underline-offset-2">くらしのマーケット</Link>を利用できます。部屋全体の不用品とまとめて処分したい場合は<Link href="/service/fuyohin/" className="text-primary underline underline-offset-2">不用品回収業者の選び方</Link>を参考に、対応範囲を確認してご依頼ください。お住まいの地域の業者選びは<Link href="/area/fukuoka/" className="text-primary underline underline-offset-2">福岡の片付け業者比較</Link>など各エリアページも参考になります。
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

      <div className="rounded-2xl border border-border bg-surface-alt p-5 mb-6">
        <p className="font-bold text-text-primary mb-2 text-sm">参考にした公的機関・公式の情報（2026年12月5日確認）</p>
        <ul className="space-y-1 text-xs leading-6 text-text-secondary list-disc pl-5">
          {sources.map((x) => (
            <li key={x.href}>
              <a href={x.href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">{x.label}</a>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs text-text-muted">
        本記事は一般的な知識の提供を目的としたものです。家電リサイクル法に基づく手続き・費用や取り外し工事の内容は、メーカー・販売店・設置状況・地域により異なるため、依頼前に必ず公式の案内や見積もりでご確認ください。不用品の処分を伴う依頼では、廃棄物の処理に必要な許可を確認できる業者をお選びください。
      </p>
    </article>
  );
}
