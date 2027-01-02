import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const SITE = "https://katazuke-rescue.com";
const PATH = "/baby-yohin-seiri-shobun/";
const TITLE = "ベビー用品の整理と処分｜チャイルドシート・ベビーカー・ベビーベッドを手放す基準と手順";
const DESC =
  "使わなくなったベビーカー、チャイルドシート、ベビーベッド、抱っこひも、哺乳瓶など、短期間で役目を終えるベビー用品は、次の子のためにと残しやすく、押し入れや物置を占領します。残すか手放すかの基準、安全に関わる用品を譲るときの注意点、大きい用品の処分区分の確認先、譲る・売る・寄付する選択肢を解説します。";
const PUBLISHED = "2026-09-08";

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
    title: "ベビー用品は「使う期間が短く、種類が多い」",
    body: "ベビー用品は、新生児のころに使う物、寝返りやお座りのころに使う物、歩き始めてから使う物と、成長の段階ごとに必要な物が変わります。使い終えた物を「次の子のために」「まだきれいだから」と残していくと、段階ごとに物が積み重なり、置き場所が足りなくなります。",
  },
  {
    title: "「次の子のため」と残しておきやすい",
    body: "「次の子が生まれたときに使うかもしれない」と考えて残す場合は、保管の場所と、その間に用品が傷んだり、安全の基準が変わったりすることも考えておきます。乳幼児用ベッドは、令和7年12月から対象年齢や使用上の注意の表示などが求められるようになり、ベビーカーと乳幼児用ベッドガードも令和8年4月に同じ規制の対象に指定されました（経済産業省）。残す物は必要な物に絞り、残す期間の目安を決めておきます。",
  },
  {
    title: "安全に関わる用品は、一般の不用品と分けて考える",
    body: "チャイルドシート、ベビーベッド、ベビーカー、抱っこひもなどは、子どもの安全に直接関わる用品です。譲る、売る、寄付する場合は、製品の状態、部品と取扱説明書の有無、リコールの対象になっていないかを確認します。リコールの対象になった製品は、使用をやめ、事業者が案内する回収や修理を受けるよう、消費者庁が呼びかけています。迷う場合は譲らないという判断も選択肢に入れてください。",
  },
];

const merits = [
  {
    title: "残す用品は「次の子の予定」と「保管期間の上限」で決める",
    body: "次の子の予定が具体的にあるなら、必要な用品を絞って残します。予定がない、または未定の場合は、「二年以内に使わなければ手放す」のように保管期間の上限を決めておきます。上限を決めておくと、期限が来たときに迷わず判断できます。残す物は、ベビーベッドやベビーカーなど買い直すと負担が大きい物を優先し、衣類や小物は必要になったときに改めてそろえるという考え方もあります。",
  },
  {
    title: "譲る・売る予定の物は、安全に関わる情報を先に調べる",
    body: "製品名と型番を控え、消費者庁の「リコール情報サイト」やメーカーの案内で、リコールの有無を確認します。消費者庁は、製品を購入したり譲り受けたりして使い始めるときにも、リコール情報を確認するよう呼びかけています。渡す相手にも製品名と型番を伝えてください。取扱説明書や付属品がそろっているかも確かめ、確認できない物、状態に不安がある物は、譲らずに処分する判断も選択肢です。",
  },
  {
    title: "大きい用品は、処分の区分と搬出の経路を先に見ておく",
    body: "ベビーベッド、ベビーカー、ハイチェア、チャイルドシート、バウンサーなどは、大きさや素材によって処分の区分が変わることがあり、扱いは自治体によって異なります。粗大ごみとして申し込む場合は、収集までの日数と、指定の場所まで運び出す経路を先に見ておきます。分解が必要か、階段やエレベーターを通せるかも確認しておくと、当日の作業が止まりません。",
  },
];

