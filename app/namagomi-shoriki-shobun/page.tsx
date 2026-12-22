import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1223 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/namagomi-shoriki-shobun/";
const TITLE = "生ごみ処理機の処分方法｜4市の区分と手数料・コンポスト容器との違いと中身の分け方";
const DESC =
  "生ごみ処理機（生ゴミ処理機）の捨て方を、大阪市・豊中市・川崎市・横浜市の公式ページ（2026年12月23日確認）で比較しました。粗大ごみは大阪市400円、豊中市の電動式900円です。卓上型と据え置き型の試算、中身とフィルターの分け方も解説します。";
const PUBLISHED = "2026-12-23";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["大阪市", "生ごみ処理機", "小型家電の宅配便回収（有料）。出せない場合は粗大ごみ400円"],
  ["豊中市", "コンポスト容器（電動式）", "粗大ごみ900円。最大の辺が30cm未満は不燃ごみ"],
  ["川崎市", "大きさの区分", "粗大ごみ。金属を含み最長辺30cm以上50cm未満300円、50cm以上180cm未満600円、180cm以上1,200円"],
  ["横浜市", "生ごみ処理機", "粗大ごみ。50cm未満は燃やすごみ"],
];

const trialRows = [
  ["大阪市", "宅配便回収、または粗大ごみ400円", "宅配便回収、または粗大ごみ400円"],
  ["豊中市", "不燃ごみ", "粗大ごみ900円"],
  ["川崎市", "小物金属（金属を含む場合）", "粗大ごみ600円"],
  ["横浜市", "燃やすごみ", "粗大ごみ"],
];

const typeRows = [
  ["電動式のコンポスト容器", "900円", "最大の辺が30cm未満は不燃ごみ"],
  ["自然発酵式のコンポスト容器", "400円", "市指定ごみ袋に入る物は可燃ごみ"],
];

const partCards = [
  { title: "乾燥させた生ごみ", body: "容器に残った処理物は、本体と一緒には出しません。大阪市は、生ごみ（調理くず）を普通ごみとし、水切りをしてから出すよう案内しています。乾燥型の処理物も水にぬらさず、生ごみの区分で袋に入れます。" },
  { title: "微生物の入った基材", body: "バイオ式の基材は、おがくず状の物に菌を混ぜたものです。堆肥として使い切るか、生ごみと同じ区分で出せるかを自治体に確かめます。量が多いときは、数回に分けると袋が重くなりすぎません。" },
  { title: "脱臭フィルター", body: "活性炭を使ったカートリッジは、外側の容器の素材が製品ごとに異なります。取扱説明書にある廃棄の方法を先に読み、記載がなければ素材を伝えて区分を尋ねます。" },
];

const steps = [
  { title: "最後の運転を終えてから中身を空にする", body: "途中で止めると、湿った生ごみが容器に残ります。乾燥型は運転を終え、冷めたことを確かめてから容器を外します。" },
  { title: "容器とかくはん羽根を洗う", body: "羽根の付け根には処理物が固まりやすく、においの元になります。水に浸して柔らかくしてから、使い古しの歯ブラシで落とします。" },
  { title: "本体を拭いて数日乾かす", body: "本体の内側に水を流すと、電気部品がぬれます。固く絞った布で拭き、ふたを開けたまま風通しのよい場所に置きます。" },
  { title: "外形の3辺と素材を書き留める", body: "30cmと50cmが分かれ目になる市があるため、ふたの取っ手や背面のダクトを含めた寸法を控えます。申し込みの品目名は「生ごみ処理機」か「コンポスト容器（電動式）」で探します。" },
];

