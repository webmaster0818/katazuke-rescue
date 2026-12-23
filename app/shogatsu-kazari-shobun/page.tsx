import type { Metadata } from "next";
import ShobunGuidePage, { DataTable, TableNote, type GuideSection } from "@/components/ShobunGuidePage";
import { SITE, P, A, Cards, Steps, type Source, type Faq, type Related } from "@/components/ArticleParts";
import { CHECKED_1223 as CHECKED, SRC, yokohama } from "@/data/shobunSources";

const PATH = "/shogatsu-kazari-shobun/";
const TITLE = "正月飾りの処分方法｜しめ飾り・門松・鏡餅の飾りの分別とどんど焼きの持ち込み";
const DESC =
  "正月飾りの捨て方を、公式情報（2026年12月23日確認）で整理しました。横浜市ではしめ飾りは燃やすごみ、門松は50cm未満なら燃やすごみです。鏡餅の飾り・だるま・破魔矢の区分、門松の枝や竹の長さの基準、どんど焼きに持ち込む前に外す物も解説します。";
const PUBLISHED = "2026-12-23";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const yokohamaRows = [
  ["しめ飾り", "燃やすごみ", "50cmを超える物は粗大ごみ"],
  ["門松", "粗大ごみ", "50cm未満の物は燃やすごみ"],
  ["縄", "燃やすごみ", "畳んで最も長い辺が50cm以上の物は粗大ごみ"],
  ["鏡餅の飾り", "燃やすごみ", "紙製は古紙、プラスチックだけでできた物はプラスチック資源"],
  ["鏡餅の容器・包装（プラスチック製）", "プラスチック資源", "個包装の袋も対象。食品の残りは燃やすごみ"],
  ["造花", "燃やすごみ", "針金は小さな金属類"],
  ["だるま", "燃やすごみ", "50cm以上の物は粗大ごみ"],
  ["羽子板", "燃やすごみ", "50cm以上の物は粗大ごみ"],
  ["矢（木製）", "燃やすごみ", "50cm以上の物は粗大ごみ。「破魔矢」で検索すると表示される品目"],
];

const sizeRows = [
  ["大阪市", "植木・剪定枝", "普通ごみは最大の辺または径が30cm以内。多量に出す場合は粗大ごみになることがある"],
  ["東京都千代田区", "枝・落ち葉（草木）", "50cm以下に切って燃やすごみ"],
  ["鳥取市", "剪定枝（植木・庭木）", "直径3cm以内・長さ50cm未満なら、束ねて一度に2束まで可燃ごみ。直径3cm〜25cmの物は指定袋に入れる"],
  ["富山市", "枝（剪定枝等）", "長さ1m以内・太さ10cm以内に縛り、2〜3束ずつ燃やせるごみ"],
];

const kobeRows = [
  ["月曜・木曜地区", "12月31日（木曜）", "1月4日（月曜）"],
  ["火曜・金曜地区", "12月29日（火曜）・31日（木曜）", "1月5日（火曜）"],
];

const dondoCards = [
  { title: "受付の日時が短い", body: "横浜市金沢区の海の公園で2025年1月18日に開かれた「どんど焼き」では、火入れが13時、飾りの持ち込みは10時から12時30分まででした。前もって預ける場所があるとは限らないため、案内で受付時間を確かめます。" },
  { title: "プラスチックと金具は外す", body: "同じ催しの案内は、正月飾りに付いたプラスチックや金具を取り外して持参するよう求め、それ以外は受け付けないとしています。" },
  { title: "開催日は1月中旬の休日が多い地域もある", body: "同じ研究によると、2020年に熊本市内の消防署へ届け出のあった「どんどや」は175か所で、8割以上が1月11日から13日の連休に開かれました。" },
];

const steps = [
  { title: "飾りの素材を見分ける", body: "しめ飾りには、わらの縄のほかに、紙垂、造花、橙の実や模型、針金、プラスチックの水引などが付いています。裏側を見ると、どこで留めているかが分かります。" },
  { title: "金具とプラスチックを外す", body: "針金を緩めて、造花や扇などの部品を外します。どんど焼きに持ち込む場合も、家庭ごみに出す場合も、ここまでの作業は共通です。" },
  { title: "生の橙や餅は別にする", body: "本物の果実や鏡餅の残りは、台所のごみと一緒に出します。水気を切っておくと、袋の中で飾りがぬれません。" },
  { title: "長さを測る", body: "門松や大きなしめ縄は、最も長い部分を測ります。自治体の基準を超える場合は、切って出してよいか、粗大ごみとして申し込むかを確認します。" },
  { title: "年始の収集日に合わせて出す", body: "年末年始は収集が休みになる期間があります。1月の収集日を確かめてから、玄関や集積所に長く置かずに済む日に袋へ入れます。" },
];

