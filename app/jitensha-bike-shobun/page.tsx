import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const SITE = "https://katazuke-rescue.com";
const PATH = "/jitensha-bike-shobun/";
const TITLE = "自転車・バイクの処分方法｜防犯登録・廃車手続きの一般論と手放すルート";
const DESC =
  "乗らなくなった自転車・バイクは、そのまま捨てられない事情のある品目です。自転車の防犯登録の抹消の一般的な考え方、バイクの廃車手続き（税・登録関係）の枠組み、粗大ごみ・売却/譲渡・販売店引き取り・二輪車リサイクルシステムといったルートの使い分け、放置や無許可回収業者に渡すリスクを解説します。";
const PUBLISHED = "2026-08-16";
const UPDATED = "2026-12-04";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const basics = [
  {
    title: "自転車には「防犯登録」があり、手放す前に抹消の手続きをするのが基本",
    body: "自転車を利用する人は、都道府県公安委員会が指定する者の行う防犯登録を受けることが法律で定められています（自転車法第12条第3項）。千葉県警察は、登録した自転車を廃棄する場合や、譲渡等により名義人を変更する場合に登録の削除の手続きを行うと案内しています。抹消の窓口は都道府県により異なります。東京都は防犯登録所（自転車店・スーパー・ホームセンター等）、大阪府は防犯登録所または警察署防犯係です。福島県は自転車販売店等では抹消の手続きができません。登録した都道府県の案内で、窓口と必要な物を確認してください。",
  },
  {
    title: "バイクは「廃車手続き」という登録・税関係の手続きが必要",
    body: "窓口は排気量で分かれます。埼玉県春日部市の案内では、125cc以下の原動機付自転車は市役所、125ccを超える軽二輪車・小型二輪車は運輸支局の自動車検査登録事務所が取扱場所で、売却・譲渡・廃棄したときは名義変更・廃車の手続きをするよう求めています。軽自動車税は毎年4月1日現在の所有者に課税されます。さいたま市は、月割計算の制度がないため、4月2日以降に譲渡や廃車をしてもその年度分は全額の納付になると案内しています。必要書類は排気量・地域により異なるため、お住まいの市区町村や管轄窓口の案内で確認してください。",
  },
  {
    title: "乗らないまま放置することは、価値の低下とリスクにつながる",
    body: "屋外に置いたままにするとさびが進み、売却のときの査定に影響することがあります。自転車法第12条第2項は、自転車等を利用する人は駐車場以外の場所に自転車等を放置することのないように努めなければならないと定めています。廃棄物処理法第16条は、みだりに廃棄物を捨てることを禁じています。道端や空き地に置いてくることは避けてください。乗らないまま置いている1台があるなら、この機会に手放すかどうかを決めてください。",
  },
];

const merits = [
  {
    title: "自治体の粗大ごみ収集（自転車の基本ルート）",
    body: "壊れた自転車や値の付かない自転車は、自治体の粗大ごみとして出す方法があります。横浜市は、大人用・子供用・電動のいずれの自転車も粗大ごみとしています。電動アシスト自転車のバッテリーの扱いは市によって異なり、横浜市は外して出すよう案内し、さいたま市はバッテリー（取り外すためのカギを含む）を付けたまま出せるとしています。出す前に防犯登録の抹消を済ませ、出し方はお住まいの自治体の案内で確認してください。バイクは、藤沢市のように収集・引取を行わない市があり、後述の二輪車リサイクルシステムを案内しています。",
  },
  {
    title: "売却・譲渡・販売店の引き取り",
    body: "まだ乗れる自転車・バイクは、売却や譲渡という方法があります。自転車はリサイクルショップやフリマアプリ、スポーツバイクなら専門の買取店、バイクはバイク買取店などが選択肢です。譲渡・売却の際は、自転車なら防犯登録の抹消と新しい所有者の登録、バイクなら名義変更や廃車の手続きを行います。買い替えの場合は、購入店の引き取りサービスの有無もご確認ください。",
  },
  {
    title: "二輪車リサイクルシステム・不用品回収業者",
    body: "バイクには、国内メーカー4社と輸入事業者の自主取組である二輪車リサイクルシステムがあります。対象は参加事業者が国内で販売した原動機付自転車・軽二輪・小型二輪で、自転車や部品は対象外です。ナンバープレートが付いたままのバイクは引き取られないため、先に廃車手続きを行い、書類を用意します（自動車リサイクル促進センター）。また、実家の片付けや引っ越しなどで、自転車・バイク以外にも処分品が多い場合は、不用品回収業者にまとめて依頼する方法もあります。その場合も、防犯登録の抹消や廃車手続きをどう行うかを先に決めておいてください。環境省は、家庭の廃棄物の回収には市区町村の一般廃棄物処理業の許可や委託が必要で、産業廃棄物処理業や古物商の許可では回収できないと案内しています。",
  },
];

