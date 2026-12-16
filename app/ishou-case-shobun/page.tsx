import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1215 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/ishou-case-shobun/";
const TITLE = "衣装ケースの処分方法｜8市区の粗大ごみ手数料と家庭ごみ・プラスチック資源で出せる大きさ";
const DESC =
  "衣装ケースの処分方法を、新宿区・三鷹市・名古屋市・大阪市・福岡市・仙台市・横浜市・神戸市の公式ページ（2026年12月15日確認）で整理しました。粗大ごみの手数料は1個200円〜600円です。小さいプラスチック製のものは、プラスチック資源や燃えるごみとして出せる自治体があります。";
const PUBLISHED = "2026-12-15";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "粗大ごみ 400円", "品目名は「衣装箱（衣装ケース）」"],
  ["東京都三鷹市", "粗大ごみ 200円・400円・600円", "3辺の和が195cm以下は200円、195cm超240cm以下は400円、240cm超330cm以下は600円"],
  ["名古屋市", "粗大ごみ 250円・500円", "天板なしは250円、天板ありは500円。容量45リットルの指定袋に入らないものが粗大ごみ"],
  ["大阪市", "粗大ごみ 1個200円", "最大の辺または径が30cmを超えるもの。30cm以内はプラスチック資源"],
  ["福岡市", "粗大ごみ 300円", "単体のプラスチック製品は3個ひとくくりで300円。段数があるもの、ブリキ製品も300円"],
  ["仙台市", "粗大ごみ 400円", "プラスチック製は3個まで400円。おおむね30cm以下でプラスチック素材100％のものはプラスチック資源"],
  ["横浜市", "粗大ごみ", "プラスチックのみで50cm未満はプラスチック資源、木製で50cm未満は燃やすごみ。金額の記載なし"],
  ["神戸市", "大型ごみ", "プラスチック製で指定袋に入るものは燃えるごみ。金額の記載なし"],
];

const points = [
  "確認した8市区では、衣装ケースはいずれも粗大ごみ（神戸市は大型ごみ）の品目",
  "手数料を確認できた6市区では1個200円〜600円。三鷹市は3辺の和で、名古屋市は天板の有無で金額が変わる",
  "福岡市は単体のプラスチック製を3個ひとくくりで300円、仙台市はプラスチック製を3個まで400円で受け付けている",
  "大阪市・仙台市・横浜市・神戸市では、小さいプラスチック製の衣装ケースをプラスチック資源や燃えるごみとして出せる",
];

const prep = [
  { title: "中身を出して素材を確かめる", body: "衣類などの中身をすべて出し、本体の素材（プラスチックのみか、金属や木が使われているか）を確認します。大阪市は、プラスチック素材以外が含まれている場合は普通ごみに出すよう案内しています。" },
  { title: "一番長い辺と3辺の和を測る", body: "大阪市は最大の辺または径が30cmを超えるもの、横浜市はプラスチック製で50cm以上のものを粗大ごみとしています。三鷹市は3辺の和で手数料が変わるため、幅・奥行き・高さを測っておきます。" },
  { title: "まとめて出せるか確認する", body: "福岡市は単体のプラスチック製を3個ひとくくりで、仙台市はプラスチック製を3個まで1件分の手数料で受け付けています。重ねられる衣装ケースが複数ある場合は、申し込みの前に数を確かめます。" },
  { title: "粗大ごみ受付に申し込み、処理券を貼って出す", body: "品目名（衣装ケース・衣装箱）と大きさを伝えて申し込み、手数料分の処理券を貼って、収集日の朝に指定の場所へ出します。" },
];

const cautions = [
  { title: "引き出し式の収納と区別して申し込む", body: "名古屋市は天板の有無で手数料が異なり、福岡市は段数があるものを別の品目にしています。引き出しが付いたタイプや天板のあるタイプは、自治体の品目名に合わせて申し込んでください。" },
  { title: "許可のない回収業者に渡さない", body: "環境省は、家庭の廃棄物を回収するには市区町村の一般廃棄物処理業の許可または委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できないと説明しています。" },
];