const points = [
  "粗大ごみの手数料は大阪市400円、豊中市（電動式）900円、川崎市300円〜1,200円",
  "豊中市は30cm未満なら不燃ごみ、横浜市は50cm未満なら燃やすごみ",
  "豊中市では、電動式と自然発酵式で手数料に500円の差がある",
  "処理物・基材・フィルターは本体から出し、別に分ける",
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "生ごみ処理機の区分と手数料（4市）",
    body: (
      <>
        <P>豊中市は「コンポスト容器（電動式）」という名前で載せています。「生ごみ処理機」で見つからない場合は、コンポストの項目も探してください。</P>
        <DataTable head={["自治体", "品目名", "区分と手数料"]} rows={feeRows} minWidth={700} />
        <TableNote>川崎市は、最長辺による手数料区分を当てはめたものです。横浜市で粗大ごみになる場合の金額は、確認したページに記載がありません。</TableNote>
      </>
    ),
  },
  {
    id: "shisan",
    title: "卓上型と据え置き型の試算",
    body: (
      <>
        <P>卓上型は最も長い辺が28cm、据え置き型は最も長い辺が55cmと仮定しました。同じ市でも、大きさが変わると申し込みの要否が変わります。</P>
        <DataTable head={["自治体", "卓上型（28cm）", "据え置き型（55cm）"]} rows={trialRows} minWidth={640} />
        <TableNote>寸法は仮の値です。大阪市の宅配便回収は、箱の3辺の合計が140cm以内、重さが20kg以内の条件があります。</TableNote>
        <P>宅配便回収の申し込み方と対象の品目は、<A href="/kogata-kaden-recycle/">小型家電リサイクルの使い方</A>で解説しています。</P>
      </>
    ),
  },
  {
    id: "compost",
    title: "コンポスト容器との違い",
    body: (
      <>
        <P>庭に置く円すい形の容器や、密閉して発酵させるバケツ型には、モーターやヒーターがありません。豊中市は、電気を使うかどうかで品目を分けています。</P>
        <DataTable head={["種類", "豊中市の粗大ごみ手数料", "小さい場合"]} rows={typeRows} minWidth={640} />
        <P>庭に埋めて使っていた容器は、中の土と堆肥を抜いてから出します。土をごみとして収集しない自治体もあるため、庭で使い切れない分は出し方を窓口に確認します。鉢や園芸用品の扱いは<A href="/niwa-fuyohin-shobun/">庭の不用品の処分</A>をご覧ください。</P>
      </>
    ),
  },
  { id: "nakami", title: "中身・基材・フィルターの分け方", body: <Cards items={partCards} /> },
  { id: "junbi", title: "においを残さない片付けの手順", body: <Steps items={steps} /> },
  {
    id: "kaikae",
    title: "買い替える場合の助成制度",
    body: (
      <>
        <P>生ごみ処理機の購入費を助成する自治体があります。川崎市の要綱では、購入金額の2分の1以内、上限10,000円で、処理機は1世帯につき1基が対象です。申請には領収書や設置状況の写真などが必要とされています。</P>
        <P>予算の範囲内で交付する制度のため、受付の状況は年度によって変わります。以前に助成を受けた処理機を手放すときは、処分や譲渡に条件がないか、助成を受けた自治体の窓口で確かめておくと安心です。</P>
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "生ごみ処理機は燃えるごみに出せますか？", a: "横浜市は、50cm未満の製品を燃やすごみとしています。ただし、豊中市では30cm未満でも不燃ごみです。市によって区分が異なるため、お住まいの自治体の分別表で確認してください。" },
  { q: "小型家電の回収ボックスに入りますか？", a: "大阪市の回収ボックスの投入口は15cm×30cmです。卓上型でも入らない製品が多いため、同市は宅配便による回収（有料）を案内しています。" },
  { q: "中身が残ったまま出してもよいですか？", a: "処理物が残っていると、においや汁漏れの原因になります。容器を空にして洗い、処理物は生ごみの区分で出してください。" },
  { q: "まだ動く処理機は売れますか？", a: "食品を扱う機器のため、使用状態や衛生面を理由に買い取りの対象外とする店もあります。型番・製造年・付属品をそろえ、店に受け入れの可否を問い合わせてから持ち込みます。" },
];

const sources: Source[] = [
  SRC.osakaHinmoku, SRC.osakaFee, SRC.osakaKogata, SRC.toyonaka, SRC.toyonakaJiten, SRC.kawasaki, SRC.kawasakiMetal,
  yokohama("%90%B6%82%B2%82%DD%8F%88%97%9D", "生ごみ処理"),
  { label: "川崎市家庭用生ごみ処理機等購入費助成金交付要綱", org: "川崎市", url: "https://www.city.kawasaki.jp/300/cmsfiles/contents/0000015/15527/youkouyoushikiR8.1.6.pdf" },
];

const related: Related[] = [
  { href: "/gomibako-shobun/", label: "ごみ箱の処分方法", desc: "素材と大きさによる区分" },
  { href: "/shokusenki-shobun/", label: "食洗機の処分方法", desc: "据え置き型とビルトイン型の違い" },
  { href: "/mixer-shobun/", label: "ミキサーの処分方法", desc: "ジューサー・ハンドミキサーの扱い" },
  { href: "/kogata-kaden-recycle/", label: "小型家電リサイクルの使い方", desc: "回収ボックスと認定事業者の回収" },
  { href: "/niwa-fuyohin-shobun/", label: "庭の不用品の処分", desc: "庭まわりの物の片付け" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="生ごみ処理機の処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={<P>生ごみ処理機は、{CHECKED}に確認した4市では、大きい製品が粗大ごみになります。手数料は大阪市が400円、豊中市の電動式が900円、川崎市は長さによって300円〜1,200円です。卓上型の小さい製品は、通常の収集に出せる場合があります。</P>}
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="区分と手数料は、4市の公式ページで2026年12月23日に確認しました。品目表に生ごみ処理機の記載がない自治体では、電動か手動か、外側の素材、寸法を伝えて区分をご確認ください。"
    />
  );
}
