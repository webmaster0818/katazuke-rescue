import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const SITE = "https://katazuke-rescue.com";
const PATH = "/pc-sumaho-data-shoukyo/";
const TITLE = "パソコン・スマホのデータ消去と処分方法｜初期化だけで手放さないための手順";
const DESC =
  "パソコン・スマホを処分する前に必要なデータ消去の考え方と一般的な手順、PCリサイクル・小型家電リサイクル法という処分制度の枠組み、買取・下取り・回収ルートの使い分けを解説します。ごみ箱を空にする・初期化するだけで手放すことの危険性、SIMカードやアカウント連携の解除、処分前チェックリストまでをまとめています。";
const PUBLISHED = "2026-08-16";
const UPDATED = "2026年12月25日";
const UPDATED_ISO = "2026-12-25";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const basics = [
  {
    title: "「初期化した」「ごみ箱を空にした」だけでは消えていないことがある",
    body: "総務省は、保存されているデータを削除したり、ハードディスクをフォーマットしたりしただけでは、画面上で消えたように見えても、ハードディスク上にデータが残っていることがあると説明しています。特殊なソフトウェアを使うと、削除したはずのファイルを復元できます。住所録・写真・ネットバンキングの記録などが入った端末は、処分・売却の前に、復元を困難にする「データ消去」を行ってください。",
  },
  {
    title: "処分ルートはPCリサイクルと小型家電リサイクル法の制度で決まっている",
    body: "家庭のパソコンには、資源有効利用促進法に基づくパソコンリサイクルの回収ルートがあります。携帯電話には、モバイル・リサイクル・ネットワークによる自主的な回収もあります。パソコン・スマホ・タブレットは小型家電リサイクル法のルートでも回収され、国の認定を受けた事業者には、端末に記録された個人情報の漏えいを防ぐ措置が求められています。どの窓口が使えるか、対象品目や出し方、費用の条件は窓口によって異なるため、お住まいの自治体の案内と各メーカーの公式サイトで確認してください。",
  },
  {
    title: "データ消去はスマホなら「初期化」、パソコンなら「消去ソフトか物理破壊」が基本",
    body: "総務省は、初期設定の状態に戻す機能があるスマホは、購入時の初期状態に戻してから廃棄するよう案内しています。パソコンのハードディスクには、専用のデータ消去ソフトを使う方法、専門業者の消去サービスを使う方法、取り出して物理的に破壊する方法などがあります。SSDは、ハードディスク用の消去ソフトでは完全に消去できない場合があるため、SSD専用のソフトか物理的な破壊を検討します。手順は機種やOSによって異なるため、メーカー公式サイトのサポート情報で自分の機種の手順を確認してから実行してください。",
  },
];

const merits = [
  {
    title: "まだ使える端末を買取・下取りに出すなら、消去とロック解除をセットで行う",
    body: "動作する端末は、買取店・下取りプログラム・フリマなどで手放す選択肢があります。その際は、データ消去に加えて「端末を探す」機能などの紐付け解除、各種アカウントからのサインアウトが必須です。解除を忘れると、次の利用者が使えないだけでなく、自分のアカウント情報が残るリスクにもなります。片付けと買取の併用の考え方は、リサイクルショップ・買取の併用の記事も参考になります。",
  },
  {
    title: "古い・不要な端末はメーカー回収や小型家電回収ボックスで処分する",
    body: "使い道のない古いパソコンはメーカー回収（PCリサイクル）へ、スマホや小型のデジタル機器は自治体の小型家電回収ボックスや認定事業者の回収が処分の候補になります。総務省は、スマホは端末販売店で回収していることも多いと案内しています。回収ボックスに入れられるサイズや品目は、自治体の案内で確認してください。環境省と経済産業省のガイドラインは、消費者が個人情報のデータを消去してから出すことを周知するよう市町村に求めています。いずれの窓口でも、出す前に自分でデータ消去を済ませてください。",
  },
  {
    title: "故障して起動しない端末は無理に操作せず、消去方法ごと相談する",
    body: "電源が入らない・画面が割れて操作できない端末は、画面上での初期化ができません。パソコンは、ストレージを取り外して物理的に破壊する方法のほか、専門業者のデータ消去サービスを利用する方法があります。総務省は、依頼先の信頼度も考慮して業者を選ぶよう案内しています。ハードディスクは、外側のケースだけを壊しても、中のディスクが破損していなければデータを復元されることがあります。バッテリーが膨らんでいる端末は、自分で分解せず、自治体窓口やメーカーに扱い方を確認してください。",
  },
];

