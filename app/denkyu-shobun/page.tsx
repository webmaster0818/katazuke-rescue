import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1223 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/denkyu-shobun/";
const TITLE = "電球の捨て方｜白熱電球・LED電球・電球形蛍光灯の見分け方と5市の分別";
const DESC =
  "電球の捨て方を、大阪市・横浜市・神戸市・鳥取市・秋田市の公式ページ（2026年12月23日確認）で比較しました。白熱電球とLED電球は普通ごみや燃えないごみなど市によって異なり、電球形の蛍光灯は水銀を含むため別の回収になる市があります。包み方も解説します。";
const PUBLISHED = "2026-12-23";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const kubunRows = [
  ["大阪市", "普通ごみ", "普通ごみ", "厚紙などに包み、袋に「キケン」と表示"],
  ["横浜市", "燃えないごみ", "燃やすごみ（ガラス製は燃えないごみ）", "電球は新聞紙等に包み、品名を表示"],
  ["神戸市", "燃えないごみ", "燃えないごみ", "紙にくるみ、指定袋に「キケン」と貼る"],
  ["鳥取市", "小型破砕ごみ", "小型破砕ごみ", "確認したページに包み方の記載なし"],
  ["秋田市", "家庭ごみ", "家庭ごみ", "電球は危なくないように包む"],
];

const keikouRows = [
  ["神戸市", "蛍光管の拠点回収。できるだけ回収協力店へ持ち込む", "持ち込めない場合や割れている場合は燃えないごみ"],
  ["鳥取市", "乾電池等（乾電池・蛍光管等の収集）", "割れた物は透明または半透明の袋に入れて小型破砕ごみ"],
  ["秋田市", "水銀含有ごみ", "電球の行に「電球型蛍光管は水銀含有ごみ」と記載"],
];

const hokaRows = [
  ["グロー球（点灯管）", "普通ごみ。厚紙などに包み「キケン」と表示", "燃えないごみ。金属製は小さな金属類", "燃えないごみ", "小型破砕ごみ"],
  ["照明器具", "30cmを超える物は粗大ごみ", "粗大ごみ。金属製30cm未満・木製やプラスチック製50cm未満などは別の区分", "電球と蛍光管を外して出す", "大型ごみ。50cm未満は小型破砕ごみ。電球は外す"],
];

const kinds = [
  { title: "白熱電球", body: "ガラスの中に細い線（フィラメント）が見える電球です。すりガラスの製品は中が見えないため、口金の近くや箱の表示で種類を確かめます。" },
  { title: "LED電球", body: "口金に近い部分が、樹脂や金属の胴になっている製品が多くあります。本体の印字に「LED」とあれば判断できます。横浜市のように、ガラス製かどうかで区分が変わる市もあります。" },
  { title: "電球形の蛍光灯", body: "環境省によると、蛍光灯の品番は「F」か「EF」で始まる物が多くあります。海外の製品などでは表記が異なる場合もあります。" },
];

const steps = [
  { title: "照明の電源を切り、冷めるまで待つ", body: "消した直後の電球は熱を持っています。壁のスイッチを切り、手で触れられる温度になってから外します。" },
  { title: "品番と印字を読む", body: "ガラスや胴の部分にある文字を確かめます。白熱電球・LED電球・電球形の蛍光灯のどれに当たるかで、出す日が変わることがあります。" },
  { title: "1個ずつ包む", body: "交換した新しい電球の箱があれば、古い電球を入れられます。ない場合は、厚紙や新聞紙で包みます。" },
  { title: "自治体の指定どおりに表示する", body: "大阪市と神戸市は「キケン」、横浜市は品名の表示を案内しています。袋の外から読める位置に書きます。" },
];

const points = [
  "白熱電球は、大阪市が普通ごみ、横浜市と神戸市が燃えないごみ、鳥取市が小型破砕ごみ、秋田市が家庭ごみ",
  "LED電球は、横浜市では燃やすごみとなり、白熱電球と区分が分かれる",
  "電球形の蛍光灯は、神戸市・鳥取市・秋田市で電球と別の区分になる",
  "大阪市と神戸市は「キケン」、横浜市は品名を表示して出す",
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "白熱電球とLED電球の区分（5市）",
    body: (
      <>
        <P>同じ電球でも、燃える区分に入る市と、燃えない区分に入る市があります。横浜市は、白熱電球とLED電球で区分を分けています。</P>
        <DataTable head={["自治体", "白熱電球", "LED電球", "出し方"]} rows={kubunRows} minWidth={760} />
        <TableNote>大阪市は「電球」「LED」、横浜市と秋田市は「電球」の記載を白熱電球の列に当てはめました。秋田市のLED電球は「LED照明（電球型、直管型、丸型など）」の行で、50cmを超える物は粗大ごみです。鳥取市の行は「ごみの出し方（50音順）」（鳥取市）を加工して作成しました。</TableNote>
        <P>大阪市は、電球・グロー球・LEDには水銀が含まれていないため、分別回収の対象にしていないと説明しています。</P>
      </>
    ),
  },
  {
    id: "keikou",
    title: "電球形の蛍光灯は別の回収になることがある",
    body: (
      <>
        <P>電球と同じ形でも、中身が蛍光灯の製品があります。次の3市は、白熱電球やLED電球とは別の出し方を案内しています。</P>
        <DataTable head={["自治体", "電球形の蛍光灯の区分", "補足"]} rows={keikouRows} minWidth={680} />
        <P>割れたときの扱いや、直管形・環形の蛍光灯の出し方、製造が禁止される時期は、<A href="/suigin-keikoutou-shobun/">蛍光灯・水銀体温計の処分</A>で詳しく説明しています。</P>
      </>
    ),
  },
  {
    id: "miwake",
    title: "3種類の電球の見分け方",
    body: (
      <>
        <P>箱が残っていない電球は、見た目と印字で見分けます。環境省は、蛍光ランプかどうか分からない場合、本体の写真を撮り、販売店やメーカーに相談するよう案内しています。</P>
        <Cards items={kinds} />
        <P>種類が分からないまま捨てることを避け、水銀を含む物が混ざっていないかを先に確かめてください。</P>
      </>
    ),
  },
  {
    id: "hoka",
    title: "グロー球と照明器具の扱い",
    body: (
      <>
        <P>電球の交換と同時に出やすい物も確認しました。照明器具を手放すときは、電球を外してから出します。</P>
        <DataTable head={["品目", "大阪市", "横浜市", "神戸市", "鳥取市"]} rows={hokaRows} minWidth={860} />
        <TableNote>神戸市の照明器具は、電気スタンドなどの行にある電球・蛍光管の外し方の記載をもとにしています。</TableNote>
        <P>天井の照明を本体ごと処分する場合は、<A href="/ceiling-light-shobun/">シーリングライトの処分方法</A>をご覧ください。</P>
      </>
    ),
  },
  { id: "junbi", title: "電球を外してから出すまでの手順", body: <Steps items={steps} /> },
];

