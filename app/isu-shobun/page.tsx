import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1215 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/isu-shobun/";
const TITLE = "椅子の処分方法｜8市区の粗大ごみ手数料（1人用200円〜600円）と座椅子・回転いす・家庭ごみで出せる条件";
const DESC =
  "椅子・座椅子の処分方法を、新宿区・三鷹市・川崎市・名古屋市・大阪市・福岡市・仙台市・神戸市の公式ページ（2026年12月15日確認）で整理しました。1人用の椅子の粗大ごみ手数料は200円〜600円です。大阪市は回転機能付きの椅子を400円とし、川崎市は折畳みいすを5脚まで一束で1個として扱います。";
const PUBLISHED = "2026-12-15";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "400円", "400円", "品目名は「椅子（ソファ除く）」「座椅子」"],
  ["東京都三鷹市", "200円", "200円", "学習用いす・OAチェアなどは「椅子【その他】」200円。応接用の1人掛けは400円。回転式の座椅子は別区分"],
  ["川崎市", "600円", "600円", "最長辺50cm以上180cm未満の区分。座いす（回転式を除く）と折畳みいすは5脚まで一束で1個。机といす、鏡台といすは一組で1個"],
  ["名古屋市", "250円", "500円", "2人用 500円、3人用 1,000円"],
  ["大阪市", "200円", "200円", "一人掛け用（座いすを含む）200円。回転機能付き・ロッキングチェア 400円、二人掛け用以上 700円"],
  ["福岡市", "300円", "300円", "1人用（ソファータイプ以外）300円、1人用ソファータイプ 500円、2人以上用 500円〜1,000円"],
  ["仙台市", "400円", "400円", "品目名は「いす（ソファーを除く）」「座椅子」"],
  ["神戸市", "大型ごみ", "大型ごみ", "指定袋に入り5kg以下のいすは、木製・プラスチック製なら燃えるごみ、それ以外は燃えないごみ。金額の記載なし"],
];

const points = [
  "確認した8市区では、椅子・座椅子はいずれも粗大ごみ（神戸市は大型ごみ）の品目",
  "1人用の椅子の手数料は200円（三鷹市・大阪市）〜600円（川崎市）",
  "大阪市は回転機能付きの椅子・ロッキングチェアを400円とし、一人掛け用（200円）と区分を分けている",
  "神戸市は指定袋に入り5kg以下のいすを家庭ごみ、横浜市はプラスチックのみで50cm未満のものをプラスチック資源としている",
];

const steps = [
  { title: "椅子の種類と数を確かめる", body: "1人用・2人以上用、座椅子、回転機能の有無で区分を分けている自治体があります。大阪市は回転機能付きの椅子を400円、一人掛け用を200円としています。" },
  { title: "家庭ごみで出せる大きさか確かめる", body: "神戸市は指定袋に入り5kg以下のいすを家庭ごみ（木製・プラスチック製は燃えるごみ、それ以外は燃えないごみ）としています。横浜市は、プラスチックのみで50cm未満のものをプラスチック資源、金属製で30cm未満のものを小さな金属類としています。" },
  { title: "まとめて出せるか確かめる", body: "川崎市は、座いす（回転式を除く）と折畳みいすを5脚まで一束で1個、机といすを一組で1個として出せるとしています。複数ある場合は、申し込みの際に数え方を確認します。" },
  { title: "粗大ごみ受付に申し込み、処理券を貼って出す", body: "品目名と数を伝えて申し込み、手数料、収集日、受付番号を控えます。手数料分の処理券を1点ごとに貼り、収集日の朝に指定の場所へ出します。" },
];

const cautions = [
  { title: "回転いす・電動の椅子は区分を確かめる", body: "大阪市は回転機能付きの椅子を、福岡市はマッサージいすを別の区分（福岡市 500円）としています。電動のマッサージチェアの扱いは別のページで解説しています。" },
  { title: "許可のない回収業者に渡さない", body: "環境省は、家庭の廃棄物を回収するには市区町村の一般廃棄物処理業の許可または委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できないと説明しています。" },
];

