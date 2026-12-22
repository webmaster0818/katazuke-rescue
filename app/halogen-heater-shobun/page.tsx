import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1223 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/halogen-heater-shobun/";
const TITLE = "ハロゲンヒーターの処分方法｜6市区の区分と手数料200円〜600円・暖房器具ごとの比較";
const DESC =
  "ハロゲンヒーターの捨て方を、6市区の公式ページ（2026年12月23日確認）で比較しました。粗大ごみの手数料は中央区・大阪市200円、豊中市400円、川崎市は50cm以上で600円です。品目名の探し方、ほかの暖房器具との金額差、管が割れたときの扱いも解説します。";
const PUBLISHED = "2026-12-23";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都中央区", "ハロゲン温風ヒーター", "粗大ごみ200円"],
  ["豊中市", "ハロゲンヒーター", "粗大ごみ400円。最大の辺が30cm未満は不燃ごみ"],
  ["大阪市", "ストーブ", "粗大ごみ200円"],
  ["川崎市", "ストーブ（50cm以上の例示）", "粗大ごみ600円。金属を含み最長辺30cm以上50cm未満は300円"],
  ["神戸市", "電気ストーブ", "大型ごみ。指定袋に入り5kg以下なら燃えないごみ"],
  ["横浜市", "ヒーター", "粗大ごみ。金属製で30cm未満は小さな金属類、プラスチック製で50cm未満は燃やすごみ"],
];

const heaterRows = [
  ["ハロゲンヒーター", "200円（ハロゲン温風ヒーター）", "200円（ストーブ）", "400円"],
  ["ストーブ", "400円", "200円", "400円"],
  ["パネルヒーター", "600円", "200円", "400円"],
  ["オイルヒーター", "600円", "市では収集しない", "400円"],
];

const nameCards = [
  { title: "「ハロゲン」で見つからないとき", body: "大阪市と神戸市の品目表には、ハロゲンヒーターの行がありません。大阪市は「ストーブ」、神戸市は「電気ストーブ」の行が近い品目です。申し込みの画面や電話で製品の名前も伝えておくと、行き違いを防げます。" },
  { title: "カーボンヒーター・グラファイトヒーター", body: "発熱する管の種類が違うだけで、形と使い方はよく似ています。豊中市には「赤外線ストーブ」の品目もあり、手数料はハロゲンヒーターと同じ400円です。" },
  { title: "温風の出るタイプ", body: "中央区の品目名は「ハロゲン温風ヒーター」です。同区には「温風器（電気温風ヒーター）」もあり、こちらも200円です。「ファンヒーター」は600円の別の品目です。" },
];

const sizeRows = [
  ["豊中市", "不燃ごみ", "粗大ごみ400円"],
  ["川崎市", "小物金属（金属を含む場合）", "粗大ごみ600円"],
  ["神戸市", "燃えないごみ（指定袋に入る場合）", "大型ごみ（指定袋に入らない場合）"],
  ["横浜市", "金属製は小さな金属類、プラスチック製は燃やすごみ", "粗大ごみ"],
];

const steps = [
  { title: "使用後は十分に冷ます", body: "ハロゲンヒーターは、反射板や前面のガードも熱くなります。前日のうちに電源を切り、プラグを抜いた状態で一晩置くと確実です。" },
  { title: "管が割れていないか見る", body: "前面のガードの間から、ガラスの管にひびがないか確かめます。割れているときはガードを外さず、破片が落ちないように全体を袋か布で包みます。" },
  { title: "首振りの台座を固定する", body: "持ち上げた拍子に首が回ることがあります。台座と本体をひもで結び、コードは束ねて背面に留めます。" },
  { title: "リモコンの電池を抜く", body: "付属のリモコンは本体と分け、電池を取り出します。電池は自治体の電池の出し方に従います。" },
];

