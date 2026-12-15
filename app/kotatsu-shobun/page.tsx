import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1215 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/kotatsu-shobun/";
const TITLE = "こたつの処分方法｜8市区の粗大ごみ手数料と天板・こたつ布団・ヒーターの数え方、75cm角の試算";
const DESC =
  "こたつの処分方法を、新宿区・三鷹市・川崎市・名古屋市・大阪市・福岡市・仙台市・神戸市と横浜市の公式ページ（2026年12月15日確認）で整理しました。こたつの手数料は自治体ごとに大きさの区分が異なり、天板を一緒に数えるか別に受け付けるかも分かれます。75cm角の家具調でないこたつを例に手数料を試算しました。";
const PUBLISHED = "2026-12-15";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "最長辺100cm未満 400円／100cm以上150cm未満 900円／150cm以上 1,300円", "こたつ板を除く。こたつ板は別途受付"],
  ["東京都三鷹市", "最大辺90cm以下 200円／90cm超180cm以下 400円", "こたつ板単品も同じ区分で申し込む"],
  ["川崎市", "最長辺の長さで決まる（50cm以上180cm未満 600円など）", "コタツとコタツ板は一組で1個"],
  ["名古屋市", "最大の辺または径120cm以下 1,000円／120cm超 1,500円", "—"],
  ["大阪市", "200円（電気こたつ）", "小型家電リサイクル回収（宅配便・有料）の対象。出せない場合は粗大ごみ"],
  ["福岡市", "300円", "品目名は「こたつ【天板を含む】」"],
  ["仙台市", "家具調以外 400円／家具調 800円", "天板を含む。家具調以外は主に正方形で簡単に運べるもの"],
  ["神戸市", "大型ごみ", "こたつ・こたつ天板・こたつ布団はいずれも大型ごみ。金額の記載なし"],
];

const calcRows = [
  ["東京都新宿区", "最長辺75cm（100cm未満）＋こたつ板は別途受付", "400円＋こたつ板"],
  ["東京都三鷹市", "最大辺75cm（90cm以下）", "200円"],
  ["川崎市", "最長辺75cm（50cm以上180cm未満）・天板と一組", "600円"],
  ["名古屋市", "最大の辺75cm（120cm以下）", "1,000円"],
  ["大阪市", "電気こたつ", "200円"],
  ["福岡市", "天板を含む", "300円"],
  ["仙台市", "家具調以外・天板を含む", "400円"],
];

const partsRows = [
  ["こたつ布団", "名古屋市は「布団、こたつ布団（2枚まで）」250円。神戸市は大型ごみ（丸めてひもでしばる）。横浜市は粗大ごみ（畳んで50cm未満は燃やすごみ）"],
  ["ヒーターユニット", "横浜市は小さな金属類（30cm以上は粗大ごみ）"],
  ["こたつカバー・敷き", "横浜市はこたつカバーを古布（洗濯して乾かしてから）、こたつ敷きを粗大ごみ（畳んで50cm未満は燃やすごみ）"],
  ["脚", "横浜市は「こたつ、テーブル、椅子の足」を燃やすごみ（50cm以上は粗大ごみ。金属製は30cm以上で粗大ごみ、30cm未満は小さな金属類）"],
];

const points = [
  "確認した8市区では、こたつはいずれも粗大ごみ（神戸市は大型ごみ）の品目",
  "天板の扱いは、新宿区が別途受付、福岡市・仙台市が天板を含む、川崎市が一組で1個と分かれる",
  "75cm角の家具調でないこたつで当サイトが試算すると、200円（三鷹市・大阪市）〜1,000円（名古屋市）。新宿区は本体400円にこたつ板の手数料が加わる",
  "こたつ布団・ヒーターユニット・脚は、自治体によって本体と別の区分になる",
];

