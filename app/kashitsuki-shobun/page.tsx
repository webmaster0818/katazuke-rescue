import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1216 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/kashitsuki-shobun/";
const TITLE = "加湿器の処分方法｜12市区の区分と手数料（200円〜）・30cmの境目と小型家電回収・フィルターの捨て方";
const DESC =
  "加湿器の処分方法を、12市区の公式ページ（2026年12月16日確認）で整理しました。粗大ごみの手数料は200円〜600円で、30cm前後を境に家庭ごみや小型家電の回収に出せる自治体もあります。水の抜き方、充電式の扱い、フィルターの捨て方も解説します。";
const PUBLISHED = "2026-12-16";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "粗大ごみ", "400円", "—"],
  ["東京都三鷹市", "粗大ごみ", "200円", "フロン・代替フロンを使用している物は市で収集しない"],
  ["川崎市", "小物金属または粗大ごみ", "300円または600円", "最長辺30cm以上は粗大ごみ。30cm以上50cm未満で金属を含む物 300円、50cm以上180cm未満 600円"],
  ["大阪市", "小型家電リサイクル回収（宅配便）", "200円（粗大ごみの場合）", "宅配便の自宅回収は有料。出せない場合は普通ごみまたは粗大ごみ"],
  ["福岡市", "粗大ごみ", "300円", "品目名は「加湿機」"],
  ["仙台市", "粗大ごみ", "400円", "おおむね30cm以下は家庭ごみ。小型家電としても回収"],
  ["豊中市", "粗大ごみ", "400円", "—"],
  ["西宮市", "粗大ごみ", "300円", "5kg未満で、指定袋1枚に入り口を結べる物は、もやすごみかその他不燃ごみ"],
  ["名古屋市", "不燃ごみ", "—", "縦15cm×横40cm×奥行25cm以下は小型家電回収ボックス。45リットルの指定袋に入らない物は粗大ごみ"],
  ["神戸市", "燃えないごみ（小型家電BOX）", "—", "指定袋に入らない物、5kg以上の物は大型ごみ"],
  ["横浜市", "燃やすごみ（プラスチック製）", "—", "50cm以上は粗大ごみ"],
  ["広島市", "大型ごみ", "—", "大型ごみ受付センターに予約"],
];

const points = [
  "加湿器の区分は自治体で分かれ、手数料を確認できた8市区の粗大ごみは200円〜600円",
  "仙台市はおおむね30cm以下なら家庭ごみ、横浜市はプラスチック製で50cm未満なら燃やすごみ",
  "名古屋市・仙台市・神戸市・大阪市は、小型家電としての回収にも対応",
  "出す前にタンクと本体の水を抜き、充電式は電池の扱いを確認する",
];

const steps = [
  { title: "電源を切り、本体が冷めるのを待つ", body: "水を沸騰させるスチーム式は、停止後も内部に熱い湯が残ります。コンセントを抜き、十分に冷めてから作業します。" },
  { title: "タンクと本体の水を捨てる", body: "タンクだけでなく、本体側の受け皿にも水が残ります。排水の向きが決められている機種は取扱説明書に従い、傾ける方向を守ります。水を捨てたら、ふたを開けて乾かします。" },
  { title: "フィルターやカートリッジを外す", body: "気化式やハイブリッド式は、加湿フィルターを取り出します。本体とは区分が違う自治体があるため、別にしておきます。" },
  { title: "最も長い辺を測って区分を決める", body: "川崎市と仙台市は約30cm、横浜市は50cm、西宮市と神戸市は指定袋に入るかどうかと重さ（5kg）が分かれ目です。" },
];