const points = [
  "横浜市では、しめ飾りは燃やすごみ（50cm超は粗大ごみ）、門松は50cm未満なら燃やすごみ",
  "鏡餅のプラスチック容器や紙の飾りは、しめ飾りと別の区分になる",
  "どんど焼きでは、プラスチックや金具を外すよう求められることがある",
  "枝や木を普通のごみに出せる長さは、自治体によって30cmから1mまで異なる",
];

const sections: GuideSection[] = [
  {
    id: "kubun",
    title: "正月飾りの分別区分（横浜市の例）",
    body: (
      <>
        <P>横浜市の「ごみ分別辞典」には、しめ飾りと門松が品目として載っています。同じ辞典から、正月に使う物の区分を抜き出しました。</P>
        <DataTable head={["品目", "基本の区分", "条件"]} rows={yokohamaRows} minWidth={680} />
        <TableNote>横浜市ごみ分別辞典「MIctionary」の記載を当サイトが整理しました。</TableNote>
        <P>大阪市・神戸市・鳥取市・秋田市の品目一覧と、千代田区のごみ分別辞典には、「しめ飾り」「門松」の品名が見つかりませんでした。これらの地域では、素材と長さを伝えて窓口に確認すると確実です。</P>
      </>
    ),
  },
  {
    id: "nagasa",
    title: "門松の竹や枝を出せる長さの目安",
    body: (
      <>
        <P>門松の品名がない自治体では、枝や木の出し方が手がかりになります。4市区の記載を比べると、通常の収集に出せる長さに差があります。</P>
        <DataTable head={["自治体", "参考にした品目", "長さと出し方"]} rows={sizeRows} minWidth={680} />
        <TableNote>千代田区の行は千代田区ホームページ「ごみ分別辞典」、鳥取市の行は「ごみの出し方（50音順）」（鳥取市）を加工して作成しました。門松そのものの扱いを示す表ではありません。</TableNote>
        <P>太い竹は、家庭用のはさみでは切りにくい物です。無理に短くせず、粗大ごみとして申し込めるかどうかを先に尋ねる方法もあります。粗大ごみになる長さは、<A href="/sodaigomi-size-kijun/">粗大ごみになる大きさの基準</A>で比較しています。</P>
      </>
    ),
  },
  {
    id: "dondo",
    title: "どんど焼きに持ち込む場合の確認事項",
    body: (
      <>
        <P>どんど焼きは、正月飾りなどを燃やす小正月の行事です。熊本市都市政策研究所の研究は、1月14日または15日に行われることが多く、「左義長」「どんどや」など地域ごとの呼び名があると説明しています。</P>
        <Cards items={dondoCards} />
        <P>開催の有無、受け付ける物、時間は主催者ごとに決まります。今年の案内が出ているかを、神社や自治会、市区町村のお知らせで確認してから持参してください。</P>
      </>
    ),
  },
  {
    id: "nenshi",
    title: "年末年始の収集日にも注意する",
    body: (
      <>
        <P>正月飾りを外す時期は、ごみの収集が通常の曜日に戻る前後と重なります。神戸市の2026年度の案内では、燃えるごみの日程は次のとおりです。</P>
        <DataTable head={["収集地区", "年末の特別収集", "年始の最初の収集"]} rows={kobeRows} minWidth={520} />
        <P>神戸市は、12月29日から31日と1月4日・5日は、交通事情により収集時間が大きく変わる場合があるとも案内しています。ほかの地域でも、年始の最初の収集日を自治体のカレンダーで確かめておくと出し忘れを防げます。</P>
      </>
    ),
  },
  { id: "junbi", title: "ごみに出すまでの手順", body: <Steps items={steps} /> },
];

const faqs: Faq[] = [
  { q: "しめ飾りは普通のごみに出せますか？", a: "横浜市では、しめ飾りを燃やすごみとしています。50cmを超える物は粗大ごみです。区分や長さの基準は自治体によって異なるため、お住まいの地域の分別表で確認してください。" },
  { q: "門松は何ごみですか？", a: "横浜市では粗大ごみで、50cm未満の物は燃やすごみです。竹や松の枝を切り分けて出せるかどうかは、自治体の窓口に確認してください。" },
  { q: "プラスチック製の鏡餅の容器はどう捨てますか？", a: "横浜市ではプラスチック資源です。紙製の飾りは古紙、その他の飾りと食品の残りは燃やすごみに分けます。" },
  { q: "どんど焼きには何でも持って行けますか？", a: "主催者が受け付ける物を決めています。横浜市金沢区の2025年の催しでは、プラスチックや金具を取り外した物だけを受け付けていました。" },
  { q: "破魔矢やお守りも一緒に処分できますか？", a: "横浜市の分別辞典では、木製の矢は燃やすごみです。お守りは素材で区分が分かれます。神社へ返す方法も含めて、お守りの処分方法のページで説明しています。" },
];