const steps = [
  {
    title: "車体の状態と登録関係の書類を確認する",
    body: "まず、手放したい自転車・バイクの状態（動くか・さびの程度・年式）と、手元にある書類を確認します。自転車なら防犯登録カード（お客様控）、バイクなら標識交付証明書などの登録関係書類が該当します。大阪府防犯協会連合会は、お客様控がない場合でも、防犯登録番号・名前・住所・電話番号・車体番号が登録内容と合致すれば抹消できるとしています。書類が見当たらないときの扱いは、登録した都道府県や管轄窓口の案内をご確認ください。状態の確認は、売却できるか処分するかの判断材料にもなります。",
  },
  {
    title: "防犯登録の抹消・廃車手続きを済ませる",
    body: "処分・譲渡の方針が決まったら、先に登録関係の手続きを済ませます。自転車の防犯登録の抹消は、都道府県ごとの案内に従って所定の窓口で行います。大阪府では抹消に必要なものに自転車本体が含まれるため、車体が手元にあるうちに済ませます。バイクの廃車手続きは、排気量に応じた窓口（市区町村・運輸支局など）で行い、ナンバープレートを返納します。どの窓口で何が必要かは地域・排気量により異なるため、公的な案内で確認してください。",
  },
  {
    title: "手放すルートを決めて手配する",
    body: "状態がよければ売却・譲渡、値が付かなければ自転車は自治体の粗大ごみ、バイクは二輪車リサイクルシステムや買取店・専門業者、という具合にルートを決めます。引っ越しなどの期限がある場合は、引き渡しの日程を先に確認してください。ほかにも処分品があるなら、不用品回収業者への一括依頼も選択肢です。処分ルート全体の考え方は不用品の処分ルートの使い分けの記事で整理しています。",
  },
  {
    title: "付属品・私物・個人情報を整理する",
    body: "引き渡しの前に、カゴの中の私物、サドル下の工具、チャイルドシート、バイクのシート下収納などを空にします。売却するなら、鍵（スペア含む）・取扱説明書・付属品を揃えておきます。任意保険に入っている場合は、手放すことに伴う契約の扱い（解約・車両入替など）を保険会社にご確認ください。バイクのETC車載器や盗難防止用品など、取り外して次に使える物は外しておきます。",
  },
  {
    title: "引き渡し後も、手続きの控えを保管する",
    body: "粗大ごみなら指定日に指定場所へ、売却・譲渡なら相手に引き渡して完了です。廃車手続きの書類や、防犯登録の抹消で受け取った控えは保管しておきます。控えや証明書が発行されない地域もあります（福島県は抹消証明書の発行を行っていません）。自転車の譲渡では、福島県警察は抹消の後に譲渡証明書を作成して相手に渡すよう案内し、東京都自転車商防犯協力会は防犯登録カードがない場合に譲渡証明書の作成を勧めています。駐輪場や物置に空きができたら、そのスペースが再び「とりあえず置き場」にならないよう、使い方を決めておいてください。ガレージ全体の整理は車庫・ガレージの片付けの記事が参考になります。",
  },
];

