import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const SITE = "https://katazuke-rescue.com";
const PATH = "/yokushitsu-mizumawari-seisou/";
const TITLE = "浴室・水回りの徹底清掃｜水あか・カビを落とす手順と業者の使い分け";
const DESC =
  "浴室の汚れは、水あか・皮脂や石けんカス・カビという性質の異なる3種類が混在し、落とし方が違います。汚れ別の洗剤の使い分けと、洗剤を混ぜないという原則、排水口・鏡・ゴムパッキン・エプロン内部など部位別の考え方、自力で進める5ステップ、避けるべき行動、ハウスクリーニング業者に任せる範囲の見極め方を解説します。";
const PUBLISHED = "2026-08-16";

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
    title: "浴室の汚れは3種類あり、それぞれ性質と落とし方が異なる",
    body: "浴室の汚れは、水道水の成分が乾いて残った水あか、体から出る皮脂や石けんカスの汚れ、湿気の多い場所に生えるカビの3つに分けて考えます。家庭用の洗浄剤は、「浴室用洗浄剤」「カビ取り用洗浄剤」のように用途を表示することになっています（消費者庁）。落としたい汚れと使う場所に合う製品を、容器の表示で確かめて選んでください。",
  },
  {
    title: "汚れの性質に合わせた洗剤の使い分けが基本",
    body: "このページでは、水あかに酸性タイプ、皮脂・石けんカスに中性やアルカリ性、カビに塩素系の製品を使う手順を説明します。洗浄剤の容器には液性の表示があり、消費者庁の手引きでは、pHが3.0未満は「酸性」、3.0以上6.0未満は「弱酸性」、6.0以上8.0以下は「中性」、8.0を超え11.0以下は「弱アルカリ性」、11.0を超えるものは「アルカリ性」です。塩素系と酸性タイプの製品は、一緒に使うと有害な塩素ガスが出ます。「まぜるな危険」は、決められた試験で1.0ppm以上の塩素ガスが発生した製品に義務づけられた表示です。",
  },
  {
    title: "排水口・鏡・パッキン・エプロン内部は部位ごとに汚れ方が異なる",
    body: "排水口は髪の毛や石けんカスがたまる場所なので、ごみ受けを外して洗います。鏡のうろこ状の汚れには、水あか用の製品を使います。ゴムパッキンやコーキング剤については、内部に食い込んだカビには効果がない場合があると、厚生労働省の手引きに載るカビ取り剤の表示例に書かれています。浴槽の側面カバー（エプロン）は、取り外しの可否や方法が機種によって異なるため、取扱説明書で確かめます。",
  },
];

const merits = [
  {
    title: "徹底清掃の順番は「皮脂汚れ→水あか→カビ」が進めやすい",
    body: "塩素系のカビ取り剤をほかの製品と分けて単独で使うため、カビ取りを最後にします。厚生労働省の手引きには、ほかの洗剤を使った後にカビ取り剤を使い、ガスを吸って胸が締め付けられるような症状が出た例が載っています。「今日は皮脂汚れと排水口」「別の日に水あか」「さらに別の日にカビ」と日を分け、前に使った洗剤は十分にすすいでおきます。",
  },
  {
    title: "こする前に「ゆるめる」。パックとつけ置きの活用",
    body: "水あかや石けんカスには、洗剤を含ませたキッチンペーパーを貼り付けて置く「パック」や、小物のつけ置きという方法があります。置く時間と使える素材は製品の表示に従ってください。塩素系のカビ取り剤は、厚生労働省の手引きに載る表示例では、スプレーしてから数分後に水で十分に洗い流すとされています。長く置くことや、洗い流さずに放置することは避けてください。",
  },
  {
    title: "浴室の物を減らすことが、汚れとカビの予防になる",
    body: "使っていないシャンプーの空ボトル、劣化したイスや桶を処分し、床に直接置く物を減らすと、床や壁を洗いやすくなります。文部科学省の「カビ対策マニュアル」は、文化財の収蔵庫について、空気の流れが少ない場所は湿度が高くなり、ほこりと結びついてカビが発生しやすくなるとしています。浴室でも、物の裏や隅に水気と汚れを残さないようにします。物を手放す基準に迷う場合は、当サイトの片付け記事も参考にしてください。",
  },
];

