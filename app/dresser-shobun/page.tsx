import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1222 as CHECKED, SRC } from "@/data/shobunSources";

const PATH = "/dresser-shobun/";
const TITLE = "ドレッサー（鏡台）の処分方法｜7市区の手数料200円〜1,300円と高さの区分・椅子の扱い";
const DESC =
  "ドレッサー・鏡台の捨て方を、7市区の公式ページ（2026年12月22日確認）で比較しました。新宿区は高さ40cm・70cm、三鷹市は高さ90cmで手数料が変わり、新宿区・三鷹市・仙台市は椅子を別に申し込みます。川崎市の「鏡台といす」1組の扱い、鏡の割れ対策、引き出しの中身の確認も解説します。";
const PUBLISHED = "2026-12-22";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "高さ40cm未満400円・40cm以上70cm未満900円・70cm以上1,300円", "ドレッサーを含む。椅子は別途受付"],
  ["東京都三鷹市", "高さ90cm以下200円・90cm超600円", "鏡台・ドレッサー・三面鏡。椅子は別受付"],
  ["大阪市", "1台1,000円", "粗大ごみ収集受付センターに申し込む"],
  ["仙台市", "800円", "鏡台（ドレッサー）。付属の椅子は別途料金"],
  ["川崎市", "鏡台といすは1組で1個", "手数料は最長辺で決まる"],
  ["神戸市", "大型ごみ", "大型ごみの手順で申し込む"],
  ["広島市", "大型ごみ", "大型ごみ受付センターに予約"],
];

const steps = [
  {
    title: "引き出しの中身を出す",
    body: "化粧品やアクセサリー、ヘアピンなどが残っていないか、引き出しをすべて抜いて確かめます。化粧品は中身と容器で区分が分かれるため、本体とは別に処分します。",
  },
  {
    title: "高さと幅を測る",
    body: "新宿区と三鷹市は高さで手数料が変わります。鏡の上端までを含めた高さを測り、申し込みの際に伝えます。",
  },
  {
    title: "鏡の面を保護する",
    body: "運ぶ途中で鏡が割れないよう、鏡の面に段ボールを当て、テープで固定します。三面鏡は扉を閉じてからひもやテープで留めます。",
  },
  {
    title: "椅子を一緒に出すか決める",
    body: "新宿区・三鷹市・仙台市は、椅子を本体とは別に受け付けます。川崎市は鏡台といすを1組で1個として扱います。椅子も出す場合は、申し込みの際に合わせて伝えます。",
  },
];

const types = [
  {
    title: "一面鏡の鏡台・ドレッサー",
    body: "天板の上に鏡が立つ一般的な形です。高さが70cm以上になる製品も多く、新宿区では1,300円の区分になります。",
  },
  {
    title: "三面鏡",
    body: "三鷹市は、三面鏡を鏡台・ドレッサーと同じ品目で受け付け、高さ90cmを境に200円・600円としています。",
  },
  {
    title: "卓上の姫鏡台",
    body: "新宿区は、高さ40cm未満の鏡台（姫鏡台・ドレッサーを含む）を400円としています。鏡だけの小さな物は、鏡の処分方法のページの区分も確認してください。",
  },
];

