import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1223 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/denshi-jisho-shobun/";
const TITLE = "電子辞書の処分方法｜6市の区分と回収ボックスの大きさ・電池と学習データの確認";
const DESC =
  "電子辞書の捨て方を、6市の公式ページ（2026年12月23日確認）で比較しました。大阪市・名古屋市・豊中市は小型家電の回収、神戸市は燃えないごみ、横浜市は燃やすごみです。電池の外し方、回収ボックスの投入口の大きさ、履歴やカードの確認も解説します。";
const PUBLISHED = "2026-12-23";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["大阪市", "小型家電リサイクル回収", "出せない場合は、電池を外して普通ごみ"],
  ["名古屋市", "小型家電", "取り外せる電池は外して出す"],
  ["豊中市", "小型家電", "充電式の電子辞書の区分。拠点回収も利用できる"],
  ["神戸市", "燃えないごみ", "小型家電リサイクルボックスにも出せる"],
  ["横浜市", "燃やすごみ", "電池は電池類へ。小型家電回収ボックスにも出せる"],
  ["川崎市", "小物金属", "充電式電池を外せない小型家電製品の区分"],
];

const boxRows = [
  ["大阪市", "15cm×30cm", "投入口に入る物。袋や箱から出して入れる"],
  ["横浜市", "30cm×15cm", "長さ30cm未満の物"],
  ["名古屋市", "縦15cm・横40cm・奥行25cm以下", "箱や袋から出し、小型家電だけを入れる"],
  ["神戸市", "縦15cm×横40cm×奥行35cm程度", "袋に入れずに投入する"],
];

const batteryTypes = [
  { title: "乾電池で動く製品", body: "電池ぶたを開け、乾電池を抜いてから本体を出します。大阪市・横浜市・名古屋市は、いずれも電池を外すよう案内しています。" },
  { title: "充電池を外せる製品", body: "外した充電池は本体と別に出します。大阪市は、販売店等に設置された回収箱へ持ち込むよう案内しています。" },
  { title: "充電池を外せない製品", body: "横浜市は、ほかの燃やすごみとは別の袋で出すよう求めています。大阪市は、小型家電の回収ボックスにはそのまま入れられるとし、回収箱に持ち込めない場合の出し先としてリチウムイオン電池等の回収を示しています。" },
];

const dataItems = [
  { title: "検索の履歴と単語帳", body: "調べた語や登録した単語が残る製品があります。学習に使っていた単語帳は、必要なら書き写してから初期化します。" },
  { title: "メモリーカード", body: "側面や電池ぶたの内側に、カードの差し込み口を備えた製品があります。追加の辞書や自分で入れた文書が入っていないかを確認します。" },
  { title: "本体に登録した名前", body: "持ち主の名前や連絡先を登録できる製品では、設定画面から消去します。裏面に貼った記名シールもはがします。" },
];

const steps = [
  { title: "電源が入るうちに中身を見る", body: "電池が切れている場合は、入れ替えるか充電して画面を表示させます。履歴や単語帳を確認し、取扱説明書の手順で初期化します。" },
  { title: "電池の種類を調べる", body: "電池ぶたの有無と、本体の裏面や取扱説明書の表示を確かめます。充電式で電池ぶたが見当たらない製品は、無理に開けません。" },
  { title: "ケースと付属品を分ける", body: "横浜市は、電子辞書のケースを燃やすごみとしています。充電器やケーブルは、大阪市・名古屋市で小型家電の付属品として回収の対象です。" },
  { title: "回収ボックスか収集日に出す", body: "公共施設などのボックスに持ち込むか、自治体の区分で集積所に出します。大阪市は入れた後の返却、名古屋市は取り出しができないと案内しているため、入れる前に中身を確かめます。" },
];

