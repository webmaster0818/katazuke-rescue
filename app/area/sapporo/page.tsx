import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const SITE = "https://katazuke-rescue.com";
const PATH = "/area/sapporo/";
const UPDATED = "2026年12月25日";
const UPDATED_ISO = "2026-12-25";
const PUBLISHED_ISO = "2026-08-12";

export const metadata: Metadata = {
  title: "札幌のゴミ屋敷・不用品の片付け業者おすすめ5選【2026年版】",
  description:
    "札幌でゴミ屋敷・不用品の片付けや清掃を頼める業者・サービス5社を比較しています。一時に多く出る家庭ごみを運べるのは市の許可業者（札幌市環境事業公社）だけのため、業者は片付け・仕分けの作業を頼む先として紹介し、積雪期の作業や帰省に合わせた段取りもまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "札幌のゴミ屋敷・不用品の片付け業者おすすめ5選【2026年版】",
    description:
      "札幌でゴミ屋敷・不用品の片付けを頼める業者・サービス5社を、公式サイトで確認した料金・対応情報で比較しています。積雪期の作業・駐車の注意点や帰省に合わせた実家片付けの段取りも解説します。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/hero-final.png"],
  },
};

// アフィリエイトリンク（提携開始後にURLを設定。nullの間は公式サイトへ）
const AFF: Record<string, string | null> = {
  "minna-ihinseiri": null,
  "kurashi-market": null,
  mitsumoa: null,
  seikatsu110: null,
  "sumai-hotline": null,
};

interface AreaCompany {
  slug: string;
  num: string;
  catch: string;
  name: string;
  officialUrl: string;
  image: string | null;
  imageAlt: string;
  intro: string[];
  recommend: string[];
  table: { k: string; v: string; note?: string }[];
  memo: string;
}