const sections: GuideSection[] = [
  {
    id: "tesuryou",
    title: "椅子・座椅子の手数料（8市区）",
    body: (
      <>
        <P>各自治体の公式ページで{CHECKED}に確認した、1人用の椅子と座椅子の手数料です。スマートフォンでは表を横にスクロールしてご覧ください。</P>
        <DataTable head={["自治体", "1人用の椅子", "座椅子（1人用）", "備考"]} rows={feeRows} minWidth={720} />
        <TableNote>出典は各自治体の公式ページ（本記事末尾の一覧）。品目名は各自治体の表記にもとづきます。川崎市は品目ごとではなく最長辺の長さで手数料が決まります。</TableNote>
        <P>
          お住まいの地域の申し込み先は、<A href="/area/shinjuku-ku/sodaigomi/">新宿区</A>、<A href="/area/kawasaki/sodaigomi/">川崎市</A>、<A href="/area/nagoya/sodaigomi/">名古屋市</A>、<A href="/area/osaka/sodaigomi/">大阪市</A>、<A href="/area/fukuoka/sodaigomi/">福岡市</A>、<A href="/area/sendai/sodaigomi/">仙台市</A>、<A href="/area/kobe/sodaigomi/">神戸市</A>の粗大ごみのページでご案内しています。
        </P>
      </>
    ),
  },
  {
    id: "kateigomi",
    title: "家庭ごみ・資源として出せる椅子",
    body: (
      <>
        <P>
          小さな椅子は、粗大ごみではなく家庭ごみや資源として出せる自治体があります。神戸市は指定袋に入り5kg以下のいすを、木製・プラスチック製なら燃えるごみ、それ以外なら燃えないごみとしています。横浜市は「いす・座いす・応接用いす」を粗大ごみとしたうえで、プラスチックのみで50cm未満のものはプラスチック資源、金属製で30cm未満のものは小さな金属類へ出すよう案内しています。
        </P>
        <P>ソファーは椅子とは別の品目です。ソファーなど運び出しが難しい家具の処分は<A href="/oogata-kagu-shobun/">大型家具の処分方法</A>をご覧ください。</P>
      </>
    ),
  },
  { id: "junbi", title: "椅子を粗大ごみに出す手順", body: <Steps items={steps} /> },
  {
    id: "chuui",
    title: "区分の確認と回収業者に関する注意点",
    body: (
      <>
        <Cards items={cautions} tone="warn" />
        <P>マッサージチェアは<A href="/massage-chair-kenkoukigu-shobun/">マッサージチェアなど健康器具の処分方法</A>、学習机と一緒に出す場合は<A href="/gakushuzukue-shobun/">学習机の処分方法</A>をご覧ください。</P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "椅子は何ごみですか？", a: "当サイトが2026年12月15日に確認した8市区では、いずれも粗大ごみ（神戸市は大型ごみ）の品目です。神戸市は指定袋に入り5kg以下のいすを家庭ごみとしています。" },
  { q: "椅子の処分費用はいくらですか？", a: "1人用の椅子で、三鷹市と大阪市200円、名古屋市250円、福岡市300円、新宿区と仙台市400円、川崎市600円です。神戸市は確認した品目表に金額の記載がありません。" },
  { q: "座椅子の手数料は椅子と同じですか？", a: "新宿区・三鷹市・川崎市・大阪市・福岡市・仙台市は、1人用の座椅子を1人用の椅子と同じ金額としています。名古屋市は、いす（1人用）250円に対して座いすを500円としています。" },
  { q: "折りたたみ椅子を何脚かまとめて出せますか？", a: "川崎市は、座いす（回転式を除く）と折畳みいすを5脚まで一束で1個として出せるとしています。ほかの自治体は、申し込みの際に数え方をご確認ください。" },
];

const sources: Source[] = [
  SRC.shinjukuFee, SRC.mitakaA, SRC.kawasaki, SRC.nagoyaFee, SRC.osakaFee, SRC.fukuokaFee, SRC.sendaiA, SRC.sendaiSa,
  yokohama("%82%A2%82%B7", "いす"),
  SRC.kobeA, SRC.envKyoka,
];

const related: Related[] = [
  { href: "/gakushuzukue-shobun/", label: "学習机の処分方法", desc: "8市区の手数料と椅子・上棚の数え方" },
  { href: "/massage-chair-kenkoukigu-shobun/", label: "マッサージチェアなど健康器具の処分方法", desc: "家電リサイクル法の対象外・粗大ごみの手数料と搬出" },
  { href: "/oogata-kagu-shobun/", label: "大型家具の処分方法", desc: "運べない家具の搬出と処分の選択肢" },
  { href: "/sodaigomi-ken-konbini/", label: "粗大ごみ処理券はコンビニで買える？", desc: "8市区の取扱店と注意点" },
  { href: "/hondana-shobun/", label: "本棚の処分方法", desc: "8市区の手数料と大きさの測り方" },
  { href: "/dining-table-shobun/", label: "ダイニングテーブルの処分方法", desc: "4人用・2人用の手数料の試算" },
  { href: "/beads-cushion-shobun/", label: "ビーズクッションの処分方法", desc: "中身を出さない捨て方と13市区の区分" },
  { href: "/dresser-shobun/", label: "ドレッサー（鏡台）の処分方法", desc: "高さで変わる手数料と椅子の別受付" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="椅子の処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          椅子・座椅子は、自治体の粗大ごみとして処分できます。当サイトが{CHECKED}に確認した8市区のうち、金額の記載がある7市区では、1人用の椅子の手数料は200円〜600円でした。回転機能の有無や人数で区分が変わる自治体があるため、申し込みの前に種類を確認してください。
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
