import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const SITE = "https://katazuke-rescue.com";
const PATH = "/chintai-zanchibutsu/";
const TITLE = "賃貸の残置物とは｜借りる側・貸す側それぞれの立場での考え方と相談先";
const DESC =
  "賃貸で使われる「残置物」という言葉の一般的な意味と、入居時に前の入居者の物が残っていた場合、退去時に自分の物を残してしまった場合、設備として残されている物との違いを整理します。写真や書面での記録の残し方、まず管理会社・貸主に相談するという順序、専門家への相談の考え方までを解説します。";
const PUBLISHED = "2026-08-24";
const UPDATED_ISO = "2027-01-02";
const UPDATED = "2027年1月2日";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const basics = [
  {
    title: "「残置物」は、その場に残された物を指す一般的な言い方",
    body: "残置物は「残し置かれた物」を指す言葉です。国土交通省の手引きは、賃借人が亡くなった後に物件内に残された家財を「残置物」と呼んでいます。賃貸の場面では、前の入居者が置いていった物や、退去した人が室内に残していった物を指して使うこともあります。同じ「残置物」でも、誰の物か、どういう経緯で残ったのか、契約でどう扱われているのかによって位置づけは変わります。",
  },
  {
    title: "借りる側と貸す側では、確認することが違う",
    body: "借りる側は「入居した部屋に前の人の物が残っていた」「退去のときに置いていってよいか分からない」という場面で使います。貸す側や管理する側は「退去後の室内に物が残っている」「入居者が亡くなり、家財が残っている」という場面で使います。確認することも相談先も異なるため、まず自分がどちらの立場で、何に困っているのかを整理してください。",
  },
  {
    title: "個別の扱いは、契約内容と事情によって異なる",
    body: "残置物をめぐっては、誰の物か、誰が処分するのか、費用を誰が負担するのかが問題になります。これらは賃貸借契約の内容、残された経緯、当事者間のやり取りなど、個別の事情によって異なります。賃借人が亡くなった場合は、賃借権と残置物の所有権が相続人に承継されると、国土交通省の手引きは説明しています。判断が必要な場面では、まず管理会社・貸主に相談し、必要に応じて弁護士等の専門家にご相談ください。",
  },
];

const merits = [
  {
    title: "入居した部屋に前の入居者の物が残っていた",
    body: "鍵を受け取って室内に入ったら、収納の奥に物が入っていた、ベランダに使われていない道具が置かれていた、というケースです。この場合に最初に行うべきことは、自分で処分することでも、そのまま使い始めることでもありません。現状を写真に撮り、いつ・どこに・何があったかを記録したうえで、管理会社または貸主に連絡してください。それが前の入居者の物なのか、貸主が置いた物なのか、設備として引き継がれている物なのかは、連絡して確認しないと分かりません。判断は自分でせず、確認を先に置きます。",
  },
  {
    title: "退去のときに自分の物を残しそうになっている",
    body: "国土交通省の「賃貸住宅標準契約書」は、契約が終了する日までに物件を明け渡すこと、明渡し日を事前に貸主へ通知することを借主に求めています。この標準契約書を使っていない物件もあるため、自分の契約書の「明渡し」の条項を確認してください。退去日までに片付けが終わらないと分かったら、物を置いたまま引き渡す前に、管理会社・貸主に状況を伝えて相談します。相談した内容と回答は、メールなど文字が残る形にしておきます。",
  },
  {
    title: "設備として置かれている物との違い",
    body: "エアコン、給湯器、照明器具、ガスコンロなどは、契約上の「設備」の場合と、前の入居者が置いていった物の場合があります。「賃貸住宅標準契約書」の冒頭には、給湯設備、ガスコンロなどの調理器、冷暖房設備、備え付け照明設備の有無を書く欄があります。まず契約書と重要事項説明書の記載を確認し、分からないときは管理会社・貸主に問い合わせてください。標準契約書では、物件の使用に必要な修繕は貸主が行い、借主の責めに帰すべき事由による修繕の費用は借主が負担します。設備かどうか分からない物は、故障したときに誰が直すのかも聞いておきます。",
  },
];