const steps = [
  {
    title: "換気と保護具を準備する（窓開け・換気扇・ゴム手袋）",
    body: "窓やドアを開け、換気扇を回します。厚生労働省の手引きに載るカビ取り剤の表示例は、2か所以上を開けると換気の効果が高く、換気扇がある場合は併用するとしています。ゴム手袋とマスクを着け、目の保護に眼鏡も用意します。体調がすぐれない方や、心臓病・呼吸器疾患などのある方は使わないようにとも書かれています。使う製品の「使用上の注意」は、始める前に読んでおいてください。",
  },
  {
    title: "浴室内の物を仕分けて、不要な物を処分する",
    body: "ボトル類・イス・桶・掃除道具をいったん浴室の外に出し、「使っている物」と「使っていない物・劣化した物」に仕分けます。物を出すと、床や壁の汚れを見渡せます。空ボトルや劣化した小物の分別・出し方は自治体によって異なるため、お住まいの市区町村の案内に従って処分してください。",
  },
  {
    title: "浴室用洗剤で皮脂汚れ・石けんカスを全体的に落とす",
    body: "浴室用の中性洗剤やアルカリ性洗剤を使い、浴槽・床・壁・小物の皮脂汚れと石けんカスをスポンジで落とします。排水口のごみ受けも外して洗い、ぬめりを取り除きます。洗剤は十分にすすいでください。厚生労働省の手引きには、カビ取り剤と中性の浴室用洗剤を混ぜて使い、入院した例も載っています。落ちない汚れが残ったら、次のステップで水あか用やカビ用の製品に切り替えます。",
  },
  {
    title: "水あか・鏡のうろこに酸性タイプでパックして対処する",
    body: "前のステップの洗剤を十分にすすぎ流してから、水あかが用途に書かれた酸性タイプの製品を使います。置く時間は製品の表示に従い、やわらかいスポンジで落として水で流します。鏡・金属・天然石など、使えない素材が表示に書かれていることがあるため、先に確かめ、目立たない場所で試してください。この日は塩素系の製品を使わないでください。",
  },
  {
    title: "カビ取りをして、乾燥と予防の習慣で仕上げる",
    body: "酸性タイプの製品を使った日とは別の日に、塩素系のカビ取り剤を単独で使います。厚生労働省の手引きに載る表示例では、カビ汚れから10〜15cmほど離してスプレーし、数分後に水で十分に洗い流します。目より上にはスプレーせず、天井や壁の高い所は、柄つきのスポンジなどに液を付けて塗ります。一度に大量に使うことや、続けて長時間使うことも避けます。文部科学省のマニュアルは、カビの発生を抑える方法に、カビが利用できる水分を減らすことを挙げています。掃除の後と入浴後は、水気を切って換気扇を回してください。",
  },
];

