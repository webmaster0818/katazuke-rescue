import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1222 as CHECKED, SRC } from "@/data/shobunSources";

const PATH = "/iron-dai-shobun/";
const TITLE = "アイロン台の処分方法｜5市区の区分と粗大ごみ手数料200円・400円、アイロン本体の出し方";
const DESC =
  "アイロン台の捨て方を、5市区の公式ページ（2026年12月22日確認）で比較しました。新宿区は粗大ごみ400円、三鷹市は200円、神戸市は指定袋に入り5kg以下なら燃えないごみ、広島市・大阪市は30cmが境目です。スタンド式と卓上型の違い、アイロン本体の区分も解説します。";
const PUBLISHED = "2026-12-22";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "粗大ごみ", "400円"],
  ["東京都三鷹市", "粗大ごみ", "200円"],
  ["大阪市", "粗大ごみ（最大の辺または径が30cmを超えるもの）", "大きさにより手数料が異なるため申し込みの際に確認"],
  ["神戸市", "燃えないごみ／大型ごみ", "指定袋に入り5kg以下は燃えないごみ。それ以外は大型ごみ"],
  ["広島市", "大型ごみ", "最長の辺または最大径が30cm未満は不燃ごみ"],
];

const ironRows = [
  ["大阪市", "普通ごみ", "最大の辺または径が30cmを超えるものは粗大ごみ"],
  ["神戸市", "燃えないごみ", "市内のリサイクルボックス（小型家電BOX）にも出せる"],
  ["広島市", "不燃ごみ", "小型家電の回収の対象"],
  ["仙台市", "家庭ごみ", "おおむね30cm以下は小型家電としても回収。電池・バッテリーは外して「缶・びん」へ"],
];

const steps = [
  {
    title: "カバーを外すか決める",
    body: "布のカバーは本体と一緒に出せる場合と、布類として分ける場合があります。今回確認した公式ページにはカバーだけの品目はないため、分けて出すときはお住まいの自治体の分別表で布類の区分を確認します。",
  },
  {
    title: "脚を畳んで大きさを測る",
    body: "スタンド式は脚を畳んだ状態で一番長い辺を測ります。大阪市と広島市は30cmが境目で、これを超えると粗大ごみ・大型ごみになります。",
  },
  {
    title: "重さを量る（神戸市）",
    body: "神戸市は、指定袋に入り5kg以下であれば燃えないごみとしています。袋に入らない、または5kgを超える場合は大型ごみとして申し込みます。",
  },
  {
    title: "申し込んで出す",
    body: "粗大ごみ・大型ごみの場合は受付センターに申し込み、処理券を貼って指定日に出します。大阪市は手数料が大きさで異なるため、申し込みの際に確認するよう案内しています。",
  },
];

const kinds = [
  {
    title: "スタンド式（立ち作業用）",
    body: "脚の付いた大型の製品です。畳んでも長さがあるため、新宿区・三鷹市では粗大ごみ、神戸市では指定袋に入らなければ大型ごみになります。",
  },
  {
    title: "卓上型・座り作業用",
    body: "短い脚の付いた製品や、机に置いて使う製品です。神戸市では指定袋に入り5kg以下なら燃えないごみ、広島市では30cm未満なら不燃ごみに出せます。",
  },
  {
    title: "アイロンマット",
    body: "脚のない布や板のマットは、材質で区分が分かれます。台と同じ品目として扱うかは今回確認した公式ページに記載がないため、自治体の受付で確認します。",
  },
];

