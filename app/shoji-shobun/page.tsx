import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1222 as CHECKED, SRC } from "@/data/shobunSources";

const PATH = "/shoji-shobun/";
const TITLE = "障子の処分方法｜6市区の粗大ごみの区分と1枚200円・400円、ふすま・網戸との数え方";
const DESC =
  "障子の捨て方を、6市区の公式ページ（2026年12月22日確認）で比較しました。大阪市は1枚200円、仙台市は1枚400円、新宿区は「障子、ふすま」の品目で400円です。川崎市の大きさ別の手数料、神戸市・広島市の大型ごみ、ふすま・網戸をまとめて出せるかも解説します。";
const PUBLISHED = "2026-12-22";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "粗大ごみ", "400円（品目「障子、ふすま」。網戸・雨戸なども含む）"],
  ["大阪市", "粗大ごみ", "1枚200円（品目「建具（障子、襖、網戸）」）"],
  ["仙台市", "粗大ごみ", "1枚400円"],
  ["川崎市", "粗大ごみ", "手数料表の「最長辺が180cm以上のもの」（1,200円）の品目例に障子。大きさ・材質で異なる"],
  ["神戸市", "大型ごみ", "大型ごみの申し込みが必要"],
  ["広島市", "大型ごみ", "大型ごみ受付センターに排出日・排出場所を予約"],
];

const kazuRows = [
  ["大阪市", "障子・襖・網戸を「建具」の1品目とし、1枚ごとに200円"],
  ["仙台市", "障子は1枚400円、ふすまも1枚あたり400円"],
  ["川崎市", "ふすま・網戸・雨戸は合わせて5枚までを一束（1個）として出せる。障子はこの一覧に含まれていない"],
];

const steps = [
  {
    title: "枚数と寸法を数える",
    body: "障子は1枚ごとに手数料がかかる市があります。部屋ごとに枚数を数え、一番長い辺（多くは高さ）を測ります。川崎市は最長辺の長さで手数料の区分が変わります。",
  },
  {
    title: "ふすま・網戸と分けて数える",
    body: "一度に建具を入れ替える場合は、障子・ふすま・網戸を別に数えます。市によって同じ品目で受け付けたり、まとめて1個として扱ったりするため、申し込みの際に種類ごとの枚数を伝えます。",
  },
  {
    title: "割れたガラス・金具を確認する",
    body: "ガラスの入った障子や、取っ手などの金具が付いたものは、申し込みの際にその旨を伝えます。ガラスが割れている場合は、収集作業でけがをしないよう厚紙などで覆います。",
  },
  {
    title: "申し込んで出す",
    body: "粗大ごみ・大型ごみの受付に申し込み、処理券を見える位置に貼って指定日に出します。大阪市・仙台市のように1枚ごとに手数料がかかる市では、枚数分の処理券が必要です。",
  },
];

const cases = [
  {
    title: "障子紙だけを張り替える場合",
    body: "張り替えで出る古い障子紙は、枠とは別に出せます。紙の区分はお住まいの自治体の分別表で確認します。枠を残すなら粗大ごみの申し込みは不要です。",
  },
  {
    title: "賃貸住宅の障子",
    body: "賃貸住宅に備え付けの障子は、借りている人の持ち物ではない場合があります。破れや傷みがあっても自分で処分する前に、管理会社や貸主に扱いを確認します。",
  },
];