const ngActions = [
  {
    title: "塩素系のカビ取り剤と酸性の洗剤を併用する",
    body: "塩素系の製品と酸性タイプの製品を一緒に使うと、有害な塩素ガスが出て危険です。厚生労働省の手引きに載るカビ取り剤の表示例は、必ず単独で使うこととし、食酢・アルコール・アンモニアなどと混ざった場合も有害なガスが発生するとしています。カビ取り剤と塩素系漂白剤を混ぜて、20時間たっても吐き気が残った例もあります。別の洗剤を使った日には、カビ取り剤を使わないでください。",
  },
  {
    title: "換気をせずに閉め切った浴室で作業する",
    body: "厚生労働省の手引きには、閉め切った浴室で塩素系のカビ取り用洗浄剤を1本使い、咳と喉の痛みが出た例があります。窓は開けていても換気扇を使わず、マスク・手袋・眼鏡も着けずに1分ほど使って、めまいとしびれ感が出た例もあります。目にしみる、せき込む、気分が悪いと感じたら、使用をやめてその場を離れ、洗眼やうがいをしてください。",
  },
  {
    title: "鏡や金属・素材を硬いブラシで強くこする",
    body: "硬いブラシや研磨力の強い道具で力を入れてこすると、鏡や浴槽の表面を傷つけることがあります。使える道具は、設備の取扱説明書と製品の表示で確かめてください。厚生労働省の手引きに載るカビ取り剤の表示例では、ホーロー・アルミニウム・真ちゅうなどの金属製品はサビの原因になるため使えず、動物の毛のハケやブラシも使わないこととされています。",
  },
  {
    title: "エプロン内部や設備を無理に分解する",
    body: "浴槽のエプロン（側面カバー）は、機種によって外せるもの・外せないもの・外し方が異なるものがあります。無理に外すと、破損や、元に戻せないトラブルにつながります。取扱説明書で取り外しの可否を確認し、記載がない場合は外さずに、メーカーか業者に相談してください。",
  },
];

const judgeSigns = [
  "カビ取りをしてもゴムパッキンや天井のカビがすぐ再発する",
  "鏡のうろこ・浴槽の水あかが固着して、家庭用の方法では落ちない",
  "エプロン内部や排水管の奥など、見えない部分の汚れ・臭いが気になる",
  "退去・売却を控えていて、浴室と水回りを一括で仕上げたい",
  "体力や時間の事情で、浴室の徹底清掃に取り組むのが難しい",
];

const faqs = [
  {
    q: "浴室掃除はどの洗剤を揃えればよいですか？",
    a: "皮脂・石けんカス向けの浴室用洗剤（中性またはアルカリ性）、水あか向けの酸性タイプ、カビ向けの塩素系カビ取り剤のうち、必要なものを用意します。容器に書かれた用途・液性・使えない素材を確かめてください。塩素系と酸性タイプは、一緒に使うと有害な塩素ガスが出るため、使う日を分けます。",
  },
  {
    q: "天井や壁一面に広がったカビも自分で落とせますか？",
    a: "厚生労働省の手引きに載るカビ取り剤の表示例では、目より上にはスプレーせず、天井などは柄つきのスポンジや雑巾に液を付けて塗るとされています。天井に付けた洗剤が垂れて目に入った事故例もあります。範囲が広く、大量の使用や長時間の作業になるときは、業者に相談してください。広がったカビの清掃と再発対策は、当サイトのカビ清掃の記事で解説しています。",
  },
  {
    q: "カビ取り剤が目に入ったり、気分が悪くなったりしたときはどうすればよいですか？",
    a: "厚生労働省の手引きに載る表示例では、目に入ったときは、こすらずにすぐ流水で15分以上洗い流し、眼科医に相談するとされています。そのまま放置すると失明のおそれがあるためです。目にしみる、せき込む、気分が悪いときは、使用をやめてその場を離れ、洗眼やうがいをします。受診するときは、使った製品を持参してください。",
  },
  {
    q: "浴室クリーニングを業者に頼むと、どこまで対応してもらえますか？",
    a: "対応範囲は業者とプランによって異なります。浴槽・床・壁・天井・鏡・排水口のどこまでが対象か、エプロン内部の洗浄や防カビの仕上げが含まれるかを、見積もりで確認してください。気になる箇所（鏡のうろこ、エプロン内部など）を先に伝え、追加費用の条件も聞いておきます。",
  },
  {
    q: "浴室クリーニングの費用はどのくらいかかりますか？",
    a: "浴室の広さ・汚れの程度・オプションの有無によって金額は変わるため、一概には言えません。正確な金額を知るには、2〜3社から見積もりを取り、作業範囲と追加費用の条件を比較するのが確実です。口コミで業者を比較できるマッチングサービスを使うと、条件に合う業者を探しやすくなります。費用の考え方は当サイトの費用相場ページも参考にしてください。",
  },
];