const steps = [
  {
    title: "ベビー用品を、大きい物と小さい物に分けてすべて出す",
    body: "押し入れ、クローゼット、物置、車の中、実家に預けている物など、ベビー用品がある場所をすべて確認し、一か所に出します。ベビーベッド、ベビーカー、チャイルドシート、ハイチェアなどの大きい物と、衣類、哺乳瓶、離乳食の道具、おもちゃ、絵本、抱っこひも、おむつ関連などの小さい物に分けながら出すと、次の作業が早くなります。成長の段階ごとに分けておくと、「次の子のため」に残す物を絞りやすくなります。",
  },
  {
    title: "「次の子のために残す」「譲る・売る」「手放す」の3つに分ける",
    body: "出した用品を、次の子のために残す物、人に譲るか売る物、処分する物の3つに分けます。汚れや破損がある物、部品が欠けている物、使用期限が過ぎている物、においが取れない物は「手放す」に入れます。残す物は、次の子の予定と保管期間の上限を基準に絞ります。「譲る・売る」に入れた安全に関わる用品は、次のステップで安全に関わる情報を確認してから決めます。",
  },
  {
    title: "安全に関わる用品は、使用期限とリコールの有無を確認してから譲る",
    body: "チャイルドシートを譲り受けるときの確認事項として、国土交通省は、事故歴の有無、外観の傷み、製造期間、部品がそろっているか、説明書の有無、車との適合性を挙げています。譲る側も、この項目を相手に伝えられるかを確かめてください。ベビーベッド、ベビーカー、抱っこひもなども、型番からリコールの有無と、メーカーが示す使用期限を確認します。寄付や譲渡を受け付けている団体の条件は、団体によって異なるため事前に確認してください。",
  },
  {
    title: "手放す物は、自治体の分別区分で出す",
    body: "ベビーベッド、ベビーカー、ハイチェア、チャイルドシート、バウンサーなどの区分は、大きさや素材、市区町村によって異なります。電池で動くおもちゃやメリー、電動のバウンサーは、電池の外し方と出し方も確かめてください。品目を書き出して、お住まいの市区町村の分別案内で確認してから出します。",
  },
  {
    title: "残す用品は、まとめて保管し、期限を書いておく",
    body: "次の子のために残すと決めた用品は、成長の段階ごとに箱にまとめ、中身と保管期間の上限を箱に記入しておきます。衣類は洗ってから、哺乳瓶や道具は乾かしてからしまいます。大きい用品は分解できる物は分解し、部品と取扱説明書を一緒にまとめておくと、次に使うときに困りません。期限が来たら改めて見直し、使わなければ手放します。空いた場所は、今の子どもの成長に合わせた収納に使うと、次の物が入り込むのを防げます。",
  },
];

const ngActions = [
  {
    title: "チャイルドシートを、状態や使用期限を確認せずに譲る",
    body: "国土交通省は、チャイルドシートを譲り受けるときに、事故歴の有無や製造期間、部品と説明書の有無、車との適合性を確かめるよう案内しています。事故に遭った物や部品が欠けている物は、見た目がきれいでも譲らないでください。保安基準に適合したチャイルドシートにはEマークが付いており、適合しない物は使用できません（消費者庁）。Eマークなどの基準適合の表示が見当たらず、メーカーにも確かめられない物は、譲らないでください。",
  },
  {
    title: "「次の子のため」と、期限を決めずにすべて残す",
    body: "次の子の予定が具体的にないまま、すべてのベビー用品を残すと、押し入れや物置を長期間占領し、今の暮らしに必要な物の置き場所がなくなります。残す物は買い直す負担が大きい物に絞り、「二年以内に使わなければ手放す」のように期限を決めておきます。衣類や小物は、必要になったときに改めてそろえるという考え方もあります。",
  },
  {
    title: "電池の入ったおもちゃやメリーを、電池を外さずにそのまま出す",
    body: "電池は外して、自治体の区分に従って別に出してください。充電式の製品に使われるリチウムイオン電池は、強い衝撃や高温に弱く、発火することがあり、廃棄物処理施設などで火災が起きています（環境省）。電池が内蔵されていて外せない物は、市区町村のルールを確かめてから手放してください。",
  },
  {
    title: "大きい用品を、分解せずに無理に運び出そうとする",
    body: "ベビーベッドやハイチェアなどは、分解せずに運ぼうとすると、ドアや階段を通らなかったり、壁や床を傷付けたりすることがあります。分解できる物は分解し、部品をまとめてから運びます。分解の方法が分からない場合は、取扱説明書やメーカーの案内を確認してください。一人で運び出せない場合は、人手を確保するか、搬出を含めて業者に依頼する方法もあります。",
  },
];

const judgeSigns = [
  "ベビーベッドやハイチェアなど、自分では運び出せない大きい用品が複数ある",
  "ベビー用品のほかにも子ども部屋や押し入れの整理が必要になっている",
  "引っ越しや退去の期限があり、日程に余裕がない",
  "実家に預けた用品も含めて、まとめて整理しなければならない",
  "育児や仕事で作業する時間が取れず、仕分けから搬出まで一度に済ませたい",
];