const steps = [
  {
    title: "必要なデータをバックアップし、新しい端末へ移行する",
    body: "消去した後に必要なデータが残っていないことに気づいても、取り返しがつきません。写真・連絡先・認証アプリ・LINEなどのトーク履歴・有料アプリの引き継ぎ情報を洗い出し、クラウドや新端末、外付けストレージへ移行します。特に二段階認証のアプリは、先に新端末へ移しておかないと各種サービスにログインできなくなるため、最優先で確認してください。",
  },
  {
    title: "各種アカウントをサインアウトし、端末との紐付けを解除する",
    body: "「端末を探す」系の機能やアクティベーションロック、キャリア・メーカーのアカウント連携を解除し、サブスクリプションの端末登録も見直します。SIMカード・SDカードは必ず取り出し、SIMは契約先の案内に従って処分します。解除の手順は機種やサービスによって異なるため、メーカーと契約先の公式サイトで確認してください。",
  },
  {
    title: "メーカー公式の手順を確認してデータ消去を実行する",
    body: "スマホは設定メニューから購入時の初期状態に戻し、パソコンは消去ソフトなどでデータを消去します。SSDを搭載したパソコンでは、SSDに対応した消去方法かどうかを確認してください。メーカー公式サイトのサポートページで廃棄・譲渡時の案内を確認し、その手順どおりに実行します。消去後は、初期設定画面になっているかを確認しておくことをおすすめします。",
  },
  {
    title: "端末の状態に合わせて処分ルートを選ぶ",
    body: "動作品は買取・下取り、不要品はメーカー回収や小型家電回収ボックス、故障品はメーカーや専門窓口への相談と、状態でルートを選びます。自治体によって小型家電の回収方法は異なるため、公式サイトで対象品目と回収場所をご確認ください。街中を巡回する無料回収や、許可の確認できない回収業者に安易に渡すのは避けてください。処分ルート全体の考え方は不用品の処分ルート比較の記事にまとめています。",
  },
  {
    title: "充電器・ケーブル・箱などの周辺機器もまとめて整理する",
    body: "端末を手放すと、専用の充電器・ケーブル・ケース・空き箱が不要品として残ります。売却する場合は、付属品の有無が査定に影響するかを買取店に確認してください。処分する場合、ケーブル類の分別は自治体により異なります。モバイルバッテリーなどのリチウムイオン電池は、ほかのごみに混ぜず、自治体が定める区分と出し方に従ってください。分別が難しいごみの記事も参考になります。",
  },
];