const ngActions = [
  {
    title: "防犯登録を抹消しないまま譲渡・処分する",
    body: "「知人にあげるだけだから」と防犯登録をそのままにして自転車を渡すのは避けてください。登録上の所有者と実際の利用者が食い違った状態になります。千葉県警察は、譲渡する人が防犯登録を削除したうえで譲渡し、譲り受けた人が登録の手続きを行うよう案内しています。手続きの詳細は都道府県の自転車防犯登録の案内で確認してください。",
  },
  {
    title: "バイクの廃車手続きをせずに車体だけ手放す",
    body: "バイクを解体業者や知人に「車体だけ」渡して、ナンバープレートや登録の手続きを放置するのは避けてください。軽自動車税は毎年4月1日現在の所有者が納税義務者となるため、登録が残ったままだと翌年度の課税にかかわります。手放す前に、排気量に応じた窓口で廃車（または名義変更）の手続きを済ませ、書類の控えを保管しておいてください。手続きの詳細は市区町村・管轄窓口の案内をご確認ください。",
  },
  {
    title: "路上・空き地・集積所への放置や無断投棄",
    body: "手間を省くために、自転車を集積所の脇に置く、河川敷や空き地に放置するといった行為は避けてください。廃棄物処理法第16条は「何人も、みだりに廃棄物を捨ててはならない。」と定めています。マンションの駐輪場の乗らない自転車は、管理組合の案内に従って整理してください。",
  },
  {
    title: "許可の確認できない回収業者に安易に渡す",
    body: "「無料で回収します」と巡回する業者に自転車やバイクを渡すのは慎重になるべきです。環境省は、家庭の廃棄物を回収するには市区町村の一般廃棄物処理業の許可や委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できないとしています。回収を依頼するなら、許可・資格を明示する業者を選び、見積もりと引き取りの記録を残してください。無料をうたう回収の一般的な注意点は無料回収の注意点の記事で解説しています。",
  },
];

const judgeSigns = [
  "実家の片付けや引っ越しで、自転車・バイク以外にも処分品が多数ある",
  "さびついた自転車が複数台あり、自力で運び出すのが難しい",
  "故人の自転車・バイクの扱いに困っている（登録関係の確認も必要）",
  "マンションの上層階や奥まった物置からの搬出に人手が必要",
  "期限が迫っていて、売却や自治体収集を待つ時間がない",
];

const faqs = [
  {
    q: "防犯登録の抹消はどこでできますか？",
    a: "自転車の防犯登録は都道府県ごとの仕組みで運用されており、抹消の窓口や必要な物も地域により異なります。東京都は「自転車防犯登録所」の看板がある自転車店・スーパー・ホームセンター等、大阪府は自転車防犯登録所（自転車販売店）または警察署防犯係です。福島県は自転車販売店等では抹消の手続きができません。登録した都道府県の案内で確認してください。",
  },
  {
    q: "壊れた自転車はどう処分すればよいですか？",
    a: "値が付かない自転車は、自治体の粗大ごみとして出す方法があります。出す前に防犯登録の抹消を済ませておいてください。電動アシスト自転車のバッテリーは、外して出す市（横浜市）と付けたまま出せる市（さいたま市）があるため、お住まいの自治体の案内を確認してください。申し込みの一般的な流れは粗大ごみ申し込みの流れの記事で解説しています。",
  },
  {
    q: "バイクは自治体の粗大ごみで出せますか？",
    a: "自治体により異なります。藤沢市は自動二輪車（オートバイ）の収集・引取を行わず、二輪車リサイクルシステムでの処理を案内しています。ほかに、バイク買取店での売却、購入店への相談という方法があります。二輪車リサイクルシステムではナンバープレートが付いたままのバイクは引き取られず、先に廃車手続きが必要です。廃棄二輪車取扱店に廃車手続きを依頼できる場合もあります。手続きの窓口は排気量により異なるため、市区町村・管轄窓口の案内で確認してください。",
  },
  {
    q: "故人の自転車・バイクを処分したい場合はどうすればよいですか？",
    a: "故人名義の防犯登録や車両登録が残っている場合、手続きに必要な書類が通常と異なることがあります。自転車は防犯登録の窓口に、バイクは市区町村・管轄窓口に、相続人が手続きする場合の必要書類を確認してください。遺品整理全体の中で扱う場合は、登録関係の書類（標識交付証明書など）を捨てずに探し出しておくことが大切です。遺品整理の進め方は遺品整理を自分で進める方法の記事で解説しています。",
  },
];

