import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1215 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/dryer-shobun/";
const TITLE = "ドライヤーの処分方法｜7市の分別区分と小型家電回収ボックスに入る大きさ・充電式の出し方";
const DESC =
  "ドライヤーの処分方法を、名古屋市・大阪市・仙台市・横浜市・神戸市・川崎市・広島市の公式ページ（2026年12月15日確認）で整理しました。小型家電の回収ボックスに入る大きさ、家庭ごみで出す場合の区分、充電式の注意点を解説します。";
const PUBLISHED = "2026-12-15";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const rows = [
  ["名古屋市", "小型家電", "取り外しできる電池類は外して出す"],
  ["大阪市", "小型家電リサイクル回収", "リサイクル回収に出せない場合は普通ごみ"],
  ["仙台市", "家庭ごみ", "小型家電としても回収"],
  ["横浜市", "燃やすごみ（小型家電回収ボックスも可）", "金属の割合が多いものは小さな金属類へ"],
  ["神戸市", "燃えないごみ（小型家電BOX）", "市内の公共施設やスーパーなどのリサイクルボックスでも回収"],
  ["川崎市", "小物金属または粗大ごみ", "最長辺が30cm以上の場合は粗大ごみ"],
  ["広島市", "不燃ごみ（小型家電の回収ボックスも可）", "充電式電池を取り外せない場合は、袋を分けて「危険」と書いて出す"],
];

const boxRows = [
  ["名古屋市", "縦15cm×横40cm×奥行25cm以下の家電製品"],
  ["大阪市", "投入口15cm×30cmに入る大きさ"],
  ["横浜市", "投入口30cm×15cmに入る、長さ30cm未満のもの"],
  ["神戸市", "投入口 縦15cm×横40cm×奥行35cm程度に入るもの"],
  ["広島市", "縦15cm×横30cm×奥行40cm以下"],
];

const points = [
  "ヘアドライヤーは小型家電リサイクル法の対象品目で、確認した7市のうち6市が小型家電として回収",
  "回収ボックスを使わない場合は、大阪市は普通ごみ、仙台市は家庭ごみ、神戸市は燃えないごみなど区分が分かれる",
  "川崎市は最長辺30cm未満が小物金属、30cm以上が粗大ごみ",
  "充電式（コードレス）は電池の扱いを確認し、無理に分解しない",
];

const steps = [
  { title: "コード式か充電式かを確かめる", body: "コンセントにつないで使う製品か、電池を内蔵した製品かを確認します。名古屋市は、取り外しできる電池類を外してから出すよう案内しています。" },
  { title: "最も長い辺を測る", body: "折りたためる製品は、折りたたんだ状態で回収ボックスの投入口に入るかを確認します。川崎市のように、30cm以上かどうかで区分が変わる自治体もあります。" },
  { title: "ノズルなどの付属品をまとめる", body: "取り外しできるノズルやブラシを確認します。横浜市では、ブローブラシは燃やすごみ、プラスチックのみでできたものはプラスチック資源と、本体とは別の品目になっています。" },
  { title: "回収ボックスまたは家庭ごみに出す", body: "回収ボックスは区役所や公共施設、スーパーなどにあります。福岡市のように、回収した製品の取り出しや返却に応じない自治体があります。家庭ごみで出す場合は、自治体が定めた区分の収集日に出します。" },
];