const sources: Source[] = [
  yokohama("%90%B3%8C%8E", "正月"),
  yokohama("%93%EA", "縄"),
  yokohama("%8B%BE", "鏡"),
  yokohama("%91%A2%89%D4", "造花"),
  yokohama("%82%BE%82%E9%82%DC", "だるま"),
  yokohama("%89H%8Eq%94%C2", "羽子板"),
  yokohama("%94j%96%82%96%EE", "破魔矢"),
  SRC.osakaHinmoku, SRC.kobeKa, SRC.kobeSa,
  { label: "ごみ分別辞典", org: "千代田区ホームページ", url: "https://www.city.chiyoda.lg.jp/koho/kurashi/gomi/gomijiten.html" },
  { label: "ごみの出し方（50音順）か行", org: "鳥取市公式ウェブサイト", url: "https://www.city.tottori.lg.jp/page/4079.html" },
  { label: "ごみの出し方（50音順）さ行", org: "鳥取市公式ウェブサイト", url: "https://www.city.tottori.lg.jp/page/4078.html" },
  { label: "秋田市 ごみの分け方・出し方 か行", org: "秋田市", url: "https://www.city.akita.lg.jp/kurashi/recycle/1006071/1010211/1006248.html" },
  { label: "秋田市 ごみの分け方・出し方 さ行", org: "秋田市", url: "https://www.city.akita.lg.jp/kurashi/recycle/1006071/1010211/1006252.html" },
  { label: "燃やせるごみ（ごみ分別辞典の一覧を掲載）", org: "富山市", url: "https://www.city.toyama.lg.jp/kurashi/gomi/1010228/1010230/1005534.html" },
  { label: "第30回海の公園「どんど焼き」を開催します！（2025年1月8日発表）", org: "横浜市金沢区", url: "https://www.city.yokohama.lg.jp/city-info/koho-kocho/press/kanazawa/2024/0108_30kai_dondoyaki.files/30kai_dondoyaki.pdf" },
  { label: "熊本市域における「どんどや」の現状と今日的意義", org: "熊本市都市政策研究所", url: "https://www.city.kumamoto.jp/kiji00340851/5_40851_290193_up_KUS0JJVI.pdf" },
  { label: "2026年度 年末年始のごみ収集日", org: "神戸市", url: "https://www.city.kobe.lg.jp/a04164/kurashi/recycle/gomi/dashikata/r8_nenmatunensigomishuushuu.html" },
];

const related: Related[] = [
  { href: "/omamori-shobun/", label: "お守りの処分方法", desc: "神社へ返す方法と素材別の区分" },
  { href: "/butsudan-kamidana-seiri/", label: "仏壇・神棚の整理", desc: "宗教にかかわる物の扱いの考え方" },
  { href: "/nuigurumi-ningyou-shobun/", label: "ぬいぐるみ・人形の処分", desc: "気持ちの整理をつけて手放す方法" },
  { href: "/niwa-fuyohin-shobun/", label: "庭の不用品の処分", desc: "植木鉢や土の扱い" },
  { href: "/sodaigomi-size-kijun/", label: "粗大ごみになる大きさの基準", desc: "自治体ごとの違いと測り方" },
];

export default function Page() {
  return (
    <ShobunGuidePage
      title={TITLE}
      desc={DESC}
      path={PATH}
      crumb="正月飾りの処分方法"
      published={PUBLISHED}
      checked={CHECKED}
      lead={<P>正月飾りは、神社や地域のどんど焼きに持ち込むか、自治体の分別に従って家庭ごみに出します。横浜市では、しめ飾りは燃やすごみ、門松は50cm未満なら燃やすごみです。どちらの方法でも、先に金具やプラスチックの部品を外しておきます。</P>}
      points={points}
      sections={sections}
      faqs={faqs}
      sources={sources}
      related={related}
      note="品目名と区分は、各自治体の公式ページを2026年12月23日に確認して掲載しました。どんど焼きの日時は過去の開催例です。今年の開催については、主催者の案内をご確認ください。"
    />
  );
}