const steps = [
  {
    title: "まず現状を写真と記録に残す",
    body: "残置物に気づいたら、動かしたり片付けたりする前に、その状態を写真に撮ってください。国土交通省の「原状回復をめぐるトラブルとガイドライン」は、入居時と退去時にチェックリストを作り、当事者が立ち会って確認すること、平面図への記入や写真も活用することを勧めています。部屋全体の写真と、物が分かる近くからの写真を撮り、気づいた日、部屋と場所、物の内容と数をメモに残します。入居時のチェックリストがある場合は、残っていた物も書き込んでおきます。",
  },
  {
    title: "契約書と関係する書面を読み返す",
    body: "賃貸借契約書、重要事項説明書、入居時に受け取った案内を読み返します。確認するのは、設備の一覧、修繕、明渡し、原状回復、特約の記載です。「賃貸住宅標準契約書」では、設備の有無は冒頭の表、修繕は第9条、明渡しは第14条、明渡し時の原状回復は第15条にあります。読んでも判断がつかない箇所は、管理会社・貸主への質問として書き出してください。",
  },
  {
    title: "管理会社または貸主に連絡し、事実を伝える",
    body: "最初の相談先は、管理会社または貸主です。気づいた日時、物の場所と内容、写真の有無、確認した契約書の記載を順に伝えてください。電話で連絡した場合も、同じ内容をメールで送っておくと記録が残ります。業者に処分を頼むのは、扱いが決まってからにします。",
  },
  {
    title: "回答と取り決めを、文字が残る形で確認する",
    body: "扱いが決まったら、誰が、いつまでに、何をするのか、費用を誰が負担するのかを書き、先方に確認してもらいます。メールのやり取り、書面での回答、こちらから送った確認のメールなどを保存してください。決まっていない点が残っている場合は、その点も記録してください。",
  },
  {
    title: "判断が必要な場面では専門家に相談する",
    body: "管理会社・貸主に相談しても話がまとまらない、双方の認識が大きく食い違うといった場面では、弁護士等の専門家にご相談ください。自治体や公的機関には無料の相談窓口が設けられていることがあり、契約をめぐる困りごとについては消費者ホットライン188に電話すると身近な相談窓口を案内してもらえます。",
  },
];

const ngActions = [
  {
    title: "自分の判断で物を処分してしまう",
    body: "誰の物か分からないまま処分しないでください。賃借人が亡くなった場合、残置物の所有権は相続人に承継されます（国土交通省の手引き）。前の入居者の物か、貸主の設備かが分からないときも、写真を残して管理会社・貸主に確認し、扱いが決まるまでは動かさずに置いておきます。",
  },
  {
    title: "口頭のやり取りだけで済ませ、記録を残さない",
    body: "国土交通省のガイドラインは、当事者間の記憶だけではあいまいになり、損耗の箇所や発生の時期などの事実関係をめぐってトラブルになりやすいとしています。残置物も、いつからあったかを後から確かめられるように、相談した日時、相手の名前、伝えた内容、受けた回答を残してください。",
  },
  {
    title: "気づいてから連絡するまでに時間を空けてしまう",
    body: "入居してから時間がたつと、いつからあった物なのかを示しにくくなります。前の入居者の物に気づいたときや、退去日までに片付けが終わらないと分かったときは、結論が出ていなくても、事実だけを先に管理会社・貸主に伝えてください。",
  },
  {
    title: "インターネットの一般的な説明をそのままあてはめる",
    body: "誰の物か、処分してよいか、費用を誰が負担するかは、契約の内容と残された経緯によって変わります。ほかの物件の事例や、標準契約書の条項が、自分の契約にそのまま当てはまるとは限りません。自分の契約書を確認し、管理会社・貸主に相談したうえで、必要に応じて専門家に相談してください。",
  },
];

const judgeSigns = [
  "退去日までに自力で片付け切れる見通しが立たない",
  "大型の家具や家電が残っていて、自分では動かせない",
  "遠方に住んでいて、現地で作業できる時間が確保できない",
  "物量が多く、自治体の収集だけでは期限に間に合わない",
  "室内の汚れや臭いが強く、通常の清掃では対応が難しい",
];