const sources = [
  { href: "https://laws.e-gov.go.jp/law/355AC1000000087", label: "e-Gov法令検索「自転車の安全利用の促進及び自転車等の駐車対策の総合的推進に関する法律」第12条" },
  { href: "https://laws.e-gov.go.jp/law/345AC0000000137", label: "e-Gov法令検索「廃棄物の処理及び清掃に関する法律」第16条" },
  { href: "https://www.police.pref.chiba.jp/seisoka/safe-life_publicspace-vehicle_bicycle_theft_00003.html", label: "千葉県警察「自転車の防犯登録について」" },
  { href: "https://bouhan-net.com/regist/delete/", label: "東京都自転車商防犯協力会「廃車や譲渡または都外へ転居の為に防犯登録番号を抹消する場合」" },
  { href: "https://bouhan-net.com/request/present/", label: "東京都自転車商防犯協力会「自転車を譲られる方へ」" },
  { href: "https://daibouren.jp/regist/bicycle3/", label: "大阪府防犯協会連合会「防犯登録に関するQ&A」" },
  { href: "https://www.police.pref.fukushima.jp/seianki/homepage/bouhan_taisaku/jitensya/bouhantouroku%20new.html", label: "福島県警察「自転車防犯登録Q＆A」" },
  { href: "https://www.city.kasukabe.lg.jp/soshikikarasagasu/shiminzeika/gyomuannai/3/1/4868.html", label: "春日部市「原動機付自転車などの登録・名義変更・廃車手続き」" },
  { href: "https://www.city.saitama.lg.jp/001/153/004/002/003/p041093.html", label: "さいたま市「軽自動車税の概要について」" },
  { href: "https://www.city.saitama.lg.jp/001/006/010/003/p072165.html", label: "さいたま市「粗大ごみ・特定適正処理困難物の出し方」" },
  { href: "https://www.sodai-faq.city.yokohama.lg.jp/faq/show/379", label: "横浜市 粗大ごみよくあるご質問「自転車を処分したいのですが」" },
  { href: "https://www.city.fujisawa.kanagawa.jp/kankyou-s/kurashi/gomi/recycle/recycle/motorcycle.html", label: "藤沢市「自動二輪車（オートバイ）の廃棄はリサイクルシステムへ」" },
  { href: "https://www.jarc.or.jp/motorcycle/object/", label: "自動車リサイクル促進センター「対象車両・引取基準」（二輪車）" },
  { href: "https://www.jarc.or.jp/motorcycle/documents/", label: "自動車リサイクル促進センター「必要な書類」（二輪車）" },
  { href: "https://www.env.go.jp/recycle/kaden/tv-recycle/qa.html", label: "環境省「廃棄物の処分に「無許可」の回収業者を利用しないでください！」" },
];

