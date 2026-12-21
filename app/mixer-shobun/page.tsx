import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1222 as CHECKED, SRC } from "@/data/shobunSources";

const PATH = "/mixer-shobun/";
const TITLE = "ミキサーの処分方法｜6市区の区分と粗大ごみ手数料200円〜400円・ジューサーとハンドミキサーの扱い";
const DESC =
  "ミキサー・ジューサーの捨て方を、6市区の公式ページ（2026年12月22日確認）で比較しました。三鷹市200円・川崎市300円・新宿区と仙台市400円の粗大ごみ、広島市は30cm未満なら不燃ごみです。充電式のハンドミキサーの出し方、刃の扱い、小型家電の回収も解説します。";
const PUBLISHED = "2026-12-22";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "粗大ごみ", "400円（品目「ジューサー、ミキサー」）"],
  ["東京都三鷹市", "粗大ごみ", "200円（ミキサー・ジューサーとも）"],
  ["川崎市", "粗大ごみ", "300円（最長辺30cm以上50cm未満で全部または一部が金属のもの。品目例にジューサーミキサー）"],
  ["仙台市", "粗大ごみ", "400円。おおむね30cm以下は家庭ごみ。小型家電としても回収"],
  ["大阪市", "小型家電リサイクル回収（宅配便・有料）", "出せない場合は普通ごみか粗大ごみ。品目表の「ジューサーミキサー」は普通ごみ"],
  ["広島市", "不燃ごみ", "最長の辺または最大径が30cm以上は大型ごみ。小型家電の回収の対象"],
];

const handRows = [
  ["広島市", "ハンドミキサー", "不燃ごみ。充電式電池を取り外せない場合は、他の不燃ごみと袋を分け「危険」と書いて出す"],
  ["神戸市", "ジューサー", "燃えないごみ。市内のリサイクルボックス（小型家電BOX）にも出せる"],
  ["仙台市", "ジューサー・フードプロセッサー", "粗大ごみ400円。おおむね30cm以下は家庭ごみ"],
];

const steps = [
  {
    title: "容器と刃をよく洗って乾かす",
    body: "容器に残った食材や水分は、においや液漏れの原因になります。洗ったあとは十分に乾かしてから出します。",
  },
  {
    title: "刃を包む",
    body: "刃が外れる製品は、厚紙や新聞紙で包んでテープで留めます。収集作業の際にけがをしないよう、袋の外から刃の位置が分かるようにしておきます。",
  },
  {
    title: "電池の有無を確かめる",
    body: "コードレスの製品やハンドミキサーには充電式電池が入っていることがあります。広島市は、充電式電池を取り外せない場合は他の不燃ごみと袋を分け、袋に「危険」と書いて出すよう案内しています。",
  },
  {
    title: "大きさで区分を決める",
    body: "仙台市はおおむね30cm、広島市は最長の辺または最大径30cmを境に区分が変わります。川崎市の粗大ごみは、最長辺が30cm以上50cm未満で金属を含むものを300円としています。",
  },
];

const kinds = [
  {
    title: "据え置き型のミキサー",
    body: "ガラスや樹脂の容器を本体に載せる製品です。容器を載せた状態で高さを測ると30cmを超えることがあるため、外した状態で測れるかを受付で確認します。",
  },
  {
    title: "ジューサー",
    body: "品目表では、ミキサーと同じ行か別の行で扱われます。新宿区は「ジューサー、ミキサー」の1品目、三鷹市はそれぞれ200円の別の品目です。",
  },
  {
    title: "ハンドミキサー・ハンドブレンダー",
    body: "手で持って使う小型の製品は、粗大ごみではなく不燃ごみなどで出せる場合があります。広島市はハンドミキサーを不燃ごみとし、小型家電の回収の対象としています。",
  },
];

