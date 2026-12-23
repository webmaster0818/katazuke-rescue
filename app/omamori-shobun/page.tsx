import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1223 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/omamori-shobun/";
const TITLE = "お守りの処分方法｜神社へ返す納札所と、家庭ごみに出す場合の素材別の分別";
const DESC =
  "お守りの捨て方を、公式情報（2026年12月23日確認）で整理しました。授かった神社の納札所に返す方法と、横浜市の分別辞典にある「紙・布・木製は燃やすごみ」などの素材別の区分を紹介します。お札・破魔矢・だるま・数珠・神棚の区分も一覧にしました。";
const PUBLISHED = "2026-12-23";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const omamoriRows = [
  ["お守り（紙・布・木製）", "燃やすごみ"],
  ["お守り（ガラス・陶器製）", "燃えないごみ"],
  ["お守り（金属製）", "小さな金属類"],
];

const otherRows = [
  ["お札（ふだ）", "古紙（雑誌・その他の紙）", "木製の物は燃やすごみ"],
  ["矢（木製）", "燃やすごみ", "50cm以上の物は粗大ごみ。「破魔矢」で検索すると表示される品目"],
  ["だるま", "燃やすごみ", "50cm以上の物は粗大ごみ"],
  ["数珠", "燃やすごみ", "珠が石製の物は燃えないごみ"],
  ["鈴（金属製）", "小さな金属類", "木製は燃やすごみ、ガラス製・陶器製は燃えないごみ"],
  ["神棚", "粗大ごみ", "50cm未満の物は燃やすごみ"],
];

const compareRows = [
  ["神社の納札所へ返す", "目的がかなったお守りや、受けてから1年以上たったお守りを、慣習に沿って手放したい場合", "受け付ける物、時期、ほかの神社のお守りの扱い"],
  ["家庭ごみに出す", "神社へ行くことが難しく、家族も同意している場合", "素材ごとの区分。お札が古紙になるかどうか"],
];

const boxCards = [
  { title: "返せる物", body: "解説文は、お守りのほかに、家のお札や破魔矢を返すための箱と説明しています。集まった物は、後にお焚き上げの火で焼かれます。" },
  { title: "入れてはいけない物", body: "箱は古くなったお守り類を返すためだけに置かれています。ごみや、神社に関係のない品物は入れられません。" },
  { title: "返す時期", body: "年始のころ、新しいお守りを受ける前に返すのが普通とされています。初詣に古いお守りを持参すれば、一度の参拝で済みます。" },
];

const steps = [
  { title: "授かった場所ごとに分ける", body: "袋の裏や社名の刺しゅうを見て、神社の物と寺院の物に分けます。旅行先で受けた物や、家族からもらった物は、別の袋にまとめておきます。" },
  { title: "返す先に受付の方法を尋ねる", body: "近くの神社へ持参したい場合は、ほかの神社のお守りも受け付けているかを電話や公式サイトで確認します。遠方の神社には、郵送で受け付けているかを問い合わせます。" },
  { title: "中に入れた物を確かめる", body: "お守り袋やケースに、写真、硬貨、メモなどを一緒にしまっていることがあります。返す前に取り出します。" },
  { title: "家庭ごみに出すなら素材を見る", body: "布の袋に金属の鈴が付いている場合など、素材が混ざった物は、外せる部品を分けます。外せないときは、主な素材の区分を自治体に確認します。" },
];

const points = [
  "神社のお守りは、授かった神社の納札所に返すのが普通とされている",
  "納札所には、ごみや神社に関係のない物を入れない",
  "横浜市の分別では、紙・布・木製は燃やすごみ、ガラス・陶器製は燃えないごみ、金属製は小さな金属類",
  "お札は紙なら古紙、木なら燃やすごみとなり、お守りと区分が異なる",
];

const sections: GuideSection[] = [
  {
    id: "kaesu",
    title: "神社の納札所に返す",
    body: (
      <>
        <P>観光庁の「多言語解説文データベース」には、東京の明治神宮で古いお守りを返す箱（納札所）の解説文が載っています。そこでは、神社のお守りは、目的がかなったときや1年以上たったときに、神社へ返されるのが普通だと説明しています。</P>
        <Cards items={boxCards} />
        <TableNote>「Koshinpu Nosatsusho, Box to Return Old Amulets」（観光庁 多言語解説文データベース）を加工して作成しました。返せる物や時期は神社によって異なる場合があります。</TableNote>
        <P>同じ解説文は、お守りは聖なる品と考えられているため、ごみ箱に捨てることは控えるよう呼びかけています。返しに行ける場合は、まずこの方法を検討してください。</P>
      </>
    ),
  },
  {
    id: "gomi",
    title: "家庭ごみに出す場合の区分（横浜市の例）",
    body: (
      <>
        <P>自治体の分別表に、お守りを載せている例もあります。横浜市の「ごみ分別辞典」は、お守りを素材で3つに分けています。</P>
        <DataTable head={["品目", "区分"]} rows={omamoriRows} minWidth={420} />
        <P>大阪市・神戸市・鳥取市・秋田市の品目一覧と、千代田区のごみ分別辞典には、「お守り」の品名が見つかりませんでした。品名がない地域では、布や木などの素材を伝えて区分を尋ねます。</P>
      </>
    ),
  },
  {
    id: "hoka",
    title: "お札・破魔矢・だるま・数珠の区分",
    body: (
      <>
        <P>お守りと一緒に見つかりやすい物も、横浜市の辞典では品目ごとに区分が決まっています。</P>
        <DataTable head={["品目", "基本の区分", "条件"]} rows={otherRows} minWidth={640} />
        <TableNote>横浜市ごみ分別辞典「MIctionary」の記載を当サイトが整理しました。</TableNote>
        <P>神棚本体を手放す場合の相談先や家族との進め方は、<A href="/butsudan-kamidana-seiri/">仏壇・神棚の整理と処分の進め方</A>で説明しています。しめ飾りや門松は、<A href="/shogatsu-kazari-shobun/">正月飾りの処分方法</A>をご覧ください。</P>
      </>
    ),
  },
  {
    id: "erabikata",
    title: "返す方法とごみに出す方法の選び方",
    body: (
      <>
        <P>どちらを選ぶかは、持ち主と家族の考え方によります。判断の目安と、先に確かめる点を整理しました。</P>
        <DataTable head={["方法", "向いている場合", "先に確かめること"]} rows={compareRows} minWidth={700} />
        <TableNote>当サイトの整理です。</TableNote>
        <P>実家の片付けや遺品整理では、本人が大切にしていたお守りが出てくることがあります。処分した後で親族の意見が分かれないように、返すかごみに出すかを決める前に一声かけておくとよいでしょう。</P>
      </>
    ),
  },
  { id: "junbi", title: "手放す前の準備", body: <Steps items={steps} /> },
];