const ngActions = [
  {
    title: "初期化やファイル削除だけで「消えた」と思い込んで手放す",
    body: "総務省は、中古パソコンに以前の所有者のデータが残っていたトラブルや、データを探し出す目的で中古パソコンを購入する手口を紹介しています。パソコンは、ファイルの削除やフォーマットだけで済ませず、消去ソフトや物理的な破壊など、復元を困難にする方法で消去してから手放してください。売却時は買取店の消去サービスの有無も確認し、任せる場合でも自分での消去を済ませておくと二重の備えになります。",
  },
  {
    title: "SIMカード・SDカードを入れたまま処分する",
    body: "本体の初期化とは別に、SDカードに保存した写真やファイルの処理が必要です。手放す前にカードスロットを確認し、SDカードとSIMカードを取り出してください。総務省は、メモリカードなどの記憶媒体を廃棄する場合も、パソコンと同じようにデータを消去するか、物理的に壊すなどの処理をするよう案内しています。SIMカードは契約先の案内に従って返却・処分してください。ケースの内側やスタンドの裏にメモを挟んでいないかも合わせてご確認ください。",
  },
  {
    title: "可燃ごみ・不燃ごみに混ぜて出す",
    body: "環境省の調査では、令和7年度にリチウムイオン電池などが原因と疑われる火災事故等（発煙・発火を含む）が39,282件あり、そのうち9,456件で職員や消防隊が消火にあたりました。スマホやノートパソコンなど充電式の機器には、リチウムイオン電池を使ったものがあります。通常のごみに混ぜず、小型家電の回収やメーカー回収など、自治体やメーカーが定めるルートで出してください。出し方に迷ったら自治体窓口に確認してください。",
  },
  {
    title: "許可の確認できない回収業者・無料回収に渡す",
    body: "環境省は、家庭の廃棄物を回収するには市区町村の一般廃棄物処理業の許可か委託が必要で、産業廃棄物処理業の許可や古物商の許可では回収できないと説明しています。データの入った機器を許可の確認できない業者に渡すと、回収後にどう扱われるかを確かめられません。会社情報と許可を確認できる業者を選び、不安があれば契約前に消費者ホットライン188や自治体窓口に相談してください。見分け方は違法業者の見分け方の記事で解説しています。",
  },
];

const judgeSigns = [
  "処分したいパソコン・スマホが複数台あり、他の不用品もまとめて手放したい",
  "故障・画面割れで操作できず、自分ではデータ消去の実行が難しい",
  "遺品や実家の片付けで出てきた端末で、パスワードや契約状況が分からない",
  "引っ越し・退去の期限があり、分別や持ち込みの時間が取れない",
  "バッテリーの膨張など、自分で触るのが不安な状態の端末がある",
];

const faqs = [
  {
    q: "スマホは初期化だけで問題ありませんか？",
    a: "総務省は、初期設定の状態に戻す機能が付いているスマホは、購入時の初期状態にしてから廃棄するよう案内しています。初期化の前に、アカウントのサインアウトと端末の紐付け解除を済ませてください。推奨される手順は機種・OSにより異なるため、メーカー公式サイトの廃棄・譲渡時の案内を確認します。SDカード・SIMカードの取り出しも行ってください。",
  },
  {
    q: "電源が入らないパソコンのデータ消去はどうすればいいですか？",
    a: "ストレージ（HDD・SSD）を取り出して物理的に破壊する方法か、専門業者のデータ消去サービスを利用する方法があります。ハードディスクは、ケースだけでなく中のディスクまで破損させないと、データを復元されることがあります。分解に慣れていない場合は無理をせず、メーカー公式サポートに廃棄時の案内を確認してください。消去後の本体は、PCリサイクルなどの回収ルートに出します。",
  },
  {
    q: "バッテリーが膨らんだスマホ・モバイルバッテリーはどう処分しますか？",
    a: "自分で分解したり、通常のごみに混ぜて出したりしないでください。環境省の令和7年度の調査では、膨張・変形したリチウムイオン電池や、それを使った製品を回収している市町村は41.3%でした。回収していない地域もあるため、出す前に自治体窓口へ確認し、対象外の場合はメーカーや購入店に相談してください。回収までの間は、高温になる場所を避けて保管します。電池類の分別は当サイトの分別が難しいごみの記事でも解説しています。",
  },
  {
    q: "遺品整理で出てきたパソコン・スマホはどう扱えばいいですか？",
    a: "故人の端末は、消去の前に「中に必要な情報がないか」の確認が先です。契約中のサービスや写真・連絡先など、解約や相続に関わる情報が残っていることがあるため、安易に初期化せず、デジタル遺品整理の記事で解説している手順で確認してから処分に進んでください。パスワードが分からない場合の対応や、専門業者への相談の考え方も同記事にまとめています。",
  },
];

