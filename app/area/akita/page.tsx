import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import LocalCompanyBlock from "@/components/LocalCompanyBlock";

const SITE = "https://katazuke-rescue.com";
const PATH = "/area/akita/";
const UPDATED = "2026年12月27日";
const UPDATED_ISO = "2026-12-27";

export const metadata: Metadata = {
  title: "秋田のゴミ屋敷片付け・不用品回収業者おすすめ5選【2026年版】",
  description:
    "秋田でゴミ屋敷片付け・不用品回収・清掃を頼める業者・サービス5社を比較しています。みんなの遺品整理・くらしのマーケット・ミツモア・生活110番・すまいのホットラインの料金目安と特徴、高齢の親世帯の家財整理を帰省の時間を使って親と一緒に決めながら進める段取りまでをまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "秋田のゴミ屋敷片付け・不用品回収業者おすすめ5選【2026年版】",
    description:
      "秋田でゴミ屋敷片付け・不用品回収を頼める業者・サービス5社を、公式サイトで確認した料金・対応情報で比較しています。親世帯の家財整理を、判断を親の手に残したまま帰省時に進める方法も解説します。",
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
      "対応エリアは全国47都道府県で、秋田からも利用できます。相談・見積もりは無料です。親世帯の家財整理では、費用よりも先に、誰がどこまで決めるのかが問題になります。作業内容と金額が書面で並ぶ見積もりがあれば、離れて暮らすきょうだいにも同じ内容を見てもらえ、帰省していない家族とも話を合わせやすくなります。相談・見積もりが無料で、審査を通過した業者から複数社を比較できる仕組みは、依頼を決める前の話し合いの材料としても使えます。",
    ],
    recommend: [
      "生前整理・遺品整理を伴う家財の整理を頼みたい方",
      "審査を通過した業者の中から選びたい方",
      "離れて暮らす家族と見積もりを共有したい方",
      "費用の相場を確認しながら、無料で相談したい方",
    ],
    table: [
      { k: "料金目安", v: "3万円〜60万円", note: "公式の間取り別の費用相場（1R・1K 3万〜8万円、4LDK以上 22万〜60万円）。出典: https://m-ihinseiri.jp/article-1/ihinseiri/cost/（2026年10月25日確認）" },
      { k: "見積もり", v: "相談・見積もり無料", note: "最大3社の一括見積もりに対応" },
      { k: "対応エリア", v: "全国47都道府県（秋田対応）" },
      { k: "運営会社", v: "株式会社LIFULL senior（LIFULLグループ）" },
      { k: "特徴", v: "遺品整理士認定協会と提携・審査済み業者のみ掲載" },
    ],
    memo:
      "公式サイト（m-ihinseiri.jp）で、審査済み業者のみ掲載・最大3社の一括見積もり・相談無料・全国対応の記載を確認しています（2026年8月21日時点）。自社で作業を行う業者ではなく紹介型サービスのため、実際の作業料金は紹介先業者の見積もりで確定します。",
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
      "くらしのマーケットは、みんなのマーケット株式会社（東京都港区）が運営する、暮らしの出張・訪問サービスのオンラインマーケットプレイスです。不用品回収・粗大ごみ回収・片付け・ハウスクリーニングなどのカテゴリで、地域の登録業者を料金と口コミを見ながら比較し、そのままオンラインで予約できます。",
      "対応エリアは日本全国で、秋田の住所から対応できる登録業者を検索して選べます。作業前に料金が表示される明朗会計が特徴です。親に説明しないまま業者を決めてしまうと、当日になって話がこじれることがあります。料金と口コミが画面に並ぶサービスは、親と一緒に見ながら、この人たちに来てもらおうと決められるのが利点です。誰が来て何をするのかを事前に共有できていれば、当日の緊張も和らぎます。",
    ],
    recommend: [
      "口コミと評価を確認して業者を選びたい方",
      "予約前に料金の目安を把握したい方",
      "親と一緒に業者を見て決めたい方",
      "オンラインで予約までを完了したい方",
    ],
    table: [
      { k: "料金", v: "業者・サービスごとに料金表示", note: "予約前に料金を確認できます" },
      { k: "対応エリア", v: "日本全国（地域の登録業者を検索して依頼）" },
      { k: "運営会社", v: "みんなのマーケット株式会社（東京都港区）" },
      { k: "特徴", v: "口コミ投稿制（損害賠償補償制度は2026年12月31日午後4時まで）" },
    ],
    memo:
      "公式サイト（curama.jp）で、サービスごとの料金表示・口コミ投稿の仕組みの記載を確認しています（2026年8月21日時点）。損害賠償補償制度は2026年12月31日午後4時までのため（公式のお知らせ・2026年12月25日確認）、予約の前に、店舗が加入する保険をご確認ください。全国の登録業者から選ぶ仕組みのため、秋田の住所で検索して対応可能な業者を確認します。実際の作業品質は予約する登録業者ごとに異なるため、口コミ件数・評価とサービス内容の説明をよく確認したうえでご予約ください。",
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
      "ミツモアは、株式会社ミツモア（東京都中央区）が運営する見積もり比較・マッチングサービスです。依頼内容を入力すると最大5社の業者から見積もりが届き、金額・口コミ・チャットでのやり取りを比較して依頼先を選べます。不用品回収・片付け・遺品整理のカテゴリがあり、見積もり依頼は無料です。",
      "対応エリアは全国47都道府県です。帰省しているこの三日間のうちに作業してほしい、本人が在宅したまま使っていない部屋だけを空けたい、といった条件をチャットで先に伝えられるのが強みです。高齢の親が同席する作業では、声のかけ方や作業中の待ち場所など、当日の配慮まで含めて相談できるかどうかが大切になります。条件を出したうえで対応できる業者の見積もりだけを集められれば、親にも自分にも負担の少ない一日にできます。",
    ],
    recommend: [
      "複数社の見積もりを一度に集めて比較したい方",
      "親が在宅したままの作業を相談したい方",
      "依頼前に費用の相場を把握したい方",
      "見積もりのみを先に依頼したい方",
    ],
    table: [
      { k: "費用", v: "見積もり依頼は無料" },
      { k: "見積もり", v: "最大5社の見積もりを比較可能" },
      { k: "対応エリア", v: "全国47都道府県（秋田対応）" },
      { k: "運営会社", v: "株式会社ミツモア（東京都中央区）" },
      { k: "特徴", v: "チャットで業者と直接相談可能" },
    ],
    memo:
      "公式サイト（meetsmore.com）で、見積もり依頼無料の記載を確認しています（2026年8月21日時点）。最大5社の見積もり比較・チャット相談の仕組み・全国47都道府県対応は当サイトのレビューページ掲載値にもとづきます。実際の作業はマッチングした業者が行うため、金額だけでなく口コミ・対応内容も確認したうえでお選びください。",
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
      "生活110番は、シェアリングテクノロジー株式会社（本社：愛知県名古屋市）が運営する、暮らしのお困りごとの業者紹介プラットフォームです。不用品回収・ゴミ屋敷・遺品整理を含む多数のカテゴリで、希望地域に対応できる提携専門業者を無料で紹介・手配します。",
      "受付は電話・LINEに対応しています。長く暮らしてきた家では、不用品の回収だけでなく、使わなくなった部屋の清掃、水まわりの手入れ、庭木の処理といった困りごとが同時に見つかります。ただ、帰省しているあいだに何社も探して回る時間はありません。カテゴリをまたいで対応業者を探せる紹介型のサービスは、電話一本で相談の入口をつくりたいときに向いています。生活110番自体は施工を行わないため、実際の作業内容・料金は紹介された提携業者の見積もりで確定します。",
    ],
    recommend: [
      "業者探しから手配までを任せたい方",
      "電話やLINEで相談したい方",
      "大手の紹介サービスで業者を手配したい方",
      "不用品回収とあわせて他の住まいの用件も相談したい方",
    ],
    table: [
      { k: "費用", v: "紹介・手配は無料", note: "作業料金は提携業者の見積もりで確定" },
      { k: "対応エリア", v: "日本全国", note: "地域・内容により手配不可の場合あり" },
      { k: "受付", v: "電話・LINE相談に対応" },
      { k: "運営会社", v: "シェアリングテクノロジー株式会社（愛知県名古屋市）" },
      { k: "特徴", v: "不用品回収・ゴミ屋敷・遺品整理など多カテゴリの業者紹介" },
    ],
    memo:
      "公式サイト（seikatsu110.jp）で、提携業者の無料紹介の記載を確認しています（2026年8月21日時点）。対応カテゴリの詳細は当サイトのレビューページ掲載値にもとづきます。紹介型サービスのため、地域・内容により手配できない場合があり、費用は紹介先業者の見積もりで必ず確認してください。",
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
      "すまいのホットラインは、株式会社ハイファイブ（大阪府大阪市）が運営する、暮らしの出張・訪問サービスのマーケットプレイスです。不用品回収・ハウスクリーニングなど住まい関連のサービスを検索し、料金を見ながらオンラインで予約できます。安心取引サポート保証制度が用意されている点も特徴です。",
      "対応エリア・料金は出店している掲載業者ごとに異なるため、秋田で利用する場合は、住所に対応する業者をサイト内で検索して選ぶ使い方になります。物を運び出したあとの部屋は、家具の跡やほこりが残り、そのままでは使いにくい状態です。親がこれからも暮らす家であれば、空いた部屋を寝室や物干しの場所として使い直せるところまで整えておくと、片付けた効果が本人にも伝わります。搬出と清掃を続けて手配できるのは、その意味で実用的です。",
    ],
    recommend: [
      "不用品回収とクリーニングをまとめて探したい方",
      "出店型のサービスで料金を比較しながら業者を選びたい方",
      "口コミを確認してから予約したい方",
      "オンラインで手配までを完了したい方",
    ],
    table: [
      { k: "料金", v: "サービスごとに料金表示" },
      { k: "対応エリア", v: "掲載業者ごとに異なる（出店型プラットフォーム）", note: "秋田対応の業者はサイト内検索で確認" },
      { k: "運営会社", v: "株式会社ハイファイブ（大阪府大阪市）" },
      { k: "特徴", v: "安心取引サポート保証制度あり" },
    ],
    memo:
      "公式サイト（hotlines.shop）で、出張・訪問サービスの検索・予約の仕組みと安心取引サポート保証制度の記載を確認しています（2026年8月21日時点）。不用品回収・片付けはカテゴリ内の一サービスのため、依頼前に候補業者の対応エリア・口コミを個別にご確認ください。",
  },
];

