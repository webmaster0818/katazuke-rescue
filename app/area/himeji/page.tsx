import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import LocalCompanyBlock from "@/components/LocalCompanyBlock";

const SITE = "https://katazuke-rescue.com";
const PATH = "/area/himeji/";
const UPDATED = "2026年12月27日";
const UPDATED_ISO = "2026-12-27";

export const metadata: Metadata = {
  title: "姫路のゴミ屋敷片付け・不用品回収業者おすすめ5選【2026年版】",
  description:
    "姫路でゴミ屋敷片付け・不用品回収・清掃を頼める業者・サービス5社を比較しています。みんなの遺品整理・くらしのマーケット・ミツモア・生活110番・すまいのホットラインの料金目安と特徴、相続した実家の家財を相続人の合意を取ってから処分する順番、見積もり・作業・引き渡しの立ち会いを一度の帰省にまとめる段取りを解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "姫路のゴミ屋敷片付け・不用品回収業者おすすめ5選【2026年版】",
    description:
      "姫路でゴミ屋敷片付け・不用品回収を頼める業者・サービス5社を、公式サイトで確認した料金・対応情報で比較しています。相続人の合意を取ってから処分する順番と、立ち会いを一度にまとめる段取りも解説します。",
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
      "みんなの遺品整理は、株式会社LIFULL senior（LIFULLグループ）が運営する遺品整理・生前整理業者の紹介サービスです。遺品整理士認定協会と提携し、審査を通過した業者のみを掲載している点が特徴で、最大3社の一括見積もりを取り、支払金額や口コミを確認したうえで業者を選べます。",
      "対応エリアは全国47都道府県で、姫路からも利用できます。相談・見積もりは無料です。相続した実家の家財を整理する場合、きょうだいや親族の間で「何を残すか」「いつ処分するか」の合意を取ってから業者に依頼する必要があり、見積もりの内容を家族全員で共有できる形にしておくと話がまとまりやすくなります。遺品整理を専門とする審査済み業者の中から、複数社の見積もりを並べて家族に示せるため、相続人の間で依頼先と金額の納得を得たいときの最初の相談先に向いています。",
    ],
    recommend: [
        "遺品整理・生前整理を伴う実家の家財整理を頼みたい方",
        "審査を通過した業者の中から選びたい方",
        "複数社の見積もりを家族で共有して依頼先を決めたい方",
        "費用の相場を確認しながら、無料で相談したい方",
    ],
    table: [
      { k: "料金目安", v: "3万円〜60万円", note: "公式の間取り別の費用相場（1R・1K 3万〜8万円、4LDK以上 22万〜60万円）。出典: https://m-ihinseiri.jp/article-1/ihinseiri/cost/（2026年10月25日確認）" },
      { k: "見積もり", v: "相談・見積もり無料", note: "最大3社の一括見積もりに対応" },
      { k: "対応エリア", v: "全国47都道府県（姫路市の掲載業者128件）", note: "出典: https://m-ihinseiri.jp/partners/pref-28/city-28201/（2026年12月8日確認）" },
      { k: "運営会社", v: "株式会社LIFULL senior（LIFULLグループ）" },
      { k: "特徴", v: "遺品整理士認定協会と提携・審査済み業者のみ掲載" },
    ],
    memo:
      "公式サイト（m-ihinseiri.jp）で、審査済み業者のみ掲載・最大3社の一括見積もり・相談無料・全国対応の記載を確認しています（2026年8月16日時点）。自社で作業を行う業者ではなく紹介型サービスのため、実際の作業料金は紹介先業者の見積もりで確定します。",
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
      "対応エリアは日本全国で、姫路の住所から対応できる登録業者を検索して選べます。作業前に料金が表示される明朗会計が特徴です。相続人の合意が取れた大型家具から先に出したい、帰省に合わせた日程で予約したい、というように、必要な部分だけを日程を決めて依頼したい場面と相性のよいサービスです。空いている日程と料金を画面で確認しながら予約できるため、遠方から帰省日に合わせて手配する進め方とも組み合わせやすくなります。",
    ],
    recommend: [
        "口コミと評価を確認して業者を選びたい方",
        "予約前に料金の目安を把握したい方",
        "大型家具の搬出のみを依頼したい方",
        "オンラインで予約までを完了したい方",
    ],
    table: [
      { k: "料金", v: "業者・サービスごとに料金表示", note: "予約前に料金を確認できます" },
      { k: "対応エリア", v: "日本全国（姫路市の不用品回収の事業者一覧ページあり）", note: "出典: https://curama.jp/disposal/hyogo/2/（2026年12月8日確認）" },
      { k: "運営会社", v: "みんなのマーケット株式会社（東京都港区）" },
      { k: "特徴", v: "口コミ投稿制（損害賠償補償制度は2026年12月31日午後4時まで）" },
    ],
    memo:
      "公式サイト（curama.jp）で、サービスごとの料金表示・口コミ投稿の仕組みの記載を確認しています（2026年8月16日時点）。損害賠償補償制度は2026年12月31日午後4時までのため（公式のお知らせ・2026年12月25日確認）、予約の前に、店舗が加入する保険をご確認ください。実際の作業品質は予約する登録業者ごとに異なるため、口コミ件数・評価とサービス内容の説明をよく確認したうえでご予約ください。",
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
      "対応エリアは全国47都道府県です。「遠方に住んでいるので、現地の下見と作業を帰省の一度にまとめたい」「作業の様子を写真で報告してもらい、立ち会えない家族にも共有したい」といった依頼内容の事情を、チャットで先に伝えたうえで見積もりを比較できるのが強みです。立ち会いの回数や報告の方法に相談したい点が多い片付けで、条件のかみ合う業者を姫路で効率よく絞り込みたい人に向いています。",
    ],
    recommend: [
        "複数社の見積もりを一度に集めて比較したい方",
        "立ち会いの回数や報告の方法を相談してから決めたい方",
        "依頼前に費用の相場を把握したい方",
        "見積もりのみを先に依頼したい方",
    ],
    table: [
      { k: "費用", v: "見積もり依頼は無料" },
      { k: "見積もり", v: "最大5社の見積もりを比較可能" },
      { k: "対応エリア", v: "全国47都道府県（姫路市の不用品回収ページあり）", note: "出典: https://meetsmore.com/services/unwanted-item-pick-up/hyogo/himeji（2026年12月8日確認）" },
      { k: "運営会社", v: "株式会社ミツモア（東京都中央区）" },
      { k: "特徴", v: "チャットで業者と直接相談可能" },
    ],
    memo:
      "公式サイト（meetsmore.com）で、見積もり依頼無料の記載を確認しています（2026年8月16日時点）。最大5社の見積もり比較・チャット相談の仕組みは当サイトのレビューページ掲載値にもとづきます。実際の作業はマッチングした業者が行うため、金額だけでなく口コミ・対応内容も確認したうえでお選びください。",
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
      "受付は電話・LINEに対応しています。家財を運び出したあとの実家は、売却や貸し出しの前に清掃や建物まわりの手入れが必要になることも少なくありません。まず電話やLINEで状況を伝えて手配まで任せられるため、遠方にいて業者を探して回る時間が取れない人や、何から頼めばよいか整理が付いていない段階の相談先に向いています。生活110番自体は施工を行わないため、実際の作業内容・料金は紹介された提携業者の見積もりで確定します。",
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
      "公式サイト（seikatsu110.jp）で、提携業者の無料紹介の記載を確認しています（2026年8月16日時点）。対応カテゴリの詳細は当サイトのレビューページ掲載値にもとづきます。紹介型サービスのため、地域・内容により手配できない場合があり、費用は紹介先業者の見積もりで必ず確認してください。",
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
      "対応エリア・料金は出店している掲載業者ごとに異なるため、姫路で利用する場合は、姫路に対応する業者をサイト内で検索して選ぶ使い方になります。相続した実家を空にしたあと、売却や貸し出し、親族への引き渡しの前に清掃まで済ませておくと、次の段取りが進めやすくなります。片付けのあとの清掃まで組み合わせて依頼先を探したいときに、住まい関連の作業をあわせて検索できるのが便利な場面です。",
    ],
    recommend: [
        "不用品回収とクリーニングをまとめて探したい方",
        "出店型のサービスで料金を比較しながら業者を選びたい方",
        "口コミを確認してから予約したい方",
        "オンラインで手配までを完了したい方",
    ],
    table: [
      { k: "料金", v: "サービスごとに料金表示" },
      { k: "対応エリア", v: "掲載業者ごとに異なる（出店型プラットフォーム）", note: "姫路対応の業者はサイト内検索で確認" },
      { k: "運営会社", v: "株式会社ハイファイブ（大阪府大阪市）" },
      { k: "特徴", v: "安心取引サポート保証制度あり" },
    ],
    memo:
      "公式サイト（hotlines.shop）で、出張・訪問サービスの検索・予約の仕組みと安心取引サポート保証制度の記載を確認しています（2026年8月16日時点）。不用品回収・片付けはカテゴリ内の一サービスのため、依頼前に候補業者の対応エリア・口コミを個別にご確認ください。",
  },
];

