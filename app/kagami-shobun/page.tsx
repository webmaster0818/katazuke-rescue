import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1216 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/kagami-shobun/";
const TITLE = "鏡・姿見の処分方法｜小さい鏡の包み方6市と姿見の粗大ごみ手数料10市区（300円〜800円）";
const DESC =
  "鏡の処分方法を、12市区の公式ページ（2026年12月16日確認）で整理しました。手鏡や置き鏡を紙で包んで「キケン」と表示する出し方、粗大ごみになる大きさの境目、高さ150cmの姿見の手数料（300円〜800円）を解説します。";
const PUBLISHED = "2026-12-16";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const smallRows = [
  ["名古屋市", "不燃ごみ", "丈夫な紙などに包み「キケン」と表示", "45リットルの指定袋に入らない"],
  ["大阪市", "普通ごみ", "厚紙などに包み、袋に「キケン」と表示", "最大の辺または径が30cm超"],
  ["仙台市", "家庭ごみ", "厚手の紙などに包み、指定袋に「危険」と表示", "おおむね30cm超"],
  ["横浜市", "燃えないごみ", "新聞紙等に包み、品名を表示", "50cm以上"],
  ["神戸市", "燃えないごみ", "紙にくるみ、指定袋に「キケン」と貼る", "姿見は大型ごみ"],
  ["広島市", "不燃ごみ", "透明または半透明の丈夫なポリ袋に入れる", "最長の辺または最大径が30cm以上"],
];

const feeRows = [
  ["東京都新宿区", "鏡、姿見", "400円", "400円"],
  ["東京都三鷹市", "鏡・姿見", "最大辺90cm以下 200円／90cm超 400円", "400円"],
  ["川崎市", "大きさ別の区分", "最長辺50cm以上180cm未満 600円", "600円"],
  ["福岡市", "鏡台・姿見", "300円", "300円"],
  ["仙台市", "鏡・姿見", "3辺の合計1.5m未満 400円／1.5m以上 800円", "800円"],
  ["豊中市", "姿見", "400円", "400円"],
  ["西宮市", "鏡（姿見）", "300円", "300円"],
  ["大阪市", "姿見三面鏡", "700円", "—（一面の姿見は一覧に記載なし）"],
  ["神戸市", "姿見", "大型ごみ（品目表に金額の記載なし）", "—"],
  ["横浜市", "姿見", "粗大ごみ（分別辞典に金額の記載なし）", "—"],
];

const points = [
  "手鏡や置き鏡は、紙で包んで「キケン」などと表示し、不燃ごみや普通ごみで出す自治体が多い",
  "粗大ごみになる境目は、大阪市・仙台市・広島市が約30cm、横浜市が50cm、名古屋市は45リットルの指定袋に入るかどうか",
  "高さ150cm・幅30cmの姿見は、金額が分かる7市区で300円〜800円",
  "川崎市は、姿見などの板状の物を5枚まで一束にして1個として出せる",
];

const steps = [
  { title: "枠やスタンドを含めて長さを測る", body: "鏡面だけでなく、枠と脚を含めた最も長い辺を測ります。仙台市の姿見のように、高さ・幅・奥行の合計で手数料が決まる自治体もあります。" },
  { title: "鏡面に紙や布を当てて養生する", body: "新聞紙や段ボールで鏡面を覆い、ひもやテープで固定します。割れた場合に破片が飛び散るのを抑えられます。" },
  { title: "家庭ごみか粗大ごみかを決める", body: "境目の長さより小さければ、包んで表示をしたうえで決められた収集日に出します。超える場合は、粗大ごみの受付に申し込みます。" },
  { title: "立てかけたまま放置しない", body: "収集場所では、人や車が当たらず、風で倒れにくい置き方にします。仙台市は、強風の際に飛散を防ぐ対策をするよう呼びかけています。" },
];

const cautions = [
  { title: "割れた鏡は素手で集めない", body: "厚手の手袋を着け、大きな破片は紙で二重に包みます。細かい破片は、粘着テープや湿らせた紙で取ると残りにくくなります。袋には、お住まいの自治体が定める表示をします。" },
  { title: "洗面台や壁に固定された鏡は先に持ち主を確認する", body: "賃貸住宅の洗面台や壁の鏡は、部屋の設備であることがあります。外す前に管理会社や貸主へ連絡してください。" },
];

