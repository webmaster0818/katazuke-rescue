import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1214 as CHECKED, SRC } from "@/data/shobunSources";

const PATH = "/shokkidana-shobun/";
const TITLE = "食器棚の処分方法｜8市区の粗大ごみ手数料と大きさの測り方・幅90×高さ180cmの試算";
const DESC =
  "食器棚の処分方法を、新宿区・三鷹市・川崎市・名古屋市・大阪市・福岡市・仙台市・神戸市の公式ページ（2026年12月14日確認）で整理しました。食器棚の手数料は自治体ごとに大きさの測り方が異なります。幅90cm・奥行45cm・高さ180cmの食器棚を例に、各自治体の基準で手数料を試算しました。";
const PUBLISHED = "2026-12-14";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "最長辺と2番目に長い辺の合計", "135cm以下 400円／180cm以下 900円／270cm以下 1,300円／360cm以下 2,300円／360cm超 3,200円（箱物家具）"],
  ["東京都三鷹市", "3辺の和", "195cm以下 200円／240cm以下 400円／330cm以下 600円（食器棚・茶だんす・戸棚）"],
  ["川崎市", "最長辺", "50cm以上180cm未満 600円／180cm以上 1,200円（品目例「棚」）"],
  ["名古屋市", "最大の辺", "120cm以下 1,500円／120cm超 2,500円"],
  ["大阪市", "幅・奥行・高さの合計", "2m未満 400円／2m以上2.5m未満 700円／2.5m以上 1,000円"],
  ["福岡市", "高さと横幅", "高さ1m以上かつ横幅1m以上 1,000円／高さ・横幅の一方が1m未満 500円"],
  ["仙台市", "高さ・幅・奥行の合計", "2.5m未満 800円／2.5m以上 1,600円"],
  ["神戸市", "—", "大型ごみ（品目表に金額の記載なし）"],
];

const calcRows = [
  ["東京都新宿区", "180cm＋90cm＝270cm", "1,300円"],
  ["東京都三鷹市", "90＋45＋180＝315cm", "600円"],
  ["川崎市", "最長辺180cm", "1,200円"],
  ["名古屋市", "最大の辺180cm", "2,500円"],
  ["大阪市", "合計3.15m", "1,000円"],
  ["福岡市", "高さ1.8m・横幅0.9m", "500円"],
  ["仙台市", "合計3.15m", "1,600円"],
];

const points = [
  "確認した8市区では、食器棚はいずれも粗大ごみ（神戸市は大型ごみ）の品目",
  "手数料の基準は自治体ごとに異なり、3辺の和・最長辺・高さと横幅など測り方が分かれる",
  "幅90cm・奥行45cm・高さ180cmの食器棚で当サイトが試算すると、500円（福岡市）〜2,500円（名古屋市）",
  "上下に分かれる食器棚や中の食器の扱いは、申し込みの際に自治体へ確認する",
];

const prep = [
  { title: "幅・奥行・高さを測る", body: "三鷹市・大阪市・仙台市は3辺の合計、新宿区は最長辺と2番目に長い辺の合計、名古屋市は最大の辺、福岡市は高さと横幅で手数料が決まります。3辺すべてを測っておくと、どの基準にも対応できます。" },
  { title: "中の食器を出す", body: "食器棚の中身は粗大ごみとは別の区分です。仙台市は、ガラス製・陶磁器を厚手の紙などに包み、指定袋に「危険」と表示して出すよう案内しています。" },
  { title: "粗大ごみ受付センターに申し込む", body: "品目名（食器棚）と測った大きさを伝え、手数料、収集日、受付番号を控えます。" },
  { title: "処理券を貼って収集日の朝に出す", body: "大阪市の場合は、手数料券に受付番号または氏名を記入して品目1点ごとに貼り、収集日当日の午前8時30分までに出します。運び出しが難しい大きさの場合は、搬出を含めて依頼できる方法を検討します。" },
];

const cautions = [
  { title: "申し込んだ大きさと実物を合わせる", body: "食器棚は大きさの区分で手数料が2倍以上変わる自治体があります（名古屋市 1,500円と2,500円、仙台市 800円と1,600円）。申し込みの前に実物を測り、区分の境目に近い場合は受付で確認してください。" },
  { title: "許可のない回収業者に渡さない", body: "環境省は、家庭の廃棄物を回収するには市区町村の一般廃棄物処理業の許可または委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できないと説明しています。" },
];