const faqs: Faq[] = [
  { q: "電球は燃えるごみですか、燃えないごみですか？", a: "自治体によって異なります。大阪市は普通ごみ、横浜市と神戸市は燃えないごみ、鳥取市は小型破砕ごみ、秋田市は家庭ごみです。" },
  { q: "LED電球は白熱電球と同じ日に出せますか？", a: "大阪市・神戸市・鳥取市・秋田市では同じ区分です。横浜市ではLED電球が燃やすごみ、電球が燃えないごみで、ガラス製のLED電球は燃えないごみになります。" },
  { q: "割れた電球はどう捨てますか？", a: "横浜市は、ガラス片を新聞紙等に包み、品名を表示して燃えないごみに出すよう案内しています。秋田市のガラス片は、危なくないように包んで家庭ごみに出します。" },
  { q: "電球を小型家電の回収ボックスに入れてもよいですか？", a: "大阪市は、電球を使用済小型家電の回収ボックスの対象外としています。ほかの自治体では、回収品目の一覧を確認してください。" },
];

const sources: Source[] = [
  SRC.osakaHinmoku, SRC.osakaKyoten, SRC.osakaKogata,
  yokohama("%93d%8B%85", "電球"),
  yokohama("%83O%83%8D%81%5B", "グロー"),
  SRC.kobeTa,
  { label: "ごみの出し方（50音順）た行", org: "鳥取市公式ウェブサイト", url: "https://www.city.tottori.lg.jp/page/4077.html" },
  { label: "ごみの出し方（50音順）さ行", org: "鳥取市公式ウェブサイト", url: "https://www.city.tottori.lg.jp/page/4078.html" },
  { label: "秋田市 ごみの分け方・出し方 た行", org: "秋田市", url: "https://www.city.akita.lg.jp/kurashi/recycle/1006071/1010211/1006253.html" },
  { label: "秋田市 ごみの分け方・出し方 あ行", org: "秋田市", url: "https://www.city.akita.lg.jp/kurashi/recycle/1006071/1010211/1006246.html" },
  { label: "秋田市 ごみの分け方・出し方 か行", org: "秋田市", url: "https://www.city.akita.lg.jp/kurashi/recycle/1006071/1010211/1006248.html" },
  { label: "一般照明用の蛍光ランプの規制について", org: "環境省", url: "https://www.env.go.jp/chemi/tmms/lamp.html" },
];

const related: Related[] = [
  { href: "/suigin-keikoutou-shobun/", label: "蛍光灯・水銀体温計の処分", desc: "割らずに出す方法と割れたときの対処" },
  { href: "/ceiling-light-shobun/", label: "シーリングライトの処分方法", desc: "照明器具の手数料と蛍光管の外し方" },
  { href: "/kogata-kaden-recycle/", label: "小型家電リサイクル", desc: "回収ボックスと対象品目" },
  { href: "/bunbetsu-muzukashii-gomi/", label: "分別が難しいごみの出し方", desc: "区分に迷う物の考え方" },
  { href: "/houchou-shobun/", label: "包丁の捨て方", desc: "6市区の区分と刃の包み方" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="電球の捨て方"
      published={PUBLISHED}
      checked={CHECKED}
      lead={<P>白熱電球とLED電球は、厚紙や新聞紙で包み、自治体の区分に従って出します。区分は、大阪市が普通ごみ、神戸市が燃えないごみ、秋田市が家庭ごみなど、市によって異なります。形が似ている電球形の蛍光灯は水銀を使った製品で、別の回収になる市があるため、先に種類を見分けてください。</P>}
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="区分と出し方は、5市の公式ページを2026年12月23日に確認して掲載しました。電球の見た目の説明は一般的な特徴で、製品によって異なります。"
    />
  );
}