const related = [
  { href: "/garage-katazuke/", label: "車庫・ガレージの片付け", desc: "タイヤ・工具などカー用品の整理" },
  { href: "/sodaigomi-moushikomi-nagare/", label: "粗大ごみ申し込みの流れ", desc: "自治体収集の一般的な手順" },
  { href: "/carpet-curtain-shobun/", label: "カーペット・カーテンの処分", desc: "サイズ・素材別の手放し方" },
  { href: "/muryou-kaishuu-chuui/", label: "無料回収の注意点", desc: "無許可回収の一般的なリスク" },
  { href: "/recycle-shop-kaitori-heiyou/", label: "買取サービスの併用", desc: "売れる物は売って負担を減らす" },
  { href: "/fuyohin-shobun-route/", label: "不用品の処分ルート", desc: "処分方法の選び方を詳しく" },
  { href: "/kuruma-shanai-seiri/", label: "車内・カー用品の整理と処分", desc: "トランクの荷物と使わないカー用品の手放し方" },
  { href: "/dendou-jitensha-shobun/", label: "電動自転車の処分方法", desc: "11市区の手数料とバッテリーの扱い" },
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
    { "@type": "ListItem", position: 2, name: "自転車・バイクの処分方法" },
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
    { href: "#kiso", label: "1｜自転車・バイク処分の基礎知識" },
    { href: "#merit", label: "2｜手放すルートの使い分け" },
    { href: "#houshin", label: "3｜処分計画の全体方針" },
    { href: "#steps", label: "4｜処分の進め方5ステップ" },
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

      <Breadcrumb items={[{ label: "自転車・バイクの処分方法" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">片付けの基礎知識</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">
          自転車・バイクの処分方法｜防犯登録・廃車手続きの一般論と手放すルート
        </h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={PUBLISHED}>公開：2026年8月16日</time>
          <span className="w-px h-3 bg-border" />
          <time dateTime={UPDATED}>更新：2026年12月4日</time>
          <span className="w-px h-3 bg-border" />
          <span>片付けレスキュー編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          乗らなくなった自転車が駐輪場でさびている、バイクをガレージに置いたまま何年も経過しているといった状況は少なくありません。自転車・バイクは、処分方法が分かりにくい物の代表です。普通のごみと違い、防犯登録や車両の登録という手続きが関わるため、車体だけ手放せば終わり、とはいかないからです。
        </p>
        <p className="mt-4 text-[15px] leading-8 text-text-secondary">
          この記事では、自転車の防犯登録の抹消とバイクの廃車手続きという2つの手続きの一般的な枠組みを押さえたうえで、自治体の粗大ごみ・売却/譲渡・二輪車リサイクルシステム・業者回収というルートの使い分けと、放置・無断投棄・無許可業者のリスクを解説します。手続きの詳細は地域・排気量により異なるため、必ず公的な案内での確認を前提にお読みください。
        </p>
      </header>

      {/* 結論先出し */}
      <div className="my-8 rounded-2xl border-2 border-primary bg-blue-50 p-5 sm:p-6">
        <p className="font-bold text-primary mb-2">この記事の要点</p>
        <ul className="space-y-2 text-[15px] leading-8 text-text-secondary list-disc pl-5">
          <li>自転車は手放す前に防犯登録を抹消し、窓口・必要書類は都道府県の案内で確認</li>
          <li>バイクはナンバー返納を含む廃車手続きが前提で、窓口は排気量・地域により異なる</li>
          <li>壊れた自転車は自治体の粗大ごみ、バイクは買取店・二輪車リサイクルシステム等の専用ルート</li>
          <li>放置・投棄・無許可業者への引き渡しは避け、動くうちに手放すことが最も合理的</li>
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

      <H2 id="kiso" num="1">自転車・バイク処分の基礎知識</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        まず、この品目に特有の「登録」の手続きをご確認ください。車体を手放す前に済ませておく手続きです。
      </p>
      <div className="space-y-6 mb-4">
        {basics.map((c) => (
          <section key={c.title}>
            <h3 className="font-bold text-text-primary mb-2">{c.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{c.body}</p>
          </section>
        ))}
      </div>

      <H2 id="merit" num="2">手放すルートの使い分け</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        登録関係の手続きを前提に、車体を手放すルートは大きく3系統に分けられます。
      </p>
      <div className="space-y-4 mb-4">
        {merits.map((m) => (
          <div key={m.title} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">{m.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{m.body}</p>
          </div>
        ))}
      </div>

      <H2 id="houshin" num="3">処分計画の全体方針</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        方針の柱は「手続きが先、車体が後」です。防犯登録の抹消や廃車手続きは、車体が手元にあるうちに済ませます。次に、動くうちに手放す判断をすることです。再び乗る具体的な予定がなければ、手放すことを検討してください。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        ガレージ全体の整理と合わせて進めるなら<Link href="/garage-katazuke/" className="text-primary underline underline-offset-2">車庫・ガレージの片付け</Link>を、売却の進め方は<Link href="/recycle-shop-kaitori-heiyou/" className="text-primary underline underline-offset-2">リサイクルショップ・買取の併用</Link>を参考にしてください。
      </p>

      <H2 id="steps" num="4">処分の進め方5ステップ</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        実際の流れは、確認→手続き→ルート決定→整理→引き渡しの5ステップです。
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

      <H2 id="gyousha" num="6">業者への依頼を検討すべき状況</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        次のような状況では、不用品回収業者への依頼も選択肢になります。登録関係の手続きを誰が行うかも、あわせて確認してください。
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
        業者に依頼する際は、廃棄物の扱いに必要な許可や資格を確認できる業者を選び、作業前の見積もりで総額を確定させてください。ほかの不用品とまとめて依頼するなら、<Link href="/review/mitsumoa/" className="text-primary underline underline-offset-2">ミツモア</Link>の一括見積もりや<Link href="/review/kurashi-market/" className="text-primary underline underline-offset-2">くらしのマーケット</Link>での比較が便利です。買取対応の業者なら、動く車体は査定してもらえる場合もあります。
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
        <p className="font-bold text-text-primary mb-2 text-sm">参考にした公的機関・公式の情報（2026年12月4日確認）</p>
        <ul className="space-y-1 text-xs leading-6 text-text-secondary list-disc pl-5">
          {sources.map((x) => (
            <li key={x.href}>
              <a href={x.href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">{x.label}</a>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs text-text-muted">
        本記事は一般的な知識の提供を目的としたものです。自転車の防犯登録・バイクの廃車手続きの窓口・必要書類・手順は、都道府県・市区町村・排気量により異なります。必ず各都道府県の自転車防犯登録の案内、お住まいの市区町村・管轄窓口の案内など公的な情報でご確認ください。二輪車リサイクルシステムの利用条件は公式の案内をご確認ください。業者へ依頼する際の料金は物量・作業内容により異なるため、見積もりでご確認ください。
      </p>
    </article>
  );
}