const related = [
  { href: "/digital-ihin-seiri/", label: "デジタル遺品の整理", desc: "故人のスマホ・PC・ネット契約の扱い方" },
  { href: "/bunbetsu-muzukashii-gomi/", label: "分別が難しいごみの処分", desc: "電池・スプレー缶などの出し方の考え方" },
  { href: "/fuyohin-shobun-route/", label: "不用品の処分ルート比較", desc: "自治体・売却・回収業者の使い分け" },
  { href: "/recycle-shop-kaitori-heiyou/", label: "片付けと買取の併用", desc: "売れる物を活かして負担を減らす" },
  { href: "/service/fuyohin/", label: "不用品回収業者の選び方と料金比較", desc: "許可の確認と料金の比べ方" },
  { href: "/area/tokyo/", label: "東京の片付け業者比較", desc: "東京から依頼できる業者の比較" },
  { href: "/cable-gadget-haisen-seiri/", label: "ケーブル・充電器・古いガジェットの整理", desc: "配線を外す手順と小型家電の手放し方" },
  { href: "/lithium-battery-shobun/", label: "モバイルバッテリー・リチウムイオン電池の処分", desc: "発火を防ぐ出し方と回収先" },
  { href: "/kogata-kaden-recycle/", label: "小型家電リサイクルの使い方", desc: "回収ボックスと認定事業者の回収" },
  { href: "/sumaho-keitai-shobun/", label: "スマホ・携帯電話の処分方法", desc: "携帯ショップの無償回収（MRN）" },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "パソコン・スマホのデータ消去と処分方法" },
  ],
};
const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  author: { "@type": "Organization", name: "片付けレスキュー編集部" },
  publisher: { "@type": "Organization", name: "片付けレスキュー" },
  datePublished: PUBLISHED,
  dateModified: UPDATED_ISO,
  mainEntityOfPage: `${SITE}${PATH}`,
};

function H2({ id, num, children }: { id: string; num: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-20 text-xl sm:text-2xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5 mt-14">
      <span className="mono text-primary mr-2">{num}</span>
      {children}
    </h2>
  );
}

