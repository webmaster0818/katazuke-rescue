import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1222 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/denki-pot-shobun/";
const TITLE = "電気ポットの処分方法｜8市区の区分と手数料・電気ケトルと魔法瓶の違い";
const DESC =
  "電気ポットの捨て方を、8市区の公式ページ（2026年12月22日確認）で比較しました。神戸市は燃えないごみ、広島市は不燃ごみ、横浜市は50cm未満なら燃やすごみです。粗大ごみの場合は中央区200円、新宿区・豊中市400円です。電気ケトルや魔法瓶との違いも解説します。";
const PUBLISHED = "2026-12-22";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["神戸市", "燃えないごみ", "小型家電リサイクルボックスにも出せる"],
  ["広島市", "不燃ごみ", "小型家電の回収の対象"],
  ["横浜市", "燃やすごみ", "50cm以上は粗大ごみ。金属製は30cm未満が小さな金属類、30cm以上が粗大ごみ"],
  ["名古屋市", "小型家電", "回収ボックスに入らない大きさの物は不燃ごみ"],
  ["大阪市", "小型家電の宅配便回収（有料）", "出せない場合は普通ごみまたは粗大ごみ"],
  ["東京都新宿区", "粗大ごみ", "400円（品目「ポット」）。粗大ごみは一辺がおおむね30cmを超える物"],
  ["東京都中央区", "粗大ごみ", "200円（品目「ポット」）"],
  ["豊中市", "粗大ごみ", "400円（品目「電気ポット」）"],
];

const typeRows = [
  ["名古屋市", "小型家電", "不燃ごみ"],
  ["大阪市", "小型家電の宅配便回収など", "普通ごみ"],
  ["広島市", "不燃ごみ（小型家電の対象）", "不燃ごみ（品目は「ポット（湯沸・保温用）」）"],
  ["横浜市", "燃やすごみ（金属製は小さな金属類）", "ガラス製・陶器製は燃えないごみ、金属製は小さな金属類、プラスチック製は燃やすごみ"],
];

const boxRows = [
  ["神戸市", "縦15cm×横40cm×奥行35cm程度の投入口に入る物", "対象品目の例に電気ポットを掲載"],
  ["名古屋市", "縦15cm・横40cm・奥行25cm以下", "取り外せる電池は外して出す"],
  ["広島市", "縦15cm×横30cm×奥行40cm以下", "市内21か所のボックスで回収"],
];

const steps = [
  { title: "電源プラグを抜いて湯を冷ます", body: "保温していた湯は、プラグを抜いてもすぐには冷めません。やけどを避けるため、水温が下がってから中身を捨てます。" },
  { title: "残った水を出し切る", body: "底や注ぎ口の管に水が残ります。取扱説明書にある排水の向きに傾けて水を切り、ふたを開けた状態で乾かします。" },
  { title: "電源コードをまとめる", body: "磁石で着脱するコードは紛失しやすいため、本体と一緒に出せるよう束ねておきます。神戸市の回収ボックスは、付随するケーブルも受け付けています。" },
  { title: "本体の幅・奥行・高さを測る", body: "回収ボックスの投入口は一辺が15cmの自治体が多く、容量の大きいポットは入りません。3つの寸法のうち、2番目に短い辺まで確認すると判断できます。" },
];

const similar = [
  { title: "電気ケトル", body: "横浜市のごみ分別辞典で「ケトル」と検索すると、電気ポットの品目が表示されます。保温機能がなくても、電気で湯を沸かす製品として同じ区分で確認できます。" },
  { title: "コンロにかけるやかん", body: "電気を使わないため小型家電には当たりません。名古屋市は不燃ごみ、横浜市は小さな金属類（30cm以上は粗大ごみ）、大阪市は30cm以内でホーロー製以外の物を資源ごみとしています。" },
  { title: "調乳用のポット", body: "横浜市は部品ごとに分けています。機械部分は燃やすごみ、ガラス容器は燃えないごみ、金属製のボトルは小さな金属類です。" },
];

