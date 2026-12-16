import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1216 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/tv-dai-shobun/";
const TITLE = "テレビ台の処分方法｜幅150cm・80cmの粗大ごみ手数料を6市で試算・テレビ本体との分け方";
const DESC =
  "テレビ台の処分方法を、11市区の公式ページ（2026年12月16日確認）で整理しました。幅150cmのローボード型は300円〜1,000円、幅80cmは200円〜900円の試算です。テレビ本体を一緒に出せない理由と、配線・ガラス扉の外し方も解説します。";
const PUBLISHED = "2026-12-16";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都三鷹市", "3辺の和", "195cm以下 200円／240cm以下 400円／330cm以下 600円"],
  ["川崎市", "最長辺", "50cm以上180cm未満 600円／180cm以上 1,200円"],
  ["大阪市", "幅・奥行・高さの合計", "1.5m未満 400円／2m未満 700円／2m以上 1,000円"],
  ["豊中市", "幅と高さの合計", "1m未満 400円／2m未満 900円／3m未満 1,800円／3m以上 2,700円"],
  ["福岡市", "高さと横幅", "高さ50cm未満 300円／高さ50cm以上1m未満で横幅1m未満 300円、1m以上 500円"],
  ["仙台市", "高さ・幅・奥行の合計", "1.5m未満 400円／1.5m以上 800円"],
  ["西宮市", "品目で一律", "テレビ台 300円／テレビボード 600円"],
  ["名古屋市", "—", "粗大ごみ（手数料の例に記載なし）"],
  ["神戸市", "—", "大型ごみ（品目表に金額の記載なし）"],
  ["横浜市", "—", "粗大ごみ（分別辞典に金額の記載なし）"],
  ["広島市", "—", "大型ごみ（分別事典に金額の記載なし）"],
];

const calcRows = [
  ["東京都三鷹市", "400円（235cm）", "200円（165cm）"],
  ["川崎市", "600円（150cm）", "600円（80cm）"],
  ["大阪市", "1,000円（2.35m）", "700円（1.65m）"],
  ["豊中市", "900円（1.95m）", "900円（1.25m）"],
  ["福岡市", "300円（高さ45cm）", "300円（高さ45cm）"],
  ["仙台市", "800円（2.35m）", "800円（1.65m）"],
];

const points = [
  "テレビ台は、確認した11市区すべてで粗大ごみ（神戸市・広島市は大型ごみ）の品目",
  "幅150cmのローボード型は6市の試算で300円〜1,000円、幅80cmは200円〜900円",
  "福岡市は高さ50cm未満なら横幅にかかわらず300円で、低いテレビ台の手数料が上がらない",
  "テレビ本体は家電リサイクル法の対象で、テレビ台と一緒に粗大ごみへ出せない",
];

const steps = [
  { title: "テレビと録画機器を外し、配線を写真に残す", body: "買い替え後に同じ機器をつなぐ場合は、外す前に背面の配線を撮影しておくと戻しやすくなります。転倒防止のベルトや金具で台に固定している場合は、先に外します。" },
  { title: "引き出しと棚の中を空にする", body: "取扱説明書、リモコン、録画ディスク、乾電池が残りやすい場所です。記録メディアと電池はテレビ台とは別の区分で出します。" },
  { title: "ガラス扉や棚板を固定する", body: "ガラス扉は外すか、開かないようにテープで留めます。外した部品を別に出す場合の区分は、申し込みの際に確認します。" },
  { title: "幅・奥行・高さを伝えて申し込む", body: "品目名は「テレビ台」または「テレビボード」です。西宮市のように、名称によって手数料が違う自治体もあるため、形と大きさを具体的に伝えます。" },
];

const cautions = [
  { title: "壁面収納型は別の品目になることがある", body: "背の高い収納と一体になったテレビボードは、テレビ台ではなく、棚やサイドボードとして扱われる場合があります。分割できる物は、分けたときの個数と大きさを受付で伝えてください。" },
  { title: "テレビの下で電源コードを引き抜かない", body: "テレビ台を先に動かすと、コードに引かれてテレビが倒れるおそれがあります。テレビを床に下ろしてから台を運びます。" },
];

