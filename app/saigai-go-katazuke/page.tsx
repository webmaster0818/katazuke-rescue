import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const SITE = "https://katazuke-rescue.com";
const PATH = "/saigai-go-katazuke/";
const TITLE = "災害後の家の片付け｜安全確認から家財の処分までの手順";
const DESC =
  "浸水や地震のあとの家の片付けは、安全確認と記録から始まります。片付ける前に写真を残す理由、感染症や怪我を防ぐ装備、泥や水を含んだ家財の扱い、乾燥とカビ対策、そして災害廃棄物の出し方や支援の枠組み（対象・条件・期限は必ず自治体の窓口で確認）までを整理して解説します。";
const PUBLISHED = "2026-08-21";
const UPDATED_ISO = "2027-01-01";
const UPDATED = "2027年1月1日";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const basics = [
  {
    title: "片付けを始める前に、建物と設備の安全を確かめる",
    body: "片付けの前に、建物の傾き、壁や天井のひび割れ、床が抜けそうな箇所がないかを見て、電気・ガス・水道の状態を確かめます。総務省消防庁は、停電からの復旧後の再通電時に出火する「通電火災」に注意を呼びかけています。風水害では、浸水や雨漏りで傷んだ電化製品の基板がショートすることや、水分が付いたコンセントから発火することが原因に挙げられています。地震では、再通電時の火花が漏れ出たガスに引火することもあるとしています。判断に不安があるときは自分で操作せず、電力会社やガス会社、自治体の窓口に確認してください。",
  },
  {
    title: "片付ける前に記録を残すことが、後の手続きにつながる",
    body: "市区町村に罹災証明書を申請する場合や、加入している保険の手続きをする場合に備えて、片付ける前に被害の状態を撮影しておきます。片付けを先に進めると、その状態を後から撮ることはできません。建物の外観、被害を受けた部屋の全体、浸水の跡が分かる壁面、壊れた家財を、日付が分かる形で残してください。必要な書類、写真の要件、申請の期限は、お住まいの市区町村と保険会社に確認します。",
  },
  {
    title: "水や泥を含んだ家財は、通常の片付けとは扱いが変わる",
    body: "厚生労働省の資料は、家屋が浸水すると細菌やカビが繁殖しやすくなり、感染症にかかるおそれがあるため、清掃が大切だとしています。汚泥を取り除いてしっかり乾燥させることが基本で、消毒薬を使うのは汚れを取り除いた後です。浸水した家電は、見た目に傷がなくても内部の故障で火災になることがあるため、使えるかどうかを自分で試さず、メーカーや販売店に相談してください。",
  },
];

const merits = [
  {
    title: "怪我と感染を防ぐ装備を先にそろえる",
    body: "厚生労働省の資料は、浸水した家屋を清掃するときの注意として、ドアと窓を開けて換気すること、けがの予防に手袋を着けること、ほこりを吸わないようにマスクを着けること、清掃が終わったらしっかり手を洗うことを挙げています。割れたガラスや釘が落ちている場所では、底の厚い靴と長袖・長ズボンも用意してください。体調の変化やけががあるときは、医療機関に相談します。",
  },
  {
    title: "無理のない時間配分と人手の確保",
    body: "被災後の片付けは、身体的にも精神的にも消耗の大きい作業です。泥を含んだ畳や家具は非常に重く、一人で運べる物ではありません。暑い時期には熱中症の危険も高まります。作業は短い時間で区切り、こまめに休憩と水分補給を挟んでください。人手が足りない場合、地域によっては災害ボランティアの受け入れが行われることがあります。受け入れの有無や依頼の方法は状況と地域によって異なりますので、自治体や社会福祉協議会の案内をご確認ください。無理をして体調を崩せば、その後の生活再建にも影響します。",
  },
  {
    title: "出し方のルールを確認してから搬出する",
    body: "被災した家から出る片付けごみは、市区町村が設ける仮置場で受け入れることがあります。環境省の手引きは、市区町村に対し、仮置場の場所・受入時間・受入品目などを住民に周知するよう求めています。仮置場には、生活ごみや、被災していない家電などの「便乗ごみ」は持ち込ませないこととされています。農薬・蛍光灯・ガスボンベ・灯油の入ったストーブ・リチウムイオン電池などは、平時の回収ルートがある場合、原則としてそのルートで扱います。持ち出す前に、市区町村の案内で、どこへ・いつまで・どの分け方で出すのかを確かめてください。",
  },
];