// 掲載データはすべて当サイトの data/companies.json・data/reviews.json（各レビューページ）掲載値の流用です
const companies: AreaCompany[] = [
  {
    slug: "minna-ihinseiri",
    num: "1-1",
    catch: "審査済み業者を最大3社比較",
    name: "みんなの遺品整理",
    officialUrl: "https://m-ihinseiri.jp/",
    image: "/images/hero-a.png",
    imageAlt: "みんなの遺品整理の紹介イメージ",
    intro: [
      "みんなの遺品整理は、株式会社LIFULL senior（LIFULLグループ）が運営する遺品整理・生前整理業者の紹介サービスです。遺品整理士認定協会と提携し、審査を通過した業者のみを掲載しているのが最大の特徴で、最大3社の一括見積もりを取り、支払金額や口コミを確認したうえで業者を選べます。",
      "対応エリアは全国47都道府県で、札幌からも利用できます。相談・見積もりは無料です。離れて暮らす家族が札幌の実家の遺品整理・生前整理を進める場合でも、帰省の前に審査を通過した業者の見積もりを集めて比較しておける、最初の相談先に向いています。",
    ],
    recommend: [
      "遺品整理・生前整理を伴う片付けを頼みたい方",
      "審査を通過した業者の中から選びたい方",
      "帰省の前に複数社の見積もりを集めておきたい方",
      "費用の相場を確認しながら、無料で相談したい方",
    ],
    table: [
      { k: "料金目安", v: "3万円〜60万円", note: "公式の間取り別の費用相場（1R・1K 3万〜8万円、4LDK以上 22万〜60万円）。出典: https://m-ihinseiri.jp/article-1/ihinseiri/cost/（2026年10月25日確認）" },
      { k: "見積もり", v: "相談・見積もり無料", note: "最大3社の一括見積もりに対応" },
      { k: "対応エリア", v: "全国47都道府県（札幌市の掲載業者61件）", note: "出典: https://m-ihinseiri.jp/partners/pref-1/city-group-110/（2026年12月12日確認）" },
      { k: "運営会社", v: "株式会社LIFULL senior（LIFULLグループ）" },
      { k: "特徴", v: "遺品整理士認定協会と提携・審査済み業者のみ掲載" },
    ],
    memo:
      "公式サイト（m-ihinseiri.jp）で、審査済み業者のみ掲載・最大3社の一括見積もり・相談無料の記載を確認しています（2026年8月12日時点）。自社で作業を行う業者ではなく紹介型サービスのため、実際の作業料金は紹介先業者の見積もりで確定します。",
  },
  {
    slug: "kurashi-market",
    num: "1-2",
    catch: "口コミと料金で地域の業者を選べる",
    name: "くらしのマーケット",
    officialUrl: "https://curama.jp/",
    image: "/images/hero-c.png",
    imageAlt: "くらしのマーケットの紹介イメージ",
    intro: [
      "くらしのマーケットは、みんなのマーケット株式会社（東京都港区）が運営する、暮らしの出張・訪問サービスのオンラインマーケットプレイスです。片付け・ハウスクリーニングなどのカテゴリで、地域の登録業者を料金と口コミを見ながら比較し、そのままオンラインで予約できます。",
      "対応エリアは日本全国で、札幌の住所から対応できる登録業者を検索して選べます。作業前に料金が表示される明朗会計が特徴です。一部屋の片付けから家全体の片付けまで、作業の規模に合わせて地域の業者を並べて比較できるのがマーケットプレイス型の利点です。",
    ],
    recommend: [
      "口コミと評価を確認して業者を選びたい方",
      "予約前に料金の目安を把握したい方",
      "一部屋から家全体まで規模に合わせて選びたい方",
      "オンラインで予約までを完了したい方",
    ],
    table: [
      { k: "料金", v: "業者・サービスごとに料金表示", note: "予約前に料金を確認できます" },
      { k: "対応エリア", v: "日本全国（札幌市の不用品回収の事業者一覧ページあり）", note: "出典: https://curama.jp/disposal/hokkaido/1/（2026年12月12日確認）" },
      { k: "運営会社", v: "みんなのマーケット株式会社（東京都港区）" },
      { k: "特徴", v: "口コミ投稿制（損害賠償補償制度は2026年12月31日午後4時まで）" },
    ],
    memo:
      "公式サイト（curama.jp）で、料金の事前表示・口コミ投稿の仕組みの記載を確認しています（2026年8月12日時点）。損害賠償補償制度は2026年12月31日午後4時までのため（公式のお知らせ・2026年12月25日確認）、予約の前に、店舗が加入する保険をご確認ください。実際の作業品質は予約する登録業者ごとに異なるため、口コミ件数・評価とサービス内容の説明をよく確認したうえでご予約ください。",
  },
  {
    slug: "mitsumoa",
    num: "1-3",
    catch: "最大5社の見積もりを比較",
    name: "ミツモア",
    officialUrl: "https://meetsmore.com/",
    image: "/images/hero-a.png",
    imageAlt: "ミツモアの紹介イメージ",
    intro: [
      "ミツモアは、株式会社ミツモア（東京都中央区）が運営する見積もり比較・マッチングサービスです。依頼内容を入力すると最大5社の業者から見積もりが届き、金額・口コミ・チャットでのやり取りを比較して依頼先を選べます。片付け・遺品整理のカテゴリがあり、見積もり依頼は無料です。",
      "対応エリアは全国47都道府県です。冬の作業時期や駐車スペースの確保など、事前に伝えておきたい条件がある場合も、チャットで状況を共有したうえで対応できる業者の見積もりだけを比較できます。札幌で相場観をつかんでから業者を決めたい人にも向いています。",
    ],
    recommend: [
      "複数社の見積もりを一度に集めて比較したい方",
      "作業時期や駐車条件をチャットで相談してから決めたい方",
      "依頼前に費用の相場を把握したい方",
      "見積もりのみを先に依頼したい方",
    ],
    table: [
      { k: "費用", v: "見積もり依頼は無料" },
      { k: "見積もり", v: "最大5社の見積もりを比較可能" },
      { k: "対応エリア", v: "全国47都道府県（札幌市の不用品回収ページあり）", note: "出典: https://meetsmore.com/services/unwanted-item-pick-up/hokkaido/sapporo（2026年12月12日確認）" },
      { k: "運営会社", v: "株式会社ミツモア（東京都中央区）" },
      { k: "特徴", v: "チャットで業者と直接相談可能" },
    ],
    memo:
      "公式サイト（meetsmore.com）で、最大5件の見積もり比較・見積もり依頼無料・チャット相談の仕組みを確認しています（2026年8月12日時点）。実際の作業はマッチングした業者が行うため、金額だけでなく口コミ・対応内容も確認したうえでお選びください。",
  },
  {
    slug: "seikatsu110",
    num: "1-4",
    catch: "提携業者を無料で紹介・手配",
    name: "生活110番",
    officialUrl: "https://www.seikatsu110.jp/",
    image: "/images/hero-b.png",
    imageAlt: "生活110番の紹介イメージ",
    intro: [
      "生活110番は、シェアリングテクノロジー株式会社（本社：愛知県名古屋市）が運営する、暮らしのお困りごとの業者紹介プラットフォームです。ゴミ屋敷・遺品整理を含む多数のカテゴリで、希望地域に対応できる提携専門業者を無料で紹介・手配します。",
      "受付は電話・LINEに対応しています。遠方に住んでいて札幌の業者事情が分からないときや、自分で一社ずつ探して回る時間が取れないときに、まず相談して手配まで任せたい人に向いています。生活110番自体は施工を行わないため、実際の作業内容・料金は紹介された提携業者の見積もりで確定します。",
    ],
    recommend: [
      "業者探しから手配までを任せたい方",
      "電話やLINEで相談したい方",
      "大手の紹介サービスで業者を手配したい方",
      "片付けとあわせて他の住まいの用件も相談したい方",
    ],
    table: [
      { k: "費用", v: "紹介・手配は無料", note: "作業料金は提携業者の見積もりで確定" },
      { k: "対応エリア", v: "日本全国", note: "地域・内容により手配不可の場合あり" },
      { k: "受付", v: "電話・LINE相談に対応" },
      { k: "運営会社", v: "シェアリングテクノロジー株式会社（愛知県名古屋市）" },
      { k: "特徴", v: "ゴミ屋敷・遺品整理など多カテゴリの業者紹介" },
    ],
    memo:
      "公式サイト（seikatsu110.jp）で、提携業者の無料紹介・手配の仕組みと、地域・内容により手配できない場合がある旨の記載を確認しています（2026年8月12日時点）。紹介型サービスのため、費用は紹介先業者の見積もりで必ず確認してください。",
  },
  {
    slug: "sumai-hotline",
    num: "1-5",
    catch: "住まいの出張サービスを検索・予約",
    name: "すまいのホットライン",
    officialUrl: "https://hotlines.shop/",
    image: "/images/hero-c.png",
    imageAlt: "すまいのホットラインの紹介イメージ",
    intro: [
      "すまいのホットラインは、株式会社ハイファイブ（大阪府大阪市）が運営する、暮らしの出張・訪問サービスのマーケットプレイスです。片付け・ハウスクリーニングなど住まい関連のサービスを検索し、料金を見ながらオンラインで予約できます。安心取引サポート保証制度が用意されている点も特徴です。",
      "対応エリア・料金は出店している掲載業者ごとに異なるため、札幌で利用する場合は、札幌に対応する業者をサイト内で検索して選ぶ使い方になります。実家の片付けとハウスクリーニングのように、住まい関連の複数の作業をあわせて探したいときに候補になるサービスです。",
    ],
    recommend: [
      "片付けとクリーニングをまとめて探したい方",
      "出店型のサービスで料金を比較しながら業者を選びたい方",
      "口コミを確認してから予約したい方",
      "オンラインで手配までを完了したい方",
    ],
    table: [
      { k: "料金", v: "サービスごとに料金表示" },
      { k: "対応エリア", v: "掲載業者ごとに異なる（出店型プラットフォーム）", note: "札幌対応の業者はサイト内検索で確認" },
      { k: "運営会社", v: "株式会社ハイファイブ（大阪府大阪市）" },
      { k: "特徴", v: "安心取引サポート保証制度あり" },
    ],
    memo:
      "公式サイト（hotlines.shop）で、出張・訪問サービスの検索・予約の仕組みと安心取引サポート保証制度の記載を確認しています（2026年8月12日時点）。片付けはカテゴリ内の一サービスのため、依頼前に候補業者の対応エリア・口コミを個別にご確認ください。",
  },
];

