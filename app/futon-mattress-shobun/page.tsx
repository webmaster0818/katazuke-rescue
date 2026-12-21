import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const SITE = "https://katazuke-rescue.com";
const PATH = "/futon-mattress-shobun/";
const TITLE = "布団・マットレスの処分方法｜手間の少ない捨て方とルート別の使い分け";
const DESC =
  "布団・マットレスの処分は、自治体の粗大ごみが基本ルートですが、スプリング入りマットレスは扱いが特殊な場合があります。粗大ごみ・買い替え時の引き取り・回収業者などルート別の使い分け、申し込みから搬出までの5ステップ、避けるべき行動、業者に頼むべきケースまでを解説します。";
const PUBLISHED = "2026-08-12";
const UPDATED = "2026-12-06";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const basics = [
  {
    title: "布団・マットレスは「粗大ごみ」扱いが基本",
    body: "たとえば新宿区は、粗大ごみの対象を「一辺の長さがおおむね30cmを超える家具、寝具、電気製品（家電リサイクル品以外）、自転車など」とし、「解体しても粗大ごみでお出しください」と案内しています。粗大ごみの基準・料金・申し込み方法は自治体によって異なり、切断した寝具の扱いも同じではないため、必ずお住まいの市区町村の公式サイトで確認してください。",
  },
  {
    title: "スプリング入りマットレスは扱いが特殊な場合がある",
    body: "内部に金属のスプリング（ばね）が入ったマットレスは、自治体によって扱いが分かれます。千葉市は、コイルスプリングまたはポケットコイルが入った製品（マットレス、椅子、ソファ等）を「適正処理困難物」とし、粗大ごみとして収集していません。名古屋市は粗大ごみとして受け付けたうえで、ばねが複雑に絡み合った構造のため処理が非常に難しい品目であるとして、一部の区では専用の車両で別に収集しています。収集しない自治体での出し先は、その自治体の案内に従ってください。処分前にマットレスの種類（スプリング入りか、ウレタンなどのノンスプリングか）をご確認ください。",
  },
  {
    title: "売る・譲る場合は、受け取る側の条件を先に確認します",
    body: "使用済みの布団・マットレスを買い取るか、受け入れるかは、店や受け取る側の条件によって決まります。売る場合について環境省は、古物商の許可を有し、信用できる業者に中古品としての買取りを依頼するよう案内しています。状態のよい物を譲りたい場合は、地域の掲示板サービスや知人への譲渡など、相手が状態を了解したうえで受け取れる方法が向いています。",
  },
];

const routes = [
  {
    title: "自治体の粗大ごみ収集に申し込む（基本ルート）",
    body: "新宿区の場合は、電話またはインターネットで申し込み、料金に相当する処理券をコンビニエンスストア等で購入して貼り、当日の朝に申し込んだ場所へ出す流れです。申し込みから収集日まで日数がかかる場合があるため、引っ越しなど期限がある場合は早めの申し込みが重要です。料金・手順・出せる品目は自治体により異なるので、必ず公式サイトで確認してください。",
  },
  {
    title: "自治体の処理施設に自分で持ち込む",
    body: "自治体によっては、ごみ処理施設への自己搬入を受け付けている場合があります。収集を待たずに処分できる一方、車両が必要で、受付日時・事前予約の要否・搬入条件が自治体ごとに決まっています。スプリングマットレスの受け入れ可否も施設・自治体によって異なるため、持ち込み前に必ずご確認ください。",
  },
  {
    title: "買い替え時に販売店の引き取りサービスを使う",
    body: "布団やマットレスを新しく購入する際、店舗によっては古い寝具の引き取りサービスを行っている場合があります。配達と同時に引き取ってもらえれば、搬出の手間が最小で済みます。ただし、引き取りの有無・条件・料金は店舗によって異なります。購入前に引き取りの可否を確認しておいてください。",
  },
  {
    title: "不用品回収業者にまとめて依頼する",
    body: "日時を指定して部屋からの搬出ごと任せたい場合や、布団・マットレス以外にも処分したい物がある場合は、必要な許可を持つ不用品回収業者への依頼が便利です。環境省は、家庭の廃棄物を回収するには市区町村の「一般廃棄物処理業許可」や委託が必要で、「産業廃棄物処理業の許可」や「古物商の許可」では回収できないと案内しています。特に、階段しかない住居からのダブルサイズのマットレス搬出などは、自力では危険を伴います。費用は物量・搬出条件により異なるため、見積もりで内訳を確認し、複数社を比較することをおすすめします。",
  },
];