const points = [
  "粗大ごみの手数料は三鷹市200円・川崎市300円・新宿区と仙台市400円",
  "仙台市はおおむね30cm以下なら家庭ごみ、広島市は30cm未満なら不燃ごみ",
  "充電式電池を取り外せない製品は、広島市では袋を分けて「危険」と書く",
  "小型家電リサイクル法の施行令は「台所用電気機械器具」を対象品目に挙げている",
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "ミキサーの区分と手数料（6市区）",
    body: (
      <>
        <P>6市区の公式ページには「ミキサー」または「ジューサーミキサー」の品目があります。粗大ごみの手数料は200円〜400円で、大きさが30cm程度までであれば家庭ごみや不燃ごみに出せる市もあります。</P>
        <DataTable head={["自治体", "区分", "手数料・条件"]} rows={feeRows} minWidth={780} />
        <TableNote>川崎市は品目ではなく大きさと材質の区分で手数料を決めており、表の300円は同市の手数料表の区分1に当たる金額です。大きさや材質で手数料が異なるため、申し込みの際に確認するよう同市は案内しています。</TableNote>
      </>
    ),
  },
  {
    id: "hand",
    title: "ハンドミキサー・ジューサーの扱い",
    body: (
      <>
        <P>手で持つ小型の製品や、ジューサー・フードプロセッサーは、品目表で別の行になっている自治体があります。</P>
        <DataTable head={["自治体", "品目", "区分と出し方"]} rows={handRows} minWidth={720} />
      </>
    ),
  },
  {
    id: "kogata",
    title: "小型家電の回収に出す",
    body: (
      <>
        <P>小型家電リサイクル法の施行令は、対象品目に「ジャー炊飯器、電子レンジその他の台所用電気機械器具」を挙げています。ミキサーもこの台所用の電気機器に当たります。</P>
        <P>大阪市はミキサーを宅配便による自宅回収（有料）の対象とし、仙台市は粗大ごみの品目にしたうえで小型家電としても回収しています。広島市は、電気や電池で動く製品はできるだけリサイクルのための回収を利用するよう求めています。回収の仕組みは<A href="/kogata-kaden-recycle/">小型家電リサイクルの使い方</A>、電池の出し方は<A href="/lithium-battery-shobun/">リチウムイオン電池の処分方法</A>で解説しています。</P>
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
    title: "製品の形による違い",
    body: (
      <>
        <Cards items={kinds} />
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "ミキサーは何ごみですか？", a: "自治体によって異なります。新宿区・三鷹市・川崎市・仙台市は粗大ごみ（仙台市はおおむね30cm以下なら家庭ごみ）、広島市は不燃ごみ（30cm以上は大型ごみ）です。" },
  { q: "粗大ごみに出すといくらですか？", a: "三鷹市が200円、川崎市が300円（最長辺30cm以上50cm未満で金属を含むもの）、新宿区と仙台市が400円です。" },
  { q: "ガラスの容器は別に出しますか？", a: "容器だけの扱いは、今回確認した公式ページには品目として載っていません。本体と一緒に出せるかは、お住まいの自治体の分別表で確認してください。" },
  { q: "充電式のハンドミキサーはどう出しますか？", a: "電池を取り外せる場合は外して、電池の回収に出します。広島市は、取り外せない場合は他の不燃ごみと袋を分け、袋に「危険」と書いて出すよう案内しています。" },
];

const sources: Source[] = [
  SRC.shinjukuFee,
  SRC.mitakaA,
  SRC.mitakaSu,
  SRC.kawasaki,
  SRC.sendaiMa,
  SRC.sendaiSa,
  SRC.sendaiHa,
  SRC.osakaHinmoku,
  SRC.kobeSa,
  SRC.hiroshimaMa,
  SRC.hiroshimaHa,
  SRC.kogataLaw,
];

const related: Related[] = [
  { href: "/toaster-shobun/", label: "トースターの処分方法", desc: "台所の小型家電の区分" },
  { href: "/coffee-maker-shobun/", label: "コーヒーメーカーの処分方法", desc: "6市区の区分と30cmの境目" },
  { href: "/suihanki-shobun/", label: "炊飯器の処分方法", desc: "大きさによる区分と内釜の分け方" },
  { href: "/kogata-kaden-recycle/", label: "小型家電リサイクルの使い方", desc: "回収ボックスと認定事業者の回収" },
  { href: "/kitchen-shokki-seiri/", label: "食器・調理器具の整理", desc: "台所用品を減らす基準" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="ミキサーの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={<P>ミキサーを粗大ごみに出す場合の手数料は、当サイトが{CHECKED}に確認した市区で三鷹市200円・川崎市300円・新宿区と仙台市400円でした。仙台市はおおむね30cm以下なら家庭ごみ、広島市は30cm未満なら不燃ごみとして出せます。充電式の製品は電池の扱いに注意が必要です。</P>}
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の区分と手数料は、2026年12月22日に各自治体の公式ページで確認した内容です。法令の対象品目は、e-Gov法令検索で同日に確認しました。出す前に、お住まいの自治体の最新の案内をご確認ください。"
    />
  );
}