// 比較表（札幌から利用できるサービス・料金は各社公式の記載。2026-10-25確認）
const compareRows = [
  { slug: "minna-ihinseiri", name: "みんなの遺品整理", area: "札幌市の掲載業者61件", price: "3万円〜60万円（公式の間取り別相場）", point: "審査済み業者を最大3社比較・遺品整理に強い" },
  { slug: "kurashi-market", name: "くらしのマーケット", area: "札幌市の事業者一覧ページあり", price: "業者により異なる", point: "口コミと料金を見て地域の業者を選べる" },
  { slug: "mitsumoa", name: "ミツモア", area: "札幌市の依頼ページあり", price: "業者により異なる", point: "最大5社の一括見積もり比較" },
  { slug: "seikatsu110", name: "生活110番", area: "全国", price: "業者により異なる", point: "提携専門業者を無料紹介・手配" },
  { slug: "sumai-hotline", name: "すまいのホットライン", area: "掲載業者ごとに異なる", price: "業者により異なる", point: "住まい関連サービスの比較・予約" },
];

const steps = [
  {
    t: "① 作業時期と立ち会える日程を先に固める",
    b: "札幌の片付けは、雪のない時期に作業するか積雪期に作業するかで段取りが変わります。加えて、遠方から帰省して立ち会う場合は滞在できる日程が限られます。「いつまでに」「誰が立ち会えるか」を先に固めてから見積もりを依頼すると、業者との日程調整が円滑に進みます。物量が分かる写真を撮っておくと見積もり精度が上がります。",
  },
  {
    t: "② 複数の見積もりで総額と内訳を比較する",
    b: "広告の「◯◯円〜」は最低価格で、実際の金額は物量・間取り・作業条件で変わります。みんなの遺品整理やミツモアのような一括見積もり、くらしのマーケットのような料金比較を使えば、札幌の相場観を効率よくつかめます。作業費や作業条件による追加費用の内訳までご確認ください。",
  },
  {
    t: "③ ごみの出し方・保険・運営会社の情報を確認する",
    b: "札幌市は、一時多量ごみを含む家庭ごみの搬入施設までの収集運搬を（一財）札幌市環境事業公社以外の業者に依頼することはできないと案内しています。片付けで出たごみを業者が持ち帰るという説明になっていないか、ごみの出し方を見積もりの段階で確認してください。凍結した足元での作業は建物や家財に接触するリスクもあるため、賠償保険・補償制度の有無もご確認ください。運営会社名・所在地が明記されているかも信頼性の判断材料になります。",
  },
  {
    t: "④ 作業の経路・駐車場所・雪の状況をすり合わせる",
    b: "前面道路の幅と作業車を停められる場所、玄関までの経路、積雪期であれば経路の除雪状況を事前に伝えておくと、当日の追加料金やトラブルを防げます。見積もり時に伝えた条件と請求内容が変わらないか、作業前に最終確認を行ってください。天候により日程が動く可能性も見込んで、余裕のある計画を立てるのが安全です。",
  },
];

const faqs = [
  {
    q: "札幌のゴミ屋敷・不用品の片付けの費用はどのくらいですか？",
    a: "みんなの遺品整理の公式に掲載された遺品整理の費用相場は、1R・1Kで3万円〜8万円、4LDK以上で22万円〜60万円です（2026年10月25日確認）。くらしのマーケット・ミツモア・生活110番・すまいのホットラインは業者ごとに料金が異なるため、料金表示や見積もりで確認します。実際の金額は物量・間取り・作業条件で変わるため、必ず作業前の見積もりで総額を確認してください。",
  },
  {
    q: "雪が積もっている時期でも片付けを依頼できますか？",
    a: "依頼自体は可能です。ただし積雪期は、玄関まわりの足元が雪や凍結で滑りやすくなり、家の前の道路も雪で狭くなって作業車を停める場所の確保が難しくなることがあります。見積もりの際に、前面道路や玄関までの経路の除雪状況、車を停められる場所を具体的に伝えてください。天候によって作業日程が動く可能性もあるため、期限のある片付けは日程に余裕を持たせるのが安全です。",
  },
  {
    q: "帰省できるのが数日だけでも、実家の片付けは進められますか？",
    a: "段取り次第で進められます。帰省前に写真やオンラインで見積もりを集めておき、帰省中は貴重品や思い出の品の仕分けと立ち会いに集中し、部屋の片付け作業は業者に任せる、という分担が効率的です。片付けで出たごみは、市の大型ごみ・自己搬入、または（一財）札幌市環境事業公社への依頼で出します。みんなの遺品整理のように事前に複数社の見積もりを集められるサービスを使い、帰省期間に合わせて作業日を確保しておいてください。",
  },
  {
    q: "東京の記事で見たブルークリーンやお助けうさぎは札幌でも使えますか？",
    a: "当サイトで確認した対応エリアでは、お助けうさぎは関東・山梨・長野・静岡・愛知・岐阜・福島の13都県が対応エリアのため、札幌は対応エリア外です。ブルークリーンは、公式の会社概要で対応エリアを全国（FC店を含む施工パートナー27社）としているため、依頼する地域での対応の可否は問い合わせ時にご確認ください。本記事では、札幌から利用できる全国対応・検索型のサービスを中心に紹介しています。",
  },
  {
    q: "自治体の粗大ごみ収集と業者はどう使い分ければいいですか？",
    a: "一般論として、自治体の粗大ごみ収集は費用を抑えやすい一方、事前申し込みが必要で収集まで日数がかかることがあり、指定場所への搬出も自分で行うのが基本です。札幌市は、400リットルを超えるような一時的に多量のごみを一度に処理する場合は、市の許可する業者である（一財）札幌市環境事業公社に依頼するよう案内しています。少量は大型ごみやごみステーション、多量は同公社と分け、業者には室内の片付け・仕分けの作業を頼む使い分けになります。名称・申し込み方法・対象品目は札幌市など自治体ごとに異なるため、お住まいの市区町村の案内をご確認ください。",
  },
  {
    q: "近所に知られずにゴミ屋敷を片付けてもらえますか？",
    a: "プライバシーへの配慮は多くの業者が相談に応じています。作業時間帯の調整や車両・服装の配慮がどこまで可能かは業者・状況により異なるため、見積もり相談の際に「近隣に知られたくない」という希望を具体的に伝えて、対応可否を確認することをおすすめします。くらしのマーケットやミツモアで業者を探す場合も、メッセージやチャットで事前に希望を伝えられます。",
  },
];

