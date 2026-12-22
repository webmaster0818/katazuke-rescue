import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1214 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/suihanki-shobun/";
const TITLE = "炊飯器の処分方法｜8市区の区分と粗大ごみ手数料・内釜の分け方・小型家電回収";
const DESC =
  "炊飯器の処分方法を、新宿区・三鷹市・川崎市・名古屋市・大阪市・仙台市・横浜市・神戸市の公式ページ（2026年12月14日確認）で整理しました。粗大ごみの手数料は200円〜400円で、横浜市・神戸市・仙台市では大きさや材質により家庭ごみとして出せます。内釜の分け方と小型家電回収も解説します。";
const PUBLISHED = "2026-12-14";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "粗大ごみ 400円", "一辺がおおむね30cmを超える電気製品が粗大ごみの対象"],
  ["東京都三鷹市", "粗大ごみ 200円", "品目名は「炊飯器・ガス釜・保温ジャー・炊飯ジャー」"],
  ["川崎市", "粗大ごみ 300円", "「最長辺が30cm以上50cm未満で全部または一部が金属のもの」の品目例"],
  ["名古屋市", "粗大ごみ 250円", "45リットルの指定袋に入らないものが粗大ごみの対象"],
  ["大阪市", "粗大ごみ 200円", "最大の辺または径が30cmを超えるものが粗大ごみの対象"],
  ["仙台市", "粗大ごみ 400円", "おおむね30cm以下は家庭ごみ。小型家電としても回収。金属製の内釜は缶・びん"],
  ["横浜市", "金属製：小さな金属類（30cm以上は粗大ごみ）／プラスチック製：燃やすごみ（50cm以上は粗大ごみ）", "内釜・内蓋は小さな金属類。分別辞典に金額の記載なし"],
  ["神戸市", "指定袋に入り5kg以下：燃えないごみ／それ以外：大型ごみ", "品目表に金額の記載なし"],
];

const points = [
  "炊飯器は家電リサイクル法の4品目に含まれず、小型家電リサイクル法の対象品目（ジャー炊飯器）に当たる",
  "粗大ごみの手数料を確認できた6市区では200円（三鷹市・大阪市）〜400円（新宿区・仙台市）",
  "横浜市・神戸市・仙台市は、大きさや材質の条件を満たせば家庭ごみ（燃えないごみ・小さな金属類など）として出せる",
  "金属製の内釜は本体と区分が分かれる自治体がある（仙台市は缶・びん、横浜市は小さな金属類）",
];

const prep = [
  { title: "外寸と重さを測る", body: "仙台市はおおむね30cm以下、神戸市は45リットルの指定袋に入り5kg以下であれば、粗大ごみ（大型ごみ）ではなく家庭ごみとして出せます。測った大きさで区分が決まるため、最初に確認します。" },
  { title: "内釜・内蓋を分ける", body: "仙台市は金属製の中の釜を缶・びんへ、横浜市は内釜・内蓋を小さな金属類へ出すよう案内しています。横浜市では炭製の内釜は燃えないごみ（「炭製の内釜」と明記）です。" },
  { title: "小型家電回収を使うか決める", body: "仙台市は炊飯器を小型家電としても回収しています。回収ボックスの投入口の大きさは自治体ごとに異なるため、お住まいの自治体の案内で確認します。" },
  { title: "粗大ごみの場合は申し込んで処理券を貼る", body: "粗大ごみの対象となる大きさの場合は、粗大ごみ受付センターに申し込み、案内された手数料分の処理券を貼って収集日に出します。" },
];

const cautions = [
  { title: "本体の材質で区分が変わる自治体がある", body: "横浜市の分別辞典は、金属製の炊飯器を小さな金属類（30cm以上は粗大ごみ）、プラスチック製の炊飯器を燃やすごみ（50cm以上は粗大ごみ）としています。本体の材質と外寸を確認してから区分を決めてください。" },
  { title: "許可のない回収業者に渡さない", body: "環境省は、家庭の廃棄物を回収するには市区町村の一般廃棄物処理業の許可または委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できないと説明しています。" },
];

