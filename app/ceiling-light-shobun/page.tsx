import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1215 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/ceiling-light-shobun/";
const TITLE = "シーリングライトの処分方法｜8市区の照明器具の手数料（200円〜400円）と蛍光管・LEDの外し方";
const DESC =
  "シーリングライトなど照明器具の処分方法を、新宿区・三鷹市・名古屋市・大阪市・福岡市・仙台市・横浜市・神戸市の公式ページ（2026年12月15日確認）で整理しました。手数料の記載がある5市区では、照明器具の粗大ごみは200円〜400円です。蛍光管や電球は本体から外して、本体とは別の区分で出します。";
const PUBLISHED = "2026-12-15";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "粗大ごみ 400円", "品目「照明器具」の例にシャンデリア・電気スタンド・フロアライト・シーリングライト。蛍光管は取り外して「金属・陶器・ガラスごみ」へ"],
  ["東京都三鷹市", "粗大ごみ 200円", "品目名は「照明器具【かさ】」。蛍光管は有害ごみ、電球は不燃ごみへ"],
  ["名古屋市", "粗大ごみ 250円", "品目名は「照明器具」"],
  ["大阪市", "粗大ごみ", "最大の辺または径が30cmを超える照明器具。手数料一覧表に照明器具の記載なし"],
  ["福岡市", "粗大ごみ 300円", "品目名は「照明器具（外灯、庭園灯は除く）」"],
  ["仙台市", "粗大ごみ 400円", "おおむね30cm以下のものは家庭ごみ。小型家電としても回収"],
  ["横浜市", "粗大ごみ", "電球等は外す。金属製で30cm未満は小さな金属類、木製・プラスチック製で50cm未満は燃やすごみ、ガラス製で50cm未満は燃えないごみ。金額の記載なし"],
  ["神戸市", "大型ごみ", "指定袋に入らない、または5kg以上のもの。指定袋に入り5kg以下のものは燃えないごみ。金額の記載なし"],
];

const bulbRows = [
  ["東京都新宿区", "蛍光管は取り外して「金属・陶器・ガラスごみ」"],
  ["東京都三鷹市", "蛍光管は有害ごみ、電球は不燃ごみ"],
  ["横浜市", "電球等は外して出す"],
  ["神戸市", "環型・直管型などの蛍光管は「蛍光管の拠点回収」（持ち込めないときは燃えないごみ）。LED製品・白熱電球・グロー球・割れた蛍光管は燃えないごみ。燃えないごみに出す場合は紙にくるみ、指定袋に「キケン」と表示"],
];

const points = [
  "確認した8市区では、シーリングライトなどの照明器具は粗大ごみ（神戸市は大型ごみ）の品目",
  "手数料の記載がある5市区では200円（三鷹市）〜400円（新宿区・仙台市）",
  "仙台市はおおむね30cm以下、神戸市は指定袋に入り5kg以下のものを家庭ごみ（神戸市は燃えないごみ）としている",
  "蛍光管・電球は本体から外し、自治体ごとの区分（有害ごみ・拠点回収・燃えないごみなど）で出す",
];

const steps = [
  { title: "電源を切り、本体を天井から外す", body: "壁のスイッチを切ってから、取扱説明書の手順で本体を外します。天井の引掛シーリングに取り付けるタイプが多く、脚立を使う作業になるため、足場を安定させて2人で行うと安全です。" },
  { title: "蛍光管・電球を外す", body: "新宿区・三鷹市・横浜市・神戸市は、蛍光管や電球を外して本体とは別に出すよう案内しています。蛍光管は割れないように購入時の箱や新聞紙で包みます。" },
  { title: "大きさを測り、区分を確かめる", body: "仙台市はおおむね30cm以下のものを家庭ごみ、横浜市は材質ごとの長さ（金属製30cm、それ以外50cm）で区分を分けています。直径を測っておくと、申し込みの際に区分を確認しやすくなります。" },
  { title: "粗大ごみ受付に申し込み、処理券を貼って出す", body: "品目名（照明器具）を伝えて申し込み、手数料、収集日、受付番号を控えます。手数料分の処理券を貼り、収集日の朝に指定の場所へ出します。" },
];

const cautions = [
  { title: "蛍光管を割らない", body: "神戸市は、水銀汚染の防止を図るため、蛍光管をできるだけ回収協力店へ持ち込むよう案内しています。割れた蛍光管は燃えないごみとし、紙にくるんで「キケン」と表示して出します。" },
  { title: "許可のない回収業者に渡さない", body: "環境省は、家庭の廃棄物を回収するには市区町村の一般廃棄物処理業の許可または委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できないと説明しています。" },
];