const steps = [
  { title: "天板・脚・ヒーターを外せるか確かめる", body: "横浜市はヒーターユニットを小さな金属類（30cm以上は粗大ごみ）、脚を燃やすごみ（50cm以上は粗大ごみ）としています。新宿区はこたつ板を別途受付としているため、天板の扱いを先に確認します。" },
  { title: "最長辺を測る", body: "新宿区は100cmと150cm、三鷹市は90cmと180cm、名古屋市は120cmで手数料の区分が変わります。天板の一番長い辺を測っておきます。" },
  { title: "こたつ布団の出し方を決める", body: "名古屋市は「布団、こたつ布団（2枚まで）」を250円、神戸市は大型ごみとして丸めてひもでしばって出すよう案内しています。横浜市は畳んで50cm未満なら燃やすごみです。" },
  { title: "粗大ごみ受付に申し込み、処理券を貼って出す", body: "品目名（こたつ・こたつ板・こたつ布団など）と大きさを伝えて申し込み、手数料、収集日、受付番号を控えます。処理券を1点ごとに貼り、収集日の朝に出します。" },
];

const cautions = [
  { title: "家具調こたつは区分を確かめる", body: "仙台市は家具調のこたつを800円とし、家具調以外（主に正方形で簡単に運べるもの）の400円と区分を分けています。大きなダイニングこたつは、申し込みの際に区分を確認してください。" },
  { title: "許可のない回収業者に渡さない", body: "環境省は、家庭の廃棄物を回収するには市区町村の一般廃棄物処理業の許可または委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できないと説明しています。" },
];

const sections: GuideSection[] = [
  {
    id: "tesuryou",
    title: "こたつの手数料と大きさの区分（8市区）",
    body: (
      <>
        <P>各自治体の公式ページで{CHECKED}に確認した、こたつの手数料と大きさの区分です。スマートフォンでは表を横にスクロールしてご覧ください。</P>
        <DataTable head={["自治体", "大きさの区分と手数料", "天板・備考"]} rows={feeRows} minWidth={720} />
        <TableNote>出典は各自治体の公式ページ（本記事末尾の一覧）。川崎市は品目ごとではなく最長辺の長さで手数料が決まります。</TableNote>
      </>
    ),
  },
  {
    id: "shisan",
    title: "75cm角のこたつの手数料（当サイトの試算）",
    body: (
      <>
        <P>上の区分に、天板が75cm×75cmで家具調でない電気こたつを当てはめて当サイトが計算した手数料です。実際の手数料は申し込みの際に各自治体でご確認ください。</P>
        <DataTable head={["自治体", "当てはめた区分", "試算した手数料"]} rows={calcRows} minWidth={560} />
        <TableNote>当サイトによる試算（{CHECKED}時点の各自治体の基準にもとづく）。神戸市は金額の記載がないため除いています。新宿区のこたつ板の手数料は品目一覧で確認してください。</TableNote>
        <P>
          お住まいの地域の申し込み先は、<A href="/area/shinjuku-ku/sodaigomi/">新宿区</A>、<A href="/area/kawasaki/sodaigomi/">川崎市</A>、<A href="/area/nagoya/sodaigomi/">名古屋市</A>、<A href="/area/osaka/sodaigomi/">大阪市</A>、<A href="/area/fukuoka/sodaigomi/">福岡市</A>、<A href="/area/sendai/sodaigomi/">仙台市</A>、<A href="/area/kobe/sodaigomi/">神戸市</A>の粗大ごみのページでご案内しています。
        </P>
      </>
    ),
  },
  {
    id: "buhin",
    title: "こたつ布団・ヒーター・脚の出し方",
    body: (
      <>
        <DataTable head={["部品", "自治体の案内"]} rows={partsRows} minWidth={560} />
        <TableNote>出典は名古屋市・神戸市・横浜市の公式ページ（本記事末尾の一覧）。{CHECKED}確認。</TableNote>
        <P>
          小型家電リサイクル法の施行令は、対象となる電気機械器具に「電気こたつ、電気ストーブその他の保温用電気機械器具」を挙げています。大阪市は電気こたつを宅配便による小型家電リサイクル回収（有料）の対象としています。布団の処分は<A href="/futon-mattress-shobun/">布団・マットレスの処分</A>をご覧ください。
        </P>
      </>
    ),
  },
  { id: "junbi", title: "こたつを粗大ごみに出す手順", body: <Steps items={steps} /> },
  { id: "chuui", title: "区分の確認と回収業者に関する注意点", body: <Cards items={cautions} tone="warn" /> },
];

