import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1215 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/hondana-shobun/";
const TITLE = "本棚の処分方法｜8市区の粗大ごみ手数料と大きさの測り方・幅80×高さ180cmの試算";
const DESC =
  "本棚の処分方法を、新宿区・三鷹市・川崎市・名古屋市・大阪市・福岡市・仙台市・神戸市の公式ページ（2026年12月15日確認）で整理しました。本棚の手数料は自治体ごとに大きさの測り方が異なります。幅80cm・奥行30cm・高さ180cmの本棚を例に、各自治体の基準で手数料を試算しました。";
const PUBLISHED = "2026-12-15";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "最長辺と2番目に長い辺の合計", "135cm以下 400円／180cm以下 900円／270cm以下 1,300円／360cm以下 2,300円／360cm超 3,200円（箱物家具）"],
  ["東京都三鷹市", "3辺の和", "195cm以下 200円／240cm以下 400円／330cm以下 600円（書棚・本棚・本箱）"],
  ["川崎市", "最長辺", "50cm以上180cm未満 600円／180cm以上 1,200円（品目例「棚」）"],
  ["名古屋市", "最大の辺", "120cm以下 1,000円／120cm超 1,500円（書棚）"],
  ["大阪市", "幅・奥行・高さの合計", "2m未満 400円／2m以上2.5m未満 700円／2.5m以上 1,000円"],
  ["福岡市", "高さと横幅", "高さ1m以上かつ横幅1m以上 1,000円／高さ・横幅の一方が1m未満 500円"],
  ["仙台市", "高さ・幅・奥行の合計", "2.5m未満 800円／2.5m以上 1,200円"],
  ["神戸市", "—", "大型ごみ（品目表に金額の記載なし）"],
];

const calcRows = [
  ["東京都新宿区", "180cm＋80cm＝260cm", "1,300円"],
  ["東京都三鷹市", "80＋30＋180＝290cm", "600円"],
  ["川崎市", "最長辺180cm", "1,200円"],
  ["名古屋市", "最大の辺180cm", "1,500円"],
  ["大阪市", "合計2.9m", "1,000円"],
  ["福岡市", "高さ1.8m・横幅0.8m", "500円"],
  ["仙台市", "合計2.9m", "1,200円"],
];

const points = [
  "確認した8市区では、本棚はいずれも粗大ごみ（神戸市は大型ごみ）の品目",
  "手数料の基準は自治体ごとに異なり、3辺の和・最長辺・高さと横幅など測り方が分かれる",
  "幅80cm・奥行30cm・高さ180cmの本棚で当サイトが試算すると、500円（福岡市）〜1,500円（名古屋市）",
  "横浜市は木製で50cm未満の棚を燃やすごみ、金属製で30cm未満のものを小さな金属類としている",
];

const steps = [
  { title: "中の本を出す", body: "本は本棚とは別に、古紙・資源などの区分で出します。本の手放し方は、まとめて売る方法も含めて別のページで解説しています。" },
  { title: "幅・奥行・高さを測る", body: "三鷹市・大阪市・仙台市は3辺の合計、新宿区は最長辺と2番目に長い辺の合計、川崎市と名古屋市は最も長い辺、福岡市は高さと横幅で手数料が決まります。3辺すべてを測っておくと、どの基準にも対応できます。" },
  { title: "粗大ごみ受付に申し込む", body: "品目名（本棚・書棚）と測った大きさを伝え、手数料、収集日、受付番号を控えます。棚板を外せる場合は、申し込みの際に扱いを確認します。" },
  { title: "処理券を貼って収集日の朝に出す", body: "手数料分の処理券を貼り、収集日の朝に指定の場所へ出します。背の高い本棚は運び出しの際に倒れやすいため、2人以上で運んでください。" },
];

const cautions = [
  { title: "申し込んだ大きさと実物を合わせる", body: "本棚は大きさの区分で手数料が変わります（新宿区は400円〜3,200円の5段階、川崎市は600円と1,200円）。区分の境目に近い場合は、受付で確認してください。" },
  { title: "許可のない回収業者に渡さない", body: "環境省は、家庭の廃棄物を回収するには市区町村の一般廃棄物処理業の許可または委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できないと説明しています。" },
];