const points = [
  "中央区・大阪市200円、豊中市400円、川崎市は50cm以上180cm未満で600円",
  "品目名は「ハロゲンヒーター」のほか「ストーブ」「電気ストーブ」「ヒーター」がある",
  "オイルヒーターを収集しない大阪市でも、ストーブは200円で出せる",
  "豊中市は30cm未満、神戸市は指定袋に入り5kg以下なら通常の収集に出せる",
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "ハロゲンヒーターの区分と手数料（6市区）",
    body: (
      <>
        <P>中央区と豊中市は、ハロゲンの名前が付いた品目を用意しています。ほかの4市は、ストーブやヒーターの品目、または大きさの区分で判断します。</P>
        <DataTable head={["自治体", "当てはまる品目名", "区分と手数料"]} rows={feeRows} minWidth={720} />
        <TableNote>神戸市と横浜市で大型ごみ・粗大ごみになる場合の金額は、確認したページに記載がありません。</TableNote>
      </>
    ),
  },
  { id: "hinmoku", title: "品目名の探し方", body: <Cards items={nameCards} /> },
  {
    id: "hikaku",
    title: "ほかの暖房器具との手数料の差",
    body: (
      <>
        <P>暖房器具を何台か手放す場合、中央区では種類によって1台200円から600円まで差があります。大阪市はオイルヒーターだけ、メーカーや販売店への相談を案内しています。</P>
        <DataTable head={["種類", "中央区", "大阪市", "豊中市"]} rows={heaterRows} minWidth={700} />
        <P>ハロゲンヒーターとストーブを1台ずつ出すと、中央区は600円、大阪市は400円、豊中市は800円です。灯油を使う製品は、燃料と電池を抜く作業が加わります。手順は<A href="/sekiyu-stove-shobun/">石油ストーブの処分方法</A>、油の入った製品は<A href="/oil-heater-shobun/">オイルヒーターの処分方法</A>をご覧ください。</P>
      </>
    ),
  },
  {
    id: "ookisa",
    title: "足元用の小型と縦長タイプの違い",
    body: (
      <>
        <P>机の下で使う高さ28cmの製品と、高さ75cmの縦長の製品を想定して比べました。どちらも重さは5kg以下とします。</P>
        <DataTable head={["自治体", "高さ28cm", "高さ75cm"]} rows={sizeRows} minWidth={700} />
        <TableNote>寸法と重さは仮の値です。神戸市は、袋に入れて口を結べるかどうかで判断が変わります。</TableNote>
      </>
    ),
  },
  {
    id: "junbi",
    title: "出す前の安全確認",
    body: (
      <>
        <Steps items={steps} />
        <P>処分するまでの間も、異音や焦げたにおいのある製品は使わないでください。長くしまっていた家電の扱いは<A href="/furui-kaden-anzen-shobun/">古い家電の安全確認と処分</A>で解説しています。</P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "ハロゲンヒーターは家電リサイクル法の対象ですか？", a: "対象ではありません。家電リサイクル法の対象はエアコン・テレビ・冷蔵庫や冷凍庫・洗濯機や衣類乾燥機です。小型家電リサイクル法の施行令には、「電気ストーブその他の保温用電気機械器具」が挙げられています。" },
  { q: "燃えないごみに出せる大きさはありますか？", a: "神戸市は、電気ストーブが指定袋に入り、5kg以下であれば燃えないごみとしています。豊中市は、最大の辺が30cm未満なら不燃ごみです。" },
  { q: "中のハロゲン管だけを交換した場合、古い管はどう捨てますか？", a: "横浜市は電球を燃えないごみとし、新聞紙などに包んで品名を書くよう案内しています。大阪市の電球は普通ごみで、厚紙などに包み「キケン」と表示します。ヒーター用の管が同じ扱いになるかは、自治体に確認してください。" },
  { q: "壊れていない場合は売れますか？", a: "買い取りの可否は店によって異なります。製造年の古い製品は受け付けない店もあるため、背面の表示で製造年を確かめてから問い合わせます。" },
];

const sources: Source[] = [
  SRC.chuoFee, SRC.toyonaka, SRC.toyonakaJiten, SRC.osakaHinmoku, SRC.osakaFee, SRC.kawasaki, SRC.kawasakiMetal, SRC.kobeTa, SRC.osakaKogata,
  yokohama("%83n%83%8D%83Q%83%93", "ハロゲン"),
  SRC.kogataLaw,
];

const related: Related[] = [
  { href: "/oil-heater-shobun/", label: "オイルヒーターの処分方法", desc: "自治体の手数料と重さの扱い" },
  { href: "/sekiyu-stove-shobun/", label: "石油ストーブ・石油ファンヒーターの処分方法", desc: "灯油と電池を抜いて粗大ごみへ" },
  { href: "/kotatsu-shobun/", label: "こたつの処分方法", desc: "天板・布団・ヒーターの数え方" },
  { href: "/kisetsu-kaden-hokan-shobun/", label: "季節家電を保管するか手放すかの判断", desc: "扇風機・ヒーターの保管方法" },
  { href: "/furui-kaden-anzen-shobun/", label: "古い家電の安全確認と処分", desc: "長く使った家電の確認事項" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="ハロゲンヒーターの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={<P>ハロゲンヒーターは、大きい製品であれば粗大ごみに出せます。{CHECKED}に確認した手数料は、中央区と大阪市が200円、豊中市が400円です。灯油を使わないため抜き取りの作業はありませんが、「ストーブ」や「電気ストーブ」の品目で申し込む自治体があります。</P>}
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="6市区の公式ページを2026年12月23日に確認して作成しました。大阪市・川崎市・神戸市は、ハロゲンヒーターという品目名の記載がないため、近い品目や大きさの区分をもとに整理しています。"
    />
  );
}