// 比較表（秋田から利用できるサービス・料金は各社公式の記載。2026-10-25確認）
const compareRows = [
  { slug: "minna-ihinseiri", name: "みんなの遺品整理", area: "全国", price: "3万円〜60万円（公式の間取り別相場）", point: "審査済み業者を最大3社比較・遺品整理に強い" },
  { slug: "kurashi-market", name: "くらしのマーケット", area: "全国", price: "業者により異なる", point: "口コミと料金を見て地域の業者を選べる" },
  { slug: "mitsumoa", name: "ミツモア", area: "全国", price: "業者により異なる", point: "最大5社の一括見積もり比較" },
  { slug: "seikatsu110", name: "生活110番", area: "全国", price: "業者により異なる", point: "提携専門業者を無料紹介・手配" },
  { slug: "sumai-hotline", name: "すまいのホットライン", area: "掲載業者ごとに異なる", price: "業者により異なる", point: "住まい関連サービスの比較・予約" },
];

const steps = [
  {
    t: "① 帰省の前に、電話で困っていることを聞いておく",
    b: "帰ってから片付けの話を切り出すと、身構えられて時間を使ってしまいます。帰省の前に電話で、最近困っていることはないか、掃除がしにくい場所はないかを聞いておいてください。片付けという言葉を出さずに具体的な不便を挙げてもらえれば、帰省中に取りかかる場所が自然に決まります。あわせて、当日に自分がどれだけ手伝えるかも伝えておくと、親の側も心の準備ができます。",
  },
  {
    t: "② 到着した日に家を一周し、親と一緒に取りかかる場所を一つ決める",
    b: "家全体を見て回るのは、片付けを始める前に済ませます。親と一緒に歩きながら、通りにくい場所、開けにくい扉、使っていない部屋を確認し、今回の滞在で手を付ける場所を一つだけ選びます。決めるのは親、という形にすることが大切です。範囲が一つに絞られれば、限られた日数でも最後まで終わらせることができ、次の帰省へ円滑につなげられます。",
  },
  {
    t: "③ 許可・保険・運営会社の情報を確認する",
    b: "家庭の不用品の扱いには自治体の許可等が関わるため、許可や資格を明示している業者かをご確認ください。買取を伴う場合は古物商許可の有無も判断材料です。高齢の親が在宅したままの作業では、家具の搬出中に建具や床に触れる場面が増え、本人が作業のそばにいることもあります。賠償保険・補償制度の有無と、運営会社名・所在地が明記されているかを確認しておくことをおすすめします。",
  },
  {
    t: "④ 見積もりの説明は親も同席する形にして、複数社を比較する",
    b: "見積もりを子どもだけで受けて決めてしまうと、当日になって親が納得していないことが分かり、作業が止まることがあります。金額と作業範囲の説明は、親も同じ場で聞ける形にしてください。そのうえで、みんなの遺品整理やミツモアの一括見積もりで複数社の内容を比べ、どこまでを頼むかを家族で決めます。総額と内訳に納得してから依頼を確定してください。",
  },
];