const faqs = [
  {
    q: "入居した部屋に前の入居者の物が残っていました。どうすればよいですか？",
    a: "まず現状を写真に撮り、いつ・どこに・何があったかを記録してください。そのうえで、管理会社または貸主に連絡し、その物がどのような扱いになっているかを確認します。設備として引き継がれている物なのか、前の入居者が残した物なのかは、見た目では判断できません。自分で処分したり移動させたりする前に確認することが大切です。個別の扱いは契約内容と事情によって異なりますので、判断が必要な場合は弁護士等の専門家にご相談ください。",
  },
  {
    q: "退去のときに、使わない家具を置いていってもよいですか？",
    a: "貸主の了解を得ないまま置いていかないでください。国土交通省の「賃貸住宅標準契約書」では、契約が終了する日までに物件を明け渡し、通常の使用による損耗と経年変化を除いて原状回復することになっています。自分の契約書の条項を確認し、片付けが間に合わないと分かった時点で、管理会社・貸主に相談してください。置いていくことを認めてもらった場合は、対象の物と費用の負担を、メールなど文字が残る形で確認しておきます。",
  },
  {
    q: "エアコンが前の入居者の物か設備か分かりません。どこで確認できますか？",
    a: "賃貸借契約書と重要事項説明書の、設備の欄を確認してください。「賃貸住宅標準契約書」には、冷暖房設備や備え付け照明設備の有無を書く欄があります。書面を読んでも分からない場合は、管理会社・貸主に問い合わせ、故障したときに誰が直すのか、退去時にどう扱うのかも聞いておきます。取り外しや処分は、確認が済むまで行わないでください。",
  },
  {
    q: "一人暮らしの入居者が亡くなった場合、部屋の残置物は誰の物になりますか？",
    a: "国土交通省の手引きは、賃借人が死亡すると、賃借権と残置物の所有権は相続人に承継されると説明しています。入居者が「残置物の処理等に関するモデル契約条項」にもとづく契約を結んでいた場合は、受任者が残置物を処理します。廃棄できるのは、死亡から少なくとも3か月が経過し、賃貸借契約が終了した後です。この契約は、60歳以上の単身の方が賃貸住宅を借りる場面を想定しています。遺族が行う解約と明け渡しの進め方は、関連記事の「亡くなった家族の賃貸住宅の明け渡し」にまとめています。",
  },
  {
    q: "管理会社に相談しても話がまとまりません。次の相談先はありますか？",
    a: "弁護士等の専門家にご相談ください。自治体や公的機関には無料の法律相談が設けられていることがありますので、お住まいの自治体の窓口で相談先を確認する方法もあります。契約や請求をめぐる困りごとについては、消費者ホットライン188に電話すると身近な相談窓口を案内してもらえます。相談の際は、契約書、写真、やり取りの記録を用意しておきます。",
  },
];