const points = [
  "大阪市は1枚200円、仙台市は1枚400円、新宿区は「障子、ふすま」で400円",
  "川崎市は大きさで手数料を決め、最長辺180cm以上の品目例に障子（1,200円）",
  "神戸市・広島市は大型ごみとして申し込む",
  "川崎市でまとめて1個になるのはふすま・網戸・雨戸で、障子は一覧にない",
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "障子の区分と手数料（6市区）",
    body: (
      <>
        <P>6市区とも、障子は粗大ごみ・大型ごみです。手数料は1枚ごとに決める市と、大きさで決める市に分かれます。</P>
        <DataTable head={["自治体", "区分", "手数料・条件"]} rows={feeRows} minWidth={780} />
        <TableNote>川崎市は「例示の品目でも大きさ・材質によって処理手数料は異なります」として、申し込みの際に確認するよう案内しています。神戸市・広島市の手数料は、申し込みの際に各市の受付で確認してください。</TableNote>
      </>
    ),
  },
  {
    id: "kazoekata",
    title: "ふすま・網戸と一緒に出すときの数え方",
    body: (
      <>
        <P>障子を処分するときは、ふすまや網戸も同時に入れ替えることがあります。公式ページの記載は次のとおりです。</P>
        <DataTable head={["自治体", "数え方"]} rows={kazuRows} minWidth={620} />
        <TableNote>畳を一緒に処分する場合は<A href="/tatami-shobun/">畳の処分方法</A>で手数料を確認できます。</TableNote>
      </>
    ),
  },
  {
    id: "junbi",
    title: "出す前の準備",
    body: (
      <>
        <Steps items={steps} />
      </>
    ),
  },
  {
    id: "case",
    title: "状況による違い",
    body: (
      <>
        <Cards items={cases} />
        <P>家全体の片付けの中で建具を処分する場合は、<A href="/jikka-katazuke/">実家の片付け</A>の進め方もあわせてご覧ください。</P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "障子は何ごみですか？", a: "今回確認した6市区では、いずれも粗大ごみ・大型ごみです。新宿区・大阪市・仙台市・川崎市は粗大ごみ、神戸市・広島市は大型ごみとしています。" },
  { q: "1枚いくらですか？", a: "大阪市は1枚200円、仙台市は1枚400円です。新宿区は「障子、ふすま」の品目で400円、川崎市は大きさで手数料が変わり、最長辺180cm以上の品目例に障子を挙げて1,200円としています。" },
  { q: "何枚かまとめて1個として出せますか？", a: "川崎市はふすま・網戸・雨戸を合わせて5枚まで一束として出せますが、障子はこの一覧に含まれていません。まとめて出せるかは、お住まいの自治体の受付で確認してください。" },
  { q: "障子紙は何ごみですか？", a: "障子紙だけの区分は、今回確認した公式ページの品目には載っていません。お住まいの自治体の分別表で紙類の区分を確認してください。" },
];

const sources: Source[] = [
  SRC.shinjukuFee,
  SRC.osakaHinmoku,
  SRC.osakaFee,
  SRC.sendaiSa,
  SRC.sendaiHa,
  SRC.kawasaki,
  SRC.kobeSa,
  SRC.hiroshimaSa,
];

const related: Related[] = [
  { href: "/tatami-shobun/", label: "畳の処分方法", desc: "6市区の手数料と軽量畳・半畳の扱い" },
  { href: "/sunoko-shobun/", label: "すのこの処分方法", desc: "7市区の区分と「5枚まで1個」の数え方" },
  { href: "/sodaigomi-tesuryou-hikaku/", label: "粗大ごみの手数料の自治体比較", desc: "ベッド・ソファ・たんすの例" },
  { href: "/sodaigomi-moushikomi-nagare/", label: "粗大ごみ収集の申し込みの流れ", desc: "一般的な手順と出すときの注意点" },
  { href: "/chintai-zanchibutsu/", label: "賃貸の残置物とは", desc: "借りる側・貸す側の考え方と相談先" },
  { href: "/partition-shobun/", label: "パーテーションの処分方法", desc: "6市区の区分と連結パネルの数え方" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="障子の処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={<P>障子は粗大ごみ・大型ごみとして申し込んで出します。当サイトが{CHECKED}に確認した6市区では、大阪市が1枚200円、仙台市が1枚400円、新宿区が「障子、ふすま」の品目で400円でした。川崎市は大きさで手数料が変わり、最長辺180cm以上の品目例に障子を挙げて1,200円としています。</P>}
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の区分と手数料は、2026年12月22日に各自治体の公式ページで確認した内容です。出す前に、お住まいの自治体の最新の案内をご確認ください。"
    />
  );
}