const points = [
  "大阪市・名古屋市・豊中市は小型家電の回収、神戸市は燃えないごみ、横浜市は燃やすごみ",
  "神戸市と横浜市も、小型家電の回収ボックスに出せる",
  "充電池を外せない製品は分解せず、川崎市は小物金属、横浜市は別の袋で燃やすごみに出す",
  "手放す前に、履歴・単語帳・メモリーカードを確認する",
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "電子辞書の出し方（6市）",
    body: (
      <>
        <P>5市は「電子辞書」の品目を公式ページに載せています。川崎市は、充電式電池を内蔵した小型家電製品としての区分です。</P>
        <DataTable head={["自治体", "区分", "条件・注意点"]} rows={feeRows} minWidth={680} />
        <TableNote>名古屋市は、回収ボックスを利用できない場合に限り、コンセントを使わない小型家電を可燃ごみ、使う小型家電を不燃ごみに出すよう案内しています。</TableNote>
      </>
    ),
  },
  {
    id: "box",
    title: "回収ボックスに入る大きさ",
    body: (
      <>
        <P>折りたたんだ状態で投入口を通るかを確かめます。幅15cm・奥行11cm・厚さ2cmの電子辞書であれば、次の4市の条件をすべて満たします。</P>
        <DataTable head={["自治体", "投入口・大きさの条件", "入れ方"]} rows={boxRows} minWidth={680} />
        <P>携帯電話や充電器などもまとめて持ち込めるかは、<A href="/kogata-kaden-recycle/">小型家電リサイクルの使い方</A>で対象品目の考え方を確認してください。</P>
      </>
    ),
  },
  {
    id: "denchi",
    title: "電池の種類ごとの扱い",
    body: (
      <>
        <Cards items={batteryTypes} />
        <P>川崎市は、充電式電池の端子部に透明なテープを貼り、透明な袋に入れて「充電池」などの貼り紙をするよう案内しています。電池だけを出すときの回収先は<A href="/lithium-battery-shobun/">リチウムイオン電池の処分方法</A>にまとめています。</P>
      </>
    ),
  },
  { id: "data", title: "本体に残る情報の確認", body: <Cards items={dataItems} /> },
  {
    id: "yuzuru",
    title: "まだ使える電子辞書を手放す場合",
    body: (
      <>
        <P>動作する製品は、譲渡や売却も選択肢になります。大阪市は、まだ使える小型家電などを無料で持ち込める「ジモティースポット大阪住之江店」を案内しています。入学や進学の時期に使う家族や知人がいないかを確かめてから、処分を決める方法もあります。</P>
        <P>売却を考えるときは、充電器・ケース・取扱説明書をそろえ、画面の傷とキーの反応を確認します。店に持ち込む前の準備は<A href="/recycle-shop-kaitori-heiyou/">片付けと買取の併用</A>をご覧ください。</P>
      </>
    ),
  },
  { id: "junbi", title: "処分までの手順", body: <Steps items={steps} /> },
];

const faqs: Faq[] = [
  { q: "電子辞書は何ごみですか？", a: "大阪市・名古屋市・豊中市（充電式）は小型家電として回収しています。神戸市は燃えないごみ、横浜市は燃やすごみですが、どちらも小型家電の回収ボックスを利用できます。" },
  { q: "処分に費用はかかりますか？", a: "大阪市と神戸市は、小型家電の回収ボックスを無料で利用できると案内しています。指定袋が有料の地域では、通常の収集に出すときに袋代がかかります。" },
  { q: "電池を入れたまま出してもよいですか？", a: "外せる電池は抜いてから出します。大阪市の回収ボックスでは、小型充電式電池を取り外せない製品に限り、そのまま入れられます。" },
  { q: "電子手帳も同じ出し方ですか？", a: "横浜市と名古屋市は、電子辞書と電子手帳を1つの品目にまとめています。大阪市も、電子手帳を電子辞書と同じ小型家電リサイクル回収としています。" },
];

const sources: Source[] = [
  SRC.osakaHinmoku, SRC.osakaKogata, SRC.nagoyaSearch, SRC.nagoyaKogata, SRC.toyonakaJiten, SRC.kobeTa, SRC.kobeKogata,
  yokohama("%93d%8Eq%8E%AB%8F%91", "電子辞書"),
  SRC.kawasakiBatt,
];

const related: Related[] = [
  { href: "/kogata-kaden-recycle/", label: "小型家電リサイクルの使い方", desc: "回収ボックスと認定事業者の回収" },
  { href: "/sumaho-keitai-shobun/", label: "スマホ・携帯電話の処分方法", desc: "携帯ショップの無償回収" },
  { href: "/pc-sumaho-data-shoukyo/", label: "パソコン・スマホのデータ消去と処分", desc: "初期化の手順と注意点" },
  { href: "/keyboard-shobun/", label: "キーボードの処分方法", desc: "パソコン用と楽器の区分" },
  { href: "/hikidashi-komono-seiri/", label: "引き出しの小物整理", desc: "使わない小物の分け方" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="電子辞書の処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={<P>電子辞書は小型家電の回収に出せる自治体が多く、{CHECKED}に確認した6市のうち5市が回収の対象としています。通常の収集に出す場合の区分は、神戸市が燃えないごみ、横浜市が燃やすごみです。電池を外せるかどうかで出し方が変わります。</P>}
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の区分と回収方法は、2026年12月23日に各市の公式ページで確認した内容です。回収ボックスの設置場所や対象品目は変わることがあるため、持ち込む前にご確認ください。"
    />
  );
}