function H2({ id, num, children }: { id: string; num: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-20 text-xl sm:text-2xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5 mt-14">
      {num}｜{children}
    </h2>
  );
}

function H4({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="flex items-center gap-2 font-bold text-text-primary mt-7 mb-3">
      <span className="w-1.5 h-5 rounded-full bg-primary inline-block" />
      {children}
    </h4>
  );
}

export default function AreaSapporoPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "札幌のゴミ屋敷・不用品の片付け業者おすすめ5選【2026年版】",
    description:
      "札幌でゴミ屋敷・不用品の片付けや清掃を頼める業者・サービス5社を、公式サイトで確認した料金・対応情報で比較した記事です。",
    image: `${SITE}/images/hero-final.png`,
    datePublished: `${PUBLISHED_ISO}T00:00:00+09:00`,
    dateModified: `${UPDATED_ISO}T00:00:00+09:00`,
    author: { "@type": "Organization", name: "片付けレスキュー編集部", url: SITE },
    publisher: { "@type": "Organization", name: "片付けレスキュー", url: SITE },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}${PATH}` },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "片付けレスキュー", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "札幌のゴミ屋敷・不用品の片付け業者おすすめ5選", item: `${SITE}${PATH}` },
    ],
  };

  const toc = [
    {
      href: "#sapporo5",
      label: "1｜札幌のゴミ屋敷・不用品の片付け業者おすすめ5社",
      sub: [
        { href: "#hikaku", label: "札幌から利用できる片付けサービス5社を一覧比較" },
        ...companies.map((c) => ({ href: `#${c.slug}`, label: `${c.num}｜【${c.catch}】${c.name}` })),
      ],
    },
    { href: "#sapporo-jijo", label: "2｜札幌で片付け業者の利用を検討する場面" },
    { href: "#yuki", label: "3｜積雪期の作業・駐車で気を付けること" },
    { href: "#kisei", label: "4｜帰省に合わせた実家・遺品整理の段取り" },
    { href: "#jichitai", label: "5｜自治体の粗大ごみ収集との使い分け" },
    { href: "#erabikata", label: "6｜片付け業者を選ぶ際の4つの確認事項" },
    { href: "#faq", label: "7｜札幌の片付け業者でよくある質問" },
    { href: "#matome", label: "8｜まとめ" },
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Breadcrumb items={[{ label: "札幌の片付け・ゴミ屋敷・清掃業者おすすめ" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">エリア別 業者比較</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">
          札幌のゴミ屋敷・不用品の片付け業者おすすめ5選
        </h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-4">
          <time dateTime={UPDATED_ISO}>最終更新：{UPDATED}</time>
          <span className="w-px h-3 bg-border" />
          <span>片付けレスキュー編集部</span>
        </div>

        {/* PR表記（サイト既存パターン） */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-500 mb-5">
          本記事はアフィリエイト広告（PR）を含みます。掲載業者から報酬を受け取る場合がありますが、掲載内容・順序は編集部が独自に決定しています。
        </div>
        {/* 市の公式の案内（2026-11-09 確認） */}
        <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-5 mb-6">
          <p className="font-bold text-text-primary mb-2">札幌市では、一時に多く出る家庭ごみを運べるのは市の許可業者（札幌市環境事業公社）だけです</p>
          <p className="text-sm leading-7 text-text-secondary">
            札幌市は、引越しや遺品の整理などで400リットルを超えるような一時的に多量のごみを一度に処理する場合は「市の許可する業者【（一財）札幌市環境事業公社】に依頼してください。」とし、「一時多量ごみを含む家庭から出るごみの搬入施設までの収集運搬を、許可業者（（一財）札幌市環境事業公社）以外の業者に依頼することはできません。」と案内しています。このため本記事では、業者・サービスを室内の片付け・仕分けの作業を頼む先として紹介しています。片付けで出たごみは、ごみステーション・大型ごみ・自己搬入、または同公社（申し込み 011-219-5353）への依頼で出してください。出し方は<Link href="/area/sapporo/sodaigomi/" className="text-primary underline underline-offset-2">札幌市の大型ごみの出し方</Link>にまとめています。
          </p>
          <p className="text-xs leading-6 text-text-muted mt-2">
            出典：札幌市「<a href="https://www.city.sapporo.jp/seiso/gomi/taryou.html" target="_blank" rel="noopener" className="underline">引越しや遺品の整理などで一時的に多量に出るごみの処理について</a>」（更新日 2018年10月5日）。2026年11月9日に確認。
          </p>
        </div>

        {/* タグchips */}
        <ul className="flex flex-wrap gap-2 mb-6">
          {["札幌", "ゴミ屋敷片付け", "不用品の片付け", "実家片付け", "業者比較"].map((t) => (
            <li key={t} className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200 font-medium">
              {t}
            </li>
          ))}
        </ul>

        <p className="text-[15px] leading-8 text-text-secondary">
          「雪が積もる前に実家の家財を整理してしまいたい」「離れて暮らす親の家が物であふれている」「ゴミ屋敷状態の部屋を自力では戻せない」など、札幌でこうした悩みを抱えたとき、どこに頼めばよいか迷う方は少なくありません。片付けの業者は、料金体系や対応範囲がそれぞれ異なるうえ、札幌には積雪という季節の条件も加わるため、比較せずに選ぶと「思ったより高くついた」「予定していた時期に作業できなかった」といった後悔につながりかねません。
        </p>
        <p className="mt-4 text-[15px] leading-8 text-text-secondary">
          本記事では、札幌から依頼できるゴミ屋敷・不用品の片付けや清掃の業者・サービス5社を、公式サイトで確認した情報（2026年8月12日時点。料金は2026年10月25日確認）をもとに比較しました。積雪期の作業・駐車で気を付けたいことや、帰省に合わせて実家・遺品整理を進める段取りもまとめています。業者選びの参考にしてください。
        </p>
      </header>

      {/* Contents 目次 */}
      <nav aria-label="目次" className="my-10 rounded-2xl border border-border bg-surface-alt p-5 sm:p-6">
        <p className="font-bold text-primary mb-3">Contents</p>
        <ol className="space-y-2 text-sm">
          {toc.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-primary hover:underline font-medium">
                {item.label}
              </a>
              {item.sub && (
                <ol className="mt-2 space-y-2 pl-5">
                  {item.sub.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} className="text-primary hover:underline">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ol>
              )}
            </li>
          ))}
        </ol>
      </nav>

      {/* 1｜おすすめ5社 */}
      <H2 id="sapporo5" num="1">札幌のゴミ屋敷・不用品の片付け業者おすすめ5社</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        札幌から依頼できる片付けの業者・サービスのうち、対応内容の異なる5社を紹介します。掲載している料金・対応エリア・運営会社などの情報は、当サイトの各レビューページ掲載値と、編集部が各社公式サイトで確認した内容（2026年8月12日時点）にもとづきます。料金は2026年10月25日に各社公式サイトで確認した記載です。なお、東京版で紹介したお助けうさぎは関東・山梨・長野・静岡・愛知・岐阜・福島の13都県が対応エリアで札幌は対応外のため、本記事のカードには含めていません。東京版で紹介したブルークリーンは、公式の会社概要で対応エリアを全国（FC店を含む施工パートナー27社）としていますが、本記事では紹介していないため、依頼を検討する場合は地域での対応の可否を問い合わせ時にご確認ください。実際の総額は物量・間取り・作業条件で変わるため、必ず作業前の見積もりで確認してください。
      </p>

      <h3 id="hikaku" className="scroll-mt-20 text-lg font-bold text-text-primary mb-4">
        札幌から利用できる片付けサービス5社を一覧比較
      </h3>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        全国対応の紹介・比較サービスを中心に、札幌から利用できる5社の一覧です。
      </p>
      <div className="overflow-x-auto mb-3 rounded-2xl border border-border">
        <table className="w-full text-sm border-collapse min-w-[640px]">
          <thead>
            <tr className="bg-primary text-white">
              <th className="px-3 py-2.5 text-left whitespace-nowrap">サービス名</th>
              <th className="px-3 py-2.5 text-left whitespace-nowrap">対応エリア</th>
              <th className="px-3 py-2.5 text-left whitespace-nowrap">料金目安</th>
              <th className="px-3 py-2.5 text-left whitespace-nowrap">特徴</th>
            </tr>
          </thead>
          <tbody>
            {compareRows.map((r, i) => (
              <tr key={r.slug} className={i % 2 === 1 ? "bg-surface-alt" : "bg-surface"}>
                <td className="px-3 py-2.5 font-bold whitespace-nowrap border-t border-border">
                  <Link href={`/review/${r.slug}/`} className="text-primary underline underline-offset-2">
                    {r.name}
                  </Link>
                </td>
                <td className="px-3 py-2.5 border-t border-border">{r.area}</td>
                <td className="px-3 py-2.5 border-t border-border">{r.price}</td>
                <td className="px-3 py-2.5 border-t border-border">{r.point}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-10">
        ※料金は各社公式サイトの記載（2026年10月25日確認）です。公式に料金の記載がない業者は見積もりで確認してください。物量・間取り・作業条件・オプションにより総額は変動します。業者名のリンクから各社の詳しい口コミ・評判ページに移動できます。
      </p>

      {/* 各社カード */}
      {companies.map((c) => (
        <section key={c.slug} id={c.slug} className="scroll-mt-20 mb-14">
          <h3 className="text-lg sm:text-xl font-bold text-text-primary border-b-2 border-primary pb-2 mb-5">
            {c.num}｜【{c.catch}】{c.name}
          </h3>

          {c.image && (
            <a
              href={AFF[c.slug] ?? c.officialUrl}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="block mb-5"
            >
              <img
                src={c.image}
                alt={c.imageAlt}
                width={1200}
                height={630}
                className="w-full rounded-2xl border border-border object-cover aspect-[1200/630]"
              />
            </a>
          )}

          {c.intro.map((p, i) => (
            <p key={i} className="text-[15px] leading-8 text-text-secondary mb-4">
              {p}
            </p>
          ))}

          <H4>このような方におすすめです</H4>
          <ul className="rounded-2xl bg-surface-alt border border-border p-5 space-y-2">
            {c.recommend.map((r) => (
              <li key={r} className="flex items-start gap-3 text-sm leading-7 text-text-secondary">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                <span>{r}</span>
              </li>
            ))}
          </ul>

          <H4>料金・基本情報</H4>
          <div className="overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-sm">
              <tbody>
                {c.table.map((row, i) => (
                  <tr key={row.k} className={i % 2 ? "bg-surface-alt" : "bg-surface"}>
                    <th className="text-left align-top font-semibold text-text-primary px-4 py-3 w-32 whitespace-nowrap">
                      {row.k}
                    </th>
                    <td className="px-4 py-3 text-text-secondary leading-7">
                      <span className="font-bold text-text-primary">{row.v}</span>
                      {row.note && <span className="block text-xs text-text-muted mt-1">{row.note}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <H4>編集部の一次確認メモ（2026年8月12日時点）</H4>
          <div className="rounded-2xl border border-border bg-surface p-5">
            <p className="text-sm leading-7 text-text-secondary">{c.memo}</p>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            <a
              href={AFF[c.slug] ?? c.officialUrl}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary text-white font-bold hover:opacity-90 transition-opacity"
            >
              {c.name} 公式サイト
            </a>
            <Link
              href={`/review/${c.slug}/`}
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-blue-300 text-blue-700 font-bold hover:bg-blue-50 transition-colors"
            >
              口コミ・評判を詳しく見る
            </Link>
          </div>
        </section>
      ))}

      {/* 2｜札幌の事情 */}
      <H2 id="sapporo-jijo" num="2">札幌で片付け業者の利用を検討する場面</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        札幌は戸建てと集合住宅が混在する大きな都市で、進学や就職を機に道外へ移り住む人も多いことから、「実家は札幌、子ども世代は遠方」という家庭が少なくありません。親の家の家財整理や遺品整理を、帰省できるタイミングに合わせて進めたいという相談が起こりやすいのが特徴です。加えて、冬には積雪という他の多くの都市にはない条件が加わり、同じ片付けでも時期によって作業のしやすさや段取りが変わります。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        「量が多い」「自分で運び出せない」「帰省中に終わらせたい」という状況では、室内の片付け・仕分け（業者によっては清掃）を任せられる業者・サービスが選択肢になります。片付けで出たごみは、量が少なければ市の大型ごみやごみステーション、400リットルを超えるような一時的に多量のごみは市の許可する業者である（一財）札幌市環境事業公社に依頼して出します。まず物量と、作業したい時期・立ち会える日程を整理して、どちらが向いているかをご判断ください。
      </p>

      {/* 3｜積雪期の作業 */}
      <H2 id="yuki" num="3">積雪期の作業・駐車で気を付けること</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        札幌の片付けで他の都市と大きく違うのが、積雪期の作業条件です。雪が積もる時期は、玄関まわりの経路が雪や凍結で滑りやすくなり、大型の家具・家電を動かす作業に時間がかかることがあります。また、道路脇の雪山で道幅が狭くなり、作業車を家の前に停めるスペースの確保が難しくなる、荷物を一時的に置く場所が取りにくい、といった影響も考えられます。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        冬でも依頼自体は可能ですが、見積もりの段階で「前面道路と玄関までの経路の除雪状況」「作業車を停められる場所」「片付ける物の量と大きさ」を具体的に伝えておくことが、当日の追加料金やトラブルを防ぐうえで重要です。天候によって作業日程が動く可能性もあるため、期限のある片付けは日程に余裕を持たせてください。時期を選べる片付けであれば、足元の条件がよい雪のない季節に済ませておくのが段取りとしては楽です。逆に、雪のない時期は引っ越しや実家整理の依頼が集中しやすいため、どの季節でも早めの見積もり依頼が安全です。
      </p>

      {/* 4｜帰省に合わせた実家・遺品整理 */}
      <H2 id="kisei" num="4">帰省に合わせた実家・遺品整理の段取り</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        遠方に住む家族が札幌の実家を片付ける場合、立ち会える日が帰省中の数日間に限られることがほとんどです。限られた滞在で片付けを進めるには、「帰省前」「帰省中」「帰省後」に作業を分けるのが基本です。帰省前に部屋の写真をもとに複数社へ見積もりを依頼して業者と作業日を決めておき、帰省中は貴重品・書類・思い出の品といった家族にしか判断できない仕分けと立ち会いに集中し、部屋の片付け作業は業者に任せます。片付けで出たごみの出し方（大型ごみ・自己搬入・環境事業公社への依頼）も帰省前に決めておきます。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        みんなの遺品整理のように事前に複数社の見積もりを集められるサービスを使えば、帰省してから業者を探し始めるより大幅に時間を節約できます。仕分けが終わらなかった分をどうするか（次の帰省まで保管するか、判断基準を決めて業者や家族に委ねるか）も先に話し合っておくと、滞在最終日に慌てずに済みます。実家の片付けの進め方は<Link href="/jikka-katazuke/" className="text-primary underline underline-offset-2">実家片付けガイド</Link>で、遺品整理を自分で行う場合の手順は<Link href="/ihinseiri-jibunde/" className="text-primary underline underline-offset-2">遺品整理ガイド</Link>で詳しく解説しています。
      </p>

      {/* 5｜自治体との使い分け */}
      <H2 id="jichitai" num="5">自治体の粗大ごみ収集との使い分け</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        札幌市をはじめとする自治体には粗大ごみ（大型ごみ）の収集制度があり、片付けで出たごみを出す基本の方法です。一般論として、自治体の収集は料金が比較的安い一方で、事前の申し込みが必要で収集日まで日数がかかることがあり、指定場所までの搬出は自分で行うのが基本です。また、家電リサイクル法の対象品目など、粗大ごみとして出せないものもあります。名称・申し込み方法・料金・対象品目は自治体ごとに異なるため、必ずお住まいの市区町村の案内を確認してください。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        一方、引越しや遺品の整理などで400リットルを超えるような一時的に多量のごみを一度に処理する場合は、市の許可する業者である（一財）札幌市環境事業公社（申し込み 011-219-5353）に依頼するよう札幌市は案内しており、同公社以外の業者に収集運搬を依頼することはできません。「帰省中に終わらせたい」「量が多く自分では仕分けきれない」「片付けと清掃をまとめて頼みたい」という場合は、室内の片付け・仕分けの作業を業者に頼み、出たごみは大型ごみや同公社への依頼で出す、と分けて考えてください。札幌市の大型ごみの出し方は<Link href="/area/sapporo/sodaigomi/" className="text-primary underline underline-offset-2">札幌市の大型ごみの出し方</Link>にまとめています。費用感の全体像は<Link href="/cost/price/" className="text-primary underline underline-offset-2">費用相場ページ</Link>で解説しています。
      </p>

      {/* 地域固有の公式情報（2026-12-12 確認） */}
      <div className="rounded-xl border border-border bg-surface-alt p-5 mb-6">
        <h3 className="text-base font-bold text-text-primary mb-3">札幌市で家電4品目を処分するとき（市の公式情報）</h3>
        <ul className="list-disc pl-5 space-y-2 text-[15px] leading-8 text-text-secondary mb-3">
          <li>テレビ、冷蔵庫・冷凍庫、洗濯機・衣類乾燥機、エアコンの家電4品目は、家電リサイクル法により販売店が引き取りメーカーがリサイクルする仕組みのため、札幌市では収集しません。小型家電の無料回収場所に出すと不法投棄となり、罰則の対象になる可能性があります。</li>
          <li>購入した販売店が分かる場合や新しい製品を買う場合は販売店へ、購入した販売店が分からない場合は家電4品目を扱っている販売店か家電回収協力店へ依頼します。いずれもリサイクル料金と収集運搬料金がかかります。販売店によっては自店で販売した製品以外を引き取らない場合があります。</li>
          <li>自分で指定引取場所へ持ち込む場合は、事前に郵便局で家電リサイクル券に記入してリサイクル料金を振り込みます（収集運搬料金はかからず、振込手数料が別にかかります）。</li>
          <li>家電の小売販売を行っていない不用品回収業者による回収は違法で、不法投棄につながる可能性もあるとして、市は利用しないよう呼びかけています。片付けを業者に頼む場合も、家電4品目の引き取り方法を見積もりの段階で確かめてください。</li>
        </ul>
        <p className="text-xs leading-6 text-text-secondary">
          出典：<a href="https://www.city.sapporo.jp/seiso/gomi/kaden_1411/index.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">札幌市「テレビ・冷蔵庫・洗濯機・エアコンリサイクル」</a>（いずれも2026年12月12日確認）
        </p>
      </div>

      {/* 6｜選び方 */}
      <H2 id="erabikata" num="6">片付け業者を選ぶ際の4つの確認事項</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        札幌で片付けの業者を選ぶ際は、次の4つの手順で確認することをおすすめします。
      </p>
      <div className="space-y-5 mb-4">
        {steps.map((s, i) => (
          <div key={s.t}>
            <h3 className="font-bold text-text-primary mb-2 flex items-start gap-2">
              <span className="mono text-primary">{String(i + 1).padStart(2, "0")}</span>
              <span>{s.t}</span>
            </h3>
            <p className="text-[15px] leading-8 text-text-secondary pl-7">{s.b}</p>
          </div>
        ))}
      </div>

      {/* 7｜FAQ */}
      <H2 id="faq" num="7">札幌の片付け業者でよくある質問</H2>
      <div className="space-y-4">
        {faqs.map((f) => (
          <div key={f.q} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">Q. {f.q}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">A. {f.a}</p>
          </div>
        ))}
      </div>

      {/* 8｜まとめ */}
      <H2 id="matome" num="8">まとめ｜時期と立ち会える日程から逆算して業者を選ぶ</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        札幌から依頼できるゴミ屋敷・不用品の片付けの業者・サービス5社を紹介しました。遺品整理を伴うなら審査済み業者を比較できるみんなの遺品整理、口コミと料金を見て地域の業者を自分で選ぶならくらしのマーケット、条件を伝えて複数の見積もりを比較するならミツモア、業者探しから手配まで任せるなら生活110番、クリーニングとあわせて探すならすまいのホットラインと、目的によって向いているサービスは変わります。片付けで出たごみは、市の大型ごみ・自己搬入、または（一財）札幌市環境事業公社への依頼で出してください。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-8">
        札幌の片付けは、積雪期かどうかという作業時期の条件と、帰省など立ち会える日程の制約から逆算して計画することが大切です。作業の経路や駐車場所、雪の状況まで伝えたうえで複数の見積もりを比較し、総額と内訳に納得してから依頼することがトラブルを防ぐための共通の原則です。本記事の情報を出発点に、状況に合った依頼先を選んでください。
      </p>

      {/* 他エリア */}
      <div className="rounded-2xl border border-border bg-surface p-6 mb-10">
        <p className="font-bold text-text-primary mb-3">他エリアの業者比較</p>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          <li>
            <Link href="/area/adachi-ku/" className="text-primary underline underline-offset-2">足立区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/akashi/" className="text-primary underline underline-offset-2">明石市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/akita/" className="text-primary underline underline-offset-2">秋田のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/amagasaki/" className="text-primary underline underline-offset-2">尼崎のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/aomori/" className="text-primary underline underline-offset-2">青森のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/arakawa-ku/" className="text-primary underline underline-offset-2">荒川区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/asahikawa/" className="text-primary underline underline-offset-2">旭川市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/bunkyo-ku/" className="text-primary underline underline-offset-2">文京区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/chiba/" className="text-primary underline underline-offset-2">千葉のゴミ屋敷片付け・不用品回収業者おすすめ2選</Link>
          </li>
          <li>
            <Link href="/area/chiyoda-ku/" className="text-primary underline underline-offset-2">千代田区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/chuo-ku/" className="text-primary underline underline-offset-2">中央区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/edogawa-ku/" className="text-primary underline underline-offset-2">江戸川区でゴミ屋敷片付け・不用品回収を頼める業者</Link>
          </li>
          <li>
            <Link href="/area/fujisawa/" className="text-primary underline underline-offset-2">藤沢のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/fukui/" className="text-primary underline underline-offset-2">福井のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/fukuoka/" className="text-primary underline underline-offset-2">福岡のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/fukushima/" className="text-primary underline underline-offset-2">福島のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/fukuyama/" className="text-primary underline underline-offset-2">福山のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/funabashi/" className="text-primary underline underline-offset-2">船橋のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/gifu/" className="text-primary underline underline-offset-2">岐阜のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/hachinohe/" className="text-primary underline underline-offset-2">八戸市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/hachioji/" className="text-primary underline underline-offset-2">八王子のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/hakodate/" className="text-primary underline underline-offset-2">函館市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/hamamatsu/" className="text-primary underline underline-offset-2">浜松のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/higashiosaka/" className="text-primary underline underline-offset-2">東大阪のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/himeji/" className="text-primary underline underline-offset-2">姫路のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/hirakata/" className="text-primary underline underline-offset-2">枚方市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/hiroshima/" className="text-primary underline underline-offset-2">広島のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/ichinomiya/" className="text-primary underline underline-offset-2">一宮市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/itabashi-ku/" className="text-primary underline underline-offset-2">板橋区でゴミ屋敷片付け・不用品回収を頼める業者</Link>
          </li>
          <li>
            <Link href="/area/iwaki/" className="text-primary underline underline-offset-2">いわき市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/kagoshima/" className="text-primary underline underline-offset-2">鹿児島のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/kanazawa/" className="text-primary underline underline-offset-2">金沢のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/kashiwa/" className="text-primary underline underline-offset-2">柏市のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/katsushika-ku/" className="text-primary underline underline-offset-2">葛飾区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/kawagoe/" className="text-primary underline underline-offset-2">川越市のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/kawaguchi/" className="text-primary underline underline-offset-2">川口のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/kawasaki/" className="text-primary underline underline-offset-2">川崎のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/kita-ku/" className="text-primary underline underline-offset-2">北区でゴミ屋敷片付け・不用品回収を頼める業者</Link>
          </li>
          <li>
            <Link href="/area/kitakyushu/" className="text-primary underline underline-offset-2">北九州のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/kobe/" className="text-primary underline underline-offset-2">神戸のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/kochi/" className="text-primary underline underline-offset-2">高知のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/kofu/" className="text-primary underline underline-offset-2">甲府のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/koriyama/" className="text-primary underline underline-offset-2">郡山市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/koshigaya/" className="text-primary underline underline-offset-2">越谷市のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/koto-ku/" className="text-primary underline underline-offset-2">江東区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/kumamoto/" className="text-primary underline underline-offset-2">熊本のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/kurashiki/" className="text-primary underline underline-offset-2">倉敷のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/kure/" className="text-primary underline underline-offset-2">呉市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/kurume/" className="text-primary underline underline-offset-2">久留米のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/kyoto/" className="text-primary underline underline-offset-2">京都のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/maebashi/" className="text-primary underline underline-offset-2">前橋のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/matsue/" className="text-primary underline underline-offset-2">松江のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/matsumoto/" className="text-primary underline underline-offset-2">松本のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/matsuyama/" className="text-primary underline underline-offset-2">松山のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/meguro-ku/" className="text-primary underline underline-offset-2">目黒区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/minato-ku/" className="text-primary underline underline-offset-2">港区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/mito/" className="text-primary underline underline-offset-2">水戸のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/miyazaki/" className="text-primary underline underline-offset-2">宮崎のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/morioka/" className="text-primary underline underline-offset-2">盛岡のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/nagano/" className="text-primary underline underline-offset-2">長野のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/nagasaki/" className="text-primary underline underline-offset-2">長崎のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/nagoya/" className="text-primary underline underline-offset-2">名古屋のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/naha/" className="text-primary underline underline-offset-2">那覇のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/nakano-ku/" className="text-primary underline underline-offset-2">中野区でゴミ屋敷片付け・不用品回収を頼める業者</Link>
          </li>
          <li>
            <Link href="/area/nara/" className="text-primary underline underline-offset-2">奈良のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/nerima-ku/" className="text-primary underline underline-offset-2">練馬区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/neyagawa/" className="text-primary underline underline-offset-2">寝屋川市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/niigata/" className="text-primary underline underline-offset-2">新潟のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/nishinomiya/" className="text-primary underline underline-offset-2">西宮市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/oita/" className="text-primary underline underline-offset-2">大分のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/okayama/" className="text-primary underline underline-offset-2">岡山のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/osaka/" className="text-primary underline underline-offset-2">大阪のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/ota-ku/" className="text-primary underline underline-offset-2">大田区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/otsu/" className="text-primary underline underline-offset-2">大津のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/saga/" className="text-primary underline underline-offset-2">佐賀のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/sagamihara/" className="text-primary underline underline-offset-2">相模原のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/saitama/" className="text-primary underline underline-offset-2">さいたまのゴミ屋敷片付け・不用品回収業者おすすめ2選</Link>
          </li>
          <li>
            <Link href="/area/sakai/" className="text-primary underline underline-offset-2">堺のゴミ屋敷・不用品の片付け業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/sasebo/" className="text-primary underline underline-offset-2">佐世保市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/sendai/" className="text-primary underline underline-offset-2">仙台のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/setagaya-ku/" className="text-primary underline underline-offset-2">世田谷区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/shibuya-ku/" className="text-primary underline underline-offset-2">渋谷区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/shimonoseki/" className="text-primary underline underline-offset-2">下関市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/shinagawa-ku/" className="text-primary underline underline-offset-2">品川区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/shinjuku-ku/" className="text-primary underline underline-offset-2">新宿区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/shizuoka/" className="text-primary underline underline-offset-2">静岡のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/suginami-ku/" className="text-primary underline underline-offset-2">杉並区でゴミ屋敷片付け・不用品回収を頼める業者</Link>
          </li>
          <li>
            <Link href="/area/suita/" className="text-primary underline underline-offset-2">吹田市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/sumida-ku/" className="text-primary underline underline-offset-2">墨田区でゴミ屋敷片付け・不用品回収を頼める業者</Link>
          </li>
          <li>
            <Link href="/area/taito-ku/" className="text-primary underline underline-offset-2">台東区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/takamatsu/" className="text-primary underline underline-offset-2">高松のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/takasaki/" className="text-primary underline underline-offset-2">高崎のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/takatsuki/" className="text-primary underline underline-offset-2">高槻市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/tokushima/" className="text-primary underline underline-offset-2">徳島のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/tokyo/" className="text-primary underline underline-offset-2">東京のゴミ屋敷片付け・不用品回収業者おすすめ2選</Link>
          </li>
          <li>
            <Link href="/area/toshima-ku/" className="text-primary underline underline-offset-2">豊島区のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/tottori/" className="text-primary underline underline-offset-2">鳥取のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/toyama/" className="text-primary underline underline-offset-2">富山のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/toyohashi/" className="text-primary underline underline-offset-2">豊橋市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/toyonaka/" className="text-primary underline underline-offset-2">豊中市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/toyota/" className="text-primary underline underline-offset-2">豊田市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/tsu/" className="text-primary underline underline-offset-2">津のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/utsunomiya/" className="text-primary underline underline-offset-2">宇都宮のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
          <li>
            <Link href="/area/wakayama/" className="text-primary underline underline-offset-2">和歌山のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/yamagata/" className="text-primary underline underline-offset-2">山形のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/yamaguchi/" className="text-primary underline underline-offset-2">山口のゴミ屋敷片付け・不用品回収業者おすすめ5選</Link>
          </li>
          <li>
            <Link href="/area/yao/" className="text-primary underline underline-offset-2">八尾市のゴミ屋敷片付け・不用品回収業者おすすめ3選</Link>
          </li>
          <li>
            <Link href="/area/yokohama/" className="text-primary underline underline-offset-2">横浜のゴミ屋敷片付け・不用品回収業者おすすめ2選</Link>
          </li>
          <li>
            <Link href="/area/yokosuka/" className="text-primary underline underline-offset-2">横須賀市のゴミ屋敷片付け・不用品回収業者おすすめ4選</Link>
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border border-border bg-surface-alt p-6 text-center mb-10">
        <p className="text-sm text-text-secondary mb-4">全国の業者の比較と費用の目安は、以下のページでご確認いただけます。</p>
        <div className="grid sm:grid-cols-2 gap-3">
          <Link
            href="/ranking/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary text-white font-bold hover:opacity-90 transition-opacity"
          >
            片付け業者おすすめランキングを見る
          </Link>
          <Link
            href="/cost/price/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-blue-300 text-blue-700 font-bold hover:bg-blue-50 transition-colors"
          >
            片付けの費用相場を見る
          </Link>
        </div>
      </div>

      <p className="text-xs text-text-muted">
        掲載情報は2026年8月12日時点で編集部が各社公式サイト等を確認した内容および当サイト掲載値にもとづきます。最新の料金・対応エリアは各社公式サイトでご確認ください。
      </p>
    </article>
  );
}