const points = [
  "手数料は200円〜1,300円。新宿区は高さ40cm・70cm、三鷹市は高さ90cmが境目",
  "大阪市は1台1,000円、仙台市は800円",
  "新宿区・三鷹市・仙台市は椅子を別に申し込み、川崎市は鏡台といすを1組で1個として扱う",
  "神戸市・広島市は大型ごみとして申し込む",
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "ドレッサー・鏡台の区分と手数料（7市区）",
    body: (
      <>
        <P>公式ページの品目名は「鏡台」が多く、新宿区・三鷹市・仙台市はドレッサーも同じ品目として扱うことを明記しています。いずれの市区も粗大ごみ（大型ごみ）です。</P>
        <DataTable head={["自治体", "手数料", "条件"]} rows={feeRows} minWidth={820} />
        <TableNote>川崎市の手数料は、最長辺が50cm以上180cm未満の物が600円、180cm以上の物が1,200円です（幅10cm未満の長い物などを除く）。神戸市と広島市の金額は、申し込みの際に確認してください。</TableNote>
      </>
    ),
  },
  {
    id: "takasa",
    title: "高さで手数料が変わる市区",
    body: (
      <>
        <P>新宿区は鏡台を高さで3つに分け、40cm未満が400円、40cm以上70cm未満が900円、70cm以上が1,300円です。三鷹市は鏡台・ドレッサー・三面鏡を高さ90cm以下200円、90cm超600円としています。</P>
        <P>同じ製品でも、新宿区と三鷹市では区分の境目が違います。たとえば高さ80cmのドレッサーは、新宿区では1,300円、三鷹市では200円の区分に当たります（当サイトの試算）。鏡を外せる製品でも、申し込みは鏡を含めた状態の高さで伝えるのが確実です。</P>
      </>
    ),
  },
  {
    id: "isu",
    title: "椅子の扱い",
    body: (
      <>
        <P>ドレッサーに付属するスツールや椅子は、新宿区・三鷹市・仙台市では本体とは別の申し込みになり、椅子の手数料が別にかかります。椅子の区分は<A href="/isu-shobun/">椅子の処分方法</A>で確認できます。</P>
        <P>川崎市は、「鏡台といす」を組（セット）となる品目に挙げており、1組を1個として出せます。椅子だけを残す場合や、椅子を先に処分した場合は、本体だけで申し込みます。</P>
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
    id: "shurui",
    title: "形による違い",
    body: (
      <>
        <Cards items={types} />
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "ドレッサーは何ごみですか？", a: "今回確認した7市区はいずれも粗大ごみ（大型ごみ）として扱っています。新宿区・三鷹市・仙台市は、鏡台と同じ品目としてドレッサーを受け付けています。" },
  { q: "粗大ごみに出すといくらですか？", a: "三鷹市は高さ90cm以下200円・90cm超600円、新宿区は高さにより400円・900円・1,300円です。大阪市は1台1,000円、仙台市は800円です。" },
  { q: "椅子も一緒に出せますか？", a: "新宿区・三鷹市・仙台市は椅子を別に受け付け、別に手数料がかかります。川崎市は鏡台といすを1組で1個として扱います。" },
  { q: "鏡が割れている場合はどうしますか？", a: "割れた鏡は、けがを防ぐために厚紙や段ボールで包み、テープで固定してから出します。割れた鏡の扱いは、鏡の処分方法のページでも解説しています。" },
];

const sources: Source[] = [
  SRC.shinjukuFee,
  SRC.mitakaA,
  SRC.osakaHinmoku,
  SRC.osakaFee,
  SRC.sendaiKa,
  SRC.kawasaki,
  SRC.kobeKa,
  SRC.hiroshimaKa,
];

const related: Related[] = [
  { href: "/kagami-shobun/", label: "鏡・姿見の処分方法", desc: "小さい鏡の包み方と姿見の手数料" },
  { href: "/isu-shobun/", label: "椅子の処分方法", desc: "椅子・座椅子の手数料" },
  { href: "/oogata-kagu-shobun/", label: "大型家具の処分", desc: "運べない家具の搬出と選択肢" },
  { href: "/sodaigomi-size-kijun/", label: "粗大ごみになる大きさの基準", desc: "自治体ごとの違いと解体前の確認" },
  { href: "/sodaigomi-tesuryou-hikaku/", label: "粗大ごみの手数料の比較", desc: "主な自治体の例と申し込み方法" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="ドレッサーの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={<P>ドレッサー（鏡台）は粗大ごみです。当サイトが{CHECKED}に確認した7市区のうち、手数料が分かる4市区は200円〜1,300円で、新宿区と三鷹市は高さで金額が変わります。新宿区・三鷹市・仙台市は付属の椅子を別に申し込み、川崎市は鏡台といすを1組で1個として扱います。</P>}
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の区分と手数料は、2026年12月22日に各自治体の公式ページで確認した内容です。出す前に、お住まいの自治体の最新の案内をご確認ください。"
    />
  );
}