// 比較表（姫路から利用できるサービス・料金は各社公式の記載。2026-10-25確認）
const compareRows = [
  { slug: "minna-ihinseiri", name: "みんなの遺品整理", area: "姫路市の掲載業者128件", price: "3万円〜60万円（公式の間取り別相場）", point: "審査済み業者を最大3社比較・遺品整理に強い" },
  { slug: "kurashi-market", name: "くらしのマーケット", area: "姫路市の事業者一覧ページあり", price: "業者により異なる", point: "口コミと料金を見て地域の業者を選べる" },
  { slug: "mitsumoa", name: "ミツモア", area: "姫路市の依頼ページあり", price: "業者により異なる", point: "最大5社の一括見積もり比較" },
  { slug: "seikatsu110", name: "生活110番", area: "全国", price: "業者により異なる", point: "提携専門業者を無料紹介・手配" },
  { slug: "sumai-hotline", name: "すまいのホットライン", area: "掲載業者ごとに異なる", price: "業者により異なる", point: "住まい関連サービスの比較・予約" },
];

const steps = [
  {
    t: "① 相続人の間で「残す物」「処分する物」「保留する物」を決め、全体量を書き出す",
    b:
      "相続した実家の片付けは、業者を探す前に、相続人の間で何を残し、何を処分し、何を保留するかの合意を取るところから始まります。部屋ごとに中の様子が分かる写真を撮って家族で共有し、「何がどこにどれくらいあるか」をリスト化しておくと、離れて住む家族も同じ情報をもとに判断でき、見積もりの精度も上がります。判断が分かれる物は無理に決めず、保留として別の場所にまとめておきます。",
  },
  {
    t: "② 立ち会いが必要な場面を洗い出し、帰省の一度にまとめる",
    b:
      "遠方から通う場合、下見・見積もり・作業当日・作業後の確認の各場面で立ち会いが必要かどうかを先に確認し、できるだけ一度の帰省にまとめます。写真や図面で見積もりが取れる業者を選び、帰省前に見積もりと日程を確定させておくと、現地では作業の立ち会いと最終確認に集中できます。鍵の受け渡しや作業の写真報告に対応してもらえるかも、この段階で確認しておいてください。",
  },
  {
    t: "③ 許可・保険・古物商許可を確認する",
    b:
      "家庭の不用品の扱いには自治体の許可等が関わるため、許可や資格を明示している業者かをご確認ください。買取を伴う場合は古物商許可の有無が判断材料になります。家族が立ち会えない時間帯に作業を任せる場合は特に、搬出時の事故に備えた賠償保険・補償制度の有無、運営会社名・所在地が明記されているかもご確認ください。",
  },
  {
    t: "④ 家族に共有できる形で複数の見積もりを同じ条件で比べる",
    b:
      "広告の「◯◯円〜」は最低価格で、実際の金額は物量・間取り・搬出条件で変わります。みんなの遺品整理やミツモアの一括見積もりを使い、同じ写真と同じ品目リストを各社に伝えて比較すると、金額の差が何によるものかが見えます。見積書は相続人全員が見られる形で共有し、依頼先と金額について合意を取ってから依頼を確定してください。費用を誰がどう負担するかも、この段階で決めておくと後の行き違いが減ります。",
  },
];