const sections: GuideSection[] = [
  {
    id: "tesuryou",
    title: "テレビ台の区分と手数料（11市区）",
    body: (
      <>
        <P>「テレビ台」の名称で分別案内や手数料表に載っている11市区の内容です（{CHECKED}確認）。</P>
        <DataTable head={["自治体", "手数料を決める長さ", "区分・手数料"]} rows={feeRows} minWidth={700} />
        <TableNote>三鷹市の品目名は「テレビ台・電話台」です。新宿区の手数料一覧には「テレビ台」の名称がないため、表に含めていません。</TableNote>
      </>
    ),
  },
  {
    id: "shisan",
    title: "幅150cmと幅80cmの手数料（当サイトの試算）",
    body: (
      <>
        <P>
          大型テレビ向けのローボード（幅150cm・奥行40cm・高さ45cm）と、小型の台（幅80cm・奥行40cm・高さ45cm）で比べました。かっこ内は、各市の基準に当てはめた長さです。
        </P>
        <DataTable head={["自治体", "幅150cm", "幅80cm"]} rows={calcRows} minWidth={480} />
        <TableNote>当サイトによる試算です。長さで決まらない西宮市（300円または600円）は除きました。</TableNote>
        <P>
          幅が違っても金額が同じ市が4つあります。川崎市は50cm以上180cm未満、豊中市は幅と高さの合計1m以上2m未満が同じ区分に入り、仙台市は3辺の合計1.5m、福岡市は高さ50cmが境目のためです。
        </P>
      </>
    ),
  },
  {
    id: "terebi",
    title: "テレビ本体は粗大ごみに出せない",
    body: (
      <P>
        テレビは家電リサイクル法の対象です。新宿区は、テレビを含む家電4品目を粗大ごみとして収集できない物に挙げています。テレビも手放す場合は、購入店や買い替え先への引き取りの依頼など、別の手続きが必要です。料金と依頼先は<A href="/terebi-shobun/">テレビの処分方法</A>、録画用のハードディスクやディスクは<A href="/kiroku-media-shobun/">記録メディアの処分</A>で解説しています。
      </P>
    ),
  },
  { id: "junbi", title: "テレビ台を片付けて出す手順", body: <Steps items={steps} /> },
  { id: "chuui", title: "壁面収納型と運び出しの注意点", body: <Cards items={cautions} tone="warn" /> },
];

const faqs: Faq[] = [
  { q: "テレビ台は何ごみですか？", a: "当サイトが2026年12月16日に確認した11市区では、すべて粗大ごみ（神戸市・広島市は大型ごみ）です。大阪市は、最大の辺または径が30cmを超えるテレビ台を粗大ごみとしています。" },
  { q: "テレビ台の処分費用はいくらですか？", a: "幅150cm・奥行40cm・高さ45cmの台を試算すると、福岡市300円、三鷹市400円、川崎市600円、仙台市800円、豊中市900円、大阪市1,000円です。西宮市はテレビ台300円、テレビボード600円です。" },
  { q: "テレビとテレビ台を一緒に回収してもらえますか？", a: "自治体の粗大ごみでは、テレビ本体は収集できません。テレビは家電リサイクル法の手続きで、テレビ台は粗大ごみの申し込みで、それぞれ手放します。" },
];

const sources: Source[] = [
  SRC.mitakaSu, SRC.kawasaki, SRC.osakaFee, SRC.osakaHinmoku, SRC.toyonaka, SRC.fukuokaFee, SRC.sendaiTa, SRC.nishinomiya, SRC.nagoyaSearch, SRC.nagoyaFee, SRC.kobeTa,
  yokohama("%83e%83%8C%83r%91%E4", "テレビ台"),
  SRC.hiroshimaTa, SRC.shinjukuRule,
];

const related: Related[] = [
  { href: "/terebi-shobun/", label: "テレビの処分方法", desc: "リサイクル料金と依頼先" },
  { href: "/kiroku-media-shobun/", label: "記録メディアの処分", desc: "外付けHDD・録画ディスクの出し方" },
  { href: "/hondana-shobun/", label: "本棚の処分方法", desc: "8市区の手数料と大きさの測り方" },
  { href: "/color-box-shobun/", label: "カラーボックスの処分方法", desc: "9市区の手数料と3段サイズの試算" },
  { href: "/dining-table-shobun/", label: "ダイニングテーブルの処分方法", desc: "4人用・2人用の手数料の試算" },
  { href: "/dvd-player-shobun/", label: "DVDプレーヤーの処分方法", desc: "12市区の手数料とディスクの区分" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="テレビ台の処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          テレビ台は、自治体の粗大ごみに申し込んで処分します。当サイトが{CHECKED}に確認した11市区では、すべて粗大ごみ（神戸市・広島市は大型ごみ）の品目でした。幅150cmのローボード型の手数料は、6市の試算で300円〜1,000円です。テレビ本体は家電リサイクル法の対象のため、台とは別に手放します。
        </P>
      }
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の手数料と区分は、2026年12月16日に各自治体の公式ページで確認した内容です。テレビ台の幅別の金額は当サイトの試算です。品目名や大きさの数え方は、お住まいの自治体の受付でご確認ください。"
    />
  );
}