const sections: GuideSection[] = [
  {
    id: "tesuryou",
    title: "食器棚の手数料と大きさの基準（8市区）",
    body: (
      <>
        <P>各自治体の公式ページで{CHECKED}に確認した、食器棚の手数料と大きさの基準です。スマートフォンでは表を横にスクロールしてご覧ください。</P>
        <DataTable head={["自治体", "大きさの測り方", "手数料"]} rows={feeRows} minWidth={680} />
        <TableNote>出典は各自治体の公式ページ（本記事末尾の一覧）。新宿区は「箱物家具」、川崎市は大きさ別の品目例「棚」の手数料です。</TableNote>
      </>
    ),
  },
  {
    id: "shisan",
    title: "幅90cm・奥行45cm・高さ180cmの食器棚の手数料（当サイトの試算）",
    body: (
      <>
        <P>上の基準に、幅90cm・奥行45cm・高さ180cmの食器棚を当てはめて当サイトが計算した手数料です。実際の手数料は申し込みの際に各自治体でご確認ください。</P>
        <DataTable head={["自治体", "基準に当てはめた値", "試算した手数料"]} rows={calcRows} minWidth={520} />
        <TableNote>当サイトによる試算（{CHECKED}時点の各自治体の基準にもとづく）。神戸市は金額の記載がないため除いています。</TableNote>
        <P>
          同じ大きさでも、福岡市の500円から名古屋市の2,500円まで5倍の差があります。お住まいの地域の申し込み先は、<A href="/area/shinjuku-ku/sodaigomi/">新宿区</A>、<A href="/area/kawasaki/sodaigomi/">川崎市</A>、<A href="/area/nagoya/sodaigomi/">名古屋市</A>、<A href="/area/osaka/sodaigomi/">大阪市</A>、<A href="/area/fukuoka/sodaigomi/">福岡市</A>、<A href="/area/sendai/sodaigomi/">仙台市</A>、<A href="/area/kobe/sodaigomi/">神戸市</A>の粗大ごみのページでご案内しています。
        </P>
      </>
    ),
  },
  { id: "junbi", title: "食器棚を粗大ごみに出す手順", body: <Steps items={prep} /> },
  {
    id: "chuui",
    title: "大きさの申告と回収業者に関する注意点",
    body: (
      <>
        <Cards items={cautions} tone="warn" />
        <P>
          中の食器の整理は<A href="/jikka-shokkidana-butsugu/">実家の食器棚と仏具の整理</A>、運び出しが難しい家具は<A href="/oogata-kagu-shobun/">大型家具の処分</A>をご覧ください。
        </P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "食器棚の処分費用はいくらですか？", a: "自治体と大きさによって異なります。当サイトが2026年12月14日に確認した基準で、幅90cm・奥行45cm・高さ180cmの食器棚を試算すると、福岡市500円、三鷹市600円、大阪市1,000円、川崎市1,200円、新宿区1,300円、仙台市1,600円、名古屋市2,500円です。" },
  { q: "食器棚の大きさはどこを測ればよいですか？", a: "幅・奥行・高さの3辺を測っておくと、どの自治体の基準にも対応できます。三鷹市・大阪市・仙台市は3辺の合計、新宿区は最長辺と2番目に長い辺の合計、名古屋市は最大の辺、福岡市は高さと横幅で区分します。" },
  { q: "中の食器はどう処分しますか？", a: "食器は食器棚とは別に、自治体の区分に従って出します。仙台市は、ガラス製・陶磁器を厚手の紙などに包み、指定袋に「危険」と表示して出すよう案内しています。" },
  { q: "食器棚は何ごみですか？", a: "確認した8市区では、いずれも粗大ごみ（神戸市は大型ごみ）の品目です。" },
];

const sources: Source[] = [
  SRC.shinjukuFee, SRC.mitakaA, SRC.kawasaki, SRC.nagoyaFee, SRC.osakaFee, SRC.osakaRule, SRC.fukuokaFee, SRC.sendaiSa, SRC.kobeSa, SRC.envKyoka,
];

const related: Related[] = [
  { href: "/jikka-shokkidana-butsugu/", label: "実家の食器棚と仏具の整理", desc: "中身の仕分けの考え方" },
  { href: "/oogata-kagu-shobun/", label: "大型家具の処分", desc: "運べない家具の搬出と選択肢" },
  { href: "/gakushuzukue-shobun/", label: "学習机の処分方法", desc: "8市区の手数料と椅子・上棚の数え方" },
  { href: "/sodaigomi-tesuryou-hikaku/", label: "粗大ごみの手数料の自治体比較", desc: "ベッド・ソファ・たんすの例" },
  { href: "/kitchen-shokki-seiri/", label: "食器・調理器具の整理", desc: "台所用品を減らす基準" },
  { href: "/sodaigomi-ken-konbini/", label: "粗大ごみ処理券はコンビニで買える？", desc: "8市区の取扱店と注意点" },
  { href: "/hondana-shobun/", label: "本棚の処分方法", desc: "8市区の手数料と大きさの測り方" },
  { href: "/range-dai-shobun/", label: "レンジ台の処分方法", desc: "6市区の手数料と食器棚との品目の違い" },
  { href: "/shokusenki-shobun/", label: "食洗機の処分方法", desc: "15市区の区分とビルトイン型の扱い" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="食器棚の処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          食器棚は、自治体の粗大ごみとして処分できます。手数料の決め方は自治体ごとに異なり、3辺の合計、最長辺、高さと横幅など測り方が分かれます。当サイトが{CHECKED}に確認した基準で、幅90cm・奥行45cm・高さ180cmの食器棚を試算すると、7市区で500円〜2,500円でした。
        </P>
      }
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の手数料と基準は、2026年12月14日に各自治体の公式ページで確認した内容です。試算は当サイトによるもので、実際の手数料は申し込みの際に各自治体でご確認ください。"
    />
  );
}