const sections: GuideSection[] = [
  {
    id: "tesuryou",
    title: "炊飯器の区分と手数料（8市区）",
    body: (
      <>
        <P>各自治体の公式ページで{CHECKED}に確認した、炊飯器の区分と手数料です。スマートフォンでは表を横にスクロールしてご覧ください。</P>
        <DataTable head={["自治体", "区分・手数料", "対象の大きさ・備考"]} rows={feeRows} minWidth={680} />
        <TableNote>出典は各自治体の公式ページ（本記事末尾の一覧）。品目名は各自治体の表記にもとづきます。新宿区・名古屋市・大阪市の大きさの基準は、各市区の粗大ごみの案内にもとづきます。</TableNote>
        <P>
          お住まいの地域の申し込み先は、<A href="/area/shinjuku-ku/sodaigomi/">新宿区</A>、<A href="/area/kawasaki/sodaigomi/">川崎市</A>、<A href="/area/nagoya/sodaigomi/">名古屋市</A>、<A href="/area/osaka/sodaigomi/">大阪市</A>、<A href="/area/sendai/sodaigomi/">仙台市</A>、<A href="/area/yokohama/sodaigomi/">横浜市</A>、<A href="/area/kobe/sodaigomi/">神戸市</A>の粗大ごみのページでご案内しています。
        </P>
      </>
    ),
  },
  {
    id: "kogata",
    title: "小型家電リサイクルの対象品目としての炊飯器",
    body: (
      <>
        <P>
          小型家電リサイクル法の施行令は、対象品目として「ジャー炊飯器、電子レンジその他の台所用電気機械器具」を挙げています。仙台市は炊飯器を小型家電としても回収しています。神戸市の小型家電回収では、45リットルの指定袋に入れて口を結べない大きさや、単品で5kgを超える重さのものは大型ごみで申し込むよう案内しています。
        </P>
        <P>制度の仕組みは<A href="/kogata-kaden-recycle/">小型家電リサイクルの使い方</A>で解説しています。</P>
      </>
    ),
  },
  { id: "junbi", title: "炊飯器を出す手順", body: <Steps items={prep} /> },
  {
    id: "chuui",
    title: "大きさの確認と回収業者に関する注意点",
    body: (
      <>
        <Cards items={cautions} tone="warn" />
        <P>台所用品をまとめて減らす場合は、<A href="/kitchen-shokki-seiri/">食器・調理器具の整理</A>もご覧ください。</P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "炊飯器は何ごみですか？", a: "自治体と大きさによって異なります。当サイトが2026年12月14日に確認した8市区のうち、新宿区・三鷹市・川崎市・名古屋市・大阪市は粗大ごみの品目として手数料を定めています。仙台市はおおむね30cm以下なら家庭ごみ、神戸市は指定袋に入り5kg以下なら燃えないごみ、横浜市は金属製なら小さな金属類（30cm以上は粗大ごみ）です。" },
  { q: "炊飯器の処分費用はいくらですか？", a: "粗大ごみとして出す場合、三鷹市・大阪市は200円、名古屋市は250円、川崎市は300円、新宿区・仙台市は400円です。家庭ごみとして出せる大きさであれば、粗大ごみの手数料はかかりません。" },
  { q: "内釜は本体と一緒に出せますか？", a: "区分が分かれる自治体があります。仙台市は金属製の中の釜を缶・びんへ、横浜市は内釜・内蓋を小さな金属類へ出すよう案内しています。" },
  { q: "炊飯器に家電リサイクル券は必要ですか？", a: "必要ありません。家電リサイクル法の対象は、エアコン、テレビ、冷蔵庫・冷凍庫、洗濯機・衣類乾燥機の4品目で、炊飯器は含まれません。" },
];

const sources: Source[] = [
  SRC.shinjukuFee, SRC.shinjukuRule, SRC.mitakaSu, SRC.kawasaki, SRC.nagoyaFee, SRC.nagoyaChange, SRC.osakaFee, SRC.osakaRule, SRC.sendaiSa,
  yokohama("%90%86%94%D1%8A%ED", "炊飯器"),
  SRC.kobeSa, SRC.kobeKogata, SRC.kogataLaw, SRC.kadenLaw, SRC.envKyoka,
];

const related: Related[] = [
  { href: "/denshi-range-shobun/", label: "電子レンジの処分方法", desc: "9市区の手数料とオーブンレンジとの違い" },
  { href: "/gas-konro-shobun/", label: "ガスコンロの処分方法", desc: "9市区の手数料と電池の外し方" },
  { href: "/kogata-kaden-recycle/", label: "小型家電リサイクルの使い方", desc: "回収ボックスと認定事業者の回収" },
  { href: "/shokkidana-shobun/", label: "食器棚の処分方法", desc: "大きさで変わる手数料の比較" },
  { href: "/kitchen-shokki-seiri/", label: "食器・調理器具の整理", desc: "台所用品を減らす基準" },
  { href: "/sodaigomi-size-kijun/", label: "粗大ごみになる大きさの基準", desc: "自治体ごとの違いと解体前の確認" },
  { href: "/toaster-shobun/", label: "トースターの処分方法", desc: "14市区の区分と30cmの境目" },
  { href: "/mixer-shobun/", label: "ミキサーの処分方法", desc: "ジューサー・ハンドミキサーの扱い" },
  { href: "/denki-pot-shobun/", label: "電気ポットの処分方法", desc: "8市区の区分とケトル・魔法瓶との違い" },
  { href: "/home-bakery-shobun/", label: "ホームベーカリーの処分方法", desc: "5kgと30cmの境目・内釜の分け方" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="炊飯器の処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          炊飯器は家電リサイクル法の対象外で、自治体の粗大ごみ、または大きさによっては家庭ごみとして処分できます。当サイトが{CHECKED}に確認した8市区では、粗大ごみの手数料の記載がある6市区で200円〜400円でした。金属製の内釜は本体と分けて出す自治体があります。
        </P>
      }
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の手数料と区分は、2026年12月14日に各自治体の公式ページで確認した内容です。改定されることがあるため、申し込みの前にお住まいの自治体の最新の案内をご確認ください。"
    />
  );
}