const points = [
  "新宿区は粗大ごみ400円、三鷹市は200円",
  "神戸市は指定袋に入り5kg以下なら燃えないごみ、それ以外は大型ごみ",
  "大阪市・広島市は30cmが境目で、超えると粗大ごみ・大型ごみ",
  "アイロン本体は小型家電リサイクル法の施行令の対象品目（衣料用電気機械器具）に当たる",
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "アイロン台の区分と手数料（5市区）",
    body: (
      <>
        <P>5市区とも、公式ページに「アイロン台」の品目があります。東京の2市区は粗大ごみの料金表に載せ、大阪市・神戸市・広島市は大きさや重さで区分を分けています。</P>
        <DataTable head={["自治体", "区分", "手数料・条件"]} rows={feeRows} minWidth={760} />
        <TableNote>神戸市・広島市の大型ごみの手数料は、申し込みの際に各市の受付で確認してください。</TableNote>
      </>
    ),
  },
  {
    id: "iron",
    title: "アイロン本体の出し方",
    body: (
      <>
        <P>アイロン本体は、台とは別の品目です。小型家電リサイクル法の施行令は、対象品目に「電気アイロン、電気掃除機その他の衣料用又は衛生用の電気機械器具」を挙げています。</P>
        <DataTable head={["自治体", "区分", "条件・回収"]} rows={ironRows} minWidth={700} />
        <TableNote>コードレスの製品に電池が入っている場合は、外してから出します。回収の仕組みは<A href="/kogata-kaden-recycle/">小型家電リサイクルの使い方</A>で解説しています。</TableNote>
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
    title: "アイロン台の種類による違い",
    body: (
      <>
        <Cards items={kinds} />
        <P>粗大ごみになる大きさの考え方は<A href="/sodaigomi-size-kijun/">粗大ごみになる大きさの基準</A>で解説しています。</P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "アイロン台は何ごみですか？", a: "自治体によって異なります。新宿区・三鷹市は粗大ごみ、大阪市は30cmを超えるものが粗大ごみ、広島市は大型ごみ（30cm未満は不燃ごみ）です。神戸市は指定袋に入り5kg以下なら燃えないごみ、それ以外は大型ごみです。" },
  { q: "粗大ごみに出すといくらですか？", a: "三鷹市が200円、新宿区が400円です。大阪市は大きさによって手数料が異なるため、申し込みの際に確認するよう案内しています。" },
  { q: "アイロンと一緒に出せますか？", a: "アイロン本体は別の品目です。大阪市は普通ごみ、神戸市は燃えないごみ、広島市は不燃ごみとしており、小型家電の回収に出せる自治体もあります。" },
  { q: "折りたためば普通のごみに出せますか？", a: "大きさの基準を下回れば出せる自治体があります。広島市は最長の辺または最大径が30cm未満なら不燃ごみ、神戸市は指定袋に入り5kg以下なら燃えないごみです。" },
];

const sources: Source[] = [
  SRC.shinjukuFee,
  SRC.mitakaA,
  SRC.osakaHinmoku,
  SRC.kobeA,
  SRC.hiroshimaA,
  SRC.sendaiA,
  SRC.kogataLaw,
];

const related: Related[] = [
  { href: "/hanger-rack-shobun/", label: "ハンガーラックの処分方法", desc: "衣類まわりの家具の区分" },
  { href: "/monohoshizao-shobun/", label: "物干し竿の処分方法", desc: "9市区の手数料と長さの制限" },
  { href: "/irui-seiri/", label: "服の断捨離の進め方", desc: "衣類を仕分ける基準と処分方法" },
  { href: "/kogata-kaden-recycle/", label: "小型家電リサイクルの使い方", desc: "回収ボックスと認定事業者の回収" },
  { href: "/sodaigomi-size-kijun/", label: "粗大ごみになる大きさの基準", desc: "自治体ごとの違いと解体前の確認" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="アイロン台の処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={<P>アイロン台の区分は、大きさと重さで変わる自治体があります。当サイトが{CHECKED}に確認した5市区では、新宿区400円・三鷹市200円の粗大ごみでした。神戸市は指定袋に入り5kg以下なら燃えないごみ、広島市は30cm未満なら不燃ごみとして出せます。</P>}
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の区分と手数料は、2026年12月22日に各自治体の公式ページで確認した内容です。法令の対象品目は、e-Gov法令検索で同日に確認しました。出す前に、お住まいの自治体の最新の案内をご確認ください。"
    />
  );
}
