import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1216 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/mishin-shobun/";
const TITLE = "ミシンの処分方法｜卓上型は200円〜500円、足踏み・テーブル型の粗大ごみ手数料";
const DESC =
  "ミシンの処分方法を、新宿区・三鷹市・大阪市・名古屋市・福岡市・神戸市など12市区の公式ページ（2026年12月16日確認）で整理しました。卓上型の手数料は8市区で200円〜500円、足踏み式や箱型は5市で600円〜1,800円です。椅子の扱いと小型家電回収、針の捨て方も解説します。";
const PUBLISHED = "2026-12-16";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const feeRows = [
  ["東京都新宿区", "400円（卓上ミシン）", "一覧に卓上以外の記載なし"],
  ["東京都三鷹市", "400円", "1,000円（箱型・足踏み式）。椅子は別受け付け"],
  ["名古屋市", "500円（卓上式）", "手数料の例に卓上式以外の記載なし"],
  ["大阪市", "200円", "700円"],
  ["豊中市", "400円", "1,800円（机に収納するもの）"],
  ["西宮市", "300円（卓上ミシン）", "600円（足踏みミシン）。重量5kg未満で、1枚の指定袋に入り口を結べるものは粗大ごみ以外の区分で出せる"],
  ["仙台市", "400円", "800円。付属の椅子は別途料金"],
  ["福岡市", "300円", "型の区別の記載なし。椅子は別料金"],
];

const smallRows = [
  ["川崎市", "最長辺30cm以上50cm未満の金属を含む物は300円、50cm以上180cm未満は600円", "ミシンとケースは1組として扱う"],
  ["神戸市", "大型ごみ", "指定袋に入り、5kg以下のものは燃えないごみ"],
  ["広島市", "大型ごみ", "最長の辺または最大径が30cm未満のものは不燃ごみ。電動は小型家電の対象"],
  ["横浜市", "粗大ごみ", "金属製で30cm未満は小さな金属類、プラスチック製で50cm未満は燃やすごみ"],
  ["名古屋市", "45リットルの指定袋に入らないものは粗大ごみ", "袋に入るものは不燃ごみ。縦15cm×横40cm×奥行25cm以下は小型家電回収ボックス"],
];

const points = [
  "卓上型の粗大ごみ手数料は、金額を確認できた8市区で200円（大阪市）〜500円（名古屋市）",
  "足踏み式・箱型・机に収納する型は、5市で600円（西宮市）〜1,800円（豊中市）",
  "三鷹市・仙台市・福岡市は、付属の椅子を別の品目として数える",
  "神戸市は、指定袋に入り5kg以下のミシンを燃えないごみとして出せる",
];

const steps = [
  { title: "型を確かめる", body: "本体だけを机に載せて使うものは卓上型、脚や収納台と一体になったものは卓上型以外に当たります。申し込みの際は「足踏み式」「机に収納する型」のように形を伝えます。" },
  { title: "針と糸を外し、針は厚紙などで包む", body: "付けたままの針は、運ぶ人のけがにつながります。横浜市は、針を新聞紙などに包んで品名を表示し、小さな金属類として出すよう案内しています。" },
  { title: "ケース・フットコントローラー・椅子をそろえる", body: "川崎市ではミシンとケースが1組の扱いです。横浜市ではケースがプラスチック資源、ミシン台が粗大ごみと、本体とは別の品目になっています。" },
  { title: "粗大ごみに申し込み、2人で運び出す", body: "足踏み式は鉄製の脚が付き、重さがあります。引き出しの中身を空にし、天板とベルトが動かないよう固定してから、2人以上で運びます。" },
];

const otherCards = [
  { title: "宅配便による小型家電の回収", body: "大阪市は、電動ミシンについて宅配便による自宅回収（有料）を案内しています。回収に出せない場合と、電動以外のミシンは粗大ごみの扱いです。仙台市と広島市も、ミシンや電動ミシンを小型家電の回収対象としています。" },
  { title: "譲渡・買取", body: "動作するミシンは、譲渡や買取を先に検討できます。型番、製造年、付属の押さえやボビンの有無を控え、縫える状態かを試したうえで問い合わせます。年数が経った家庭用は値段が付かない場合があるため、粗大ごみの手数料と比べて判断します。" },
];