const steps = [
  {
    title: "建物と電気・ガス・水道の安全を確認する",
    body: "住まいに入る前に建物の外観を見て、傾きや大きなひび割れ、落下しそうな部分がないかを確かめます。総務省消防庁は、停電中は電気機器のスイッチを切って電源プラグを抜き、自宅を離れるときはブレーカーを落とすよう案内しています。電気が復旧したら、浸水などで電化製品が破損していないか、配線やコードが傷んでいないか、燃えやすい物が近くにないかを確かめてから使います。再通電から長い時間がたって火災になることもあるため、煙などの異常に気づいたら、すぐにブレーカーを落として消防機関に連絡してください。ガスのにおいがする場合は火気を使わず、ガス会社に連絡します。",
  },
  {
    title: "片付ける前に、被害の状況を写真で記録する",
    body: "作業に入る前に、被害の状態を撮影します。建物の外観を四方向から、浸水した部屋の全体、浸水の高さが分かる壁面、壊れた家財、水に浸かった家電などを、日付が分かる形で残してください。全体が写る写真と、近づいて撮った写真の両方を撮り、スマートフォンのほかにも保存しておきます。罹災証明書の申請に必要な書類や期限、写真の要件は、市区町村の窓口で確認してください。",
  },
  {
    title: "水や泥を含んだ家財を運び出し、家の中を空にする",
    body: "記録を残したら、水や泥を含んだ物を運び出します。畳、布団、じゅうたん、ソファなど水を吸った物は重いため、複数人で運んでください。運び出す前に、市区町村の案内で仮置場の場所と分別の区分を確かめ、品目ごとに分けておきます。環境省の手引きは、分別されていない場合は仮置場で分けて荷下ろしするよう指導するとしています。残すかどうか迷う物は、ごみとは別の場所に置いて後で決めます。",
  },
  {
    title: "泥を取り除き、洗浄と乾燥を進める",
    body: "厚生労働省は、家屋が浸水した場合、まず土砂の撤去と十分な清掃・乾燥を行うことが重要だとしています。床や壁に残った泥を取り除き、汚れを洗い流すか雑巾などで水拭きしてから、窓とドアを開けて十分に乾かします。数日してから自宅に戻ると、屋内にカビが発生していることがあります。床下や壁の内部まで水が入ったときは、表面を乾かすだけでよいかどうかを自分で決めず、住宅会社や専門の業者に見てもらってください。",
  },
  {
    title: "乾燥後に消毒・カビ対策を行い、住める状態に戻す",
    body: "消毒薬は、汚れを取り除いて乾かした後に使います。厚生労働省の資料では、汚染の程度がひどい場合や長時間浸水していた場合、できるだけ次亜塩素酸ナトリウム（家庭用の塩素系漂白剤でも可）を使うとしています。次亜塩素酸ナトリウムは、食器類・流し台・浴槽には0.02%、家具類・床には0.1%に薄めます。色あせや腐食などで使えない物には、アルコールか塩化ベンザルコニウムを使います。アルコールは火気のある場所では使いません。使用上の注意を製品の表示で確かめ、「まぜるな危険」と表示された製品は、ほかの製品と混ぜないでください。消毒の方法が分からないときは、市町村の窓口に問い合わせます。",
  },
];

const ngActions = [
  {
    title: "浸水した家電の電源を入れて、動くかどうか確かめる",
    body: "総務省消防庁は、浸水や雨漏りで電化製品の基板などが傷むと、再通電時にショートして発火するとしています。外見に損傷がなくても、内部の故障により、再通電から長い時間がたって火災に至ることがあります。水に浸かった可能性のある冷蔵庫、洗濯機、エアコン、テレビ、電子レンジ、パソコンなどは、電源を入れて試さず、メーカーや販売店に相談してください。壁内の配線が傷んでいることもあるため、通電してよいかどうかは電力会社や電気工事の業者に確認します。",
  },
  {
    title: "記録を残さないまま、被害を受けた家財を処分する",
    body: "処分した後では、被害の状態を撮影できません。建物の外観、部屋の全体、浸水の高さが分かる壁面、壊れた家財を、日付が分かる形で残してから運び出してください。罹災証明書の申請や保険の手続きに必要な書類、写真の要件、期限は、市区町村の窓口と保険会社で確認します。",
  },
  {
    title: "素手や普段の服装のまま、泥や汚水の中で作業する",
    body: "厚生労働省の資料は、浸水した家屋の清掃では、けがの予防に手袋を、ほこりを吸わないようにマスクを着け、終わったらしっかり手を洗うよう案内しています。割れたガラスや釘を踏まないよう、サンダルではなく底の厚い靴を履き、長袖・長ズボンで作業してください。発熱や傷の腫れなど体調の変化があれば、作業をやめて医療機関に相談します。",
  },
  {
    title: "出し方を確認せずに、道路脇へ家財を積み上げる",
    body: "環境省の手引きは、平成30年7月豪雨の際、岡山県倉敷市で片付けごみが道路脇に長い距離にわたって積まれ、回収に相当の時間と労力がかかった例を挙げています。ごみステーションや住宅地の小さな公園を集積場所に使うことも、通行の支障や生活環境の悪化を招くおそれが高いため、避けることが望ましいとしています。作業を始める前に、市区町村の案内で仮置場の場所、受入時間、受入品目を確かめてください。",
  },
];

