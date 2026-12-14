import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1214 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/suitcase-shobun/";
const TITLE = "スーツケースの処分方法｜8市区の粗大ごみ手数料とキャリーバッグを家庭ごみで出せる大きさ";
const DESC =
  "スーツケースの処分方法を、新宿区・三鷹市・名古屋市・大阪市・福岡市・仙台市・横浜市・神戸市の公式ページ（2026年12月14日確認）で整理しました。粗大ごみの手数料は200円〜400円です。横浜市と神戸市では、大きさや重さの条件を満たすキャリーバッグを家庭ごみとして出せます。";
const PUBLISHED = "2026-12-14";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "粗大ごみ 400円", "トランクも400円"],
  ["東京都三鷹市", "粗大ごみ 200円", "中は空にする。かばん類（スーツケース・トランク・アタッシュケース・旅行鞄）も200円"],
  ["名古屋市", "粗大ごみ 250円", "45リットルの指定袋に入らないものが粗大ごみの対象"],
  ["大阪市", "粗大ごみ 200円", "最大の辺または径が30cmを超えるものが粗大ごみの対象"],
  ["福岡市", "粗大ごみ 300円", "指定袋に入らない大きさの物が粗大ごみの対象"],
  ["仙台市", "粗大ごみ 400円", "品目名は「スーツケース・トランク」「キャリーケース（スーツケース）」"],
  ["横浜市", "粗大ごみ", "50cm未満のものは燃やすごみ。キャスターバッグは布・プラスチック製で50cm未満なら燃やすごみ。金額の記載なし"],
  ["神戸市", "大型ごみ", "キャリーバッグは指定袋に入り5kg以下なら燃えないごみ。金額の記載なし"],
];

const points = [
  "確認した8市区では、スーツケースはいずれも粗大ごみ（神戸市は大型ごみ）の品目",
  "手数料を確認できた6市区では200円（三鷹市・大阪市）〜400円（新宿区・仙台市）",
  "横浜市は50cm未満、神戸市は指定袋に入り5kg以下のキャリーバッグを家庭ごみとして扱う",
  "三鷹市は中身を空にして出すよう案内している",
];

const prep = [
  { title: "中身を空にする", body: "三鷹市の料金表は、スーツケースについて「中は空にしてください」と案内しています。ポケットや仕切りの中に物が残っていないかも確認します。" },
  { title: "一番長い辺を測る", body: "横浜市の粗大ごみの長さの基準は一番長い辺で、金属製は30cm、それ以外は50cmです。横浜市では50cm未満のスーツケースは燃やすごみとして出せます。神戸市は指定袋に入り5kg以下のキャリーバッグを燃えないごみとしています。" },
  { title: "粗大ごみ受付センターに申し込む", body: "粗大ごみの対象となる大きさであれば、品目名（スーツケース）を伝えて申し込み、手数料、収集日、受付番号を控えます。" },
  { title: "処理券を貼って収集日の朝に出す", body: "大阪市の場合は、手数料券に受付番号または氏名を記入して品目1点ごとに貼り、収集日当日の午前8時30分までに出します。" },
];

const cautions = [
  { title: "かばん類として申し込める自治体もある", body: "三鷹市は、スーツケース・トランク・アタッシュケース・旅行鞄を「かばん類」として200円で受け付けています。仙台市も「スーツケース・トランク」を同じ品目として扱っています。申し込みの際は自治体の品目名に合わせて伝えてください。" },
  { title: "許可のない回収業者に渡さない", body: "環境省は、家庭の廃棄物を回収するには市区町村の一般廃棄物処理業の許可または委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できないと説明しています。まだ使える製品を中古品として買い取ってもらう場合は、古物商の許可を持つリユースショップが依頼先になります。" },
];

