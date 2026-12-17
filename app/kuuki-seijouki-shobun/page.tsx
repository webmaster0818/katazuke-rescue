import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1215 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/kuuki-seijouki-shobun/";
const TITLE = "空気清浄機の処分方法｜8市区の粗大ごみ手数料（200円〜500円）と小型家電回収・フィルターの出し方";
const DESC =
  "空気清浄機の処分方法を、新宿区・三鷹市・名古屋市・大阪市・福岡市・仙台市・横浜市・神戸市の公式ページ（2026年12月15日確認）で整理しました。粗大ごみの手数料は200円〜500円です。大阪市・仙台市は小型家電としての回収も案内し、横浜市は50cm未満のものを燃やすごみとしています。";
const PUBLISHED = "2026-12-15";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "粗大ごみ 400円", "—"],
  ["東京都三鷹市", "粗大ごみ 200円", "フロン・代替フロンを使用しているものは市では収集不可"],
  ["名古屋市", "粗大ごみ 500円", "—"],
  ["大阪市", "粗大ごみ 200円", "品目名は「空気清浄器」。小型家電リサイクル回収（宅配便・有料）の対象。リサイクル回収に出せない場合は普通ごみまたは粗大ごみ"],
  ["福岡市", "粗大ごみ 300円", "—"],
  ["仙台市", "粗大ごみ 400円", "おおむね30cm以下のものは家庭ごみ。小型家電としても回収"],
  ["横浜市", "燃やすごみ", "50cm以上のものは粗大ごみ。ガラス部分は外して燃えないごみ"],
  ["神戸市", "大型ごみ", "指定袋に入り5kg以下のものは燃えないごみ。金額の記載なし"],
];

const points = [
  "粗大ごみの手数料の記載がある6市区では200円（三鷹市・大阪市）〜500円（名古屋市）",
  "横浜市は50cm未満、仙台市はおおむね30cm以下、神戸市は指定袋に入り5kg以下のものを家庭ごみとしている",
  "大阪市は宅配便による小型家電リサイクル回収（有料）、仙台市は小型家電としての回収も案内している",
  "三鷹市は、フロン・代替フロンを使用しているものを市では収集しないとしている",
];

const steps = [
  { title: "水タンクの水を捨て、フィルターを外す", body: "加湿機能付きの機種は、タンクとトレーの水を捨てて乾かします。横浜市はエアコン・空気清浄機などのフィルターを燃やすごみ（50cm以上は粗大ごみ）としています。" },
  { title: "大きさと重さを確かめる", body: "横浜市は50cm未満の空気清浄機を燃やすごみ、仙台市はおおむね30cm以下を家庭ごみ、神戸市は指定袋に入り5kg以下を燃えないごみとしています。本体の高さを測り、家庭ごみで出せるか確認します。" },
  { title: "小型家電の回収を使うか決める", body: "大阪市は宅配便による自宅回収（有料）を実施し、仙台市も小型家電として回収しています。パソコンなどと一緒に出す場合は、回収の対象品目を確認します。" },
  { title: "粗大ごみとして申し込む", body: "家庭ごみや回収に出せない大きさの場合は、粗大ごみ受付に申し込みます。手数料、収集日、受付番号を控え、処理券を貼って収集日の朝に出します。" },
];

const cautions = [
  { title: "フロンを使う機種は自治体に確認する", body: "三鷹市は、フロン・代替フロンを使用している空気清浄機を市では収集しないとしています。フロンを使用しているか分からない場合は、取扱説明書やメーカーの案内で確認し、申し込みの際に自治体に伝えてください。" },
  { title: "許可のない回収業者に渡さない", body: "環境省は、家庭の廃棄物を回収するには市区町村の一般廃棄物処理業の許可または委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できないと説明しています。" },
];

