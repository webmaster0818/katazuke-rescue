import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1217 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/shredder-shobun/";
const TITLE = "シュレッダーの処分方法｜8市区の手数料200円〜1,300円と紙くずの出し方";
const DESC =
  "家庭用シュレッダーの処分方法を、8市区の公式ページ（2026年12月17日確認）で比較しました。高さ60cmや3辺の合計1.5mなど手数料の境目、電動と手動で区分が変わる市、詰まった紙の取り除き方、細断した紙の分別（7市）を解説します。";
const PUBLISHED = "2026-12-17";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  [
    "東京都新宿区",
    "粗大ごみ",
    "高さ60cm未満400円、60cm以上（30kg以下）1,300円"
  ],
  [
    "東京都中央区",
    "粗大ごみ（家庭使用）",
    "高さ60cm未満200円、60cm以上600円"
  ],
  [
    "東京都三鷹市",
    "粗大ごみ",
    "高さ60cm以下200円。中は空にする"
  ],
  [
    "仙台市",
    "粗大ごみ",
    "高さ・幅・奥行の合計が1.5m未満400円、1.5m以上800円"
  ],
  [
    "豊中市",
    "粗大ごみ",
    "400円。電動式で最大の辺が30cm未満は不燃ごみ"
  ],
  [
    "名古屋市",
    "電動式は不燃ごみ、手動式は可燃ごみ",
    "45リットルの指定袋に入らない物は粗大ごみ"
  ],
  [
    "横浜市",
    "プラスチック製は電動・手動とも燃やすごみ",
    "50cm以上は粗大ごみ"
  ],
  [
    "金沢市",
    "電動は燃やさないごみ（金属）",
    "手動で70cm以下は燃やすごみ"
  ]
];

const calcRows = [
  [
    "東京都新宿区",
    "400円",
    "1,300円"
  ],
  [
    "東京都中央区",
    "200円",
    "600円"
  ],
  [
    "東京都三鷹市",
    "200円",
    "品目表に記載なし（要確認）"
  ],
  [
    "仙台市",
    "400円",
    "400円"
  ]
];

const paperRows = [
  [
    "横浜市",
    "古紙（雑誌・その他の紙）",
    "紙袋または半透明の袋に入れる"
  ],
  [
    "川崎市",
    "ミックスペーパー",
    "品目名は「シュレッダー紙」"
  ],
  [
    "豊中市",
    "紙・布",
    "市指定ごみ袋に入れる"
  ],
  [
    "大阪市",
    "古紙・衣類",
    "地域の資源集団回収の対象であれば、そちらに出す"
  ],
  [
    "仙台市",
    "家庭ごみ",
    "集団資源回収や資源回収庫でも回収"
  ],
  [
    "名古屋市",
    "可燃ごみ",
    "品目名は「シュレッダー古紙」"
  ],
  [
    "広島市",
    "可燃ごみ",
    "じょうぶな紙袋またはポリ袋に入れる"
  ]
];

const steps = [
  {
    "title": "電源プラグを抜く",
    "body": "紙くずを捨てる前に抜きます。自動で動き出す機種では、投入口に触れただけで刃が回ることがあります。"
  },
  {
    "title": "ごみ箱と投入口を空にする",
    "body": "袋を広げ、床に新聞紙を敷いてから中身を移します。静電気で付いた細かな紙は、湿らせた布で拭き取ります。"
  },
  {
    "title": "詰まった紙は、逆転機能で戻してから抜く",
    "body": "電源を入れて逆転させる場合は、作業の後にもう一度プラグを抜きます。ピンセットなどの金属を刃の間に入れないでください。"
  },
  {
    "title": "高さ・幅・奥行を測る",
    "body": "分離できるごみ箱も、使うときの状態で測ります。重さが分かる銘板も控えておくと、重量の条件がある自治体で役立ちます。"
  }
];

const cautions = [
  {
    "title": "小さな子どもの手が届く場所に置かない",
    "body": "処分を待つ間も、投入口に指が入らない向きで保管します。プラグを抜き、コードを本体に巻いて留めます。"
  },
  {
    "title": "判読できる紙を残さない",
    "body": "縦方向だけに切る機種の紙くずは、つなぐと文字が読めることがあります。口座番号などを含む物は、ほかの紙くずと混ぜてから出します。"
  },
  {
    "title": "潤滑油は本体と分けて出す",
    "body": "専用のオイルやメンテナンス用のシートが残っていれば、それぞれの容器の表示に従って分別します。"
  }
];