const steps = [
  {
    title: "マットレスの種類と自治体ルールを確認する",
    body: "まず、処分したい物がスプリング入りマットレスかどうかを確認します（重量感やタグの表記、製品情報で判断できます）。次に、お住まいの自治体の公式サイトで、布団・マットレスの扱い（粗大ごみ対象か、スプリング入りの扱い、料金、申し込み方法）を確認します。この2つの確認で、選べるルートが確定します。",
  },
  {
    title: "処分ルートを決めて申し込む",
    body: "確認結果と自分の状況（期限・運搬手段・他の不用品の有無）から、自治体収集・持ち込み・販売店引き取り・回収業者のいずれかを選び、申し込みます。自治体の粗大ごみは収集日まで日数がかかることがあるため、退去日など期限がある場合は逆算して早めに動いてください。段取りの立て方は退去前の片付けの記事も参考になります。",
  },
  {
    title: "処理券の購入など、指定された手続きを済ませる",
    body: "自治体収集の場合は、コンビニなどで案内された金額の粗大ごみ処理券を購入し、氏名や受付番号など指定された事項を記入して、見えやすい位置に貼ります。持ち込みの場合は予約や必要書類を確認します。手続きの詳細は自治体により異なるため、申し込み時の案内に従ってください。",
  },
  {
    title: "搬出しやすいようにまとめ、指定日時・場所に出す",
    body: "布団は布団袋やひもで縛るとコンパクトになり、運びやすくなります。マットレスは無理に折り曲げず、通路や階段の幅を確認してから搬出経路を決めてください。大型マットレスの搬出は2人以上で行い、壁や手すりを傷つけないよう注意が必要です。指定の収集日時・場所のルールを守って出せば完了です。",
  },
  {
    title: "期限に間に合わない・運べない場合は回収業者に切り替える",
    body: "「収集日が退去日に間に合わない」「自力で搬出できない」と分かった時点で、無理をせず回収業者への依頼に切り替えてください。搬出から運搬まで任せられるため、体力面・安全面のリスクを避けられます。依頼時は許可の有無と見積もりの内訳を確認し、極端に安い「無料回収」の勧誘は避けてください。",
  },
];

const ngActions = [
  {
    title: "自治体ルールを確認せずに集積所へ出す",
    body: "布団やマットレスを粗大ごみとする自治体では、通常のごみ集積所に出しても収集されません。環境省も、廃家電や粗大ごみなどの廃棄物は、お住まいの市区町村が案内するルールで処分するよう案内しています。必ず自治体の案内に沿った方法で出してください。",
  },
  {
    title: "スプリングマットレスを自分で解体しようとする",
    body: "スプリングマットレスを切断・解体する方法が紹介されることがありますが、解体しても出し先の問題は残ります。千葉市はコイルスプリング単体、ポケットコイル単体も「適正処理困難物」として市で収集していません。解体する前に、自治体の案内で出し方を確認してください。",
  },
  {
    title: "「無料回収」をうたう許可不明の業者に渡す",
    body: "環境省は、チラシやホームページで示される「産業廃棄物処理業の許可」や「古物商の許可」では、家庭の廃棄物は回収できないと案内しています。回収を依頼する場合は、必要な許可と料金の内訳を確認できる業者を選んでください。見分け方は違法業者の見分け方の記事で解説しています。",
  },
  {
    title: "収集日直前・退去直前まで手続きを先送りする",
    body: "自治体の粗大ごみは申し込みから収集まで日数がかかることがあります。処分が決まった時点で、まず申し込みだけでも済ませておくのが確実です。",
  },
];

const judgeSigns = [
  "退去・引っ越しの期限があり、自治体の収集日では間に合わない",
  "階段しかない住居や狭い通路からの搬出で、自力では運び出せない",
  "スプリングマットレスが自治体で収集対象外とされ、持ち込みも難しい",
  "布団・マットレス以外にも、家具や家電などまとめて処分したい物がある",
  "高齢や体調の事情で、重い寝具の搬出作業自体が難しい",
];