const sections: GuideSection[] = [
  {
    id: "chiisai",
    title: "手鏡・置き鏡など小さい鏡の出し方（6市）",
    body: (
      <>
        <P>鏡の区分と包み方、粗大ごみに切り替わる大きさを、{CHECKED}に6市の分別案内で確認しました。</P>
        <DataTable head={["自治体", "区分", "包み方・表示", "粗大ごみになる条件"]} rows={smallRows} minWidth={720} />
        <TableNote>横浜市は手鏡・置き鏡も燃えないごみです。ステンレス製のミラーは小さな金属類（30cm以上は粗大ごみ）とされています。</TableNote>
        <P>
          袋に書く言葉は、名古屋市・大阪市・神戸市が「キケン」、仙台市が「危険」、横浜市は品名です。収集する人がけがをしないための表示なので、袋の外から読める位置に書きます。
        </P>
      </>
    ),
  },
  {
    id: "sugatami",
    title: "姿見の粗大ごみ手数料（10市区）",
    body: (
      <>
        <P>姿見（全身鏡）の手数料です。右の列は、幅30cm・厚さ3cm・高さ150cmの姿見を当サイトが基準に当てはめた金額です。</P>
        <DataTable head={["自治体", "品目名", "手数料", "高さ150cmの姿見"]} rows={feeRows} minWidth={700} />
        <TableNote>右の列は当サイトの試算です。仙台市は150＋30＋3＝183cmで計算しました。福岡市の「鏡台・姿見」は、いすが別料金です。</TableNote>
        <P>
          川崎市は、姿見・つい立・額縁・すのこなどの板状の物について、合わせて5枚までを一束にし、1個として出せると案内しています。散乱しないよう、ひもやテープで束ねることが条件です。
        </P>
      </>
    ),
  },
  { id: "junbi", title: "鏡を安全に出すための手順", body: <Steps items={steps} /> },
  {
    id: "chuui",
    title: "割れた鏡と備え付けの鏡の注意点",
    body: (
      <>
        <Cards items={cautions} tone="warn" />
        <P>
          退去に伴う設備の扱いは<A href="/genjou-kaifuku-katazuke-senbiki/">賃貸の原状回復と片付けの線引き</A>、長さの測り方は<A href="/sodaigomi-size-kijun/">粗大ごみになる大きさの基準</A>をご覧ください。
        </P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "鏡は何ごみですか？", a: "小さい鏡は、名古屋市と広島市が不燃ごみ、横浜市と神戸市が燃えないごみ、大阪市が普通ごみ、仙台市が家庭ごみです。大阪市と仙台市は約30cm、横浜市は50cmを境に粗大ごみになります（2026年12月16日確認）。" },
  { q: "姿見を粗大ごみに出すといくらですか？", a: "高さ150cm・幅30cm・厚さ3cmの姿見を当サイトが試算すると、福岡市と西宮市が300円、新宿区・三鷹市・豊中市が400円、川崎市が600円、仙台市が800円です。" },
  { q: "割れた鏡はどう捨てますか？", a: "厚手の紙で包み、自治体が定める表示をして出します。名古屋市・大阪市・神戸市は「キケン」、仙台市は「危険」と表示するよう案内しています。" },
  { q: "鏡をそのまま袋に入れて出してもよいですか？", a: "多くの自治体が、紙に包んでから出すよう案内しています。広島市は、透明または半透明の丈夫なポリ袋に入れて出すよう案内しています。" },
];

const sources: Source[] = [
  SRC.nagoyaSearch, SRC.osakaHinmoku, SRC.osakaFee, SRC.sendaiKa, SRC.sendaiSa, SRC.sendaiRule,
  yokohama("%8B%BE", "鏡"),
  SRC.kobeKa, SRC.kobeSa, SRC.hiroshimaKa, SRC.shinjukuFee, SRC.mitakaA, SRC.kawasaki, SRC.fukuokaFee, SRC.toyonaka, SRC.nishinomiya,
];

const related: Related[] = [
  { href: "/sodaigomi-size-kijun/", label: "粗大ごみになる大きさの基準", desc: "自治体ごとの違いと解体前の確認" },
  { href: "/genjou-kaifuku-katazuke-senbiki/", label: "賃貸の原状回復と片付けの線引き", desc: "設備と私物の分け方" },
  { href: "/oogata-kagu-shobun/", label: "大型家具の処分", desc: "運べない家具の搬出と選択肢" },
  { href: "/ofuro-senmenjo-katazuke/", label: "浴室・洗面所まわりの片付け", desc: "洗面台まわりの物の減らし方" },
  { href: "/locker-shobun/", label: "ロッカーの処分方法", desc: "9市区の区分と縦長・小型の試算" },
  { href: "/dresser-shobun/", label: "ドレッサー（鏡台）の処分方法", desc: "7市区の手数料と椅子の扱い" },
  { href: "/partition-shobun/", label: "パーテーションの処分方法", desc: "6市区の区分と連結パネルの数え方" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="鏡・姿見の処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          鏡は大きさで出し方が変わります。手鏡や置き鏡は紙で包んで「キケン」などと表示し、不燃ごみや普通ごみで出します。姿見は多くの自治体で粗大ごみです。当サイトが{CHECKED}に確認した基準では、高さ150cmの姿見の手数料は、金額が分かる7市区で300円〜800円でした。
        </P>
      }
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の手数料と区分は、2026年12月16日に各自治体の公式ページで確認した内容です。鏡を粗大ごみに出す場合の金額は、申し込みの際に各自治体でご確認ください。"
    />
  );
}