const sections: GuideSection[] = [
  {
    id: "tesuryou",
    title: "シーリングライト（照明器具）の区分と手数料（8市区）",
    body: (
      <>
        <P>各自治体の公式ページで{CHECKED}に確認した、照明器具の区分と手数料です。スマートフォンでは表を横にスクロールしてご覧ください。</P>
        <DataTable head={["自治体", "区分・手数料", "対象・備考"]} rows={feeRows} minWidth={680} />
        <TableNote>出典は各自治体の公式ページ（本記事末尾の一覧）。品目名は各自治体の表記にもとづきます。シーリングライトを品目例として明記しているのは新宿区です。</TableNote>
        <P>
          お住まいの地域の申し込み先は、<A href="/area/shinjuku-ku/sodaigomi/">新宿区</A>、<A href="/area/nagoya/sodaigomi/">名古屋市</A>、<A href="/area/osaka/sodaigomi/">大阪市</A>、<A href="/area/fukuoka/sodaigomi/">福岡市</A>、<A href="/area/sendai/sodaigomi/">仙台市</A>、<A href="/area/yokohama/sodaigomi/">横浜市</A>、<A href="/area/kobe/sodaigomi/">神戸市</A>の粗大ごみのページでご案内しています。
        </P>
      </>
    ),
  },
  {
    id: "keikoukan",
    title: "蛍光管・電球・LEDの出し方",
    body: (
      <>
        <P>本体から外した蛍光管や電球は、本体とは別の区分になります。自治体の案内は次のとおりです。</P>
        <DataTable head={["自治体", "外した蛍光管・電球の出し方"]} rows={bulbRows} minWidth={560} />
        <TableNote>出典は各自治体の公式ページ（本記事末尾の一覧）。{CHECKED}確認。</TableNote>
        <P>
          小型家電リサイクル法の施行令は、対象となる電気機械器具に「蛍光灯器具その他の電気照明器具」を挙げています。仙台市は照明器具を小型家電としても回収しています。蛍光管の扱いは<A href="/suigin-keikoutou-shobun/">蛍光灯・水銀体温計の処分</A>で詳しく解説しています。
        </P>
      </>
    ),
  },
  { id: "junbi", title: "シーリングライトを粗大ごみに出す手順", body: <Steps items={steps} /> },
  { id: "chuui", title: "蛍光管と回収業者に関する注意点", body: <Cards items={cautions} tone="warn" /> },
];

const faqs: Faq[] = [
  { q: "シーリングライトは何ごみですか？", a: "当サイトが2026年12月15日に確認した8市区では、照明器具は粗大ごみ（神戸市は大型ごみ）の品目です。仙台市はおおむね30cm以下のものを家庭ごみ、神戸市は指定袋に入り5kg以下のものを燃えないごみとしています。" },
  { q: "シーリングライトの処分費用はいくらですか？", a: "三鷹市200円、名古屋市250円、福岡市300円、新宿区と仙台市400円です。大阪市・横浜市・神戸市は確認したページに照明器具の金額の記載がないため、申し込みの際にご確認ください。" },
  { q: "LEDのシーリングライトも同じ出し方ですか？", a: "確認した品目表に、LEDかどうかで照明器具の区分を分ける記載はありません。神戸市は、本体から外したLED製品・白熱電球・グロー球を燃えないごみとしています。" },
  { q: "蛍光管は本体に付けたまま出せますか？", a: "新宿区・三鷹市・横浜市・神戸市は、蛍光管や電球を外して別に出すよう案内しています。蛍光管は割れないように包んで出してください。" },
];

const sources: Source[] = [
  SRC.shinjukuFee, SRC.mitakaA, SRC.nagoyaFee, SRC.osakaHinmoku, SRC.osakaFee, SRC.fukuokaFee, SRC.sendaiSa,
  yokohama("%83V%81%5B%83%8A%83%93%83O%83%89%83C%83g", "シーリングライト"),
  SRC.kobeSa, SRC.kogataLaw, SRC.envKyoka,
];

const related: Related[] = [
  { href: "/suigin-keikoutou-shobun/", label: "蛍光灯・水銀体温計の処分", desc: "割らずに出す方法と割れたときの対処" },
  { href: "/denkyu-shobun/", label: "電球の捨て方", desc: "白熱電球・LED電球の区分と見分け方" },
  { href: "/kogata-kaden-recycle/", label: "小型家電リサイクル", desc: "回収ボックスと対象品目" },
  { href: "/sodaigomi-tesuryou-hikaku/", label: "粗大ごみの手数料の自治体比較", desc: "ベッド・ソファ・たんすの例" },
  { href: "/sodaigomi-ken-konbini/", label: "粗大ごみ処理券はコンビニで買える？", desc: "8市区の取扱店と注意点" },
  { href: "/gyousha-kyoka-kakunin/", label: "片付け業者の許可の確認方法", desc: "一般廃棄物の許可の見方" },
  { href: "/kuuki-seijouki-shobun/", label: "空気清浄機の処分方法", desc: "8市区の手数料と小型家電回収" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="シーリングライトの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          シーリングライトは、自治体の粗大ごみ（照明器具）として処分できます。当サイトが{CHECKED}に確認した8市区のうち、手数料の記載がある5市区では200円〜400円でした。蛍光管や電球は本体から外し、自治体ごとの区分で別に出してください。
        </P>
      }
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の手数料と区分は、2026年12月15日に各自治体の公式ページで確認した内容です。改定されることがあるため、申し込みの前にお住まいの自治体の最新の案内をご確認ください。"
    />
  );
}