const related = [
  { href: "/taikyo-katazuke/", label: "退去前の片付けの段取り", desc: "期限までに片付け切る方法" },
  { href: "/genjou-kaifuku-katazuke-senbiki/", label: "原状回復と片付けの線引き", desc: "自分で行うこと・行わないこと" },
  { href: "/oogata-kagu-shobun/", label: "大型家具の処分", desc: "運び出せないときの選択肢" },
  { href: "/sodaigomi-moushikomi-nagare/", label: "粗大ごみ申し込みの流れ", desc: "申し込みから収集までの手順" },
  { href: "/akiya-katazuke/", label: "空き家の片付け", desc: "残された家財への向き合い方" },
  { href: "/fuyohin-shobun-route/", label: "不用品の処分ルート", desc: "手放し方の選択肢と使い分け" },
  { href: "/kojin-chintai-akewatashi/", label: "亡くなった家族の賃貸住宅の明け渡し", desc: "解約から退去日までの段取り" },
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
    { "@type": "ListItem", position: 2, name: "賃貸の残置物とは" },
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
    { href: "#kiso", label: "1｜残置物という言葉の一般的な意味" },
    { href: "#merit", label: "2｜立場と場面で変わる3つのパターン" },
    { href: "#houshin", label: "3｜記録を残し、相談の順序を守る" },
    { href: "#steps", label: "4｜残置物に気づいたときの5ステップ" },
    { href: "#ng", label: "5｜避けるべき4つの行動" },
    { href: "#gyousha", label: "6｜業者への依頼を検討すべき状況" },
    { href: "#faq", label: "7｜よくある質問" },
    { href: "#related", label: "8｜関連記事" },
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <Breadcrumb items={[{ label: "賃貸の残置物とは" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">片付けの基礎知識</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">
          賃貸の残置物とは｜借りる側・貸す側それぞれの立場での考え方と相談先
        </h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={PUBLISHED}>公開：2026年8月24日</time>
          <span className="w-px h-3 bg-border" />
          <time dateTime={UPDATED_ISO}>更新：{UPDATED}</time>
          <span className="w-px h-3 bg-border" />
          <span>片付けレスキュー編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          入居した部屋の収納に前の入居者の物が残っていた場合や、退去の準備が間に合わず家具を置いていくことになりそうな場合に用いられるのが「残置物」という言葉です。誰の物で、誰が片付けるのかは、契約の内容と残された経緯によって変わります。
        </p>
        <p className="mt-4 text-[15px] leading-8 text-text-secondary">
          この記事では、残置物という言葉の一般的な意味、入居時と退去時それぞれの場面での考え方、設備として置かれている物との違い、写真や書面での記録の残し方、そして相談の順序を整理します。なお、所有権の帰属や処分してよいかどうか、費用の負担といった個別の判断は、契約内容と事情によって異なります。判断が必要な場面では、まず管理会社・貸主にご相談のうえ、弁護士等の専門家にご相談ください。
        </p>
      </header>

      {/* 結論先出し */}
      <div className="my-8 rounded-2xl border-2 border-primary bg-blue-50 p-5 sm:p-6">
        <p className="font-bold text-primary mb-2">この記事の要点</p>
        <ul className="space-y-2 text-[15px] leading-8 text-text-secondary list-disc pl-5">
          <li>残置物はその場に残された物を指す一般的な言い方で、扱いは契約内容と事情によって異なる</li>
          <li>気づいたらまず写真と記録を残し、動かす前に状況を保存する</li>
          <li>相談の順序は、契約書などの書面を確認したうえで、まず管理会社・貸主へ</li>
          <li>判断が必要な場面では自己判断せず、弁護士等の専門家に相談する</li>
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

      <H2 id="kiso" num="1">残置物という言葉の一般的な意味</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        まず言葉の意味と、この話題を考えるときの前提を確認します。
      </p>
      <div className="space-y-6 mb-4">
        {basics.map((c) => (
          <section key={c.title}>
            <h3 className="font-bold text-text-primary mb-2">{c.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{c.body}</p>
          </section>
        ))}
      </div>

      <H2 id="merit" num="2">立場と場面で変わる3つのパターン</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        残置物という言葉が使われる場面は、大きく三つに分かれます。自分がどの場面にいるかを確かめてから読み進めてください。
      </p>
      <div className="space-y-4 mb-4">
        {merits.map((m) => (
          <div key={m.title} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">{m.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{m.body}</p>
          </div>
        ))}
      </div>

      <H2 id="houshin" num="3">記録を残し、相談の順序を守る</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        国土交通省の「原状回復をめぐるトラブルとガイドライン」は、トラブルの大きな原因として、入居時と退去時の物件の確認が不十分であることを挙げ、チェックリストや写真で状況を残すよう勧めています。残置物についても、いつからその状態だったのか、どこに何があったのかを記録しておきます。写真は全体と細部の両方を撮り、日付が分かる形で保存してください。メモには気づいた日時と場所、物の内容を書き添えます。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        次に大切なのが、相談の順序です。まず契約書や重要事項説明書などの書面を確認し、そのうえで管理会社または貸主に連絡してください。契約書に設備や明渡しの記載があれば、その条項を示して質問できます。管理会社・貸主の回答を受ける前に、第三者に処分を依頼したり、自分で処分したりしないでください。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        なお、所有権が誰にあるのか、処分してよいのか、費用を誰が負担するのか、契約のどの条項がどう適用されるのかといった論点について、本記事では結論を示していません。これらは個別の判断が必要な事柄で、契約内容と事情によって異なります。まず管理会社・貸主に相談し、判断が必要な場合は弁護士等の専門家に相談してください。退去にあたっての片付けの進め方は<Link href="/taikyo-katazuke/" className="text-primary underline underline-offset-2">退去前の片付けの段取り</Link>、原状回復との線引きは<Link href="/genjou-kaifuku-katazuke-senbiki/" className="text-primary underline underline-offset-2">原状回復と片付けの線引き</Link>で扱っています。
      </p>

      <H2 id="steps" num="4">残置物に気づいたときの5ステップ</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        「記録を残す→書面を確認する→管理会社・貸主に連絡する→取り決めを文書で残す→必要に応じて専門家に相談する」の順で進めます。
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
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 mb-4">
        <h3 className="font-bold text-text-primary mb-2">個別の判断は契約内容と事情によって異なります</h3>
        <p className="text-[15px] leading-8 text-text-secondary">
          残置物をめぐっては、その物が誰の物として扱われるのか、処分してよいのかどうか、対応にかかる費用を誰が負担するのか、契約のどの条項がどのように適用されるのかといった論点があります。これらは、賃貸借契約の内容、物件ごとの取り決め、残された経緯、当事者間のやり取りなど、個別の事情によって異なるため、本記事では結論を示していません。一般的な説明や他の事例をそのままあてはめて自己判断で動くことは避けてください。まず管理会社・貸主に相談し、判断が必要な場合は弁護士等の専門家にご相談ください。契約や請求をめぐって不安があるときは、消費者ホットライン188に電話すると身近な相談窓口を案内してもらえます。
        </p>
      </div>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        相談と並行して、自分の物として片付ける対象がはっきりしている場合は、その処理を進めておくと退去日までの余裕が生まれます。大型の家具は運び出しの経路と手順を先に考えておく必要があり、考え方は<Link href="/oogata-kagu-shobun/" className="text-primary underline underline-offset-2">大型家具の処分</Link>で整理しています。自治体の収集を使う場合の流れは<Link href="/sodaigomi-moushikomi-nagare/" className="text-primary underline underline-offset-2">粗大ごみ申し込みの流れ</Link>、行き先ごとの選択肢は<Link href="/fuyohin-shobun-route/" className="text-primary underline underline-offset-2">不用品の処分ルート</Link>で扱っています。次の住まいが決まっていない場合の家財の扱いは<Link href="/hikkoshisaki-mitei-kazai/" className="text-primary underline underline-offset-2">引っ越し先が決まらないときの家財の扱い</Link>もあわせてご覧ください。
      </p>

      <H2 id="ng" num="5">避けるべき4つの行動</H2>
      <div className="space-y-4 mb-4">
        {ngActions.map((n) => (
          <div key={n.title} className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
            <h3 className="font-bold text-text-primary mb-2">{n.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{n.body}</p>
          </div>
        ))}
      </div>

      <p className="text-xs leading-6 text-text-secondary mb-4">
        出典：<a href="https://www.mlit.go.jp/common/001479824.pdf" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">国土交通省「賃貸住宅標準契約書」（平成30年3月版・家賃債務保証業者型・PDF）</a>、<a href="https://www.mlit.go.jp/common/001016469.pdf" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」（PDF）</a>、<a href="https://www.mlit.go.jp/jutakukentiku/house/content/001391723.pdf" className="text-primary underline underline-offset-2" target="_blank" rel="noopener noreferrer">国土交通省・法務省「残置物の処理等に関する契約の活用手引き」（PDF）</a>をもとに編集部が要約・作成（2027年1月2日確認）
      </p>

      <H2 id="gyousha" num="6">業者への依頼を検討すべき状況</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        管理会社・貸主との確認が済み、自分で片付ける対象がはっきりしたうえで、次のような状況にあたる場合は業者への依頼を検討する場面です。対応できる業者は<Link href="/area/tokyo/" className="text-primary underline underline-offset-2">東京の片付け業者</Link>や<Link href="/area/yokohama/" className="text-primary underline underline-offset-2">横浜の片付け業者</Link>などエリア別の記事から探せます。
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
        依頼する場合も、対象となる物の範囲について管理会社・貸主との確認が済んでいることが前提です。持ち主や扱いがはっきりしない物を業者に渡してしまうと、後から経緯の説明が難しくなります。依頼先を選ぶ際は、廃棄物の収集運搬に必要な許可の体制を確認できること、書面で見積もりを出すこと、作業範囲を明記することを基準にしてください。見積もり書の読み方は<Link href="/mitsumorisho-mikata/" className="text-primary underline underline-offset-2">見積もり書の見方</Link>、当日の流れは<Link href="/sagyou-toujitsu-tachiai/" className="text-primary underline underline-offset-2">作業当日の立ち会いの流れ</Link>で扱っています。依頼先の候補としては<Link href="/review/blue-clean/" className="text-primary underline underline-offset-2">ブルークリーン</Link>や<Link href="/review/sumai-hotline/" className="text-primary underline underline-offset-2">すまいのホットライン</Link>で対応の範囲や特徴を比較できます。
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
        本記事は一般的な知識の提供を目的としたものであり、法的な助言を行うものではありません。残置物をめぐる所有権の帰属、処分の可否、費用の負担、契約条項の解釈などの個別の判断は、契約内容と事情によって異なります。判断が必要な場面では、まず管理会社・貸主にご相談のうえ、弁護士等の専門家にご相談ください。自治体や公的機関の無料相談窓口を利用できる場合もありますので、お住まいの自治体の案内もご確認ください。片付け・不用品回収の料金は、物量・間取り・建物の条件・作業内容・地域・業者により異なりますので、必ず見積もりと契約書面でご確認ください。廃棄物の収集運搬や家電の処分に関する手続きは、自治体・所管の窓口でご確認ください。契約や請求をめぐって不安や困りごとがあるときは、消費者ホットライン188に電話すると身近な相談窓口を案内してもらえます。
      </p>
    </article>
  );
}
