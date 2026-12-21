import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1215 as CHECKED, SRC } from "@/data/shobunSources";

const PATH = "/tatami-shobun/";
const TITLE = "畳の処分方法｜6市区の粗大ごみ手数料（300円〜1,300円）と軽量畳・半畳の扱い";
const DESC =
  "畳の処分方法を、新宿区・名古屋市・大阪市・福岡市・仙台市・神戸市の公式ページ（2026年12月15日確認）で整理しました。粗大ごみの手数料は300円〜1,300円です。新宿区は重さと大きさ、福岡市は大きさと厚さで手数料が分かれます。";
const PUBLISHED = "2026-12-15";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "粗大ごみ 400円・900円・1,300円", "軽量（10kg以下）400円、軽量以外で半畳以下900円、軽量以外で半畳超1,300円"],
  ["名古屋市", "粗大ごみ 1,000円", "品目名は「畳（1畳）」"],
  ["大阪市", "粗大ごみ 1枚700円", ""],
  ["福岡市", "粗大ごみ 300円・500円", "畳・薄畳（一畳）500円、半畳または1m未満×1m未満で厚さ2cm以上500円、1m未満×1m未満で厚さ2cm未満は2枚で1セット300円"],
  ["仙台市", "粗大ごみ 1枚400円", "品目名は「たたみ」"],
  ["神戸市", "大型ごみ", "金額の記載なし"],
];

const points = [
  "確認した6市区では、畳はいずれも粗大ごみ（神戸市は大型ごみ）の品目",
  "手数料を確認できた5市区では300円（福岡市の薄い畳2枚1セット）〜1,300円（新宿区の半畳超）。大阪市は1枚700円、仙台市は1枚400円",
  "新宿区は10kg以下の軽量の畳を400円とし、それ以外は半畳以下か半畳超かで金額が分かれる",
  "福岡市は1m未満×1m未満で厚さ2cm未満の薄い畳を、2枚で1セット300円としている",
];

const steps = [
  { title: "枚数と大きさを数える", body: "大阪市・仙台市は1枚ごとに手数料を定めているため、処分する枚数を数えます。新宿区は半畳以下か半畳超か、福岡市は1m未満×1m未満か、厚さが2cm以上かで手数料が分かれます。" },
  { title: "重さや種類を確かめる", body: "新宿区は10kg以下の軽量の畳を400円としています。置き畳・薄畳など軽いものと、厚みのある畳とで区分が変わる場合があるため、申し込みの際に種類を伝えます。" },
  { title: "粗大ごみ受付に申し込む", body: "品目名（畳・たたみ）と枚数を伝えて申し込み、手数料、収集日、受付番号を控えます。" },
  { title: "処理券を貼り、収集日の朝に出す", body: "手数料分の処理券を貼り、指定の場所へ出します。" },
];

const cautions = [
  { title: "許可のない回収業者に渡さない", body: "環境省は、家庭の廃棄物を回収するには市区町村の一般廃棄物処理業の許可または委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できないと説明しています。" },
];