const sections: GuideSection[] = [
  {
    id: "tesuryou",
    title: "ミシンの粗大ごみ手数料（8市区・型別）",
    body: (
      <>
        <P>多くの自治体が、卓上型とそれ以外の型で金額を分けています。</P>
        <DataTable head={["自治体", "卓上型", "卓上型以外・備考"]} rows={feeRows} minWidth={600} />
        <TableNote>各自治体の公式の手数料表・分別事典（{CHECKED}確認）にもとづきます。かっこ内は自治体の品目名です。</TableNote>
      </>
    ),
  },
  {
    id: "ookisa",
    title: "大きさや重さで区分が変わる自治体（5市）",
    body: (
      <>
        <P>小型のミシンは、粗大ごみに申し込まずに出せる場合があります。</P>
        <DataTable head={["自治体", "区分", "小さいもの・補足"]} rows={smallRows} minWidth={680} />
        <TableNote>川崎市の手数料は大きさ別の区分で、品目の例にミシンの記載はありません。名古屋市は前の表にも掲載しています。</TableNote>
        <P>
          ハンディミシンのように電池で動くものは、電池を外してから出します。充電池が外せない製品の出し方は<A href="/lithium-battery-shobun/">リチウムイオン電池の処分方法</A>をご覧ください。
        </P>
      </>
    ),
  },
  { id: "junbi", title: "ミシンを出すまでの手順", body: <Steps items={steps} /> },
  { id: "hoka", title: "粗大ごみ以外の手放し方", body: <Cards items={otherCards} /> },
  {
    id: "dougu",
    title: "布・糸・裁縫道具を一緒に片付ける場合",
    body: (
      <P>
        ミシンを手放す際は、ボビンや替え針、布地も残りがちです。布や糸は<A href="/shugei-nuno-zairyo-seiri/">手芸用品・布の整理</A>、ミシンを置いていた机は<A href="/gakushuzukue-shobun/">学習机の処分方法</A>の区分が参考になります。
      </P>
    ),
  },
];

const faqs: Faq[] = [
  { q: "ミシンは何ごみですか？", a: "確認した12市区では、粗大ごみ（神戸市・広島市は大型ごみ）が基本です。神戸市は指定袋に入り5kg以下のもの、広島市は最長の辺が30cm未満のものを、燃えないごみ・不燃ごみとしています。" },
  { q: "足踏みミシンの処分費用はいくらですか？", a: "西宮市は「足踏みミシン」が600円、三鷹市は箱型・足踏み式が1,000円です。大阪市は卓上型以外が700円、仙台市は卓上型以外が800円です（2026年12月16日確認）。" },
  { q: "ミシンの椅子も一緒に出せますか？", a: "三鷹市・仙台市・福岡市は、椅子を別の受け付け、または別料金としています。申し込みの際に、本体と椅子の2点として伝えてください。" },
  { q: "ミシンは小型家電の回収に出せますか？", a: "自治体と大きさによります。名古屋市は縦15cm×横40cm×奥行25cm以下のものを回収ボックスの対象とし、仙台市も小型家電として回収しています。大阪市は、電動ミシンについて宅配便による自宅回収（有料）を案内しています。" },
];

const sources: Source[] = [
  SRC.shinjukuFee, SRC.mitakaSu, SRC.nagoyaFee, SRC.nagoyaSearch, SRC.osakaFee, SRC.osakaHinmoku, SRC.toyonaka, SRC.nishinomiya, SRC.sendaiMa, SRC.fukuokaFee, SRC.kawasaki, SRC.hiroshimaMa,
  { label: "品目 ま行", org: "神戸市", url: "https://www.city.kobe.lg.jp/a04164/kurashi/recycle/gomi/dashikata/hayamihyo/c03_ma.html" },
  yokohama("%83~%83V%83%93", "ミシン"),
];

const related: Related[] = [
  { href: "/shugei-nuno-zairyo-seiri/", label: "手芸用品・布の整理", desc: "布・毛糸・材料の分け方" },
  { href: "/kogata-kaden-recycle/", label: "小型家電リサイクルの使い方", desc: "回収ボックスに出せる大きさと品目" },
  { href: "/isu-shobun/", label: "椅子の処分方法", desc: "8市区の手数料と回転いすの区分" },
  { href: "/furui-kaden-anzen-shobun/", label: "古い家電の安全確認と処分", desc: "長く使った家電の確認事項" },
  { href: "/jikka-katazuke/", label: "実家の片付けの進め方", desc: "親の家の家具や道具を減らす段取り" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="ミシンの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      label="品目別の処分ガイド"
      lead={
        <P>
          ミシンは、多くの自治体で粗大ごみとして処分できます。当サイトが{CHECKED}に確認した手数料は、卓上型が8市区で200円〜500円、足踏み式や箱型、机に収納する型が5市で600円〜1,800円でした。小型のものは、不燃ごみや小型家電の回収に出せる自治体もあります。
        </P>
      }
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="本記事の手数料と区分は、2026年12月16日に各自治体の公式ページで確認した内容です。改定される場合があるため、申し込みの際に各自治体の案内をご確認ください。"
    />
  );
}