const faqs = [
  {
    q: "布団を可燃ごみとして出すことはできますか？",
    a: "自治体によります。たとえば新宿区は寝具を粗大ごみの対象とし、解体しても粗大ごみで出すよう案内しています。お住まいの市区町村の公式サイトでルールを確認し、認められている場合のみ検討してください。",
  },
  {
    q: "マットレスの処分費用はいくらくらいかかりますか？",
    a: "自治体の粗大ごみ料金は自治体・品目区分により異なり、回収業者の料金は物量・搬出条件により異なるため、一律の金額は言えません。自治体の料金は、各自治体の手数料一覧や申し込み時の案内で確認できます。回収業者に依頼する場合は、複数社の見積もりで内訳を比較するのが確実です。費用の考え方は当サイトの費用相場ページも参考にしてください。",
  },
  {
    q: "まだ使える布団やマットレスを寄付・譲渡できますか？",
    a: "受け入れの可否は、店や団体ごとの条件によります。使用済み品を譲る場合は、地域の掲示板サービスや知人への譲渡など、相手が状態を了解したうえで受け取れる方法が適しています。受け入れ条件は先方によって異なるため、事前にご確認ください。",
  },
  {
    q: "カビが生えた布団・マットレスはどう処分すればよいですか？",
    a: "カビが生えていても、処分ルート自体は通常と同じ（自治体の粗大ごみや回収業者への依頼）です。搬出時にカビの胞子を吸い込んだり撒き散らしたりしないよう、袋や布団袋で覆ってから運ぶことをおすすめします。部屋のカビの掃除は、部屋のカビ掃除の記事も参考にしてください。",
  },
];

const sources = [
  { href: "https://www.city.shinjuku.lg.jp/seikatsu/file09_01_00016.html", label: "新宿区「粗大ごみの出し方」" },
  { href: "https://www.city.chiba.jp/kankyo/junkan/shushugyomu/sodaigomitesuryo.html", label: "千葉市「粗大ごみ処理手数料一覧」" },
  { href: "https://www.city.nagoya.jp/kurashi/gomi/1012183/1035058/1012184/1050604.html", label: "名古屋市「スプリングマットレスの収集方法」" },
  { href: "https://www.env.go.jp/recycle/kaden/tv-recycle/qa.html", label: "環境省「廃棄物の処分に「無許可」の回収業者を利用しないでください！」" },
];