const faqs = [
  {
    q: "チャイルドシートは、使わなくなったらどう処分すればよいですか？",
    a: "処分の区分は市区町村によって異なるため、お住まいの自治体の分別案内で確認してください。譲る場合は、事故歴、傷み、製造期間、部品と説明書の有無、相手の車に合うかを確かめます（国土交通省が譲り受けるときの確認事項として挙げている項目です）。リコールの有無は、国土交通省のチャイルドシートコーナーにある届出の一覧でも調べられます。確認できない場合は処分してください。",
  },
  {
    q: "ベビーカーは、まだきれいなら売れますか？",
    a: "買い取るかどうかは店によって異なります。製品名と型番、付属品と取扱説明書の有無、リコールの有無を確かめてから、店に問い合わせてください。ベビーカーは令和8年4月に、国の安全基準への適合や警告表示が必要な「子供用特定製品」に指定されました（経過措置の期間は2年間）。中古品の販売には、消費者への注意喚起や安全確保の体制整備などを条件とする特例があります。売れない場合の区分は、自治体の分別案内で確認します。",
  },
  {
    q: "ベビーベッドを中古で売る場合に、注意することはありますか？",
    a: "家庭で使う、生後24か月以内の子ども向けの乳幼児用ベッドは、令和7年12月25日から「子供用特定製品」として規制されています（揺れるタイプを除く）。製造・輸入する事業者には、国の技術基準への適合や、対象年齢・使用上の注意の表示が求められます。中古品を販売する事業者には、消費者への注意喚起や安全確保の体制整備などの条件があるため、リサイクルショップに買い取れるかを先に確認してください。",
  },
  {
    q: "次の子の予定は未定です。どこまで残せばよいですか？",
    a: "決まった答えはありませんが、買い直す負担が大きいベビーベッドやベビーカー、チャイルドシートなどを優先して残し、衣類や小物は必要になったときに改めてそろえるという考え方があります。残す物には「二年以内に使わなければ手放す」のように保管期間の上限を決めておくと、期限が来たときに迷わず判断できます。",
  },
  {
    q: "ベビー用品を寄付したいのですが、どこに相談すればよいですか？",
    a: "受け入れる品目や条件は、団体や施設によって異なります。持ち込む前に、受け入れているか、安全に関わる用品も対象か、状態の条件があるかを確認してください。",
  },
];