const cautions = [
  { title: "充電式の製品は電池を取り外せるか確認する", body: "広島市は、充電式電池を取り外せないドライヤーを不燃ごみに出す場合、ほかの不燃ごみと袋を分けて「危険」と書くよう案内しています。回収ボックスに入れる場合は、電池を使い切ってからそのまま投入します。" },
  { title: "無許可の回収業者に渡さない", body: "広島市は、不用になった家電製品などを無許可の不用品回収業者へ渡さないよう呼びかけています。不法投棄や不適正処理による環境汚染などにつながるおそれがあるためです。" },
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "ドライヤーの区分と出し方（7市）",
    body: (
      <>
        <P>各自治体の公式ページで{CHECKED}に確認した、ドライヤーの区分と出し方です。スマートフォンでは表を横にスクロールしてご覧ください。</P>
        <DataTable head={["自治体", "区分", "出し方・備考"]} rows={rows} minWidth={680} />
        <TableNote>出典は各自治体の公式ページ（本記事末尾の一覧）。横浜市は「ドライヤー・ヘアアイロン」の品目です。</TableNote>
      </>
    ),
  },
  {
    id: "box",
    title: "小型家電の回収ボックスに入る大きさ（5市）",
    body: (
      <>
        <P>
          小型家電リサイクル法の施行令は、対象品目として「ヘアドライヤー、電気かみそりその他の理容用電気機械器具」を挙げています。回収ボックスに入れられる大きさは、自治体ごとに定められています。
        </P>
        <DataTable head={["自治体", "回収ボックスの対象になる大きさ"]} rows={boxRows} minWidth={480} />
        <TableNote>出典は各自治体の公式ページ（{CHECKED}確認）。広島市は回収場所によって投入口が縦15cm×横31cmの場合があります。</TableNote>
        <P>回収ボックスの使い方と対象品目は、<A href="/kogata-kaden-recycle/">小型家電リサイクルの使い方</A>で解説しています。</P>
      </>
    ),
  },
  {
    id: "hairiron",
    title: "ヘアアイロン・ペット用ドライヤーの扱い",
    body: (
      <P>
        横浜市は、ドライヤーとヘアアイロンを同じ品目とし、燃やすごみまたは小型家電回収ボックスの対象としています。ペット用ドライヤーも燃やすごみですが、50cm以上のものは粗大ごみです。充電式の製品の電池については、<A href="/lithium-battery-shobun/">モバイルバッテリー・リチウムイオン電池の処分</A>をご覧ください。
      </P>
    ),
  },
  { id: "junbi", title: "ドライヤーを捨てる手順", body: <Steps items={steps} /> },
  {
    id: "chuui",
    title: "充電式の製品と回収業者に関する注意点",
    body: (
      <>
        <Cards items={cautions} tone="warn" />
        <P>長く使った家電の確認事項は、<A href="/furui-kaden-anzen-shobun/">古い家電の安全確認と処分</A>で解説しています。</P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "ドライヤーは何ごみですか？", a: "自治体によって異なります。当サイトが2026年12月15日に確認した範囲では、名古屋市と大阪市は小型家電、仙台市は家庭ごみ、横浜市は燃やすごみ、神戸市は燃えないごみ、広島市は不燃ごみ、川崎市は小物金属（30cm以上は粗大ごみ）です。" },
  { q: "ドライヤーは小型家電の回収ボックスに入れられますか？", a: "名古屋市・大阪市・仙台市・横浜市・神戸市・広島市は、ドライヤーを小型家電として回収しています。投入口に入る大きさに限られ、大阪市は15cm×30cmです。" },
  { q: "充電式のコードレスドライヤーはどう捨てますか？", a: "名古屋市は、取り外しできる電池類を外して出すよう案内しています。広島市は、充電式電池を取り外せない場合、ほかの不燃ごみと袋を分け、袋に「危険」と書いて出すよう案内しています。" },
];

const sources: Source[] = [
  SRC.nagoyaSearch, SRC.nagoyaChange, SRC.osakaHinmoku, SRC.osakaKyoten, SRC.sendaiTa,
  yokohama("%83h%83%89%83C%83%84%81%5B", "ドライヤー"),
  SRC.kobeTa, SRC.kobeKogata, SRC.kawasakiMayo, SRC.hiroshimaTa, SRC.hiroshimaKogata, SRC.fukuokaRare, SRC.kogataLaw,
];

const related: Related[] = [
  { href: "/kogata-kaden-recycle/", label: "小型家電リサイクルの使い方", desc: "回収ボックスと認定事業者の回収" },
  { href: "/earphone-sutekata/", label: "イヤホンの捨て方", desc: "有線とワイヤレスで違う出し方" },
  { href: "/lithium-battery-shobun/", label: "モバイルバッテリー・リチウムイオン電池の処分", desc: "発火を防ぐ出し方と回収先" },
  { href: "/ofuro-senmenjo-katazuke/", label: "お風呂・洗面所の片付け", desc: "洗面台まわりの物の減らし方" },
  { href: "/furui-kaden-anzen-shobun/", label: "古い家電の安全確認と処分", desc: "長く使った家電の確認事項" },
  { href: "/dendou-haburashi-shobun/", label: "電動歯ブラシの捨て方", desc: "電池を外せない製品の8市区の出し方" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="ドライヤーの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          ドライヤーは、自治体の小型家電回収のほか、家庭ごみや燃えないごみとして出せます。当サイトが{CHECKED}に確認した7市のうち、6市が小型家電として回収していました。回収ボックスを使わない場合の区分は自治体によって異なり、大阪市は普通ごみ、神戸市は燃えないごみです。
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