const faqs = [
  {
    q: "姫路のゴミ屋敷片付け・不用品回収の費用はどのくらいですか？",
    a: "みんなの遺品整理の公式に掲載された遺品整理の費用相場は、1R・1Kで3万円〜8万円、4LDK以上で22万円〜60万円です（2026年10月25日確認）。くらしのマーケット・ミツモア・生活110番・すまいのホットラインは業者ごとに料金が異なるため、料金表示や見積もりで確認します。実際の金額は物量・間取り・搬出条件で変わるため、必ず作業前の見積もりで総額を確認してください。",
  },
  {
    q: "相続の手続きが終わる前に家財を処分してもよいですか？",
    a: "一般論として、相続した家の家財は相続人全員に関わる財産にあたる場合があり、一部の相続人だけの判断で処分すると、あとから他の相続人との間で行き違いが生じることがあります。片付けの前に相続人の間で「残す物」「処分する物」「保留する物」の合意を取り、判断が分かれる物や価値のありそうな物は保留しておくのが基本です。相続の手続きや財産の扱いについては、当サイトでは判断を示していないため、必要に応じて専門家に相談してください。",
  },
  {
    q: "遠方に住んでいて何度も帰省できません。立ち会いは何回必要ですか？",
    a: "立ち会いが必要な場面は業者によって異なりますが、一般的には下見・見積もり、作業当日、作業後の確認のいずれかまたは複数で立ち会いを求められることがあります。写真や図面で見積もりが取れる業者を選び、帰省前に見積もりと日程を確定させておけば、現地での立ち会いを作業当日の一度にまとめやすくなります。鍵の受け渡しや作業の写真報告に対応してもらえるかも、見積もりの際にご確認ください。",
  },
  {
    q: "立ち会えない家族にも作業の様子を共有できますか？",
    a: "作業前後の写真報告や、仕分けた物の一覧の提供に対応する業者もありますが、対応の範囲は業者ごとに異なります。相続人が複数いる場合は、立ち会う代表者を決めたうえで、作業前の見積書、作業当日の写真、作業後の確認結果を全員に共有できる形にしておくと、あとからの行き違いを減らせます。共有の方法は見積もりの際に業者と相談しておいてください。",
  },
  {
    q: "東京の記事で見たブルークリーンやお助けうさぎは姫路でも使えますか？",
    a: "当サイトで確認した対応エリアでは、お助けうさぎは関東・山梨・長野・静岡・愛知・岐阜・福島の13都県が対応エリアのため、姫路は対応エリア外です。ブルークリーンは、公式の会社概要で対応エリアを全国（FC店を含む施工パートナー27社）としているため、依頼する地域での対応の可否は問い合わせ時にご確認ください。本記事では、姫路から確実に利用できる全国対応・検索型のサービス5社を紹介しています。",
  },
  {
    q: "自治体の粗大ごみ収集と業者はどう使い分ければいいですか？",
    a: "一般論として、自治体の粗大ごみ収集は費用を抑えやすい一方、事前申し込みが必要で収集まで日数がかかることがあり、指定場所への搬出も自分で行うのが基本です。自力で運べる少量で帰省中に出せるなら自治体、家一軒分のようにまとまった量や限られた日程で終わらせたい片付けなら業者への依頼が向いています。申し込み方法や対象品目は姫路市など自治体ごとに異なるため、家のある市区町村の公式サイトでご確認ください。",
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

export default function AreaHimejiPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "姫路のゴミ屋敷片付け・不用品回収業者おすすめ5選【2026年版】",
    description:
      "姫路でゴミ屋敷片付け・不用品回収・清掃を頼める業者・サービス5社を、公式サイトで確認した料金・対応情報で比較した記事です。",
    image: `${SITE}/images/hero-final.png`,
    datePublished: `2026-12-08T00:00:00+09:00`,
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
      { "@type": "ListItem", position: 2, name: "姫路のゴミ屋敷片付け・不用品回収業者おすすめ5選", item: `${SITE}${PATH}` },
    ],
  };

  const toc = [
    {
      href: "#himeji5",
      label: "1｜姫路のゴミ屋敷片付け・不用品回収業者おすすめ5社",
      sub: [
        { href: "#hikaku", label: "姫路から利用できる片付け・回収サービス5社を一覧比較" },
        ...companies.map((c) => ({ href: `#${c.slug}`, label: `${c.num}｜【${c.catch}】${c.name}` })),
      ],
    },
    { href: "#himeji-jijo", label: "2｜姫路で片付け業者の利用を検討する場面" },
    { href: "#souzokunin-goui", label: "3｜相続した実家の家財は、相続人の合意を取ってから処分する" },
    { href: "#tachiai-matome", label: "4｜遠方からの立ち会いは、帰省の一度にまとめて段取りする" },
    { href: "#jichitai", label: "5｜自治体の粗大ごみ収集との使い分け" },
    { href: "#erabikata", label: "6｜片付け業者を選ぶ際の4つの確認事項" },
    { href: "#faq", label: "7｜姫路の片付け業者でよくある質問" },
    { href: "#matome", label: "8｜まとめ" },
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Breadcrumb items={[{ label: "姫路の片付け・ゴミ屋敷・清掃業者おすすめ" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">エリア別 業者比較</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">
          姫路のゴミ屋敷片付け・不用品回収業者おすすめ5選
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
          {["姫路", "ゴミ屋敷片付け", "不用品回収", "相続した実家の片付け", "業者比較"].map((t) => (
            <li key={t} className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200 font-medium">
              {t}
            </li>
          ))}
        </ul>

        <p className="text-[15px] leading-8 text-text-secondary">
          「親から相続した実家を片付けたいが、きょうだいの間で何を残すかの話がまとまらない」「遠方に住んでいて、下見や作業のたびに帰省するのは難しい」「自分ひとりの判断で処分して、あとから親族ともめるのが怖い」など、姫路でこうした行き詰まりを感じている方は少なくありません。相続した家の片付けは、物量や費用の問題である前に、相続人の間の合意と、離れて暮らす家族の時間の問題です。合意を取らないまま業者を呼ぶと、当日になって「それは捨てないでほしかった」という声が出て作業が止まり、立ち会いの段取りを考えずに進めると、帰省の回数ばかりが増えていきます。
        </p>
        <p className="mt-4 text-[15px] leading-8 text-text-secondary">
          本記事では、姫路から依頼できるゴミ屋敷片付け・不用品回収・清掃の業者・サービス5社を、公式サイトで確認した情報（2026年8月16日時点。料金は2026年10月25日確認）をもとに比較しました。あわせて、相続した実家の家財を相続人の合意を取ってから処分する順番と、遠方に住む家族が見積もり・作業・引き渡しの立ち会いを一度の帰省にまとめる段取りもまとめています。業者選びの参考にしてください。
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
      <H2 id="himeji5" num="1">姫路のゴミ屋敷片付け・不用品回収業者おすすめ5社</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        姫路から依頼できる片付け・不用品回収の業者・サービスのうち、対応内容の異なる5社を紹介します。掲載している料金・対応エリア・運営会社などの情報は、当サイトの各レビューページ掲載値と、編集部が各社公式サイトで確認した内容（2026年8月16日時点）にもとづきます。料金は2026年10月25日に各社公式サイトで確認した記載です。なお、東京版で紹介したお助けうさぎは関東・山梨・長野・静岡・愛知・岐阜・福島の13都県が対応エリアで姫路は対応外のため、本記事のカードには姫路から確実に利用しやすい全国対応・検索型のサービスのみを掲載しています。東京版で紹介したブルークリーンは、公式の会社概要で対応エリアを全国（FC店を含む施工パートナー27社）としていますが、本記事では紹介していないため、依頼を検討する場合は地域での対応の可否を問い合わせ時にご確認ください。各社の詳細は<Link href="/area/kobe/" className="text-primary underline underline-offset-2">神戸版</Link>・<Link href="/area/osaka/" className="text-primary underline underline-offset-2">大阪版</Link>もあわせてご覧ください。実際の総額は物量・間取り・搬出条件で変わるため、必ず作業前の見積もりで確認してください。
      </p>

      <h3 id="hikaku" className="scroll-mt-20 text-lg font-bold text-text-primary mb-4">
        姫路から利用できる片付け・回収サービス5社を一覧比較
      </h3>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        全国対応の紹介・比較サービスを中心に、姫路から利用できる5社の一覧です。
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

          <H4>編集部の一次確認メモ（2026年8月16日時点）</H4>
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

      <LocalCompanyBlock slug="himeji" />

      {/* 2｜姫路の事情 */}
      <H2 id="himeji-jijo" num="2">姫路で片付け業者の利用を検討する場面</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        姫路は、兵庫県の中核市で、古くからの市街地と郊外の住宅地、山あいや海沿いの地域まで広い市域を持つ街です。長く同じ家に住み続けてきた親世代が多く、子世代は進学や就職を機に他の都市へ移っている家庭も少なくないため、親が亡くなったあとに「相続した実家を、遠方に住むきょうだいで片付ける」という場面が生まれやすい地域です。相続した家の家財は相続人全員に関わる財産にあたる場合があり、ひとりの判断で処分を進めると、あとから他の相続人との間で行き違いが生じることがあります。加えて、遠方から通う家族にとっては、下見・見積もり・作業・確認のたびに帰省することは難しく、立ち会いの回数をどう減らすかが片付け全体の段取りを左右します。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        「きょうだいの間で何を残すかの話がまとまらない」「帰省できる日が限られていて、その間に終わらせたい」「家一軒分の家財を家族だけでは運び出せない」という状況では、搬出から処分までまとめて任せられる片付け業者・サービスを検討する場面です。反対に、自力で指定場所まで運べる少量であれば、後述する自治体の粗大ごみ収集を使うほうが費用を抑えやすいのが一般的です。まず相続人の間で合意を取り、立ち会いの段取りを組むところから始めてください。相続した家の片付けの全体像は<Link href="/souzoku-ie-katazuke/" className="text-primary underline underline-offset-2">相続した家の片付けガイド</Link>、空き家になった実家の片付けは<Link href="/akiya-katazuke/" className="text-primary underline underline-offset-2">空き家の片付け</Link>で解説しています。
      </p>

      {/* 3 */}
      <H2 id="souzokunin-goui" num="3">相続した実家の家財は、相続人の合意を取ってから処分する</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        相続した実家の片付けで最初にすべきなのは、業者探しではなく、相続人の間で「残す物」「処分する物」「保留する物」の合意を取ることです。一般論として、相続した家の家財は相続人全員に関わる財産にあたる場合があり、一部の相続人だけの判断で処分すると、あとから「それは自分がもらうつもりだった」「価値のある物だったのに」という行き違いが生じることがあります。部屋ごとの写真をきょうだいで共有し、判断が分かれる物は無理に決めずに保留として別の場所にまとめておくと、話し合いが進めやすくなります。相続の手続きや財産の扱いについては当サイトでは判断を示していないため、必要に応じて専門家に相談してください。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        合意を取る際は、通帳・印鑑・権利証・保険や年金の書類のように、相続の手続きに必要な物を先に探し出して、相続人の代表者が管理する形にしておくことをおすすめします。形見分けの進め方や、費用を誰がどう負担するかも、この段階で決めておくと後の行き違いが減ります。形見分けの考え方は<Link href="/ihin-katamiwake-susumekata/" className="text-primary underline underline-offset-2">遺品の形見分けの進め方</Link>、貴重品や現金が見つかったときの扱いは<Link href="/kichouhin-genkin-hakken/" className="text-primary underline underline-offset-2">貴重品・現金が出てきたときの対応</Link>、書類の整理は<Link href="/hon-shorui-seiri/" className="text-primary underline underline-offset-2">本・書類の整理</Link>、仏壇や神棚の扱いは<Link href="/butsudan-kamidana-seiri/" className="text-primary underline underline-offset-2">仏壇・神棚の整理</Link>でまとめています。合意ができてから業者に見積もりを頼めば、「処分する物」だけを対象にした明確な依頼になり、当日に作業が止まる事態を防げます。
      </p>

      {/* 4 */}
      <H2 id="tachiai-matome" num="4">遠方からの立ち会いは、帰省の一度にまとめて段取りする</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        遠方に住む家族が実家の片付けを進める場合、下見・見積もり・作業当日・作業後の確認の各場面で立ち会いが必要かどうかを先に確認し、できるだけ帰省の一度にまとめるのが段取りの基本です。写真や図面で見積もりが取れる業者を選び、帰省前にオンラインやチャットで見積もりと日程を確定させておけば、現地では作業の立ち会いと最終確認に集中できます。帰省の日程が先に決まっている場合は、その日程を業者に伝えて、作業日を逆算して押さえることをおすすめします。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        立ち会えない相続人がいる場合は、立ち会う代表者を決めたうえで、作業前の見積書、作業当日の写真、作業後の確認結果を全員に共有できる形にしておくと、あとからの行き違いを減らせます。鍵の受け渡しや作業の写真報告に対応してもらえるか、作業後に空になった家の施錠と確認を誰が行うかも、見積もりの際に業者と相談しておいてください。当日の立ち会いの要点は<Link href="/sagyou-toujitsu-tachiai/" className="text-primary underline underline-offset-2">作業当日の立ち会いガイド</Link>、見積書の見方は<Link href="/mitsumorisho-mikata/" className="text-primary underline underline-offset-2">見積書の見方</Link>、実家の片付け全体の流れは<Link href="/jikka-katazuke/" className="text-primary underline underline-offset-2">実家の片付けガイド</Link>で解説しています。片付けのあとに家を売却・貸し出す予定がある場合は、清掃まで済ませておくと次の段取りに進みやすくなります。
      </p>

      {/* 5｜自治体との使い分け */}
      <H2 id="jichitai" num="5">自治体の粗大ごみ収集との使い分け</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        姫路市をはじめとする自治体には粗大ごみの収集制度があり、費用を抑えて処分したい場合の基本の選択肢です。一般論として、自治体の収集は料金が比較的安い一方で、事前の申し込みが必要で収集日まで日数がかかることがあり、指定場所までの搬出は自分で行うのが基本です。また、家電リサイクル法の対象品目のように、粗大ごみとして出せないものもあります。申し込み方法・料金・対象品目・出し方は自治体ごとに異なり、市域の広い自治体では地域によって案内が分かれることもあるため、必ずお住まいの市区町村の公式サイトでご確認ください。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        帰省中に自力で運べる少量なら自治体の収集、家一軒分のようにまとまった量や限られた日程で終わらせたい片付けなら業者、という使い分けが基本形です。遠方から通う場合は、自治体の収集日と帰省の日程が合うかどうかも判断材料になります。申し込みから収集までの流れは<Link href="/sodaigomi-moushikomi-nagare/" className="text-primary underline underline-offset-2">粗大ごみ申し込みの流れ</Link>、自治体の収集と業者の使い分けは<Link href="/jichitai-gyousha-tsukaiwake/" className="text-primary underline underline-offset-2">自治体と業者の使い分け</Link>、ごみ出しのルールに迷ったときの相談先は<Link href="/gomidashi-rule-soudan/" className="text-primary underline underline-offset-2">ごみ出しルールの相談先</Link>で解説しています。費用感の全体像は<Link href="/cost/price/" className="text-primary underline underline-offset-2">費用相場ページ</Link>で確認できます。
      </p>

      {/* 地域固有の公式情報（2026-12-08 確認） */}
      <div className="rounded-xl border border-border bg-surface-alt p-5 mb-6">
        <h3 className="text-base font-bold text-text-primary mb-3">姫路市の大型の不用品の出し方（市の公式情報）</h3>
        <ul className="list-disc pl-5 space-y-2 text-[15px] leading-8 text-text-secondary mb-3">
          <li>旧姫路市域では、机・イス・ベッド・タンスなどの木製製品は「木製品類」、自転車・スチール製品・ストーブなどは「金属複合製品類」として出します。木製品類はできるだけこわして束ね、金属複合製品類はできるだけばらして選別して出すよう案内されています。</li>
          <li>50キログラム以上の重量物は、エコパークあぼしへ持ち込むか、一般廃棄物処理（収集運搬）業者に依頼します。</li>
          <li>自分で持ち込む場合、旧姫路市域の処理料金は積載量10キログラムあたり130円です。家具・ベッド・ふとん・電化製品などはエコパークあぼし（月曜日〜土曜日の8時〜17時。12月31日〜1月3日は除く）へ分別して搬入します。テレビ・エアコン・洗濯機・衣類乾燥機・冷蔵庫・冷凍庫・パソコンは搬入できません。夢前町・香寺町・安富町・家島町の各域は持ち込み先が異なります。</li>
          <li>年末の持ち込みについて市は、昨年末は最大3時間を超える待ち時間で場内や周辺道路に大渋滞が発生したとして、12月中旬から、あるいは年が明けてからの搬入を検討するよう呼びかけています（受付は16時30分までの協力依頼）。</li>
          <li>姫路市は不用品回収を業者に委託しておらず、鉄くず等の不用品回収業者に許可等を出すこともないとしています。被害にあった場合の相談先は姫路市消費生活センター（079-221-2110）です。</li>
        </ul>
        <p className="text-xs leading-6 text-text-secondary">
          出典：<a href="https://www.city.himeji.lg.jp/kurashi/0000000047.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">姫路市「木製品類（旧姫路市域）」</a>、<a href="https://www.city.himeji.lg.jp/kurashi/0000000048.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">姫路市「金属複合製品類（旧姫路市域）」</a>、<a href="https://www.city.himeji.lg.jp/kurashi/0000000155.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">姫路市「自分で持ち込む場合（有料）」</a>、<a href="https://www.city.himeji.lg.jp/kurashi/0000034657.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">姫路市「エコパークあぼしへの年末のゴミ持ち込み」</a>、<a href="https://www.city.himeji.lg.jp/kurashi/0000020249.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">姫路市「違法な不用品回収業者にご注意を」</a>（2026年12月8日確認）
        </p>
      </div>
      {/* 6｜選び方 */}
      <H2 id="erabikata" num="6">片付け業者を選ぶ際の4つの確認事項</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        姫路で片付け・不用品回収の業者を選ぶ際は、次の4つの手順で確認することをおすすめします。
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
      <H2 id="faq" num="7">姫路の片付け業者でよくある質問</H2>
      <div className="space-y-4">
        {faqs.map((f) => (
          <div key={f.q} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">Q. {f.q}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">A. {f.a}</p>
          </div>
        ))}
      </div>

      {/* 8｜まとめ */}
      <H2 id="matome" num="8">まとめ｜合意を先に取り、立ち会いを一度にまとめて相続した実家の片付けを進める</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        姫路から依頼できるゴミ屋敷片付け・不用品回収の業者・サービス5社を紹介しました。複数社の見積もりを家族で共有して比べるならみんなの遺品整理、帰省日に合わせて大型家具だけを切り出して頼むならくらしのマーケット、立ち会いの回数や報告の方法を相談しながら見積もりを比べるならミツモア、業者探しから手配まで任せるなら生活110番、片付け後の清掃とあわせて探すならすまいのホットラインと、目的によって向いているサービスは変わります。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-8">
        相続した実家の片付けは、相続人の間で「残す物」「処分する物」「保留する物」の合意を取るところから始めると、当日に作業が止まる事態を防げます。遠方からの立ち会いは、写真や図面で見積もりを済ませて帰省の一度にまとめること、立ち会えない家族にも見積書と作業の写真を共有すること、複数の見積もりを同じ条件で比べて総額に納得してから依頼することが、後悔を防ぐための共通の要点です。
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
        掲載情報は2026年8月16日時点で編集部が各社公式サイト等を確認した内容および当サイト掲載値にもとづきます。最新の料金・対応エリアは各社公式サイトでご確認ください。ごみの分別区分・粗大ごみの申し込み方法・対象品目は自治体により異なるため、必ずお住まいの市区町村の公式案内をご確認ください。
      </p>
    </article>
  );
}