const points = [
  "新宿区・中央区・三鷹市は、高さ60cmを手数料の境目にしている",
  "名古屋市と金沢市は、手動式と電動式で区分が異なる",
  "豊中市では、最大の辺が30cm未満の電動式は不燃ごみになる",
  "細断した紙は、資源にできる市と燃やすごみにする市に分かれる"
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "シュレッダー本体の区分と手数料（8市区）",
    body: (
      <>
        <DataTable head={["自治体", "区分", "手数料・条件"]} rows={feeRows} minWidth={760} />
        <TableNote>三鷹市の品目は高さ60cm以下のみです。これを超える物は、粗大ごみ受付センターへの確認が必要です。</TableNote>
      </>
    ),
  },
  {
    id: "size",
    title: "卓上型と据え置き型の手数料の違い",
    body: (
      <>
        <P>卓上に置く小型と、ごみ箱の付いた床置きの中型を想定して、大きさの基準がある4市区の手数料を当サイトが当てはめました。</P>
        <DataTable head={["自治体", "小型 幅35×奥行20×高さ25cm", "中型 幅40×奥行30×高さ65cm"]} rows={calcRows} minWidth={600} />
        <P>中型は高さが60cmを少し超えるだけで、新宿区では400円から1,300円に上がります。キャスターを含めるかどうかで結果が変わることもあるため、床から最も高い部分までを測り、申し込みの際に伝えてください。仙台市は3辺の合計で判定するため、この大きさでは400円のままです。</P>
      </>
    ),
  },
  {
    id: "kami",
    title: "細断した紙の分別（7市）",
    body: (
      <>
        <P>本体を出す前に、ごみ箱に残った紙を別に分けます。細かく切れた紙は繊維が短く、古紙として扱えない地域があります。</P>
        <DataTable head={["自治体", "区分", "出し方"]} rows={paperRows} minWidth={640} />
        <P>横浜市は、紙以外を細断したくずを燃やすごみとしています。CDやカードを切った後は、紙と混ざらないように容器を空にしてから次の物を入れます。書類そのものの残し方は<A href="/hon-shorui-seiri/">本・書類の整理と処分方法</A>で解説しています。</P>
      </>
    ),
  },
  {
    id: "junbi",
    title: "処分前の準備",
    body: (
      <>
        <Steps items={steps} />
      </>
    ),
  },
  {
    id: "chuui",
    title: "安全と情報の管理で注意したいこと",
    body: (
      <>
        <Cards items={cautions} tone="warn" />
      </>
    ),
  },
];

const faqs: Faq[] = [
  { q: "シュレッダーは小型家電リサイクルの対象ですか？", a: "小型家電リサイクル法の施行令は、対象品目に「事務用電気機械器具」を挙げています。名古屋市は縦15cm×横40cm×奥行25cm以下の電動式を回収ボックスの対象とし、横浜市も電動式を回収ボックスに出せる品目としています。投入口に入る大きさかどうかを先に確認してください。" },
  { q: "手動のシュレッダーは何ごみですか？", a: "横浜市は50cm未満のプラスチック製を燃やすごみ、金沢市は70cm以下を燃やすごみ、名古屋市は可燃ごみとしています。いずれも、電動式とは別の品目として載せています。" },
  { q: "会社で使っていたシュレッダーも粗大ごみに出せますか？", a: "家庭の粗大ごみには出せないのが一般的です。中央区は品目名に「家庭使用」と明記しています。事業で使った物は産業廃棄物などとして、許可のある業者に依頼します。" },
  { q: "刃だけを外して捨てられますか？", a: "外さずに出すことを勧めます。刃は鋭く、軸に固定されているため、家庭での分解はけがの原因になります。" },
];

const sources: Source[] = [
  SRC.shinjukuFee,
  SRC.chuoFee,
  SRC.mitakaA,
  SRC.sendaiSa,
  SRC.toyonaka,
  SRC.toyonakaJiten,
  SRC.nagoyaSearch,
  yokohama("%83V%83%85%83%8C%83b%83_%81%5B", "シュレッダー"),
  SRC.kanazawaJiten,
  SRC.kawasakiMayo,
  SRC.hiroshimaSa,
  SRC.osakaHinmoku,
  SRC.kogataLaw,
];

const related: Related[] = [
  { href: "/hon-shorui-seiri/", label: "本・書類の整理と処分方法", desc: "残す書類と処分する書類の分け方" },
  { href: "/printer-shobun/", label: "プリンターの処分方法", desc: "インクと保存データの確認" },
  { href: "/office-shibutsu-seiri/", label: "職場の私物の整理", desc: "会社の書類と私物の区別" },
  { href: "/heiten-katazuke/", label: "閉店・オフィス移転の片付け", desc: "事業所の什器・備品の処分" },
  { href: "/kogata-kaden-recycle/", label: "小型家電リサイクルの使い方", desc: "回収ボックスの対象と大きさ" },
  { href: "/scanner-shobun/", label: "スキャナーの処分方法", desc: "8市区の区分と卓上型の試算" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="シュレッダーの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={<P>家庭用のシュレッダーは、粗大ごみに区分する自治体と、不燃ごみや金属類として集積所に出せる自治体があります。当サイトが{CHECKED}に確認した8市区では、粗大ごみの金額が分かる5市区の手数料は200円〜1,300円でした。紙くずを空にし、電動か手動かを確かめてから区分を調べます。</P>}
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の区分と手数料は、2026年12月17日に各自治体の公式ページで確認した内容です。法令の対象品目はe-Gov法令検索で確認しました。出す前に、お住まいの自治体の最新の案内をご確認ください。"
    />
  );
}
