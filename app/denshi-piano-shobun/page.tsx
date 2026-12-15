import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1215 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/denshi-piano-shobun/";
const TITLE = "電子ピアノの処分方法｜6市の粗大ごみ手数料（1,000円〜2,000円）と重さの上限・椅子の扱い";
const DESC =
  "電子ピアノの処分方法を、名古屋市・大阪市・福岡市・仙台市・横浜市・神戸市の公式ページ（2026年12月15日確認）で整理しました。粗大ごみの手数料は1,000円〜2,000円です。仙台市は100kgを超えるものを許可業者に依頼するよう案内し、神戸市は70kg以下のものを大型ごみとしています。";
const PUBLISHED = "2026-12-15";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["名古屋市", "粗大ごみ 2,000円", "品目名は「電子ピアノ（脚付きのもの）」。電子オルガンは2,500円。100kg未満の電子ピアノ等は粗大ごみ"],
  ["大阪市", "粗大ごみ 1,000円", "オルガンも1,000円"],
  ["福岡市", "粗大ごみ 1,000円", "品目名は「エレクトーン・電子ピアノ」。椅子は別料金"],
  ["仙台市", "粗大ごみ 1,600円", "付属の椅子は別途料金。100kgを超えるものは許可業者に依頼"],
  ["横浜市", "粗大ごみ", "金額の記載なし"],
  ["神戸市", "大型ごみ", "70kg以下の電子ピアノ・電子オルガン・エレクトーンなどが大型ごみ。特に大きなものは販売店などに相談。金額の記載なし"],
];

const points = [
  "確認した6市では、電子ピアノはいずれも粗大ごみ（神戸市は大型ごみ）の品目",
  "手数料を確認できた4市では1,000円（大阪市・福岡市）〜2,000円（名古屋市）。仙台市は1,600円",
  "福岡市・仙台市は、付属の椅子を別料金としている",
  "仙台市は100kgを超えるものを許可業者に依頼するよう案内し、神戸市は70kg以下、名古屋市は100kg未満のものを粗大ごみ（神戸市は大型ごみ）としている",
];

const steps = [
  { title: "品目名と重さを確かめる", body: "電子ピアノ・電子オルガン・エレクトーンなど、自治体の品目名を確認します。仙台市は100kgを超えるものを許可業者に依頼するよう案内し、神戸市は70kg以下のものを大型ごみとしているため、取扱説明書などで本体の重さを確認しておきます。" },
  { title: "椅子・スタンドの数え方を確かめる", body: "福岡市は椅子を別料金とし、仙台市も付属の椅子を別途料金としています。名古屋市の品目名は「電子ピアノ（脚付きのもの）」です。椅子や脚を一緒に出す場合は、申し込みの際に伝えます。" },
  { title: "粗大ごみ受付に申し込む", body: "品目名を伝えて申し込み、手数料、収集日、受付番号を控えます。重さの上限を超える場合は、販売店・メーカーや許可業者に相談します。" },
  { title: "処理券を貼り、指定の場所まで運び出す", body: "手数料分の処理券を貼り、収集日の朝に指定の場所へ出します。重量があるため、運び出しの人手を事前に確保してください。" },
];

const cautions = [
  { title: "アコースティックピアノは市で収集しない", body: "仙台市はピアノを「販売店・メーカーまたは専門業者に相談」、神戸市は「市では収集できません（販売店などで回収）」としています。名古屋市も、ピアノは販売店等に相談し、100kg未満の電子ピアノ等は粗大ごみに出すよう案内しています。" },
  { title: "許可のない回収業者に渡さない", body: "環境省は、家庭の廃棄物を回収するには市区町村の一般廃棄物処理業の許可または委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できないと説明しています。まだ使える製品を中古品として買い取ってもらう場合は、古物商の許可を持つリユースショップが依頼先になります。" },
];