const judgeSigns = [
  "水を含んだ畳や大型家具が多く、自力では運び出せない",
  "床下や壁の内部まで水が入っており、乾燥の可否を判断できない",
  "乾燥後もカビやにおいが広範囲に残っている",
  "高齢世帯などで、作業を担える人手が確保できない",
  "搬出の期限が定められていて、自力では間に合わない",
];

const faqs = [
  {
    q: "浸水した家の片付けは、何から始めればよいですか？",
    a: "建物と電気・ガス・水道の安全の確認から始めます。総務省消防庁は、浸水した電化製品が再通電時に発火することがあるとしているため、水に浸かった機器の電源は入れないでください。安全を確かめたら、片付ける前に被害の状況を写真で残します。その後、家財の運び出し、泥の除去と清掃、乾燥、消毒の順に進めます。",
  },
  {
    q: "り災証明書などの手続きには何が必要ですか？",
    a: "罹災証明書の申請先は市区町村です。必要な書類、写真の要件、受付の期間は、市区町村の窓口で確認してください。片付ける前に、被害の状態を日付が分かる形で撮影しておくと、後の説明に使えます。",
  },
  {
    q: "水に浸かった家電はもう使えませんか？",
    a: "自分で電源を入れて確かめることは避け、メーカーや販売店に相談してください。総務省消防庁は、外見に損傷がなくても、電化製品内部の故障により、再通電から長い時間がたって火災に至ることがあるとしています。処分する場合、冷蔵庫・洗濯機・エアコン・テレビは家電リサイクル法の対象です。災害時は市区町村が別の受け入れ方法を案内することがあるため、出し方を確かめてください。",
  },
  {
    q: "災害廃棄物はどこに出せばよいですか？",
    a: "市区町村が案内する仮置場に、決められた分別で出します。環境省の手引きでは、市区町村が仮置場の場所・受入時間・受入品目などを住民に周知することとされています。生活ごみは仮置場に持ち込めません。案内を確かめずに道路脇へ積むことは避け、判断に迷う品目は市区町村の窓口に問い合わせてください。",
  },
];

