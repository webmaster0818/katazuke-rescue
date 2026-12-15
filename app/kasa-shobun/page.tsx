import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1215 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/kasa-shobun/";
const TITLE = "傘の処分方法｜9市区で違う分別区分と袋からはみ出すときの出し方・ビニール傘の分け方";
const DESC =
  "傘の処分方法を、大阪市・名古屋市・川崎市・横浜市・世田谷区など9市区の公式ページ（2026年12月15日確認）で整理しました。普通ごみ・不燃ごみ・小物金属と区分が分かれます。指定袋からはみ出す場合の出し方と傘立ての手数料も掲載しています。";
const PUBLISHED = "2026-12-15";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const rows = [
  ["大阪市", "普通ごみ", "品目別の一覧に出し方の注記なし"],
  ["名古屋市", "不燃ごみ", "45リットルの指定袋に入らない場合も不燃ごみ。袋の口をひもなどで縛る"],
  ["川崎市", "小物金属", "大きさに関わらず小物金属"],
  ["横浜市", "骨がプラスチック製 燃やすごみ／骨が金属製 小さな金属類", "金属製は骨組みと布部分に分け、布・ビニールは燃やすごみへ。持ち手は付けたまま出せる"],
  ["神戸市", "燃えないごみ", "45リットルの指定袋に斜めに差し込み、できる限り奥まで入れて口を結ぶ"],
  ["仙台市", "家庭ごみ", "指定袋に入れる。袋からはみ出してもよい"],
  ["広島市", "不燃ごみ", "ひもで縛ってまとめるか、透明または半透明の丈夫なポリ袋に入れる"],
  ["東京都世田谷区", "不燃ごみ", "ビニール製の傘も含む"],
  ["札幌市", "指定ごみ袋で出せる（材質で区分を判断）", "40リットルの指定袋から一部が出ていても、大部分が入り口をしっかり縛れればよい"],
];

const standRows = [
  ["東京都新宿区", "400円", "—"],
  ["東京都三鷹市", "200円", "—"],
  ["大阪市", "200円", "—"],
  ["仙台市", "400円", "おおむね30cm以下のものは家庭ごみ"],
  ["名古屋市", "粗大ごみ", "45リットルの指定袋に入る場合は、木製は可燃ごみ、プラスチック製はプラスチック資源、金属製は不燃ごみ"],
  ["横浜市", "粗大ごみ", "50cm未満は材質別（木製は燃やすごみ、陶器製は燃えないごみ、プラスチックのみはプラスチック資源）。金属製は30cm未満が小さな金属類"],
];

const points = [
  "確認した9市区では、傘は家庭ごみ・不燃ごみ・小物金属などの区分で出せる（札幌市は指定袋に大部分が入る場合）",
  "名古屋市と川崎市は、長さや袋に入るかどうかに関わらず粗大ごみの扱いにしていない",
  "横浜市は、金属製の骨の傘を骨組みと布部分に分けて出すよう案内している",
  "傘立ては粗大ごみになる自治体が多く、手数料は三鷹市・大阪市200円、新宿区・仙台市400円",
];

const steps = [
  { title: "骨の材質を確かめる", body: "横浜市は、骨がプラスチック製の傘を燃やすごみ、金属製の傘を小さな金属類としています。札幌市は、金属製のものを燃やせないごみ、木製・竹製のものを燃やせるごみとする材質別の目安を示しています。" },
  { title: "布・ビニールを分けるか確認する", body: "横浜市は、金属製の骨の傘について、布とビニールを骨組みから外して燃やすごみへ出すよう案内しています。分けるよう求めていない自治体では、傘のまま出します。" },
  { title: "閉じた状態でまとめる", body: "傘が開かないように留め、複数本ある場合はそろえます。広島市は、ひもで縛ってまとめて出す方法も認めています。" },
  { title: "袋に入れて口を縛る", body: "神戸市は指定袋に斜めに差し込んで奥まで入れ、口を結ぶよう案内しています。仙台市と札幌市は、指定袋から一部がはみ出していても出せます。" },
];