export default function Page() {
  const toc = [
    { href: "#kiso", label: "1｜処分前に知っておくデータ消去と処分制度の基礎" },
    { href: "#merit", label: "2｜端末の状態別・処分ルートの選び方" },
    { href: "#houshin", label: "3｜処分を進める前の全体方針" },
    { href: "#steps", label: "4｜手放す前に行う5つの手順" },
    { href: "#ng", label: "5｜避けるべき4つの行動" },
    { href: "#gyousha", label: "6｜業者への相談を検討すべき状況" },
    { href: "#faq", label: "7｜よくある質問" },
    { href: "#related", label: "8｜関連記事" },
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <Breadcrumb items={[{ label: "パソコン・スマホのデータ消去と処分方法" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">片付けの基礎知識</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">
          パソコン・スマホのデータ消去と処分方法｜初期化だけで手放さないための手順
        </h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={PUBLISHED}>公開：2026年8月16日</time>
          <span className="w-px h-3 bg-border" />
          <time dateTime={UPDATED_ISO}>更新：{UPDATED}</time>
          <span className="w-px h-3 bg-border" />
          <span>片付けレスキュー編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          部屋の片付けを進めると、必ずといっていいほど出てくるのが「使わなくなったパソコンとスマホ」です。写真・連絡先・ネットバンキングの記録など、暮らしの情報がまるごと入った機器だけに、適切に処理せずに捨てると情報流出のリスクがある一方、手順が分からず引き出しに保管したままになっている方も少なくありません。
        </p>
        <p className="mt-4 text-[15px] leading-8 text-text-secondary">
          この記事では、パソコン・スマホを手放す前に必要なデータ消去の一般的な考え方と手順、PCリサイクル・小型家電リサイクル法という処分制度の枠組み、端末の状態別の処分ルート、避けるべき行動までを解説します。機種ごとの具体的な操作は、必ずメーカー公式サイトの案内で確認しながら進めてください。
        </p>
      </header>

      {/* 結論先出し */}
      <div className="my-8 rounded-2xl border-2 border-primary bg-blue-50 p-5 sm:p-6">
        <p className="font-bold text-primary mb-2">この記事の要点</p>
        <ul className="space-y-2 text-[15px] leading-8 text-text-secondary list-disc pl-5">
          <li>ファイル削除やごみ箱を空にするだけではデータが残る可能性があるため、手放す前にデータ消去を行うのが原則</li>
          <li>スマホはサインアウトと初期化、パソコンは消去ソフトや物理破壊で消去し、手順はメーカー公式で確認</li>
          <li>処分はPCリサイクル（メーカー回収）や小型家電リサイクル法のルートが基本で、通常のごみには混ぜない</li>
          <li>SIM・SDカードの取り出しとアカウントの紐付け解除を行い、許可の確認できない回収業者には渡さない</li>
        </ul>
      </div>

      <nav aria-label="目次" className="my-10 rounded-2xl border border-border bg-surface-alt p-5 sm:p-6">
        <p className="font-bold text-primary mb-3">Contents</p>
        <ol className="space-y-2 text-sm">
          {toc.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-primary hover:underline font-medium">{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <H2 id="kiso" num="1">処分前に知っておくデータ消去と処分制度の基礎</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        まず、「なぜ普通に捨ててはいけないのか」を、データと制度の2つの面から整理します。ここを押さえれば、あとの手順は迷いません。
      </p>
      <div className="space-y-6 mb-4">
        {basics.map((c) => (
          <section key={c.title}>
            <h3 className="font-bold text-text-primary mb-2">{c.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{c.body}</p>
          </section>
        ))}
      </div>

      <H2 id="merit" num="2">端末の状態別・処分ルートの選び方</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        処分ルートは端末の状態で決まります。「まだ使える」「もう使えない」「故障している」の3パターンで考えると選びやすくなります。
      </p>
      <div className="space-y-4 mb-4">
        {merits.map((m) => (
          <div key={m.title} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">{m.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{m.body}</p>
          </div>
        ))}
      </div>

      <H2 id="houshin" num="3">処分を進める前の全体方針</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        大原則は、「バックアップ→紐付け解除→データ消去→処分ルート選び」という順番を崩さないことです。順番さえ守れば、情報流出のリスクを抑えながら、買取や制度回収など自分に合ったルートを落ち着いて選べます。逆に、処分を急いで消去を後回しにすると、取り返しのつかない見落としが生まれます。
        </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        なお、この記事は「自分の端末」を手放す場合の解説です。亡くなった家族の端末は、消去の前に契約や資産の確認が必要になるため、<Link href="/digital-ihin-seiri/" className="text-primary underline underline-offset-2">デジタル遺品の整理</Link>の手順を先に確認してください。パソコン・スマホ以外の不用品もまとめて手放したい場合は、<Link href="/fuyohin-shobun-route/" className="text-primary underline underline-offset-2">不用品の処分ルート比較</Link>で全体の段取りを立てると円滑です。
      </p>

      <H2 id="steps" num="4">手放す前に行う5つの手順</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        ここからは、実際に端末を手放すまでの手順を5つのステップで解説します。1台あたりの作業は難しくありませんが、順番どおりに進めることが重要です。
      </p>
      <div className="space-y-5 mb-4">
        {steps.map((s, i) => (
          <div key={s.title}>
            <h3 className="font-bold text-text-primary mb-2 flex items-start gap-2">
              <span className="mono text-primary">{String(i + 1).padStart(2, "0")}</span>
              <span>{s.title}</span>
            </h3>
            <p className="text-[15px] leading-8 text-text-secondary pl-7">{s.body}</p>
          </div>
        ))}
      </div>

      <H2 id="ng" num="5">避けるべき4つの行動</H2>
      <div className="space-y-4 mb-4">
        {ngActions.map((n) => (
          <div key={n.title} className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
            <h3 className="font-bold text-text-primary mb-2">{n.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{n.body}</p>
          </div>
        ))}
      </div>

      <H2 id="gyousha" num="6">業者への相談を検討すべき状況</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        次のいずれかに当てはまる場合は、自力にこだわらず、専門の窓口や片付け業者への相談をご検討ください。データ消去はメーカー・専門業者、搬出や他の不用品との一括処分は片付け業者、という分担で考えると整理しやすくなります。
      </p>
      <ul className="space-y-2 mb-6 text-[15px] leading-8 text-text-secondary">
        {judgeSigns.map((s) => (
          <li key={s} className="flex gap-2">
            <span className="text-primary font-bold shrink-0">✓</span>
            <span>{s}</span>
          </li>
        ))}
      </ul>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        パソコン・スマホ以外の不用品もまとめて手放す場合は、消去を済ませた端末ごと不用品回収業者に搬出を任せる方法もあります。地域の業者を口コミで比較したい場合は<Link href="/review/kurashi-market/" className="text-primary underline underline-offset-2">くらしのマーケット</Link>が活用できます。業者選びで避けるべき特徴は<Link href="/guide/illegal-dumping/" className="text-primary underline underline-offset-2">違法業者の見分け方</Link>にまとめています。
      </p>
      <div className="rounded-2xl border border-border bg-surface-alt p-6 text-center mb-6">
        <p className="text-sm text-text-secondary mb-4">
          依頼先の業者を検討する際は、編集部が特徴・口コミを比較したランキングと費用相場のページもご参照ください。
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          <Link href="/ranking/" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-orange-500 text-white font-bold hover:bg-orange-600 transition-colors">
            片付け業者ランキングを見る
          </Link>
          <Link href="/cost/price/" className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-blue-300 text-blue-700 font-bold hover:bg-blue-50 transition-colors">
            費用相場を確認する
          </Link>
        </div>
      </div>

      <H2 id="faq" num="7">よくある質問</H2>
      <div className="space-y-4 mb-4">
        {faqs.map((f) => (
          <div key={f.q} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">Q. {f.q}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">A. {f.a}</p>
          </div>
        ))}
      </div>

      <H2 id="related" num="8">関連記事</H2>
      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        {related.map((r) => (
          <Link key={r.href} href={r.href} className="rounded-2xl border border-border bg-surface p-5 hover:border-primary transition-colors">
            <p className="font-bold text-primary mb-1">{r.label}</p>
            <p className="text-sm text-text-secondary">{r.desc}</p>
          </Link>
        ))}
      </div>

      <p className="text-xs text-text-muted">
        本記事は一般的な知識の提供を目的としたものです。データ消去の確実な手順は機種・OSにより異なるため、必ず各メーカーの公式サポート情報をご確認ください。パソコン・小型家電の回収方法や対象品目は自治体・メーカーにより異なります。回収を業者に依頼する場合は、廃棄物の処理に必要な許可を確認できる業者をお選びください。
      </p>
      <p className="mt-3 text-xs leading-6 text-text-secondary">
        出典：<a href="https://www.soumu.go.jp/main_sosiki/cybersecurity/kokumin/security/end_user/general/08/" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">総務省「使わなくなった機器を放置しないようにしよう」</a>、<a href="https://www.soumu.go.jp/main_sosiki/cybersecurity/kokumin/security/business/staff/11/" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">総務省「安全なデータの廃棄」</a>、<a href="https://www.env.go.jp/recycle/recycling/raremetals/attach/gl_collect130306.pdf" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">環境省・経済産業省「使用済小型電子機器等の回収に係るガイドライン」</a>、<a href="https://www.env.go.jp/guide/info/ecojin/eye/20240911.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">環境省「GIGA端末・小型家電の適正なリサイクル」</a>、<a href="https://www.env.go.jp/press/press_05588.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">環境省「市町村におけるリチウムイオン電池等の処理状況調査結果（令和7年度実績）及び関連事例集の公表について」</a>、<a href="https://www.env.go.jp/recycle/kaden/tv-recycle/qa.html" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">環境省「廃棄物の処分に「無許可」の回収業者を利用しないでください！」</a>（いずれも2026年12月25日確認。内容は要約・加工しています）
      </p>
    </article>
  );
}