const sections: GuideSection[] = [
  {
    id: "tesuryou",
    title: "衣装ケースの区分と手数料（8市区）",
    body: (
      <>
        <P>各自治体の公式ページで{CHECKED}に確認した、衣装ケースの区分と手数料です。スマートフォンでは表を横にスクロールしてご覧ください。</P>
        <DataTable head={["自治体", "区分・手数料", "対象の大きさ・備考"]} rows={feeRows} minWidth={640} />
        <TableNote>出典は各自治体の公式ページ（本記事末尾の一覧）。品目名・大きさの基準は各自治体の表記にもとづきます。</TableNote>
        <P>
          お住まいの地域の申し込み先は、<A href="/area/shinjuku-ku/sodaigomi/">新宿区</A>、<A href="/area/nagoya/sodaigomi/">名古屋市</A>、<A href="/area/osaka/sodaigomi/">大阪市</A>、<A href="/area/fukuoka/sodaigomi/">福岡市</A>、<A href="/area/sendai/sodaigomi/">仙台市</A>、<A href="/area/yokohama/sodaigomi/">横浜市</A>、<A href="/area/kobe/sodaigomi/">神戸市</A>の粗大ごみのページでご案内しています。
        </P>
      </>
    ),
  },
  {
    id: "katei",
    title: "家庭ごみ・プラスチック資源として出せる大きさ",
    body: (
      <>
        <P>
          大阪市は、最大の辺または径が30cm以内の衣装ケース（衣装箱）をプラスチック資源とし、プラスチック素材以外が含まれている場合は普通ごみとしています。仙台市は、おおむね30cm以下でプラスチック素材100％のものをプラスチック資源としています。
        </P>
        <P>
          横浜市は、プラスチックのみでできた50cm未満のものをプラスチック資源、木製で50cm未満のものを燃やすごみ、金属製で30cm未満のものを小さな金属類としています。神戸市は、プラスチック製で指定袋に入るものを燃えるごみとしています。名古屋市は令和8年10月から、粗大ごみの対象を「容量45リットルの指定袋に入らないもの」に変更しました。大きさの基準の違いは<A href="/sodaigomi-size-kijun/">粗大ごみになる大きさの基準</A>で解説しています。
        </P>
      </>
    ),
  },
  { id: "junbi", title: "衣装ケースを粗大ごみに出す手順", body: <Steps items={prep} /> },
  {
    id: "chuui",
    title: "品目名と回収業者に関する注意点",
    body: (
      <>
        <Cards items={cautions} tone="warn" />
        <P>衣装ケースのほかに収納用品をまとめて見直す場合は、<A href="/shuno-goods-tebanashi/">収納グッズの手放し方</A>をご覧ください。</P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "衣装ケースは何ごみですか？", a: "当サイトが2026年12月15日に確認した8市区では、いずれも粗大ごみ（神戸市は大型ごみ）の品目です。大阪市は30cm以内のもの、仙台市はおおむね30cm以下でプラスチック素材100％のもの、横浜市はプラスチックのみで50cm未満のものをプラスチック資源としています。" },
  { q: "衣装ケースの処分費用はいくらですか？", a: "大阪市は1個200円、名古屋市は天板なし250円・天板あり500円、福岡市は300円、新宿区と仙台市は400円、三鷹市は3辺の和に応じて200円〜600円です。横浜市と神戸市は確認した品目表に金額の記載がないため、申し込みの際にご確認ください。" },
  { q: "複数の衣装ケースをまとめて出せますか？", a: "福岡市は単体のプラスチック製の衣装箱を3個ひとくくりで300円、仙台市はプラスチック製の衣装箱を3個まで400円で受け付けています。ほかの自治体では1個ごとの申し込みになるため、品目表で確認してください。" },
  { q: "割って小さくすれば家庭ごみに出せますか？", a: "大きさの基準は自治体ごとに異なり、解体した場合の扱いも自治体の案内に従う必要があります。お住まいの自治体の分別の案内で確認してください。" },
];

const sources: Source[] = [
  SRC.shinjukuFee, SRC.mitakaA, SRC.nagoyaFee, SRC.nagoyaSearch, SRC.nagoyaChange, SRC.osakaFee, SRC.osakaHinmoku, SRC.fukuokaFee, SRC.sendaiA,
  yokohama("%88%DF%91%95%83P%81%5B%83X", "衣装ケース"),
  SRC.kobeA, SRC.envKyoka,
];

const related: Related[] = [
  { href: "/shuno-goods-tebanashi/", label: "収納グッズの手放し方", desc: "衣装ケース・カゴ・ボックスの見直し" },
  { href: "/sodaigomi-size-kijun/", label: "粗大ごみになる大きさの基準", desc: "自治体ごとの違いと解体前の確認" },
  { href: "/shokkidana-shobun/", label: "食器棚の処分方法", desc: "8市区の手数料と大きさの測り方" },
  { href: "/sodaigomi-ken-konbini/", label: "粗大ごみ処理券はコンビニで買える？", desc: "8市区の取扱店と注意点" },
  { href: "/sodaigomi-tesuryou-hikaku/", label: "粗大ごみの手数料の自治体比較", desc: "ベッド・ソファ・たんすの例" },
  { href: "/gyousha-kyoka-kakunin/", label: "片付け業者の許可の確認方法", desc: "一般廃棄物の許可の見方" },
  { href: "/gomibako-shobun/", label: "ゴミ箱の処分方法", desc: "素材別の区分とごみと間違われない出し方" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="衣装ケースの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          衣装ケースは、自治体の粗大ごみとして処分できます。当サイトが{CHECKED}に確認した8市区では、手数料の記載がある6市区で1個200円〜600円でした。大阪市・仙台市・横浜市・神戸市では、小さいプラスチック製のものをプラスチック資源や燃えるごみとして出せます。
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