const sections: GuideSection[] = [
  {
    id: "tesuryou",
    title: "本棚の手数料と大きさの基準（8市区）",
    body: (
      <>
        <P>各自治体の公式ページで{CHECKED}に確認した、本棚の手数料と大きさの基準です。スマートフォンでは表を横にスクロールしてご覧ください。</P>
        <DataTable head={["自治体", "大きさの測り方", "手数料"]} rows={feeRows} minWidth={680} />
        <TableNote>出典は各自治体の公式ページ（本記事末尾の一覧）。新宿区は「箱物家具」（品目例に本棚・書棚）、川崎市は大きさ別の品目例「棚」、名古屋市は「書棚」の手数料です。三鷹市は3辺の和が330cmを超える区分、福岡市は高さ・横幅がともに1m未満の区分を品目一覧に掲載していません。</TableNote>
      </>
    ),
  },
  {
    id: "shisan",
    title: "幅80cm・奥行30cm・高さ180cmの本棚の手数料（当サイトの試算）",
    body: (
      <>
        <P>上の基準に、幅80cm・奥行30cm・高さ180cmの本棚を当てはめて当サイトが計算した手数料です。実際の手数料は申し込みの際に各自治体でご確認ください。</P>
        <DataTable head={["自治体", "基準に当てはめた値", "試算した手数料"]} rows={calcRows} minWidth={520} />
        <TableNote>当サイトによる試算（{CHECKED}時点の各自治体の基準にもとづく）。神戸市は金額の記載がないため除いています。</TableNote>
        <P>
          同じ大きさでも、福岡市の500円から名古屋市の1,500円まで3倍の差があります。お住まいの地域の申し込み先は、<A href="/area/shinjuku-ku/sodaigomi/">新宿区</A>、<A href="/area/kawasaki/sodaigomi/">川崎市</A>、<A href="/area/nagoya/sodaigomi/">名古屋市</A>、<A href="/area/osaka/sodaigomi/">大阪市</A>、<A href="/area/fukuoka/sodaigomi/">福岡市</A>、<A href="/area/sendai/sodaigomi/">仙台市</A>、<A href="/area/kobe/sodaigomi/">神戸市</A>の粗大ごみのページでご案内しています。
        </P>
      </>
    ),
  },
  {
    id: "chiisai",
    title: "小さな棚を家庭ごみで出す場合",
    body: (
      <P>
        横浜市は本棚を品目「棚」として粗大ごみとしたうえで、木製で50cm未満のものは燃やすごみ、プラスチックのみでできた50cm未満のものはプラスチック資源、金属製で30cm未満のものは小さな金属類へ出すよう案内しています。解体して小さくした場合の扱いは自治体によって異なるため、お住まいの自治体の分別の案内でご確認ください。
      </P>
    ),
  },
  { id: "junbi", title: "本棚を粗大ごみに出す手順", body: <Steps items={steps} /> },
  {
    id: "chuui",
    title: "大きさの申告と回収業者に関する注意点",
    body: (
      <>
        <Cards items={cautions} tone="warn" />
        <P>
          本の整理は<A href="/hon-shorui-seiri/">本・書類の整理と処分方法</A>、運び出しが難しい家具は<A href="/oogata-kagu-shobun/">大型家具の処分</A>をご覧ください。
        </P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "本棚の処分費用はいくらですか？", a: "自治体と大きさによって異なります。当サイトが2026年12月15日に確認した基準で、幅80cm・奥行30cm・高さ180cmの本棚を試算すると、福岡市500円、三鷹市600円、大阪市1,000円、川崎市と仙台市1,200円、新宿区1,300円、名古屋市1,500円です。" },
  { q: "本棚の大きさはどこを測ればよいですか？", a: "幅・奥行・高さの3辺を測っておくと、どの自治体の基準にも対応できます。三鷹市・大阪市・仙台市は3辺の合計、新宿区は最長辺と2番目に長い辺の合計、川崎市と名古屋市は最も長い辺、福岡市は高さと横幅で区分します。" },
  { q: "本棚は何ごみですか？", a: "確認した8市区では、いずれも粗大ごみ（神戸市は大型ごみ）の品目です。横浜市は木製で50cm未満の棚を燃やすごみとしています。" },
  { q: "中の本も一緒に出せますか？", a: "本は本棚とは別の区分です。古紙や資源の区分で出すか、まとめて売る方法を検討してください。" },
];

const sources: Source[] = [
  SRC.shinjukuFee, SRC.mitakaA, SRC.kawasaki, SRC.nagoyaFee, SRC.osakaFee, SRC.fukuokaFee, SRC.sendaiHa,
  yokohama("%96%7B%92I", "本棚"),
  SRC.kobeHa, SRC.envKyoka,
];

const related: Related[] = [
  { href: "/shokkidana-shobun/", label: "食器棚の処分方法", desc: "8市区の手数料と大きさの測り方" },
  { href: "/oogata-kagu-shobun/", label: "大型家具の処分", desc: "運べない家具の搬出と選択肢" },
  { href: "/gakushuzukue-shobun/", label: "学習机の処分方法", desc: "8市区の手数料と椅子・上棚の数え方" },
  { href: "/sodaigomi-tesuryou-hikaku/", label: "粗大ごみの手数料の自治体比較", desc: "ベッド・ソファ・たんすの例" },
  { href: "/sodaigomi-ken-konbini/", label: "粗大ごみ処理券はコンビニで買える？", desc: "8市区の取扱店と注意点" },
  { href: "/isu-shobun/", label: "椅子の処分方法", desc: "8市区の手数料と座椅子・回転いすの区分" },
  { href: "/color-box-shobun/", label: "カラーボックスの処分方法", desc: "9市区の手数料と3段サイズの試算" },
  { href: "/tv-dai-shobun/", label: "テレビ台の処分方法", desc: "幅別の手数料とテレビ本体との分け方" },
  { href: "/steel-rack-shobun/", label: "スチールラックの処分方法", desc: "11市区の区分と小型・中型の手数料試算" },
  { href: "/cabinet-shobun/", label: "キャビネットの処分方法", desc: "幅と高さで決まる手数料と書類用の試算" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="本棚の処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          本棚は、自治体の粗大ごみとして処分できます。手数料の決め方は自治体ごとに異なり、3辺の合計、最長辺、高さと横幅など測り方が分かれます。当サイトが{CHECKED}に確認した基準で、幅80cm・奥行30cm・高さ180cmの本棚を試算すると、7市区で500円〜1,500円でした。
        </P>
      }
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の手数料と基準は、2026年12月15日に各自治体の公式ページで確認した内容です。試算は当サイトによるもので、実際の手数料は申し込みの際に各自治体でご確認ください。"
    />
  );
}