const sections: GuideSection[] = [
  {
    id: "tesuryou",
    title: "スーツケースの区分と手数料（8市区）",
    body: (
      <>
        <P>各自治体の公式ページで{CHECKED}に確認した、スーツケースの区分と手数料です。スマートフォンでは表を横にスクロールしてご覧ください。</P>
        <DataTable head={["自治体", "区分・手数料", "対象の大きさ・備考"]} rows={feeRows} minWidth={640} />
        <TableNote>出典は各自治体の公式ページ（本記事末尾の一覧）。品目名は各自治体の表記にもとづきます。名古屋市・大阪市・福岡市の大きさの基準は、各市の粗大ごみの案内にもとづきます。</TableNote>
        <P>
          お住まいの地域の申し込み先は、<A href="/area/shinjuku-ku/sodaigomi/">新宿区</A>、<A href="/area/nagoya/sodaigomi/">名古屋市</A>、<A href="/area/osaka/sodaigomi/">大阪市</A>、<A href="/area/fukuoka/sodaigomi/">福岡市</A>、<A href="/area/sendai/sodaigomi/">仙台市</A>、<A href="/area/yokohama/sodaigomi/">横浜市</A>、<A href="/area/kobe/sodaigomi/">神戸市</A>の粗大ごみのページでご案内しています。
        </P>
      </>
    ),
  },
  {
    id: "katei",
    title: "家庭ごみとして出せる大きさの基準",
    body: (
      <>
        <P>
          横浜市の分別辞典は、旅行用のスーツケースを粗大ごみとし、50cm未満のものは燃やすごみとしています。キャスターバッグも、布・プラスチック製で50cm未満のものは燃やすごみです。神戸市は、キャリーバッグのうち指定袋に入り5kg以下のものを燃えないごみ、指定袋に入らないものや5kg以上のものを大型ごみとしています。
        </P>
        <P>
          名古屋市は令和8年10月から、粗大ごみの対象を「容量45リットルの指定袋に入らないもの」に変更しました。機内持ち込みサイズなど小型のスーツケースは、自治体によって家庭ごみの扱いになる場合があります。大きさの基準の違いは<A href="/sodaigomi-size-kijun/">粗大ごみになる大きさの基準</A>で解説しています。
        </P>
      </>
    ),
  },
  { id: "junbi", title: "スーツケースを粗大ごみに出す手順", body: <Steps items={prep} /> },
  {
    id: "chuui",
    title: "品目名と回収業者に関する注意点",
    body: (
      <>
        <Cards items={cautions} tone="warn" />
        <P>かばん全般の整理は、<A href="/bag-kaban-seiri-shobun/">バッグ・かばんの整理と処分</A>をご覧ください。</P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "スーツケースは何ごみですか？", a: "当サイトが2026年12月14日に確認した8市区では、いずれも粗大ごみ（神戸市は大型ごみ）の品目です。横浜市は50cm未満のものを燃やすごみ、神戸市は指定袋に入り5kg以下のキャリーバッグを燃えないごみとしています。" },
  { q: "スーツケースの処分費用はいくらですか？", a: "三鷹市・大阪市は200円、名古屋市は250円、福岡市は300円、新宿区・仙台市は400円です。横浜市と神戸市は確認した品目表に金額の記載がないため、申し込みの際にご確認ください。" },
  { q: "トランクもスーツケースと同じ手数料ですか？", a: "確認した自治体では同じ扱いでした。新宿区はスーツケース・トランクとも400円、三鷹市はかばん類（スーツケース・トランク・アタッシュケース・旅行鞄）として200円、仙台市は「スーツケース・トランク」として400円です。" },
  { q: "中身が入ったまま出してもよいですか？", a: "三鷹市は、スーツケースの中は空にして出すよう案内しています。中身は自治体の区分に従って別に出してください。" },
];

const sources: Source[] = [
  SRC.shinjukuFee, SRC.mitakaA, SRC.mitakaSu, SRC.nagoyaFee, SRC.nagoyaChange, SRC.osakaFee, SRC.osakaRule, SRC.fukuokaFee, SRC.fukuokaRule, SRC.sendaiKa, SRC.sendaiSa,
  yokohama("%83X%81%5B%83c%83P%81%5B%83X", "スーツケース"),
  SRC.kobeKa, SRC.kobeSa, SRC.envKyoka,
];

const related: Related[] = [
  { href: "/bag-kaban-seiri-shobun/", label: "バッグ・かばんの整理と処分", desc: "使わないかばんの手放し方" },
  { href: "/sodaigomi-size-kijun/", label: "粗大ごみになる大きさの基準", desc: "自治体ごとの違いと解体前の確認" },
  { href: "/sodaigomi-ken-konbini/", label: "粗大ごみ処理券はコンビニで買える？", desc: "8市区の取扱店と注意点" },
  { href: "/hikkoshi-mae-danshari/", label: "引っ越し前の断捨離", desc: "荷物を減らす順番" },
  { href: "/sodaigomi-tesuryou-hikaku/", label: "粗大ごみの手数料の自治体比較", desc: "ベッド・ソファ・たんすの例" },
  { href: "/gyousha-kyoka-kakunin/", label: "片付け業者の許可の確認方法", desc: "一般廃棄物の許可の見方" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="スーツケースの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={
        <P>
          スーツケースは、自治体の粗大ごみとして処分できます。当サイトが{CHECKED}に確認した8市区では、手数料の記載がある6市区で200円〜400円でした。横浜市は50cm未満のもの、神戸市は指定袋に入り5kg以下のキャリーバッグを家庭ごみとして扱っています。
        </P>
      }
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の手数料と区分は、2026年12月14日に各自治体の公式ページで確認した内容です。改定されることがあるため、申し込みの前にお住まいの自治体の最新の案内をご確認ください。"
    />
  );
}