const related = [
  { href: "/fuyohin-shobun-route/", label: "不用品の処分ルート比較", desc: "自治体・売却・譲渡・回収業者の使い分け" },
  { href: "/kaden-recycle-shobun/", label: "家電リサイクル法対象品の処分方法", desc: "冷蔵庫・洗濯機などの正しい捨て方" },
  { href: "/kabi-seisou/", label: "部屋のカビ掃除と再発防止", desc: "カビの生えた寝具まわりの環境改善" },
  { href: "/taikyo-katazuke/", label: "退去前の片付けの段取り", desc: "期限から逆算する処分スケジュール" },
  { href: "/guide/municipal-service/", label: "自治体サービス活用ガイド", desc: "粗大ごみ収集の使い方と注意点" },
  { href: "/service/fuyohin/", label: "不用品回収業者の選び方", desc: "搬出ごと任せられる業者の選び方" },
  { href: "/beads-cushion-shobun/", label: "ビーズクッションの処分方法", desc: "中身を出さない捨て方と13市区の区分" },
  { href: "/dendou-bed-shobun/", label: "電動ベッドの処分方法", desc: "8市区の手数料とレンタル品の確認" },
  { href: "/zabuton-shobun/", label: "座布団の処分方法", desc: "14市区の区分と5枚まで1点の数え方" },
  { href: "/sunoko-shobun/", label: "すのこの処分方法", desc: "1畳分・1枚・一束の数え方と手数料" },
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
    { "@type": "ListItem", position: 2, name: "布団・マットレスの処分方法" },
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
    { href: "#kiso", label: "1｜布団・マットレス処分の基本知識" },
    { href: "#route", label: "2｜処分ルート4つの使い分け" },
    { href: "#houshin", label: "3｜ルート選びの全体方針" },
    { href: "#steps", label: "4｜処分までの5ステップ" },
    { href: "#ng", label: "5｜避けるべき4つの行動" },
    { href: "#gyousha", label: "6｜回収業者に頼んだほうがよいケース" },
    { href: "#faq", label: "7｜よくある質問" },
    { href: "#related", label: "8｜関連記事" },
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <Breadcrumb items={[{ label: "布団・マットレスの処分方法" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">片付けの基礎知識</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">
          布団・マットレスの処分方法｜手間の少ない捨て方とルート別の使い分け
        </h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={PUBLISHED}>公開：2026年8月12日</time>
          <span className="w-px h-3 bg-border" />
          <time dateTime={UPDATED}>更新：2026年12月6日</time>
          <span className="w-px h-3 bg-border" />
          <span>片付けレスキュー編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          布団・マットレスは、かさばる、重い、売れにくいという特徴があり、ごみの区分や搬出方法に迷いやすい代表的な品目です。特にスプリング入りマットレスは、自治体によって扱いが分かれるため注意が必要です。
        </p>
        <p className="mt-4 text-[15px] leading-8 text-text-secondary">
          この記事では、布団・マットレス処分の基本知識、4つの処分ルートの使い分け、申し込みから搬出までの5ステップ、避けるべき行動、回収業者に頼んだほうがよいケースまでを解説します。
        </p>
      </header>

      {/* 結論先出し */}
      <div className="my-8 rounded-2xl border-2 border-primary bg-blue-50 p-5 sm:p-6">
        <p className="font-bold text-primary mb-2">この記事の要点</p>
        <ul className="space-y-2 text-[15px] leading-8 text-text-secondary list-disc pl-5">
          <li>布団・マットレスは自治体の粗大ごみが基本ルートで、料金・手順は自治体により異なる</li>
          <li>スプリング入りマットレスは収集対象外・別扱いの自治体もあるため、種類の確認が最初の一歩</li>
          <li>使用済みの寝具は買取が成立しにくいため、処分を前提にルートを検討</li>
          <li>期限が迫っている・自力で搬出できない場合は、許可のある回収業者への依頼が確実</li>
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

      <H2 id="kiso" num="1">布団・マットレス処分の基本知識</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        ルートを選ぶ前に、布団・マットレスという品目の特徴を3つ押さえておいてください。この3点を把握しておくことで、処分時のトラブルの多くを避けられます。
      </p>
      <div className="space-y-6 mb-4">
        {basics.map((c) => (
          <section key={c.title}>
            <h3 className="font-bold text-text-primary mb-2">{c.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{c.body}</p>
          </section>
        ))}
      </div>

      <H2 id="route" num="2">処分ルート4つの使い分け</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        布団・マットレスの処分ルートは、大きく次の4つです。費用を抑えたいか、手間を減らしたいか、期限があるかで選び方が変わります。
      </p>
      <div className="space-y-4 mb-4">
        {routes.map((r) => (
          <div key={r.title} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">{r.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{r.body}</p>
          </div>
        ))}
      </div>

      <H2 id="houshin" num="3">ルート選びの全体方針</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        ルートは、期限・運搬手段・ほかの不用品の有無で選びます。料金は自治体・店舗・業者ごとに異なるため、候補のルートそれぞれで公式の案内や見積もりを確認してください。どのルートでも、最初に行うことは「スプリングの有無の確認」と「自治体ルールの確認」の2つで変わりません。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        なお、引っ越しや退去に伴う処分では、布団・マットレス以外の不用品も一緒に出ることがほとんどです。全体の段取りは<Link href="/taikyo-katazuke/" className="text-primary underline underline-offset-2">退去前の片付け</Link>、品目ごとのルートの使い分けは<Link href="/fuyohin-shobun-route/" className="text-primary underline underline-offset-2">不用品の処分ルート比較</Link>で解説しています。
      </p>

      <H2 id="steps" num="4">処分までの5ステップ</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        実際の処分は、次の5ステップで進めます。確認を先に行い、手続きは早めに進めることが重要です。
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

      <H2 id="gyousha" num="6">回収業者に頼んだほうがよいケース</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        次のようなケースでは、自治体ルートにこだわらず、必要な許可を持つ不用品回収業者への依頼をご検討ください。搬出・運搬・処分まで一括で任せられるのが業者依頼の利点です。
      </p>
      <ul className="space-y-2 mb-6 text-[15px] leading-8 text-text-secondary">
        {judgeSigns.map((s) => (
          <li key={s} className="flex gap-2">
            <span className="text-primary font-bold shrink-0">✓</span>
            <span>{s}</span>
          </li>
        ))}
      </ul>
      <div className="rounded-2xl border border-border bg-surface-alt p-6 text-center mb-6">
        <p className="text-sm text-text-secondary mb-4">
          依頼先の業者を検討する際は、編集部が特徴・口コミを比較したランキングと費用相場のページもご参照ください。
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-orange-500 text-white font-bold hover:bg-orange-600 transition-colors">
            不用品回収業者ランキングを見る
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
        <p className="font-bold text-text-primary mb-2 text-sm">参考にした公的機関・公式の情報（2026年12月6日確認）</p>
        <ul className="space-y-1 text-xs leading-6 text-text-secondary list-disc pl-5">
          {sources.map((x) => (
            <li key={x.href}>
              <a href={x.href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">{x.label}</a>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs text-text-muted">
        本記事は一般的な知識の提供を目的としたものです。粗大ごみの出し方・料金・対象品目、スプリングマットレスの扱いは自治体により異なるため、必ずお住まいの市区町村の案内をご確認ください。販売店の引き取りサービスの有無・条件は各店舗にご確認ください。
      </p>
    </article>
  );
}