const related = [
  { href: "/kabi-seisou/", label: "カビの清掃", desc: "広がったカビへの対処と再発防止" },
  { href: "/heya-shoushuu/", label: "部屋の消臭", desc: "においの原因の切り分けと対処" },
  { href: "/kaden-recycle-shobun/", label: "家電リサイクル法対象品の処分", desc: "冷蔵庫・洗濯機などのルート" },
  { href: "/oogata-kagu-shobun/", label: "大型家具の処分", desc: "運べない家具の搬出と選択肢" },
  { href: "/bousai-bichiku-katazuke/", label: "防災備蓄と片付けの両立", desc: "備えを使える状態で保つ管理法" },
  { href: "/bunbetsu-muzukashii-gomi/", label: "分別が難しいごみ", desc: "判断に迷う品目の調べ方" },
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
    { "@type": "ListItem", position: 2, name: "災害後の家の片付け" },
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
    { href: "#kiso", label: "1｜片付けを始める前に押さえること" },
    { href: "#merit", label: "2｜安全に作業するための3つの備え" },
    { href: "#houshin", label: "3｜支援の枠組みと相談先の考え方" },
    { href: "#steps", label: "4｜片付けを進める5ステップ" },
    { href: "#ng", label: "5｜避けるべき4つの行動" },
    { href: "#gyousha", label: "6｜業者への依頼を検討すべき状況" },
    { href: "#faq", label: "7｜よくある質問" },
    { href: "#related", label: "8｜関連記事" },
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <Breadcrumb items={[{ label: "災害後の家の片付け" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">片付けの基礎知識</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">
          災害後の家の片付け｜安全確認から家財の処分までの手順
        </h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={PUBLISHED}>公開：2026年8月21日</time>
          <span className="w-px h-3 bg-border" />
          <time dateTime={UPDATED_ISO}>更新：{UPDATED}</time>
          <span className="w-px h-3 bg-border" />
          <span>片付けレスキュー編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          浸水や地震の後に自宅に戻ると、泥に覆われた床、水を吸って重くなった畳や家具、動作の分からない家電などを前に、どこから手を付ければよいか戸惑う方が多くいます。片付けたい気持ちは強くても、順番を誤ると危険が伴い、後の手続きにも影響します。
        </p>
        <p className="mt-4 text-[15px] leading-8 text-text-secondary">
          この記事では、作業を始める前の安全確認、片付ける前に写真を残しておく理由、怪我や感染を防ぐ装備、泥や水を含んだ家財の扱い、乾燥とカビ対策、そして災害廃棄物の出し方や支援の枠組みまでを順に整理します。なお、制度の対象・条件・期限や廃棄物の受け入れ方法は自治体と災害の状況によって異なりますので、必ずお住まいの市区町村の窓口でご確認ください。
        </p>
      </header>

      {/* 結論先出し */}
      <div className="my-8 rounded-2xl border-2 border-primary bg-blue-50 p-5 sm:p-6">
        <p className="font-bold text-primary mb-2">この記事の要点</p>
        <ul className="space-y-2 text-[15px] leading-8 text-text-secondary list-disc pl-5">
          <li>片付けの前に建物と電気・ガス・水道の安全を確認し、浸水した機器の通電は自己判断で行わない</li>
          <li>作業前に被害の状況を日付の分かる形で撮影（り災証明などの手続きで説明の材料となる）</li>
          <li>厚手のゴム手袋・底の厚い靴・長袖長ズボン・粉じん用マスクをそろえてから作業を始める</li>
          <li>災害廃棄物の出し方や支援制度の対象・条件・期限は自治体と状況により異なるため、必ず窓口で確認</li>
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

      <H2 id="kiso" num="1">片付けを始める前に押さえること</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        被災後の片付けは、平時の片付けとは順番が違います。掃除や整理よりも先に、安全の確認と記録があります。ここを飛ばすと、危険が残ったまま作業することになり、後の手続きでも困ることになります。
      </p>
      <div className="space-y-6 mb-4">
        {basics.map((c) => (
          <section key={c.title}>
            <h3 className="font-bold text-text-primary mb-2">{c.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{c.body}</p>
          </section>
        ))}
      </div>

      <H2 id="merit" num="2">安全に作業するための3つの備え</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        被災後の家屋は、平時にはない危険が同時に存在する場所です。装備、時間配分、ルールの確認の三点を整えてから作業に入ることで、二次的な被害を避けられます。
      </p>
      <div className="space-y-4 mb-4">
        {merits.map((m) => (
          <div key={m.title} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">{m.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{m.body}</p>
          </div>
        ))}
      </div>

      <H2 id="houshin" num="3">支援の枠組みと相談先の考え方</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        災害後の手続きには、市区町村への罹災証明書の申請、災害廃棄物の受け入れ、住まいや生活の再建に関する相談などがあります。どの仕組みが利用できるか、対象となる条件は何か、いつまでに申請すればよいかは、災害の規模や地域、そのときの判断によって異なります。この記事では枠組みの一般的な説明にとどめますので、具体的な内容については、必ずお住まいの市区町村の窓口や公式の案内でご確認ください。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        情報の入手先としては、自治体の広報、公式サイト、避難所や窓口での掲示などがあります。混乱している時期には、真偽の分からない情報が流れることもありますので、手続きに関わることは公式の案内で確認する習慣をつけてください。また、加入している保険がある場合は、契約している保険会社や代理店にも早めに連絡し、必要な手続きや書類を確認しておくことをおすすめします。人手が足りない場合、地域によっては災害ボランティアの受け入れが行われることがあります。受け入れの有無や依頼の方法は、自治体や社会福祉協議会の案内でご確認ください。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        厚生労働省は、浸水した家屋では、消毒の前に土砂の撤去と十分な清掃・乾燥を行うことが重要だとしています。カビが広がった場合の対処は<Link href="/kabi-seisou/" className="text-primary underline underline-offset-2">カビの清掃</Link>、においが残る場合の切り分けは<Link href="/heya-shoushuu/" className="text-primary underline underline-offset-2">部屋の消臭</Link>で手順を扱っています。床下や壁の内部まで水が入った場合は、専門の業者に相談してください。
      </p>

      <H2 id="steps" num="4">片付けを進める5ステップ</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        実際の流れは、安全確認→記録→運び出し→泥の除去と乾燥→消毒とカビ対策、の5ステップです。順番を入れ替えないことが、安全にも手続きにも効いてきます。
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
        <h3 className="font-bold text-text-primary mb-2">制度・廃棄物の受け入れは、必ず自治体の窓口で確認を</h3>
        <p className="text-[15px] leading-8 text-text-secondary">
          災害廃棄物の仮置き場の場所、分別の区分、搬入できる期間、受け付ける品目、そしてり災証明書などの手続きの対象・条件・申請期限は、自治体と災害の状況によって異なります。本記事では枠組みの一般的な説明にとどめており、個別の内容についての回答は行っておりません。市区町村の広報や公式サイト、窓口で最新の案内をご確認ください。あわせて、加入している保険がある場合は保険会社や代理店にも早めにご連絡ください。また、災害に便乗した不当な勧誘や契約のトラブルが心配なときは、消費者ホットライン188に電話すると身近な相談窓口を案内してもらえます。
        </p>
      </div>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        家財の処分については、平時とは異なる案内が出ることがあります。冷蔵庫・洗濯機・エアコン・テレビは通常であれば家電リサイクル法の対象ですが、災害時には受け入れ方法が変わる場合があります。制度の枠組みは<Link href="/kaden-recycle-shobun/" className="text-primary underline underline-offset-2">家電リサイクル法対象品の処分</Link>で扱っていますが、実際の出し方は自治体の案内に従ってください。大型の家具の搬出については<Link href="/oogata-kagu-shobun/" className="text-primary underline underline-offset-2">大型家具の処分</Link>、分別に迷う品目の調べ方は<Link href="/bunbetsu-muzukashii-gomi/" className="text-primary underline underline-offset-2">分別が難しいごみの出し方</Link>が参考になります。落ち着いた後の備えの見直しは<Link href="/bousai-bichiku-katazuke/" className="text-primary underline underline-offset-2">防災備蓄と片付けの両立</Link>で扱っています。
      </p>

      <p className="text-xs leading-6 text-text-secondary mb-4">
        出典：<a href="https://www.fdma.go.jp/publication/ugoki/items/rei_0201_48.pdf" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">総務省消防庁「通電火災対策について」（消防の動き 2020年1月号・PDF）</a>、<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000122746_00005.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">厚生労働省「一般家屋や食品営業施設における浸水後の消毒の相談について」</a>、<a href="https://www.mhlw.go.jp/content/10600000/001242195.pdf" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">同「浸水した家屋の感染症対策」（PDF）</a>、<a href="https://www.env.go.jp/content/900535402.pdf" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">環境省「災害時の一般廃棄物処理に関する初動対応の手引き」（令和3年3月改訂・PDF）</a>（いずれも2027年1月1日確認。内容は当サイトで要約）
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

      <H2 id="gyousha" num="6">業者への依頼を検討すべき状況</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        被災後の片付けは、体力的にも精神的にも負担が大きく、無理を重ねると体調を崩すおそれがあります。次のような状況では、片付け・清掃業者への依頼を検討してください。対応できる業者は<Link href="/area/hiroshima/" className="text-primary underline underline-offset-2">広島の片付け業者</Link>などエリア別の比較記事から探せます。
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
        依頼にあたっては、廃棄物の扱いに必要な許可や資格を確認できる業者を選び、作業前の見積もりで総額と作業範囲を確定させてください。料金は物量・作業内容・地域により異なるため、複数社を比べるのが確実です。災害に便乗した不当な勧誘や、その場での契約を求める働きかけには注意し、書面の見積もりを受け取ってから判断してください。不安を感じたときは消費者ホットライン188に相談できます。依頼先の候補は<Link href="/review/blue-clean/" className="text-primary underline underline-offset-2">ブルークリーン</Link>や<Link href="/review/kurashi-market/" className="text-primary underline underline-offset-2">くらしのマーケット</Link>で特徴を比較できます。回収をめぐる注意点は<Link href="/muryou-kaishuu-chuui/" className="text-primary underline underline-offset-2">無料回収の注意点</Link>で整理しています。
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
        本記事は一般的な知識の提供を目的としたものです。り災証明書をはじめとする支援の仕組みの対象・条件・申請期限、災害廃棄物の受け入れ方法・仮置き場・分別区分・搬入期間は、自治体および災害の状況により異なりますので、必ずお住まいの市区町村の窓口や公式の案内でご確認ください。建物の安全性、電気・ガス・水道の復旧、浸水した機器の使用可否については、専門の業者や各業者の案内に従ってください。業者へ依頼する際の料金は作業内容により異なるため、見積もりでご確認ください。不用品の処分を伴う依頼では、廃棄物の処理に必要な許可を確認できる業者をお選びください。
      </p>
    </article>
  );
}