const cautions = [
  { title: "充電式・コードレスの製品はそのまま不燃ごみに混ぜない", body: "神戸市は、充電式電池を内蔵した加湿器について、できるだけ小型家電リサイクルBOXを利用するよう案内しています。卓上型やUSB型は、電池の有無を先に確認してください。" },
  { title: "人に譲る前にリコールの対象でないか確かめる", body: "電化製品は、製造から年数がたった後に回収が発表されることがあります。型番を控え、消費者庁のリコール情報サイトやメーカーの案内で確認してから譲渡や売却を検討します。" },
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "加湿器の区分と粗大ごみ手数料（12市区）",
    body: (
      <>
        <P>粗大ごみとする自治体と、不燃ごみや燃やすごみとする自治体があります。{CHECKED}に確認した内容を、金額が分かる8市区、金額の記載がない4市の順に掲載します。</P>
        <DataTable head={["自治体", "区分", "粗大ごみ手数料", "条件・備考"]} rows={feeRows} minWidth={780} />
        <TableNote>手数料の「—」は、確認した公式ページの加湿器の欄に金額の記載がないことを示します。川崎市の金額は大きさ別の区分によります。</TableNote>
      </>
    ),
  },
  {
    id: "kogata",
    title: "小型の加湿器を回収ボックスに出す",
    body: (
      <>
        <P>
          卓上型の加湿器は、小型家電の回収ボックスに入ることがあります。名古屋市は縦15cm×横40cm×奥行25cm以下の物を回収ボックスの対象とし、神戸市は投入口（縦15cm×横40cm×奥行35cm程度）に入る物を対象としています。円筒形や球形の製品は、直径が15cmを超えると入りません。
        </P>
        <P>
          回収ボックスの場所と使い方は<A href="/kogata-kaden-recycle/">小型家電リサイクルの使い方</A>、電池を外せない製品は<A href="/lithium-battery-shobun/">リチウムイオン電池の処分方法</A>をご覧ください。
        </P>
      </>
    ),
  },
  {
    id: "filter",
    title: "加湿フィルター・空気清浄機一体型の扱い",
    body: (
      <P>
        横浜市は、空気清浄機などのフィルターを燃やすごみ（50cm以上は粗大ごみ）としています。ほかの自治体では材質によって区分が変わるため、分別検索で「フィルター」を調べてください。加湿機能付きの空気清浄機は、加湿器ではなく空気清浄機の品目で申し込みます。手数料は<A href="/kuuki-seijouki-shobun/">空気清浄機の処分方法</A>に掲載しています。
      </P>
    ),
  },
  { id: "junbi", title: "水を抜いて加湿器を出すまでの手順", body: <Steps items={steps} /> },
  {
    id: "chuui",
    title: "充電式と譲渡の注意点",
    body: (
      <>
        <Cards items={cautions} tone="warn" />
        <P>
          来シーズンも使うか迷っている場合は、<A href="/kisetsu-kaden-hokan-shobun/">季節家電を保管するか手放すかの判断</A>もあわせてご覧ください。
        </P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "加湿器は何ごみですか？", a: "自治体によって異なります。2026年12月16日の確認では、新宿区・三鷹市・福岡市・豊中市などは粗大ごみ、名古屋市は不燃ごみ、神戸市は燃えないごみ、横浜市はプラスチック製を燃やすごみとしています。仙台市は粗大ごみですが、おおむね30cm以下は家庭ごみです。" },
  { q: "加湿器を粗大ごみに出すといくらですか？", a: "三鷹市と大阪市が200円、福岡市と西宮市が300円、新宿区・仙台市・豊中市が400円です。川崎市は大きさにより300円または600円です。" },
  { q: "水が残ったまま出してもよいですか？", a: "水は抜いてから出してください。運ぶ途中で水がこぼれ、処理券がはがれたり、床を濡らしたりする原因になります。タンクに加えて、本体の受け皿の水も捨てます。" },
  { q: "USBで使う卓上加湿器はどう捨てますか？", a: "電池を内蔵しているかを確認します。神戸市は、充電式電池を内蔵した加湿器について、小型家電リサイクルBOXの利用を呼びかけています。電池のない製品は、お住まいの自治体の大きさの基準に沿って出します。" },
];

const sources: Source[] = [
  SRC.shinjukuFee, SRC.mitakaA, SRC.kawasakiMayo, SRC.kawasaki, SRC.osakaHinmoku, SRC.osakaFee, SRC.fukuokaFee, SRC.sendaiKa, SRC.toyonaka, SRC.nishinomiya, SRC.nagoyaSearch, SRC.kobeKa, SRC.kobeKogata,
  yokohama("%89%C1%8E%BC%8A%ED", "加湿器"),
  SRC.hiroshimaKa, SRC.recall,
];

const related: Related[] = [
  { href: "/kuuki-seijouki-shobun/", label: "空気清浄機の処分方法", desc: "8市区の手数料と小型家電回収" },
  { href: "/kisetsu-kaden-hokan-shobun/", label: "季節家電のしまい方と処分", desc: "保管か処分かの判断" },
  { href: "/kogata-kaden-recycle/", label: "小型家電リサイクルの使い方", desc: "回収ボックスと認定事業者の回収" },
  { href: "/oil-heater-shobun/", label: "オイルヒーターの処分方法", desc: "出せる自治体とメーカー回収" },
  { href: "/furui-kaden-anzen-shobun/", label: "古い家電の安全確認と処分", desc: "長く使った家電の確認事項" },
  { href: "/water-server-shobun/", label: "ウォーターサーバーの処分方法", desc: "レンタル品の返却とフロンの確認" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="加湿器の処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          加湿器の捨て方は自治体によって異なり、粗大ごみ、不燃ごみ、燃やすごみに分かれます。当サイトが{CHECKED}に確認した12市区のうち、手数料が分かる8市区では、粗大ごみとして200円〜600円でした。仙台市のように、おおむね30cm以下なら家庭ごみに出せる自治体もあります。
        </P>
      }
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の手数料と区分は、2026年12月16日に各自治体の公式ページで確認した内容です。加湿器は大きさや材質で区分が変わるため、出す前にお住まいの自治体の分別案内をご確認ください。"
    />
  );
}