const sections: GuideSection[] = [
  {
    id: "tesuryou",
    title: "畳の区分と手数料（6市区）",
    body: (
      <>
        <P>各自治体の公式ページで{CHECKED}に確認した、畳の区分と手数料です。スマートフォンでは表を横にスクロールしてご覧ください。</P>
        <DataTable head={["自治体", "区分・手数料", "対象の大きさ・備考"]} rows={feeRows} minWidth={640} />
        <TableNote>出典は各自治体の公式ページ（本記事末尾の一覧）。品目名・大きさの基準は各自治体の表記にもとづきます。</TableNote>
        <P>
          お住まいの地域の申し込み先は、<A href="/area/shinjuku-ku/sodaigomi/">新宿区</A>、<A href="/area/nagoya/sodaigomi/">名古屋市</A>、<A href="/area/osaka/sodaigomi/">大阪市</A>、<A href="/area/fukuoka/sodaigomi/">福岡市</A>、<A href="/area/sendai/sodaigomi/">仙台市</A>、<A href="/area/kobe/sodaigomi/">神戸市</A>の粗大ごみのページでご案内しています。
        </P>
      </>
    ),
  },
  {
    id: "maisuu",
    title: "複数枚を処分する場合の費用の目安",
    body: (
      <>
        <P>
          大阪市・仙台市・名古屋市の手数料で計算すると、たとえば6枚を出す場合、仙台市（1枚400円）は2,400円、大阪市（1枚700円）は4,200円、名古屋市（1畳1,000円）は6,000円です。和室をまとめて片付けるなど枚数が多い場合は、自治体の収集日1回に出せる点数の上限もあわせて確認してください。
        </P>
        <P>
          手数料の自治体ごとの違いは<A href="/sodaigomi-tesuryou-hikaku/">粗大ごみの手数料の自治体比較</A>、大きさの基準は<A href="/sodaigomi-size-kijun/">粗大ごみになる大きさの基準</A>で解説しています。
        </P>
      </>
    ),
  },
  { id: "junbi", title: "畳を粗大ごみに出す手順", body: <Steps items={steps} /> },
  {
    id: "chuui",
    title: "畳を処分するときの注意点",
    body: <Cards items={cautions} tone="warn" />,
  },
];

const faqs: Faq[] = [
  { q: "畳は何ごみですか？", a: "当サイトが2026年12月15日に確認した6市区では、いずれも粗大ごみ（神戸市は大型ごみ）の品目です。" },
  { q: "畳の処分費用はいくらですか？", a: "仙台市は1枚400円、大阪市は1枚700円、名古屋市は1畳1,000円、福岡市は一畳500円です。新宿区は軽量（10kg以下）400円、軽量以外で半畳以下900円、半畳超1,300円です。神戸市は確認した品目表に金額の記載がないため、申し込みの際にご確認ください。" },
  { q: "置き畳や薄い畳も同じ手数料ですか？", a: "自治体によって異なります。福岡市は1m未満×1m未満で厚さ2cm未満のものを2枚で1セット300円、新宿区は10kg以下の軽量のものを400円としています。" },
  { q: "畳を切って家庭ごみに出せますか？", a: "確認した品目表には、畳を切断して家庭ごみに出す方法の案内はありませんでした。粗大ごみとして申し込んでください。" },
];

const sources: Source[] = [SRC.shinjukuFee, SRC.nagoyaFee, SRC.nagoyaSearch, SRC.osakaFee, SRC.osakaHinmoku, SRC.fukuokaFee, SRC.sendaiTa, SRC.kobeTa, SRC.envKyoka];

const related: Related[] = [
  { href: "/sodaigomi-tesuryou-hikaku/", label: "粗大ごみの手数料の自治体比較", desc: "ベッド・ソファ・たんすの例" },
  { href: "/sodaigomi-size-kijun/", label: "粗大ごみになる大きさの基準", desc: "自治体ごとの違いと解体前の確認" },
  { href: "/oogata-kagu-shobun/", label: "大型家具の処分方法", desc: "運べない家具の搬出と処分の選択肢" },
  { href: "/sodaigomi-ken-konbini/", label: "粗大ごみ処理券はコンビニで買える？", desc: "8市区の取扱店と注意点" },
  { href: "/gyousha-kyoka-kakunin/", label: "片付け業者の許可の確認方法", desc: "一般廃棄物の許可の見方" },
  { href: "/shoji-shobun/", label: "障子の処分方法", desc: "1枚ごとの手数料とふすま・網戸の数え方" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="畳の処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          畳は、自治体の粗大ごみとして処分できます。当サイトが{CHECKED}に確認した6市区では、手数料の記載がある5市区で300円〜1,300円でした。新宿区は重さと大きさ、福岡市は大きさと厚さで金額が分かれます。
        </P>
      }
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の手数料と区分は、2026年12月15日に各自治体の公式ページで確認した内容です。改定されることがあるため、申し込みの前にお住まいの自治体の最新の案内をご確認ください。"
    />
  );
}