const related = [
  { href: "/kabi-seisou/", label: "カビが広がった部屋の清掃", desc: "カビの安全な落とし方と再発防止" },
  { href: "/kitchen-konro-seisou/", label: "キッチン・コンロ周りの掃除方法", desc: "油汚れを落とす手順と業者の目安" },
  { href: "/heya-shoushuu/", label: "部屋の臭いが消えないときの消臭", desc: "臭いの原因の切り分けと対処" },
  { href: "/house-cleaning-chigai/", label: "ハウスクリーニングと片付け業者の違い", desc: "どちらに頼むべきかの判断基準" },
  { href: "/review/mitsumoa/", label: "ミツモアの評判", desc: "見積もり比較でクリーニング業者を探す" },
  { href: "/area/osaka/", label: "大阪の片付け業者比較", desc: "大阪から依頼できる業者の比較" },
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
    { "@type": "ListItem", position: 2, name: "浴室・水回りの徹底清掃" },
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
    { href: "#kiso", label: "1｜浴室の汚れ3種類と洗剤の使い分け" },
    { href: "#merit", label: "2｜徹底清掃を効率化する考え方" },
    { href: "#houshin", label: "3｜掃除を始める前の全体方針" },
    { href: "#steps", label: "4｜自力で進める徹底清掃の5ステップ" },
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

      <Breadcrumb items={[{ label: "浴室・水回りの徹底清掃" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">片付けの基礎知識</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">
          浴室・水回りの徹底清掃｜水あか・カビを落とす手順と業者の使い分け
        </h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={PUBLISHED}>公開：2026年8月16日</time>
          <span className="w-px h-3 bg-border" />
          <time dateTime={UPDATED_ISO}>更新：{UPDATED}</time>
          <span className="w-px h-3 bg-border" />
          <span>片付けレスキュー編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          毎日掃除しても鏡のうろこ汚れが取れない、パッキンのカビが何度も再発するなど、浴室・水回りには種類の異なる汚れが残ります。汚れに合う洗剤を容器の表示で選び、ほかの洗剤と混ぜずに使うことが、安全に掃除する前提です。
        </p>
        <p className="mt-4 text-[15px] leading-8 text-text-secondary">
          この記事では、浴室の汚れ3種類の見分け方と洗剤の使い分け、自力で徹底清掃を進める5ステップ、洗剤の併用など避けるべき行動、そしてハウスクリーニング業者に任せたほうがよい範囲の見極め方までを解説します。
        </p>
      </header>

      {/* 結論先出し */}
      <div className="my-8 rounded-2xl border-2 border-primary bg-blue-50 p-5 sm:p-6">
        <p className="font-bold text-primary mb-2">この記事の要点</p>
        <ul className="space-y-2 text-[15px] leading-8 text-text-secondary list-disc pl-5">
          <li>浴室の汚れは「水あか」「皮脂・石けんカス」「カビ」の3種類で、性質が異なるため洗剤も使い分ける</li>
          <li>作業順は皮脂汚れ→水あか→カビ取りが進めやすい。塩素系と酸性タイプの併用は厳禁</li>
          <li>落ちない汚れは、こする力ではなく「洗剤の性質×パック・つけ置きの時間」で対処する</li>
          <li>エプロン内部・広範囲のカビ・固着したうろこは、機材を持つ専門業者に任せるのが合理的</li>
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

      <H2 id="kiso" num="1">浴室の汚れ3種類と洗剤の使い分け</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        浴室掃除で成果を出すには、洗剤を増やすことではなく、汚れの性質を把握することが重要です。まず基礎知識を整理します。
      </p>
      <div className="space-y-6 mb-4">
        {basics.map((c) => (
          <section key={c.title}>
            <h3 className="font-bold text-text-primary mb-2">{c.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{c.body}</p>
          </section>
        ))}
      </div>

      <H2 id="merit" num="2">徹底清掃を効率化する考え方</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        性質の違う汚れを安全に、無理なく落とすには、順番と時間の使い方が重要です。次の3つの考え方を押さえてください。
      </p>
      <div className="space-y-4 mb-4">
        {merits.map((m) => (
          <div key={m.title} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">{m.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{m.body}</p>
          </div>
        ))}
      </div>

      <H2 id="houshin" num="3">掃除を始める前の全体方針</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        浴室・水回り掃除の大原則は、「換気と保護を整えてから、汚れの性質ごとに、洗剤を混ぜずに」の3つです。特に洗剤の安全は最優先で、迷ったら製品表示に立ち返ってください。1日で完璧を目指さず、日を分けて進める計画も立派な方針です。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        カビが広範囲に及んでいる場合は<Link href="/kabi-seisou/" className="text-primary underline underline-offset-2">カビが広がった部屋の清掃</Link>を、排水口やカビ以外の臭いが気になる場合は<Link href="/heya-shoushuu/" className="text-primary underline underline-offset-2">部屋の消臭の記事</Link>を参考にしてください。また、自分で行う範囲と業者に任せる範囲の線引きに迷う場合は、<Link href="/house-cleaning-chigai/" className="text-primary underline underline-offset-2">ハウスクリーニングと片付け業者の違い</Link>が判断の助けになります。
      </p>

      <H2 id="steps" num="4">自力で進める徹底清掃の5ステップ</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        ここからは、浴室を徹底的にきれいにする手順を5つのステップで紹介します。安全の準備が最初のステップです。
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

      <p className="text-xs leading-6 text-text-secondary mb-4">
        出典：<a href="https://www.mhlw.go.jp/content/11120000/001317803.pdf" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">厚生労働省「家庭用カビ取り・防カビ剤 安全確保マニュアル作成の手引き」（平成14年1月・PDF）</a>、<a href="https://www.mhlw.go.jp/content/11120000/001317807.pdf" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">厚生労働省「家庭用洗浄剤・漂白剤 安全確保マニュアル作成の手引き」（平成23年5月改訂・PDF）</a>、<a href="https://www.caa.go.jp/policies/policy/representation/household_goods/guide/zakka/zakka_06.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">消費者庁「住宅用又は家具用の洗浄剤」（家庭用品品質表示法）</a>、<a href="https://www.mext.go.jp/b_menu/shingi/chousa/sonota/003/houkoku/08111918/002.htm" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">文部科学省「カビ対策マニュアル」基礎編</a>、<a href="https://www.mext.go.jp/b_menu/shingi/chousa/sonota/003/houkoku/08111918/005.htm" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">同 Q&amp;A</a>をもとに編集部が要約・作成（2027年1月2日確認）
      </p>

      <H2 id="gyousha" num="6">業者への相談を検討すべき状況</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        次のいずれかに当てはまる場合は、自力にこだわらず専門業者への相談をご検討ください。気になる箇所の写真があれば、見積もりの相談が円滑です。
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
        浴室・水回りのクリーニング業者を口コミや見積もりで比較するなら<Link href="/review/mitsumoa/" className="text-primary underline underline-offset-2">ミツモア</Link>や<Link href="/review/kurashi-market/" className="text-primary underline underline-offset-2">くらしのマーケット</Link>が活用できます。浴室以前に部屋全体の物があふれていて掃除に入れない場合は、<Link href="/service/katazuke-daikou/" className="text-primary underline underline-offset-2">片付け代行サービス</Link>で物の仕分け・搬出から進める方法もあります。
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
        本記事は一般的な知識の提供を目的としたものです。洗剤・カビ取り剤は必ず製品の注意表示・用法に従い、換気を確保してお使いください。特に塩素系と酸性タイプの併用は有毒ガスが発生するため厳禁です。設備の分解は取扱説明書の範囲内に留め、体調に異変を感じたらすぐに作業を中止してください。クリーニングの料金は作業範囲・汚れ具合により異なるため、依頼前に必ず見積もりでご確認ください。
      </p>
    </article>
  );
}