const points = [
  "神戸市・広島市・名古屋市・横浜市では、条件に合えば粗大ごみの申し込みをせずに出せる",
  "粗大ごみの手数料は中央区200円、新宿区・豊中市400円",
  "電気を使わない魔法瓶は、名古屋市・大阪市で電気ポットと区分が異なる",
  "回収ボックスは投入口の一辺が15cmのため、大容量のポットは入らないことがある",
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "電気ポットの区分と手数料（8市区）",
    body: (
      <>
        <P>通常の収集に出せるか、粗大ごみの申し込みが必要かは自治体によって分かれます。表では、通常の収集や小型家電の回収を案内する5市を先に、粗大ごみに定める3市区を後に掲載しています。</P>
        <DataTable head={["自治体", "区分", "手数料・条件"]} rows={feeRows} minWidth={760} />
        <TableNote>新宿区と中央区の品目名は「ポット」で、電気式かどうかの区別は記載されていません。</TableNote>
      </>
    ),
  },
  {
    id: "mahoubin",
    title: "電気ポットと魔法瓶の違い",
    body: (
      <>
        <P>見た目が似ていても、電源コードのない保温用のポットは小型家電の回収に出せません。4市の品目表で、両者の区分を比べました。</P>
        <DataTable head={["自治体", "電気ポット", "魔法瓶・電気を使わないポット"]} rows={typeRows} minWidth={700} />
      </>
    ),
  },
  { id: "niteiru", title: "ケトル・やかん・調乳用ポットの扱い", body: <Cards items={similar} /> },
  {
    id: "box",
    title: "回収ボックスに入る大きさ",
    body: (
      <>
        <P>無料の回収ボックスは、投入口の寸法で出せる製品が決まります。幅20cm・奥行25cm・高さ30cmのポットであれば、最も短い辺が15cmを超えるため、3市のいずれのボックスにも入りません。</P>
        <DataTable head={["自治体", "入れられる大きさ", "補足"]} rows={boxRows} minWidth={680} />
        <P>入らない場合は、神戸市は燃えないごみ、名古屋市と広島市は不燃ごみで出します。ボックスの設置場所の探し方は<A href="/kogata-kaden-recycle/">小型家電リサイクルの使い方</A>にまとめています。</P>
      </>
    ),
  },
  { id: "junbi", title: "出す前の準備", body: <Steps items={steps} /> },
];

const faqs: Faq[] = [
  { q: "電気ポットは何ごみですか？", a: "神戸市は燃えないごみ、広島市は不燃ごみ、名古屋市は小型家電、横浜市は50cm未満なら燃やすごみ（金属製は小さな金属類）です。新宿区・中央区・豊中市は粗大ごみの品目に定めています。" },
  { q: "粗大ごみに出すといくらですか？", a: "中央区が200円、新宿区と豊中市が400円です。新宿区の粗大ごみは、一辺の長さがおおむね30cmを超える物が対象です。" },
  { q: "電気ケトルも同じ出し方ですか？", a: "横浜市では、ごみ分別辞典で「ケトル」と検索すると電気ポットの品目が表示されます。ほかの7市区の品目表に「ケトル」の記載は見当たらないため、出す前に自治体へご確認ください。" },
  { q: "内側に水あかが残っていても出せますか？", a: "確認した8市区の品目表に、水あかに関する条件はありません。収集時に水が漏れないよう、中を空にして乾かしておきます。" },
];

const sources: Source[] = [
  SRC.kobeTa, SRC.kobeKogata, SRC.hiroshimaTa, SRC.hiroshimaHa, SRC.hiroshimaKogata,
  yokohama("%83%7C%83b%83g", "ポット"),
  yokohama("%83P%83g%83%8B", "ケトル"),
  SRC.nagoyaSearch, SRC.nagoyaKogata, SRC.osakaHinmoku, SRC.shinjukuFee, SRC.shinjukuRule, SRC.chuoFee, SRC.toyonaka,
];

const related: Related[] = [
  { href: "/coffee-maker-shobun/", label: "コーヒーメーカーの処分方法", desc: "6市区の区分と30cmの境目" },
  { href: "/suihanki-shobun/", label: "炊飯器の処分方法", desc: "大きさによる区分と内釜の分け方" },
  { href: "/water-server-shobun/", label: "ウォーターサーバーの処分方法", desc: "レンタル品の返却と購入品の出し方" },
  { href: "/furui-kaden-anzen-shobun/", label: "古い家電の安全確認と処分", desc: "長く使った家電の確認事項" },
  { href: "/kitchen-shokki-seiri/", label: "食器・調理器具の整理", desc: "台所用品を減らす基準" },
  { href: "/jousuiki-shobun/", label: "浄水器の処分方法", desc: "カートリッジと本体の区分" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="電気ポットの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={<P>電気ポットは、神戸市では燃えないごみ、広島市では不燃ごみ、名古屋市では小型家電として出せます。粗大ごみに定めている自治体の手数料は、{CHECKED}に確認した範囲で中央区200円、新宿区と豊中市400円です。電気を使わない魔法瓶は、区分が変わることがあります。</P>}
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の区分・手数料・回収ボックスの寸法は、2026年12月22日に各自治体の公式ページで確認した内容です。回収ボックスの設置場所や対象品目は変更されることがあります。"
    />
  );
}