const sections: GuideSection[] = [
  {
    id: "tesuryou",
    title: "電子ピアノの区分と手数料（6市）",
    body: (
      <>
        <P>各自治体の公式ページで{CHECKED}に確認した、電子ピアノの区分と手数料です。スマートフォンでは表を横にスクロールしてご覧ください。</P>
        <DataTable head={["自治体", "区分・手数料", "対象・備考"]} rows={feeRows} minWidth={640} />
        <TableNote>出典は各自治体の公式ページ（本記事末尾の一覧）。品目名は各自治体の表記にもとづきます。</TableNote>
        <P>
          お住まいの地域の申し込み先は、<A href="/area/nagoya/sodaigomi/">名古屋市</A>、<A href="/area/osaka/sodaigomi/">大阪市</A>、<A href="/area/fukuoka/sodaigomi/">福岡市</A>、<A href="/area/sendai/sodaigomi/">仙台市</A>、<A href="/area/yokohama/sodaigomi/">横浜市</A>、<A href="/area/kobe/sodaigomi/">神戸市</A>の粗大ごみのページでご案内しています。
        </P>
      </>
    ),
  },
  {
    id: "omosa",
    title: "重さの上限と小型家電リサイクル法での位置づけ",
    body: (
      <>
        <P>
          仙台市は100kgを超える電子ピアノを許可業者に依頼するよう案内し、神戸市は70kg以下の電子ピアノ・電子オルガン・エレクトーンなどを大型ごみとしています。名古屋市は100kg未満の電子ピアノ等を粗大ごみとしています。
        </P>
        <P>
          小型家電リサイクル法の施行令は、対象となる電気機械器具に「電子楽器及び電気楽器」を挙げています。ただし、確認した6市では、電子ピアノはいずれも粗大ごみ（神戸市は大型ごみ）の品目として掲載されています。楽器全般の手放し方は<A href="/gakki-shobun-kaitori/">楽器の処分と買取</A>で解説しています。
        </P>
      </>
    ),
  },
  { id: "junbi", title: "電子ピアノを粗大ごみに出す手順", body: <Steps items={steps} /> },
  {
    id: "chuui",
    title: "ピアノと回収業者に関する注意点",
    body: (
      <>
        <Cards items={cautions} tone="warn" />
        <P>重量物の運び出しについては、<A href="/piano-kinko-hanshutsu/">ピアノ・金庫など重量物の搬出と処分</A>をご覧ください。</P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "電子ピアノは何ごみですか？", a: "当サイトが2026年12月15日に確認した6市では、いずれも粗大ごみ（神戸市は大型ごみ）の品目です。仙台市は100kgを超えるものを許可業者に依頼するよう案内し、神戸市は70kg以下のものを大型ごみとしています。" },
  { q: "電子ピアノの処分費用はいくらですか？", a: "大阪市と福岡市は1,000円、仙台市は1,600円、名古屋市は2,000円（脚付きのもの）です。横浜市と神戸市は確認した品目表に金額の記載がないため、申し込みの際にご確認ください。" },
  { q: "椅子も一緒に出せますか？", a: "福岡市は椅子を別料金、仙台市は付属の椅子を別途料金としています。椅子を出す場合は、本体とは別の品目として申し込んでください。" },
  { q: "アップライトピアノも粗大ごみに出せますか？", a: "仙台市・神戸市・名古屋市はピアノを市で収集せず、販売店・メーカーなどへの相談を案内しています。" },
];

const sources: Source[] = [
  SRC.nagoyaFee, SRC.nagoyaSearch, SRC.osakaFee, SRC.fukuokaFee, SRC.sendaiTa, SRC.sendaiHa,
  yokohama("%93d%8Eq%83s%83A%83m", "電子ピアノ"),
  SRC.kobeTa, SRC.kobeHa, SRC.kogataLaw, SRC.envKyoka,
];

const related: Related[] = [
  { href: "/gakki-shobun-kaitori/", label: "楽器の処分と買取", desc: "使わなくなった楽器を手放すルート" },
  { href: "/piano-kinko-hanshutsu/", label: "ピアノ・金庫など重量物の搬出と処分", desc: "自力搬出を避けるべき理由" },
  { href: "/oogata-kagu-shobun/", label: "大型家具の処分方法", desc: "運べない家具の搬出と処分の選択肢" },
  { href: "/sodaigomi-tesuryou-hikaku/", label: "粗大ごみの手数料の自治体比較", desc: "ベッド・ソファ・たんすの例" },
  { href: "/gyousha-kyoka-kakunin/", label: "片付け業者の許可の確認方法", desc: "一般廃棄物の許可の見方" },
  { href: "/keyboard-shobun/", label: "キーボードの処分方法", desc: "持ち運べる鍵盤楽器の手数料" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="電子ピアノの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          電子ピアノは、自治体の粗大ごみとして処分できます。当サイトが{CHECKED}に確認した6市では、手数料の記載がある4市で1,000円〜2,000円でした。仙台市は100kgを超えるものを許可業者に依頼するよう案内し、神戸市は70kg以下のものを大型ごみとしているため、出す前に本体の重さを確認してください。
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