const faqs = [
  {
    q: "秋田のゴミ屋敷片付け・不用品回収の費用はどのくらいですか？",
    a: "みんなの遺品整理の公式に掲載された遺品整理の費用相場は、1R・1Kで3万円〜8万円、4LDK以上で22万円〜60万円です（2026年10月25日確認）。くらしのマーケット・ミツモア・生活110番・すまいのホットラインは業者ごとに料金が異なるため、サイト上の料金表示や届いた見積もりで確認します。親世帯の整理は、一度にすべてを空けるのではなく部屋単位で頼むことも多く、その場合は範囲によって金額が変わります。実際の金額は物量・間取り・搬出条件で変わるため、必ず作業前の見積もりで総額を確認してください。",
  },
  {
    q: "親がまだ使うと言って手放してくれません。どうすればいいですか？",
    a: "その場で言い負かそうとしないことが第一です。まだ使うという言葉の裏には、もったいない、いつか役に立つ、思い出がある、といった別の理由があります。理由が分かれば、手放す以外の選び方も出てきます。使う予定の物は取り出しやすい場所へ移す、思い出のある物は写真に残してから数を絞る、譲り先を探す、といった形です。それでも決まらない物は保留にして次の帰省へ回します。判断を急がせるほど親は守りに入り、片付け全体が止まってしまいます。",
  },
  {
    q: "帰省は数日だけです。親と一緒に進めていては時間が足りないのでは？",
    a: "一緒に進めるのは、判断が必要な物だけで構いません。空き箱や古紙、期限の切れた食品、壊れた物のように確認だけで済む物は、子ども側で手を動かして先に減らします。そのうえで、衣類や食器、贈答品など本人に聞くべき物を、疲れない範囲でまとめて確認する時間をつくります。判断の時間と作業の時間を分けると、限られた日数でも進みます。量の多い家財の搬出は業者に任せる前提にすれば、滞在中は決めることに集中できます。",
  },
  {
    q: "親に断らずに処分してしまうと、どんな問題がありますか？",
    a: "最も大きな影響は、その後の片付けに協力してもらえなくなることです。勝手に物を捨てられたという記憶が残ると、次に帰省したときには押し入れも開けさせてもらえない、という状態になりかねません。片付けは一度では終わらないため、次につながらない進め方は、結果として時間がかかります。また、本人にとって必要だった書類や、家族に関わる大切な品が含まれていることもあります。確認の手間を惜しまず、判断は本人に返すのが基本です。",
  },
  {
    q: "秋田市の粗大ごみ収集と業者はどう使い分ければいいですか？",
    a: "一般論として、自治体の粗大ごみ収集は費用を抑えやすい一方、事前申し込みが必要で収集日まで日数がかかることがあり、指定場所への搬出も自分で行うのが基本です。帰省中に片付ける場合は、収集日に指定場所へ出せる人が現地にいるかどうかが分かれ目になります。親が一人で運べる量に収まるなら自治体の収集で費用を抑えられます。一方、大型の家具や家電、部屋一つ分をまとめて手放すなら、当日に運び出してくれる業者が適しています。申し込み方法・料金・対象品目は秋田市など自治体ごとに異なるため、家のある市区町村の案内をご確認ください。",
  },
  {
    q: "東京の記事で見たブルークリーンやお助けうさぎは秋田でも使えますか？",
    a: "当サイトで確認した対応エリアでは、お助けうさぎは関東・山梨・長野・静岡・愛知・岐阜・福島の13都県のため、秋田の対応は確認できませんでした。ブルークリーンは、公式の会社概要で対応エリアを全国（FC店を含む施工パートナー27社）としているため、依頼する地域での対応の可否は問い合わせ時にご確認ください。本記事では、秋田から利用できる全国対応・検索型のサービスのみを紹介しています。",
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

export default function AreaAkitaPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "秋田のゴミ屋敷片付け・不用品回収業者おすすめ5選【2026年版】",
    description:
      "秋田でゴミ屋敷片付け・不用品回収・清掃を頼める業者・サービス5社を、公式サイトで確認した料金・対応情報で比較した記事です。",
    image: `${SITE}/images/hero-final.png`,
    datePublished: `2026-12-23T00:00:00+09:00`,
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
      { "@type": "ListItem", position: 2, name: "秋田のゴミ屋敷片付け・不用品回収業者おすすめ5選", item: `${SITE}${PATH}` },
    ],
  };

  const toc = [
    {
      href: "#akita5",
      label: "1｜秋田のゴミ屋敷片付け・不用品回収業者おすすめ5社",
      sub: [
        { href: "#hikaku", label: "秋田から利用できる片付け・回収サービス5社を一覧比較" },
        ...companies.map((c) => ({ href: `#${c.slug}`, label: `${c.num}｜【${c.catch}】${c.name}` })),
      ],
    },
    { href: "#akita-jijo", label: "2｜秋田で片付け業者の利用を検討する場面" },
    { href: "#oya-ga-kimeru", label: "3｜家財を減らす判断は親の手に残したまま帰省の時間を使う" },
    { href: "#horyu-okiba", label: "4｜決めきれない物は「保留の置き場」をつくって次の帰省につなぐ" },
    { href: "#jichitai", label: "5｜自治体の粗大ごみ収集との使い分け" },
    { href: "#erabikata", label: "6｜片付け業者を選ぶ際の4つの確認事項" },
    { href: "#faq", label: "7｜秋田の片付け業者でよくある質問" },
    { href: "#matome", label: "8｜まとめ" },
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Breadcrumb items={[{ label: "秋田の片付け・ゴミ屋敷・清掃業者おすすめ" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">エリア別 業者比較</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">
          秋田のゴミ屋敷片付け・不用品回収業者おすすめ5選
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

        {/* タグchips */}
        <ul className="flex flex-wrap gap-2 mb-6">
          {["秋田", "ゴミ屋敷片付け", "不用品回収", "親世帯の家財整理", "業者比較"].map((t) => (
            <li key={t} className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200 font-medium">
              {t}
            </li>
          ))}
        </ul>

        <p className="text-[15px] leading-8 text-text-secondary">
          「帰省するたびに実家の物が増えている気がする」「片付けようと言うと親が不機嫌になる」「限られた滞在のあいだに、どこから手を付ければいいのか分からない」など、秋田の実家に高齢の親が暮らし、自分は離れて住んでいるという方から、こうした悩みが聞かれます。親世帯の家財整理は、子どもだけで進めようとすると必ず止まります。物の持ち主は親であり、片付けたあとの家で暮らし続けるのも親だからです。
        </p>
        <p className="mt-4 text-[15px] leading-8 text-text-secondary">
          本記事では、秋田から依頼できるゴミ屋敷片付け・不用品回収・清掃の業者・サービス5社を、公式サイトで確認した情報（2026年8月21日時点。料金は2026年10月25日確認）をもとに比較しました。あわせて、家財を減らす判断を親自身の手に残したまま帰省の時間を使う進め方と、その場で決めきれない物を次の帰省へつなぐ方法もまとめています。業者選びの参考にしてください。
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
      <H2 id="akita5" num="1">秋田のゴミ屋敷片付け・不用品回収業者おすすめ5社</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        秋田から依頼できる片付け・不用品回収の業者・サービスのうち、対応内容の異なる5社を紹介します。掲載している料金・対応エリア・運営会社などの情報は、当サイトの各レビューページ掲載値と、編集部が各社公式サイトで確認した内容（2026年8月21日時点）にもとづきます。料金は2026年10月25日に各社公式サイトで確認した記載です。なお、東京版で紹介したお助けうさぎは関東・山梨・長野・静岡・愛知・岐阜・福島の13都県が対応エリアで秋田の対応を確認できなかったため、本記事のカードには含めていません。東京版で紹介したブルークリーンは、公式の会社概要で対応エリアを全国（FC店を含む施工パートナー27社）としていますが、本記事では紹介していないため、依頼を検討する場合は地域での対応の可否を問い合わせ時にご確認ください。実際の総額は物量・間取り・搬出条件で変わるため、必ず作業前の見積もりで確認してください。
      </p>

      <h3 id="hikaku" className="scroll-mt-20 text-lg font-bold text-text-primary mb-4">
        秋田から利用できる片付け・回収サービス5社を一覧比較
      </h3>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        全国対応の紹介・比較サービスを中心に、秋田から利用できる5社の一覧です。いずれも離れて暮らす家族が、県外から相談や手配を始められます。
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
        ※料金は各社公式サイトの記載（2026年10月25日確認）です。公式に料金の記載がない業者は見積もりで確認してください。物量・間取り・搬出条件・オプションにより総額は変動します。業者名のリンクから各社の詳しい口コミ・評判ページに移動できます。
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

          <H4>編集部の一次確認メモ（2026年8月21日時点）</H4>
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

      <LocalCompanyBlock slug="akita" />

      {/* 2｜秋田の事情 */}
      <H2 id="akita-jijo" num="2">秋田で片付け業者の利用を検討する場面</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        秋田では、子ども世代が進学や就職で県外に出て、親世代が住み慣れた家に残るという家族の形が生まれやすく、年に数回の帰省のたびに実家の様子が気になる、という状況が起こります。長く同じ家で暮らしていれば、物は少しずつ増え、使わない部屋にたまっていきます。本人にとっては見慣れた光景で、困っているという自覚がないことも珍しくありません。一方、離れて暮らす子どもの目には、廊下が狭くなった、階段に物が置かれている、といった変化がはっきり見えます。この見え方の差が、話し合いのつまずきの原因になります。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        加えて、年齢を重ねると、重い物を運ぶ、高い場所に手を伸ばす、しゃがんで物を取り出すといった動作が難しくなります。片付けたい気持ちがあっても実際には動かせない、という状態です。やる気がないのではなく、できないという場合があるということです。そのときに必要なのは説得ではなく人手です。まとめて量を出す必要があるとき、大型の家具や家電を運び出すとき、使っていない部屋を一度に空けたいときは、搬出まで任せられる業者・サービスが選択肢になります。少量ずつなら後述する自治体の収集の方が費用を抑えられますが、指定場所まで運べる人がいるかどうかが前提になります。
      </p>

      {/* 3 */}
      <H2 id="oya-ga-kimeru" num="3">家財を減らす判断は親の手に残したまま帰省の時間を使う</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        帰省の日数は限られているため、その場ですべて決めてしまいたいという気持ちになりがちです。しかし、持ち主である親の同意がないまま物を動かすと、そのあとの帰省で協力を得られなくなり、結果として時間がかかります。順番として有効なのは、片付けの話から入らず、暮らしのなかで困っていることを聞くことです。物が多くて掃除機がかけにくい、この棚は高くて届かない、といった具体的な不便が出てくれば、それを解消するための片付けとして話が進みます。目的が物を減らすことから暮らしやすくすることに変われば、親の側にも動く理由が生まれます。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        実際に手を動かすときは、親に判断を求める物と、子どもだけで進められる物を分けます。明らかな空き箱、期限の切れた食品、壊れて使えない物などは確認だけで処理できますが、衣類、食器、贈答品、手紙や写真は必ず本人に聞きます。聞き方も、捨てていいかと尋ねるのではなく、これはどこにしまっておくかという形にすると答えやすくなります。一日にたくさん聞かず、親が疲れる前に切り上げることも大切です。話し合いの進め方は<Link href="/oya-settoku-katazuke/" className="text-primary underline underline-offset-2">親を説得する片付けの進め方</Link>、実家全体の整理は<Link href="/jikka-katazuke/" className="text-primary underline underline-offset-2">実家片付けガイド</Link>、本人が主体になって進める整理は<Link href="/seizen-seiri/" className="text-primary underline underline-offset-2">生前整理ガイド</Link>で詳しく解説しています。
      </p>

      {/* 4 */}
      <H2 id="horyu-okiba" num="4">決めきれない物は「保留の置き場」をつくって次の帰省につなぐ</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        帰省中に判断がつかない物は必ず出ます。無理に結論を出そうとすると、親が守りに入って作業そのものが止まってしまうため、迷った物は保留と決めるほうが作業が進みます。ただし、保留にした物を元の場所へ戻すと、次に来たときには何を迷ったのかも分からなくなります。段ボール一箱でも棚一段でもよいので、保留の物だけを集める場所を決め、そこに入れておいてください。次の帰省では、その場所を最初に開けるところから始められます。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        あわせて、決まったことを短く書き残しておくと次につながります。どの部屋のどこまで終わったか、親が残すと言った物は何か、保留にした理由は何かを紙一枚にまとめて実家に置き、写真を撮って離れて住むきょうだいにも共有しておけば、同じ話を何度も繰り返さずに済みます。次の帰省までのあいだに、業者の候補集めや見積もりの取り寄せといった、現地にいなくてもできる準備を進めておくのも有効です。押し入れや納戸の整理は<Link href="/oshiire-closet-seiri/" className="text-primary underline underline-offset-2">押し入れ・クローゼット整理ガイド</Link>、食器やキッチン用品の整理は<Link href="/kitchen-shokki-seiri/" className="text-primary underline underline-offset-2">食器・キッチン用品の整理ガイド</Link>、仏壇や仏具の扱いは<Link href="/butsudan-kamidana-seiri/" className="text-primary underline underline-offset-2">仏壇・神棚の整理ガイド</Link>、これからの暮らしを見据えた住環境の整えは<Link href="/kaigo-juukankyou-seiri/" className="text-primary underline underline-offset-2">介護を見据えた住環境整理ガイド</Link>で解説しています。
      </p>

      {/* 5｜自治体との使い分け */}
      <H2 id="jichitai" num="5">自治体の粗大ごみ収集との使い分け</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        秋田市をはじめとする自治体には粗大ごみの収集制度があり、費用を抑えて処分したい場合の基本の選択肢です。一般論として、自治体の収集は料金が比較的安い一方で、事前の申し込みが必要で収集日まで日数がかかることがあり、指定場所までの搬出は自分で行うのが基本です。帰省の数日で片付ける場合、申し込みから収集日までのあいだに帰らなければならないことがあり、指定場所まで出す人が残っていない、という問題が起きがちです。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        親自身が少量ずつ出せる状態であれば、自治体の収集は費用の面で有利です。帰省中に申し込みだけ済ませ、収集日に親が一人で出せる分量に抑える、という組み合わせもできます。一方、大型の家具や家電、使っていない部屋の物をまとめて手放す場合は、当日に運び出しまで済ませられる業者の方が確実です。家電リサイクル法の対象品目のように粗大ごみとして出せない物もあるため、対象外品目の処分先は先に調べておいてください。申し込み方法・料金・対象品目は自治体ごとに異なるため、必ず家のある市区町村の案内を確認してください。役割分担の考え方は<Link href="/jichitai-gyousha-tsukaiwake/" className="text-primary underline underline-offset-2">自治体と業者の使い分けガイド</Link>、申し込みの流れは<Link href="/sodaigomi-moushikomi-nagare/" className="text-primary underline underline-offset-2">粗大ごみ申し込みの流れガイド</Link>、費用感の全体像は<Link href="/cost/price/" className="text-primary underline underline-offset-2">費用相場ページ</Link>で解説しています。
      </p>

      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        秋田市の粗大ごみの手数料と申し込み方法は、市の公式情報をもとに<Link href="/area/akita/sodaigomi/" className="text-primary underline underline-offset-2">秋田市の粗大ごみの手数料と出し方</Link>にまとめています。
      </p>

      {/* 地域固有の公式情報（2026-12-23 確認） */}
      <div className="rounded-xl border border-border bg-surface-alt p-5 mb-6">
        <h3 className="text-base font-bold text-text-primary mb-3">秋田市の年末年始の休みと、市で収集しない物（市の公式情報）</h3>
        <ul className="list-disc pl-5 space-y-2 text-[15px] leading-8 text-text-secondary mb-3">
          <li>年末年始の休みは、家庭ごみの収集が令和8年12月30日（水曜日）から令和9年1月3日（日曜日）まで、資源化物と粗大ごみの収集が12月29日（火曜日）から1月3日までです。粗大ごみのオンライン申し込みは年末年始も利用できますが、受け付けと申込完了メールの送付は1月4日（月曜日）以降になります。</li>
          <li>総合環境センター（河辺豊成字虚空蔵大台滝1-1）への自己搬入は、12月30日から1月3日まで休みです。通常の受け入れは月曜日から土曜日（祝日を除く）の8時から16時30分までで、手数料は10kgごとに117円です。搬入できるのは、ごみの持ち主とその家族、市の許可業者に限られます。</li>
          <li>テレビ、洗濯機・衣類乾燥機、エアコン、冷蔵庫・冷凍庫は市では収集しません。買い替える店か購入した店に引き取りを依頼します。購入した店が分からない場合は、秋田サスティナ協会（018-895-7900）に収集を申し込むか、郵便局でリサイクル料金を払い、指定引取場所（阪東商店＝向浜1-3-11、日本通運＝土崎港穀保町130番地38）に持ち込みます。</li>
          <li>パソコンは市の収集の対象外です。縦15cm×横30cm×奥行き30cmの投入口に入る物は、市役所や市民サービスセンターなどの使用済み小型家電回収ボックスに出せます。入らない物は、メーカー等に回収を申し込みます。</li>
          <li>タイヤ、バイク、農機具、プロパンガスボンベ、バッテリー、塗料類、農薬、耐火金庫、消火器などは市で収集・処理できません。市は販売店への返却を案内しています。</li>
        </ul>
        <p className="text-xs leading-6 text-text-secondary">
          出典：<a href="https://www.city.akita.lg.jp/madoguchi/index.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">秋田市「窓口案内」掲載の「年末年始のご案内」</a>、<a href="https://www.city.akita.lg.jp/kurashi/recycle/1006078/1034538/1034539.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">秋田市「自己搬入のルール」</a>、<a href="https://www.city.akita.lg.jp/kurashi/recycle/1006070/1009920/1006225.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">秋田市「家電リサイクル法」</a>、<a href="https://www.city.akita.lg.jp/kurashi/recycle/1006070/1009920/1006239.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">秋田市「家庭用パソコンリサイクル」</a>、<a href="https://www.city.akita.lg.jp/kurashi/recycle/1006070/1006172.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">秋田市「使用済み小型家電の回収・リサイクルにご協力ください」</a>、<a href="https://www.city.akita.lg.jp/kurashi/recycle/1006070/1009920/1006212.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">秋田市「市が収集しないごみ」</a>（いずれも2026年12月23日確認）
        </p>
      </div>

      {/* 6｜選び方 */}
      <H2 id="erabikata" num="6">片付け業者を選ぶ際の4つの確認事項</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        秋田で片付け・不用品回収の業者を選ぶ際は、次の4つの手順で確認することをおすすめします。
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
      <H2 id="faq" num="7">秋田の片付け業者でよくある質問</H2>
      <div className="space-y-4">
        {faqs.map((f) => (
          <div key={f.q} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">Q. {f.q}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">A. {f.a}</p>
          </div>
        ))}
      </div>

      {/* 8｜まとめ */}
      <H2 id="matome" num="8">まとめ｜判断は親が行い、作業は家族と業者が担う</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        秋田から依頼できるゴミ屋敷片付け・不用品回収の業者・サービス5社を紹介しました。生前整理・遺品整理を伴うなら審査済み業者を比較できるみんなの遺品整理、親と一緒に見ながら業者を選ぶならくらしのマーケット、在宅のままの作業条件を伝えて見積もりを集めるならミツモア、業者探しから手配まで任せるなら生活110番、搬出後の清掃とあわせて探すならすまいのホットラインと、目的によって向いているサービスは変わります。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-8">
        親世帯の家財整理でつまずくのは、量ではなく決め方です。困っていることを聞くところから入り、取りかかる場所は親に選んでもらい、判断の必要な物だけを一緒に確認します。決めきれない物は保留の置き場に集め、決まったことは紙に残して次の帰省へつなげます。そのうえで、量の多い家財の搬出は業者に任せます。この形で進めれば、数日の滞在でも確実に前へ進み、次の帰省で同じ話を繰り返さずに済みます。見積もりは親も同席する場で聞き、総額と内訳に納得してから依頼してください。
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
            <Link href="/area/sapporo/" className="text-primary underline underline-offset-2">札幌のゴミ屋敷・不用品の片付け業者おすすめ5選</Link>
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
            片付け・回収の費用相場を見る
          </Link>
        </div>
      </div>

      <p className="text-xs text-text-muted">
        掲載情報は2026年8月21日時点で編集部が各社公式サイト等を確認した内容および当サイト掲載値にもとづきます。最新の料金・対応エリアは各社公式サイトでご確認ください。
      </p>
    </article>
  );
}