const faqs: Faq[] = [
  { q: "こたつは何ごみですか？", a: "当サイトが2026年12月15日に確認した8市区では、いずれも粗大ごみ（神戸市は大型ごみ）の品目です。大阪市は電気こたつを小型家電リサイクル回収（宅配便・有料）の対象にもしています。" },
  { q: "こたつの処分費用はいくらですか？", a: "自治体と大きさによって異なります。75cm角の家具調でないこたつで当サイトが試算すると、三鷹市と大阪市200円、福岡市300円、仙台市400円、川崎市600円、名古屋市1,000円です。新宿区は本体400円にこたつ板の手数料が加わります。" },
  { q: "天板は別に申し込みますか？", a: "新宿区はこたつ板を別途受付としています。福岡市と仙台市は天板を含む金額、川崎市はコタツとコタツ板を一組で1個として扱います。" },
  { q: "こたつ布団も一緒に出せますか？", a: "こたつ布団は本体とは別の品目です。名古屋市は「布団、こたつ布団（2枚まで）」を250円、神戸市は大型ごみ（丸めてひもでしばる）、横浜市は粗大ごみ（畳んで50cm未満は燃やすごみ）としています。" },
];

const sources: Source[] = [
  SRC.shinjukuFee, SRC.mitakaA, SRC.kawasaki, SRC.nagoyaFee, SRC.osakaFee, SRC.osakaHinmoku, SRC.fukuokaFee, SRC.sendaiKa,
  yokohama("%82%B1%82%BD%82%C2", "こたつ"),
  SRC.kobeKa, SRC.kogataLaw, SRC.envKyoka,
];

const related: Related[] = [
  { href: "/kisetsu-kaden-hokan-shobun/", label: "季節家電のしまい方と処分", desc: "扇風機・電気ストーブ・こたつ・加湿器" },
  { href: "/futon-mattress-shobun/", label: "布団・マットレスの処分", desc: "自治体の区分と出し方" },
  { href: "/sekiyu-stove-shobun/", label: "石油ストーブ・石油ファンヒーターの処分方法", desc: "灯油と電池を抜いて粗大ごみへ" },
  { href: "/oil-heater-shobun/", label: "オイルヒーターの処分方法", desc: "自治体の手数料と重さの扱い" },
  { href: "/sodaigomi-ken-konbini/", label: "粗大ごみ処理券はコンビニで買える？", desc: "8市区の取扱店と注意点" },
  { href: "/kuuki-seijouki-shobun/", label: "空気清浄機の処分方法", desc: "8市区の手数料と小型家電回収" },
  { href: "/dining-table-shobun/", label: "ダイニングテーブルの処分方法", desc: "4人用・2人用の手数料の試算" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="こたつの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          こたつは、自治体の粗大ごみとして処分できます。手数料は自治体ごとに大きさの区分が異なり、天板を一緒に数えるかどうかも分かれます。当サイトが{CHECKED}に確認した基準で、75cm角の家具調でないこたつを試算すると、7市区で200円〜1,000円でした（新宿区はこたつ板が別途）。
        </P>
      }
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の手数料と区分は、2026年12月15日に各自治体の公式ページで確認した内容です。試算は当サイトによるもので、実際の手数料は申し込みの際に各自治体でご確認ください。"
    />
  );
}