const sections: GuideSection[] = [
  {
    id: "tesuryou",
    title: "空気清浄機の区分と手数料（8市区）",
    body: (
      <>
        <P>各自治体の公式ページで{CHECKED}に確認した、空気清浄機の区分と手数料です。スマートフォンでは表を横にスクロールしてご覧ください。</P>
        <DataTable head={["自治体", "区分・手数料", "対象・備考"]} rows={feeRows} minWidth={640} />
        <TableNote>出典は各自治体の公式ページ（本記事末尾の一覧）。品目名は各自治体の表記にもとづきます。</TableNote>
        <P>
          お住まいの地域の申し込み先は、<A href="/area/shinjuku-ku/sodaigomi/">新宿区</A>、<A href="/area/nagoya/sodaigomi/">名古屋市</A>、<A href="/area/osaka/sodaigomi/">大阪市</A>、<A href="/area/fukuoka/sodaigomi/">福岡市</A>、<A href="/area/sendai/sodaigomi/">仙台市</A>、<A href="/area/yokohama/sodaigomi/">横浜市</A>、<A href="/area/kobe/sodaigomi/">神戸市</A>の粗大ごみのページでご案内しています。
        </P>
      </>
    ),
  },
  {
    id: "kogata",
    title: "家庭ごみ・小型家電回収で出せる空気清浄機",
    body: (
      <>
        <P>
          空気清浄機は、大きさによっては粗大ごみではなく家庭ごみとして出せます。横浜市は50cm未満のものを燃やすごみ（ガラス部分は外して燃えないごみ）、仙台市はおおむね30cm以下のものを家庭ごみ、神戸市は指定袋に入り5kg以下のものを燃えないごみとしています。
        </P>
        <P>
          大阪市は空気清浄器を小型家電リサイクル回収（宅配便による自宅回収・有料）の対象とし、リサイクル回収に出せない場合は普通ごみまたは粗大ごみに出すよう案内しています。仙台市も小型家電としての回収を案内しています。回収ボックスの使い方は<A href="/kogata-kaden-recycle/">小型家電リサイクル</A>で解説しています。
        </P>
      </>
    ),
  },
  { id: "junbi", title: "空気清浄機を処分する手順", body: <Steps items={steps} /> },
  { id: "chuui", title: "フロンと回収業者に関する注意点", body: <Cards items={cautions} tone="warn" /> },
];

const faqs: Faq[] = [
  { q: "空気清浄機は何ごみですか？", a: "自治体と大きさによって異なります。当サイトが2026年12月15日に確認した8市区のうち6市区は粗大ごみ、神戸市は大型ごみ（指定袋に入り5kg以下は燃えないごみ）、横浜市は燃やすごみ（50cm以上は粗大ごみ）としています。" },
  { q: "空気清浄機の処分費用はいくらですか？", a: "三鷹市と大阪市200円、福岡市300円、新宿区と仙台市400円、名古屋市500円です。横浜市は50cm未満なら燃やすごみとして出せます。" },
  { q: "空気清浄機は家電リサイクル法の対象ですか？", a: "家電リサイクル法の対象はエアコン・テレビ・冷蔵庫と冷凍庫・洗濯機と衣類乾燥機の4品目で、空気清浄機は含まれていません。確認した自治体では粗大ごみや家庭ごみとして収集しています。" },
  { q: "フィルターはどう捨てますか？", a: "横浜市は、エアコン・空気清浄機などのフィルターを燃やすごみ（50cm以上は粗大ごみ）としています。ほかの自治体は、分別の案内でご確認ください。" },
];

const sources: Source[] = [
  SRC.shinjukuFee, SRC.mitakaA, SRC.nagoyaFee, SRC.osakaFee, SRC.osakaHinmoku, SRC.fukuokaFee, SRC.sendaiKa,
  yokohama("%8B%F3%8BC%90%B4%8F%F2%8B%40", "空気清浄機"),
  SRC.kobeKa, SRC.kadenLaw, SRC.envKyoka,
];

const related: Related[] = [
  { href: "/kogata-kaden-recycle/", label: "小型家電リサイクル", desc: "回収ボックスと対象品目" },
  { href: "/kisetsu-kaden-hokan-shobun/", label: "季節家電のしまい方と処分", desc: "扇風機・電気ストーブ・こたつ・加湿器" },
  { href: "/kaden-recycle-shobun/", label: "家電リサイクル法対象品の処分方法", desc: "冷蔵庫・洗濯機・テレビ・エアコン" },
  { href: "/sodaigomi-tesuryou-hikaku/", label: "粗大ごみの手数料の自治体比較", desc: "ベッド・ソファ・たんすの例" },
  { href: "/gyousha-kyoka-kakunin/", label: "片付け業者の許可の確認方法", desc: "一般廃棄物の許可の見方" },
  { href: "/kotatsu-shobun/", label: "こたつの処分方法", desc: "8市区の手数料と天板・こたつ布団の数え方" },
  { href: "/kashitsuki-shobun/", label: "加湿器の処分方法", desc: "12市区の区分とフィルターの捨て方" },
  { href: "/joshitsuki-shobun/", label: "除湿機の処分方法", desc: "13市区の手数料とフロン入りの扱い" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="空気清浄機の処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          空気清浄機は、自治体の粗大ごみとして処分できます。当サイトが{CHECKED}に確認した8市区のうち、手数料の記載がある6市区では200円〜500円でした。横浜市は50cm未満のものを燃やすごみとし、大阪市・仙台市は小型家電としての回収も案内しています。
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