const faqs: Faq[] = [
  { q: "お守りはごみとして捨ててもよいですか？", a: "横浜市の分別辞典には、お守りの区分が載っています。一方、明治神宮の納札所の解説文は、お守りをごみ箱に捨てず神社へ返すよう呼びかけています。神社へ返す方法を先に検討し、難しい場合に自治体の区分を確認してください。" },
  { q: "お守りは1年で返さなければなりませんか？", a: "明治神宮の納札所の解説文では、1年以上たった場合や目的がかなった場合に返すのが普通とされています。期限として定めた記載ではありません。" },
  { q: "別の神社で受けたお守りも返せますか？", a: "今回確認した資料には、ほかの神社のお守りの扱いについての記載がありませんでした。受け付けの可否は、持参する神社に直接お問い合わせください。" },
  { q: "お札もお守りと同じ区分ですか？", a: "横浜市では異なります。紙のお札は古紙（雑誌・その他の紙）、木製のお札は燃やすごみです。" },
  { q: "納札所に人形やだるまを入れてもよいですか？", a: "明治神宮の納札所は、古くなったお守り類を返すためだけの箱と説明されています。だるまや人形の受け付けは神社や寺院によって異なるため、事前に確認してください。" },
];

const sources: Source[] = [
  { label: "Koshinpu Nosatsusho, Box to Return Old Amulets（古いお守りを返す箱の解説文・明治神宮）", org: "観光庁 多言語解説文データベース", url: "https://www.mlit.go.jp/tagengo-db/en/H30-00525.html" },
  yokohama("%82%A8%8E%E7%82%E8", "お守り"),
  yokohama("%82%A8%8ED", "お札"),
  yokohama("%94j%96%82%96%EE", "破魔矢"),
  yokohama("%82%BE%82%E9%82%DC", "だるま"),
  yokohama("%90%94%8E%EC", "数珠"),
  yokohama("%97%E9", "鈴"),
  yokohama("%90_%92I", "神棚"),
  SRC.osakaHinmoku, SRC.kobeA,
  { label: "ごみ分別辞典", org: "千代田区ホームページ", url: "https://www.city.chiyoda.lg.jp/koho/kurashi/gomi/gomijiten.html" },
  { label: "ごみの出し方（50音順）あ行", org: "鳥取市公式ウェブサイト", url: "https://www.city.tottori.lg.jp/page/4080.html" },
  { label: "秋田市 ごみの分け方・出し方 あ行", org: "秋田市", url: "https://www.city.akita.lg.jp/kurashi/recycle/1006071/1010211/1006246.html" },
];

const related: Related[] = [
  { href: "/shogatsu-kazari-shobun/", label: "正月飾りの処分方法", desc: "しめ飾り・門松の分別とどんど焼き" },
  { href: "/butsudan-kamidana-seiri/", label: "仏壇・神棚の整理", desc: "供養の考え方と処分の進め方" },
  { href: "/nuigurumi-ningyou-shobun/", label: "ぬいぐるみ・人形の処分", desc: "気持ちの整理をつけて手放す方法" },
  { href: "/ihinseiri-jibunde/", label: "遺品整理を自分で進める方法", desc: "自分で行う範囲と業者に任せる範囲" },
  { href: "/moraimono-kinenhin-seiri/", label: "もらい物・記念品の整理", desc: "引き出物や贈答品の手放し方" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="お守りの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={<P>神社のお守りは、授かった神社の納札所へ返すのが普通とされています。返しに行くことが難しく家庭ごみに出す場合は、素材で区分が分かれます。横浜市では、紙・布・木製のお守りは燃やすごみ、ガラス・陶器製は燃えないごみ、金属製は小さな金属類です。</P>}
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="区分は、横浜市などの公式ページを2026年12月23日に確認して掲載しました。お守りの扱いは神社・寺院・地域によって異なるため、返す先の案内もあわせてご確認ください。"
    />
  );
}
