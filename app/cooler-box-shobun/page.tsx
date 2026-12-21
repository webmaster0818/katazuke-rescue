import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1222 as CHECKED, SRC } from "@/data/shobunSources";

const PATH = "/cooler-box-shobun/";
const TITLE = "クーラーボックスの処分方法｜6市区の区分と粗大ごみ手数料200円〜400円・30cm以下は家庭ごみの市も";
const DESC =
  "クーラーボックスの捨て方を、6市区の公式ページ（2026年12月22日確認）で比較しました。新宿区・三鷹市・大阪市・仙台市は粗大ごみで200円〜400円、仙台市と広島市は30cmが区分の境目で、神戸市は指定袋に入れば燃えるごみです。発泡スチロール製・電源付きの製品の扱いも解説します。";
const PUBLISHED = "2026-12-22";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "粗大ごみ", "400円"],
  ["東京都三鷹市", "粗大ごみ", "200円（電源の付いていないもの）"],
  ["大阪市", "粗大ごみ", "1個200円"],
  ["仙台市", "粗大ごみ", "400円。おおむね30cm以下はプラ（プラスチック100％）または家庭ごみ"],
  ["神戸市", "燃えるごみ／大型ごみ", "指定袋に入る物は燃えるごみ。入らない物は大型ごみ"],
  ["広島市", "不燃ごみ", "最長辺または最大径30cm以上は大型ごみ。発泡スチロール製は品目「発泡スチロール」"],
];

const steps = [
  {
    title: "中を洗って乾かす",
    body: "飲み物や魚の汁が残っていると、においの原因になります。水で洗い、ふたを開けたまま乾かしてから出します。",
  },
  {
    title: "保冷剤を取り出す",
    body: "中に保冷剤が残っていないか確かめます。保冷剤は本体とは別のごみになるため、自治体の区分に従って分けます。",
  },
  {
    title: "材質と大きさを確かめる",
    body: "本体がプラスチックだけか、金属の取っ手やキャスターが付いているかを確認します。仙台市は、30cm以下の物でもプラスチック100％かどうかで出し方が変わります。",
  },
  {
    title: "区分に合った方法で出す",
    body: "粗大ごみの場合は申し込んで処理券を貼ります。家庭ごみに出せる大きさの物は、指定袋に入れて収集日に出します。",
  },
];

const types = [
  {
    title: "ハードタイプ（プラスチック製）",
    body: "釣りやキャンプで使う一般的な製品です。外側がプラスチック、内側に断熱材が入っています。大きさによって粗大ごみか家庭ごみかが分かれます。",
  },
  {
    title: "発泡スチロール製",
    body: "広島市は、発泡スチロール製のクーラーボックスを品目「発泡スチロール」の区分で扱うとしています。ハードタイプとは別の品目として調べます。",
  },
  {
    title: "電源の付いた製品",
    body: "三鷹市の200円は、電源の付いていないクーラーボックスの手数料です。車のシガーソケットなどにつなぐ電動の冷温庫は、別の品目として申し込みの際に確認します。",
  },
];