const cautions = [
  { title: "ビーチパラソルは傘と区分が異なる", body: "名古屋市は、傘を不燃ごみとする一方、ビーチパラソルは粗大ごみとしています。川崎市は、ビーチ用・ゴルフ用のパラソルを粗大ごみの棒状の品目に挙げています。" },
  { title: "骨の先でけがをしないよう扱う", body: "骨が折れた傘は先端が飛び出していることがあります。布を外す作業では手袋を使い、袋を突き破らないように先端の向きをそろえてください。" },
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "傘の区分と出し方（9市区）",
    body: (
      <>
        <P>各自治体の公式ページで{CHECKED}に確認した、傘の区分と出し方です。スマートフォンでは表を横にスクロールしてご覧ください。</P>
        <DataTable head={["自治体", "区分", "出し方・備考"]} rows={rows} minWidth={680} />
        <TableNote>出典は各自治体の公式ページ（本記事末尾の一覧）。札幌市は、分別辞典の説明に「傘など棒状の品物」の例として示されている内容です。</TableNote>
      </>
    ),
  },
  {
    id: "vinyl",
    title: "ビニール傘と和傘の分け方",
    body: (
      <P>
        世田谷区は、ビニール製を含む傘を不燃ごみとしています。横浜市では、ビニール傘も骨の材質で判断し、金属製であればビニールの部分を燃やすごみ、骨組みを小さな金属類に分けます。横浜市は和傘を別の品目とし、燃やすごみに区分しています。傘袋はプラスチック資源です。
      </P>
    ),
  },
  {
    id: "kasatate",
    title: "傘立ての区分と手数料",
    body: (
      <>
        <P>傘と一緒に手放すことの多い傘立ては、粗大ごみの対象になる自治体があります。</P>
        <DataTable head={["自治体", "粗大ごみの手数料", "小さいものの扱い"]} rows={standRows} minWidth={620} />
        <TableNote>出典は各自治体の公式ページ（{CHECKED}確認）。「—」は確認したページの傘立ての欄に記載がないものです。名古屋市と横浜市は、確認したページに傘立ての金額の記載がありません。</TableNote>
        <P>玄関全体の片付けは<A href="/genkan-getabako-seiri/">玄関・下駄箱の整理</A>で解説しています。</P>
      </>
    ),
  },
  { id: "junbi", title: "傘を捨てる手順", body: <Steps items={steps} /> },
  {
    id: "chuui",
    title: "パラソルとの区別と作業時の注意点",
    body: (
      <>
        <Cards items={cautions} tone="warn" />
        <P>ほかに区分を迷いやすい品目は、<A href="/bunbetsu-muzukashii-gomi/">分別が難しいごみの捨て方</A>をご覧ください。</P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "傘は何ごみですか？", a: "自治体によって異なります。当サイトが2026年12月15日に確認した範囲では、大阪市は普通ごみ、仙台市は家庭ごみ、名古屋市・広島市・世田谷区は不燃ごみ、神戸市は燃えないごみ、川崎市は小物金属です。横浜市は骨の材質で燃やすごみと小さな金属類に分かれます。" },
  { q: "傘が袋に入りきらない場合は粗大ごみですか？", a: "名古屋市は、45リットルの指定袋に入らない場合も不燃ごみに出すよう案内しています。仙台市と札幌市は、指定袋からはみ出していても出せます。札幌市は、大部分が袋に入り、口をしっかり縛れることを条件としています。" },
  { q: "傘の布と骨は分ける必要がありますか？", a: "横浜市は、骨が金属製の傘について、骨組みと布部分に分け、布・ビニールを燃やすごみへ出すよう案内しています。持ち手は付けたまま出せます。分けるかどうかは、お住まいの自治体の案内でご確認ください。" },
];

const sources: Source[] = [
  SRC.osakaHinmoku, SRC.nagoyaSearch, SRC.nagoyaChange, SRC.kawasakiMetal, SRC.kawasaki,
  yokohama("%8EP", "傘"),
  SRC.kobeKa, SRC.sendaiKa, SRC.hiroshimaKa, SRC.setagayaJiten, SRC.sapporoJiten, SRC.shinjukuFee, SRC.mitakaA,
];

const related: Related[] = [
  { href: "/genkan-getabako-seiri/", label: "玄関・下駄箱の整理", desc: "靴と玄関まわりの物の減らし方" },
  { href: "/hanger-sutekata/", label: "ハンガーの捨て方", desc: "材質で変わる区分と出し方" },
  { href: "/bunbetsu-muzukashii-gomi/", label: "分別が難しいごみの捨て方", desc: "スプレー缶・電池などの考え方" },
  { href: "/monohoshizao-shobun/", label: "物干し竿の処分方法", desc: "9市区の手数料と長さの制限" },
  { href: "/sodaigomi-size-kijun/", label: "粗大ごみになる大きさの基準", desc: "解体・切断して出す前の確認" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="傘の処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          傘は、家庭ごみや不燃ごみなどの区分で出せます。区分は自治体によって異なり、大阪市は普通ごみ、名古屋市は不燃ごみ、川崎市は小物金属です。当サイトが{CHECKED}に確認した、袋からはみ出す場合の出し方とあわせてご案内します。
        </P>
      }
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の区分と出し方は、2026年12月15日に各自治体の公式ページで確認した内容です。変更されることがあるため、出す前にお住まいの自治体の最新の案内をご確認ください。"
    />
  );
}