const related = [
  { href: "/kodomo-seichou-shuunou/", label: "子どもの成長に合わせた収納の見直し", desc: "おもちゃ・学用品を年齢段階で整える" },
  { href: "/nuigurumi-ningyou-shobun/", label: "ぬいぐるみ・人形の処分", desc: "気持ちの整理と手放し方" },
  { href: "/kodomo-sakuhin-seiri/", label: "子どもの作品の整理", desc: "残す物と写真に残す物の分け方" },
  { href: "/oogata-kagu-shobun/", label: "大型家具の処分", desc: "運べない物の搬出と選択肢" },
  { href: "/genkan-getabako-seiri/", label: "玄関・下駄箱の片付け", desc: "ベビーカーなど大きい物の置き方" },
  { href: "/recycle-shop-kaitori-heiyou/", label: "リサイクルショップの買取と併用", desc: "売れる物と処分する物の分け方" },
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
    { "@type": "ListItem", position: 2, name: "ベビー用品の整理と処分" },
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
    { href: "#kiso", label: "1｜ベビー用品が家を占領する3つの理由" },
    { href: "#merit", label: "2｜作業前に確認する3つの事項" },
    { href: "#houshin", label: "3｜「次の子のため」と「安全」の二つの軸で考える" },
    { href: "#steps", label: "4｜ベビー用品を整理する5ステップ" },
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

      <Breadcrumb items={[{ label: "ベビー用品の整理と処分" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">片付けの基礎知識</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">
          ベビー用品の整理と処分｜チャイルドシート・ベビーカー・ベビーベッドを手放す基準と手順
        </h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={PUBLISHED}>公開：2026年9月8日</time>
          <span className="w-px h-3 bg-border" />
          <time dateTime={UPDATED_ISO}>更新：{UPDATED}</time>
          <span className="w-px h-3 bg-border" />
          <span>片付けレスキュー編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          玄関に置いたままのベビーカー、車から下ろしたチャイルドシート、分解して押し入れに入れたベビーベッド、箱に詰めた哺乳瓶や離乳食の道具など、子どもの成長とともに短い期間で役目を終えるベビー用品は、「次の子のために」「まだきれいだから」と残しやすく、成長の段階ごとに使い終えた物が積み重なります。
        </p>
        <p className="mt-4 text-[15px] leading-8 text-text-secondary">
          この記事では、ベビー用品が家を占領する理由、「次の子のため」に残す物を絞る考え方、チャイルドシートやベビーベッドなど安全に関わる用品を譲るときの注意点、大きい用品の処分区分を確認する進め方、譲る・売る・寄付するという選択肢、残す物の保管の仕方を順に解説します。育児の合間に少しずつ進められるよう、段階を区切って書いています。
        </p>
      </header>

      {/* 結論先出し */}
      <div className="my-8 rounded-2xl border-2 border-primary bg-blue-50 p-5 sm:p-6">
        <p className="font-bold text-primary mb-2">この記事の要点</p>
        <ul className="space-y-2 text-[15px] leading-8 text-text-secondary list-disc pl-5">
          <li>「次の子のため」に残す物は、買い直す負担が大きい物に絞り、保管期間の上限を決める</li>
          <li>チャイルドシートなど安全に関わる用品は、使用期限とリコールを確認してから譲渡し、判断に迷う場合は譲らない</li>
          <li>大きい用品の処分区分は自治体により異なるため、品目を書き出して分別案内で確認</li>
          <li>電池の入ったおもちゃは電池を外してから出し、電池は自治体の区分に従って処分</li>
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

      <H2 id="kiso" num="1">ベビー用品が家を占領する3つの理由</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        ベビー用品は使用期間が短い一方で、物量が増えやすい品目です。その理由を把握すると、残す基準を決めやすくなります。
      </p>
      <div className="space-y-6 mb-4">
        {basics.map((c) => (
          <section key={c.title}>
            <h3 className="font-bold text-text-primary mb-2">{c.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{c.body}</p>
          </section>
        ))}
      </div>

      <H2 id="merit" num="2">作業前に確認する3つの事項</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        残す基準、安全の確認、搬出の段取りの三点を先に整えておくと、当日の作業を円滑に進められます。
      </p>
      <div className="space-y-4 mb-4">
        {merits.map((m) => (
          <div key={m.title} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">{m.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{m.body}</p>
          </div>
        ))}
      </div>

      <H2 id="houshin" num="3">「次の子のため」と「安全」の二つの軸で考える</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        ベビー用品の整理は、「残すかどうか」と「人に渡してよいかどうか」の二つの軸で考えると整理しやすくなります。残すかどうかは、次の子の予定と保管期間の上限で決めます。予定が具体的にあるなら必要な物を残し、未定なら買い直す負担の大きい物に絞って、期限を決めて残します。衣類や哺乳瓶、離乳食の道具などの小物は、必要になったときに改めてそろえるという考え方が適していることも多く、すべてを残す必要はありません。子どもの成長に合わせて物を入れ替えていく考え方は<Link href="/kodomo-seichou-shuunou/" className="text-primary underline underline-offset-2">子どもの成長に合わせた収納の見直し</Link>で扱っています。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        人に渡してよいかどうかは、安全に関わる用品かどうかで分けます。チャイルドシート、ベビーベッド、ベビーカー、抱っこひもなどは、製品の状態、使用期限の有無、リコールの対象になっていないかを確認してから、譲る、売る、寄付するかを決めます。事故に遭ったチャイルドシート、部品が欠けている物、取扱説明書がなく正しい使い方を伝えられない物は、見た目がきれいでも譲らないでください。確認は、消費者庁のリコール情報サイトとメーカーの案内で行い、確認できない物は譲らずに処分する選択肢を残してください。状態のよい用品を売る場合の考え方は<Link href="/recycle-shop-kaitori-heiyou/" className="text-primary underline underline-offset-2">リサイクルショップの買取と処分の併用</Link>で扱っています。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        ベビー用品と一緒に、ぬいぐるみやおもちゃ、子どもが小さいころの作品や写真が出てくることも多く、そちらは気持ちの整理が必要な品目です。ぬいぐるみや人形は<Link href="/nuigurumi-ningyou-shobun/" className="text-primary underline underline-offset-2">ぬいぐるみ・人形の処分</Link>、作品は<Link href="/kodomo-sakuhin-seiri/" className="text-primary underline underline-offset-2">子どもの作品の整理</Link>、写真は<Link href="/shashin-album-seiri/" className="text-primary underline underline-offset-2">写真・アルバムの整理</Link>で扱っています。ベビー用品の整理とは別の日に分けて進めます。
      </p>

      <H2 id="steps" num="4">ベビー用品を整理する5ステップ</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        「すべて出す→3つに分ける→安全を確認する→区分を確認して出す→残す物を期限付きで保管する」の順で進めます。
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
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 mb-4">
        <h3 className="font-bold text-text-primary mb-2">処分区分と安全に関わる情報は、自治体とメーカーの案内でご確認ください</h3>
        <p className="text-[15px] leading-8 text-text-secondary">
          ベビーベッド、ベビーカー、チャイルドシート、ハイチェア、バウンサーなどの処分区分、粗大ごみの対象、電池の出し方は自治体によって異なります。本記事は一般的な進め方の整理にとどめており、特定の出し方を示すものではありません。まとめて出す前に、必ずお住まいの市区町村の公式案内で分別区分をご確認ください。使用期限やリコールの有無など、安全に関わる情報は製品のメーカーの案内でご確認ください。寄付や譲渡の受け入れ条件は団体によって異なりますので、事前にご確認ください。
        </p>
      </div>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        大きい用品を粗大ごみとして出す場合の流れは<Link href="/sodaigomi-moushikomi-nagare/" className="text-primary underline underline-offset-2">粗大ごみの申し込みの流れ</Link>、混み合う時期の対策は<Link href="/sodaigomi-konzatsu-taisaku/" className="text-primary underline underline-offset-2">粗大ごみの混雑対策</Link>、自分では運び出せない物の考え方は<Link href="/oogata-kagu-shobun/" className="text-primary underline underline-offset-2">大型家具の処分方法</Link>で扱っています。ベビーカーを玄関に置く場合の考え方は<Link href="/genkan-getabako-seiri/" className="text-primary underline underline-offset-2">玄関・下駄箱の片付け</Link>、残す用品を一時的に家の外に預ける場合は<Link href="/trunk-room-katsuyou/" className="text-primary underline underline-offset-2">トランクルームの活用</Link>を参考にしてください。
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
        出典：<a href="https://renrakuda.mlit.go.jp/renrakuda/childindex.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">国土交通省「チャイルドシートコーナー」</a>、<a href="https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20251010/" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">消費者庁 こどもの事故防止のメール Vol.670（リコール情報）</a>、<a href="https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20240920/" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">消費者庁「Vol.653 より安全なチャイルドシートの使用を！」</a>、<a href="https://www.caa.go.jp/policies/policy/local_cooperation/local_consumer_administration/meeting_001/2026/assets/local_cooperation_cms204_260430_31.pdf" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">経済産業省「製品安全に関する取組について」（令和8年4月・消費者庁の会議資料・PDF）</a>、<a href="https://www.env.go.jp/recycle/waste/lithium_1/index.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">環境省「リチウムイオン電池関係」</a>をもとに編集部が要約・作成（2027年1月2日確認）
      </p>

      <H2 id="gyousha" num="6">業者への相談を検討すべき状況</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        次のような状況では、片付け業者への相談をご検討ください。対応できる業者は<Link href="/area/tokyo/" className="text-primary underline underline-offset-2">東京の片付け業者</Link>や<Link href="/area/osaka/" className="text-primary underline underline-offset-2">大阪の片付け業者</Link>などエリア別の比較記事から探せます。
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
        業者に依頼する場合も、「次の子のために残す物」と「譲る物」は自分で先に取り分けておく必要があります。取り分けが済んでいれば、残りをまとめて依頼できるので、当日の作業が早く済みます。依頼先を選ぶ際は、家庭から出る不用品の収集運搬に必要な許可の体制を確認できること、書面で見積もりを出すこと、作業の範囲が明記されていることを基準にしてください。確認の仕方は<Link href="/gyousha-kyoka-kakunin/" className="text-primary underline underline-offset-2">片付け業者の許可・資格の確認方法</Link>、集合住宅での搬出の段取りは<Link href="/mansion-hanshutsu-dandori/" className="text-primary underline underline-offset-2">マンションの搬出の段取り</Link>でまとめています。料金は物量・作業内容・地域・業者により異なりますので、同じ条件で複数社に見積もりを依頼し、比較してください。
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
        本記事は一般的な知識の提供を目的としたものです。ベビー用品の分別区分・粗大ごみの対象・電池の出し方は自治体により異なりますので、必ずお住まいの市区町村の公式案内をご確認ください。チャイルドシートなど安全に関わる用品の使用期限やリコールの有無は、製品のメーカーの案内でご確認ください。寄付や譲渡の受け入れ条件は団体により異なりますので、事前にご確認ください。業者に依頼する場合の料金および契約の条件は、物量・作業内容・地域・業者により異なりますので、見積もりと契約書面でご確認ください。廃棄物の収集運搬や古物の取り扱いに必要な許可・届出の要否や範囲については、業者および自治体の案内でご確認ください。契約や請求をめぐって不安や困りごとがあるときは、消費者ホットライン188に電話すると身近な相談窓口を案内してもらえます。
      </p>
    </article>
  );
}