const points = [
  "新宿区400円・三鷹市200円・大阪市200円・仙台市400円と、4市区が粗大ごみの品目にしている",
  "仙台市はおおむね30cm以下、広島市は30cm未満なら家庭ごみの区分に出せる",
  "神戸市は、指定袋に入る物を燃えるごみ、入らない物を大型ごみとしている",
  "三鷹市の200円は電源の付いていない物。広島市は発泡スチロール製を別の品目で扱う",
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "クーラーボックスの区分と手数料（6市区）",
    body: (
      <>
        <P>クーラーボックスは、粗大ごみとして扱う市区と、大きさで家庭ごみと粗大ごみに分ける市があります。家庭ごみになる場合も、燃えるごみ・不燃ごみ・プラスチックのどれになるかは市によって違います。</P>
        <DataTable head={["自治体", "区分", "手数料・条件"]} rows={feeRows} minWidth={800} />
        <TableNote>仙台市は、おおむね30cm以下でプラスチック素材100％の物を「プラ」、プラスチック以外の素材が含まれる物を家庭ごみとしています。広島市の大型ごみは、大型ごみ受付センターに予約して出します。</TableNote>
      </>
    ),
  },
  {
    id: "size",
    title: "30cmで区分が変わる市",
    body: (
      <>
        <P>仙台市はおおむね30cmを超える物を400円の粗大ごみとし、広島市は最長の辺または最大径が30cm以上の物を大型ごみとしています。1人用の小型のクーラーボックスであれば、どちらの市でも家庭ごみの区分に収まる場合があります。</P>
        <P>広島市の基準は「最長の辺の長さまたは最大径」です。ふたを閉めた状態で縦・横・高さを測り、30cm前後で迷う場合は受付に寸法を伝えて確認してください。</P>
      </>
    ),
  },
  {
    id: "kobe",
    title: "神戸市は指定袋に入るかどうかで分かれる",
    body: (
      <>
        <P>神戸市の品目一覧では、クーラーボックスが「指定袋に入る」物は燃えるごみ、それ以外は大型ごみの2つの行に分かれています。重さの条件は示されていないため、袋の口を結べるかどうかが目安になります。</P>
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
    title: "種類別の注意点",
    body: (
      <>
        <Cards items={types} />
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "クーラーボックスは何ごみですか？", a: "自治体によって異なります。新宿区・三鷹市・大阪市・仙台市は粗大ごみの品目にしています。広島市は不燃ごみ（30cm以上は大型ごみ）、神戸市は指定袋に入れば燃えるごみです。" },
  { q: "粗大ごみに出すといくらですか？", a: "三鷹市と大阪市が200円、新宿区と仙台市が400円です。三鷹市の金額は、電源の付いていない物の手数料です。" },
  { q: "小さいクーラーボックスも粗大ごみですか？", a: "仙台市はおおむね30cm以下の物を家庭ごみまたはプラ、広島市は30cm未満の物を不燃ごみとしています。神戸市は指定袋に入れば燃えるごみです。" },
  { q: "発泡スチロールのクーラーボックスはどうしますか？", a: "広島市は、発泡スチロール製を品目「発泡スチロール」の区分で扱うとしています。他の自治体でも、発泡スチロールとして調べると区分が分かる場合があります。" },
];

const sources: Source[] = [
  SRC.shinjukuFee,
  SRC.mitakaA,
  SRC.osakaHinmoku,
  SRC.osakaFee,
  SRC.sendaiKa,
  SRC.kobeKa,
  SRC.hiroshimaKa,
];

const related: Related[] = [
  { href: "/sports-outdoor-seiri/", label: "スポーツ・アウトドア用品の整理", desc: "季節の道具の見直しと手放し方" },
  { href: "/tsurizao-shobun/", label: "釣竿の処分方法", desc: "14市区の区分と針・糸・リールの出し方" },
  { href: "/spray-cassette-bombe-shobun/", label: "スプレー缶・カセットボンベの処分", desc: "中身の出し切りと出し方" },
  { href: "/bunbetsu-muzukashii-gomi/", label: "分別が難しいごみ", desc: "区分に迷う品目の調べ方" },
  { href: "/sodaigomi-tesuryou-hikaku/", label: "粗大ごみの手数料の比較", desc: "主な自治体の例と申し込み方法" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="クーラーボックスの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={<P>クーラーボックスは、粗大ごみとする市区と、大きさで家庭ごみに出せる市に分かれます。当サイトが{CHECKED}に確認した6市区のうち、粗大ごみの手数料が分かる4市区は200円〜400円でした。仙台市と広島市は30cmが境目で、神戸市は指定袋に入る物を燃えるごみとしています。</P>}
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の区分と手数料は、2026年12月22日に各自治体の公式ページで確認した内容です。出す前に、お住まいの自治体の最新の案内をご確認ください。"
    />
  );
}
