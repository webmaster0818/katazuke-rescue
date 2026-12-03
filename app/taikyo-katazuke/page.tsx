import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const SITE = "https://katazuke-rescue.com";
const PATH = "/taikyo-katazuke/";
const TITLE = "退去前の片付けの段取り｜賃貸の荷物を期限までに片付け切る方法";
const DESC =
  "賃貸の退去前の片付けは「退去日から逆算した処分スケジュール」がすべてです。残置物を残すとどうなるか、退去1か月前からの逆算スケジュール、片付けの5ステップ、避けるべき行動、業者に依頼する判断基準を解説します。原状回復と掃除の考え方にも触れます。";
const PUBLISHED = "2026-08-12";
const MODIFIED = "2026-12-03";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/og-default.png?v=20261014"] },
};

const basics = [
  {
    title: "荷物と、自分で取り付けた物を運び出して引き渡す",
    body: "民法では、賃借人は、借りた物を受け取った後に取り付けた物を、賃貸借の終了時に取り外す義務を負うと定めています。ただし、借りた物から分離できない物や、分離に過分の費用がかかる物は除かれます（民法第622条で準用する第599条第1項）。家具や家電を残したまま退去すると、残した物の扱いを巡って貸主・管理会社とのトラブルのもとになります。残してよいか判断に迷う物は、事前に管理会社・大家にご確認ください。",
  },
  {
    title: "原状回復と掃除の考え方",
    body: "原状回復について、国土交通省のガイドラインは「賃借人が借りた当時の状態に戻すことではない」ことを明確にし、経年変化や通常の使用による損耗等の修繕費用は賃料に含まれるものとしています。掃除については、ガイドラインの中で通常の清掃の例として、ゴミの撤去、掃き掃除、拭き掃除、水回り、換気扇、レンジ回りの油汚れの除去が挙げられています。負担区分は契約内容にもよるため、退去立ち会い前に契約書を確認しておいてください。",
  },
  {
    title: "先に確認するのは「ごみの収集日と粗大ごみの予約」",
    body: "普通ごみの収集曜日や粗大ごみの申し込み方法は、自治体が決めています。退去直前に思い立っても、収集が間に合わないことがあります。申し込みから収集までの日数や料金は自治体により異なるため、退去日が決まったらまず市区町村の粗大ごみ案内をご確認ください。",
  },
];

const steps = [
  {
    title: "退去日から逆算してスケジュールを引く",
    body: "退去日・立ち会い日時を確定させたら、カレンダーに「粗大ごみの申し込み期限」「最後の可燃・不燃ごみの収集日」「大型品の処分日」「引っ越し日」を書き込みます。粗大ごみの収集は申し込みから日数がかかる場合があるため、お住まいの自治体の案内で日数を確認してから、申し込みの期限を決めます。荷物が多い場合は、その分だけ前倒しで着手してください。",
  },
  {
    title: "持っていく物と手放す物を仕分ける",
    body: "引っ越し先に持っていく物を先に決め、それ以外を「売る・譲る・捨てる」に仕分けます。引っ越し先に置き場所がない物、今後使う予定がない物は手放す候補です。仕分けの基本は部屋の片付けの順番の記事も参考にしてください。",
  },
  {
    title: "売れる物・譲れる物を早めに手放す",
    body: "リサイクルショップ・出張買取・フリマアプリでの売却や、知人への譲渡は、相手が決まるまで時間が読めないため、スケジュールの前半で動きます。フリマアプリは「この日までに売れなければ処分に切り替える」という日を先に決め、処分の手配が間に合う日に置いてください。",
  },
  {
    title: "自治体の収集とリサイクルルートでごみを出し切る",
    body: "普通ごみは収集日ごとに計画的に出し、粗大ごみは予約した日に指定場所へ出します。エアコン・テレビ・冷蔵庫や冷凍庫・洗濯機や衣類乾燥機は家電リサイクル法の対象（家電4品目）で、小売業者による引き取りと製造業者等によるリサイクルが義務付けられています。販売店の引き取りや自治体が案内する方法で処分します。大量のごみの出し方は、退去前に自治体の案内をご確認ください。",
  },
  {
    title: "残った物を回収業者に依頼し、掃除をして立ち会いへ",
    body: "収集日が合わない物や搬出できない大型品が残ったら、不用品回収業者に日時指定でまとめて依頼します。荷物がすべて出たら、掃き掃除・拭き掃除と水回りの清掃を行い、退去立ち会いに臨みます。鍵の返却や電気・ガス・水道の停止手続きも済ませてください。",
  },
];

const ngActions = [
  {
    title: "不要な家具・家電を「置いていけばいい」と残置する",
    body: "残した物の扱いを巡って、貸主・管理会社とのトラブルのもとになります。エアコンなど設備に見える物でも、自分で取り付けた物は、分離できない物などを除いて取り外す義務があります（民法第622条で準用する第599条第1項）。残したい物がある場合は、管理会社・大家の了承を書面で得てください。",
  },
  {
    title: "粗大ごみの申し込みを退去直前まで放置する",
    body: "粗大ごみは申し込みから収集まで日数がかかることがあり、直前では退去日に間に合わないおそれがあります。申し込み方法・料金・日数は自治体により異なるため、退去日が決まった時点で市区町村の案内を確認し、早めに予約してください。",
  },
  {
    title: "退去日当日に片付けと掃除を詰め込む",
    body: "片付け・処分・掃除まで当日に詰め込むと、引っ越し作業が延びたときに立ち会い時刻に間に合わなくなります。処分と掃除は前日までに終える計画にしてください。",
  },
  {
    title: "安い広告だけを見て、直前に業者へ駆け込む",
    body: "国民生活センターには、引っ越しに伴う不用品回収で、広告の定額パックを申し込んだつもりが積み込み後に25万円を請求され、不動産業者の立ち会いの予定があって焦り、その場で支払ったという相談事例があります。同センターは、市区町村以外に依頼する場合は市区町村のホームページや窓口で一般廃棄物処理業の許可業者を探し、複数社から見積もりを取り、追加料金がかからないことなどを十分に確認したうえで依頼するよう呼びかけています。",
  },
];

const judgeSigns = [
  "退去日が近いのに、処分する物が大量に残っている",
  "ベッド・冷蔵庫・洗濯機など、自分で搬出できない大型品がある",
  "粗大ごみの収集日が退去日に間に合わない",
  "仕事の都合で、平日の収集日にごみを出せない",
  "部屋の汚れがひどく、片付けと清掃をまとめて頼みたい",
];

const faqs = [
  {
    q: "退去前の片付けはいつから始めるべきですか？",
    a: "一律の日数は決められません。粗大ごみは申し込みから収集まで日数がかかる場合があり、売却や譲渡も相手が決まるまで時間が読めません。退去日が決まったら、まずお住まいの自治体の粗大ごみの申し込み方法と日数を確認し、そこから逆算してスケジュールを立ててください。",
  },
  {
    q: "冷蔵庫や洗濯機が退去日までに処分できません。どうすればいいですか？",
    a: "冷蔵庫・洗濯機は家電リサイクル法の対象で、小売業者による引き取りが義務付けられ、廃棄する人は収集運搬料金とリサイクル料金を負担します。買ったお店や買い替え先の販売店、またはお住まいの自治体が案内する方法で処分してください。日程が合わない場合は、早めに販売店・自治体の窓口へ相談し、引き取り日を管理会社・大家にも伝えてください。",
  },
  {
    q: "荷物を残して退去したらどうなりますか？",
    a: "残した物の扱いを巡って、貸主・管理会社とのトラブルのもとになります。自分で取り付けた物は、分離できない物などを除き、賃貸借の終了時に取り外す義務があります（民法第622条で準用する第599条第1項）。費用の扱いは契約内容によるため、「置いていってよいか」は自己判断せず、管理会社・大家に事前に確認してください。",
  },
  {
    q: "退去前の片付けを業者に頼むと費用はどのくらいですか？",
    a: "物量・間取り・搬出条件（エレベーターの有無など）により大きく異なるため、一律の金額は言えません。退去日という締め切りがあるため、日時指定ができるか、希望日に対応可能か、追加料金がかからないかを含めて、早めに複数社から見積もりを取って比較してください。費用の考え方は費用相場ページで解説しています。",
  },
];

const sources = [
  { org: "e-Gov法令検索（デジタル庁）", label: "民法（第599条・第622条）", url: "https://laws.e-gov.go.jp/law/129AC0000000089" },
  { org: "国土交通省", label: "「原状回復をめぐるトラブルとガイドライン」について", url: "https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000020.html" },
  { org: "環境省", label: "家電リサイクル法の概要", url: "https://www.env.go.jp/recycle/kaden/gaiyo.html" },
  { org: "国民生活センター", label: "不用品回収サービスのトラブル－市区町村から一般廃棄物処理業の許可を受けず、違法に回収を行う事業者に注意！－", url: "https://www.kokusen.go.jp/news/data/n-20221102_1.html" },
];

const related = [
  { href: "/service/hikkoshi/", label: "引っ越し前の片付け・不用品処分ガイド", desc: "引っ越しと処分をまとめて進める方法" },
  { href: "/fuyohin-shobun-route/", label: "不用品の処分ルート7つの使い分け", desc: "処分方法の選び方を詳しく" },
  { href: "/guide/municipal-service/", label: "自治体の粗大ごみ回収サービス活用法", desc: "自治体ルートの基礎知識" },
  { href: "/service/fuyohin/", label: "不用品回収業者の選び方と料金比較", desc: "許可の確認と料金の比べ方" },
  { href: "/cost/price/", label: "片付け・不用品回収の費用相場", desc: "業者に頼む場合の費用の考え方" },
  { href: "/rikon-kazai-wakekata/", label: "離婚にともなう家財の整理", desc: "家財を分ける実務的な進め方" },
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
    { "@type": "ListItem", position: 2, name: "退去前の片付けの段取り" },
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
  dateModified: MODIFIED,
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
    { href: "#kiso", label: "1｜退去前の片付けの基礎知識（残置物・原状回復）" },
    { href: "#steps", label: "2｜退去日から逆算した片付け5ステップ" },
    { href: "#ng", label: "3｜避けるべき4つの行動" },
    { href: "#gyousha", label: "4｜業者に頼んだほうがよいケース" },
    { href: "#faq", label: "5｜よくある質問" },
    { href: "#related", label: "6｜関連記事" },
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <Breadcrumb items={[{ label: "退去前の片付けの段取り" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">片付けの基礎知識</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">
          退去前の片付けの段取り｜賃貸の荷物を期限までに片付け切る方法
        </h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={PUBLISHED}>公開：2026年8月12日</time>
          <span className="w-px h-3 bg-border" />
          <time dateTime={MODIFIED}>更新：2026年12月3日</time>
          <span className="w-px h-3 bg-border" />
          <span>片付けレスキュー編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          賃貸住宅の退去には、明確な締め切りがあります。退去日までに荷物をすべて運び出し、部屋を明け渡さなければならず、期限に間に合わないことは許されません。しかし実際には、粗大ごみの収集が間に合わない、大型家具が運び出せない、退去日当日に荷物が残っているといったトラブルが多く発生しています。
        </p>
        <p className="mt-4 text-[15px] leading-8 text-text-secondary">
          この記事では、退去前の片付けを期限までに終わらせるための基礎知識と、退去1か月前から逆算した段取り、避けるべき行動、業者に頼むべきケースの判断基準を解説します。最も重要なのは、ごみの収集日と粗大ごみの予約から逆算することです。
        </p>
      </header>

      <div className="my-8 rounded-2xl border-2 border-primary bg-blue-50 p-5 sm:p-6">
        <p className="font-bold text-primary mb-2">この記事の要点</p>
        <ul className="space-y-2 text-[15px] leading-8 text-text-secondary list-disc pl-5">
          <li>退去時は荷物をすべて運び出すことが原則で、無断の残置物は撤去費用請求の原因となる</li>
          <li>退去日が決まったら、まず自治体の粗大ごみの申し込み方法と収集までの日数を確認する</li>
          <li>遅くとも1か月前に仕分け開始、2〜3週間前までに粗大ごみを申し込むのが目安</li>
          <li>家電リサイクル法の対象4品目は自治体の粗大ごみに出せない</li>
          <li>期限の2週間前に大量の荷物が残っている場合や大型品を搬出できない場合は、業者への依頼が適している</li>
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

      <H2 id="kiso" num="1">退去前の片付けの基礎知識（残置物・原状回復）</H2>
      <div className="space-y-6 mb-4">
        {basics.map((c) => (
          <section key={c.title}>
            <h3 className="font-bold text-text-primary mb-2">{c.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{c.body}</p>
          </section>
        ))}
      </div>

      <H2 id="steps" num="2">退去日から逆算した片付け5ステップ</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        退去日から逆算した段取りを5ステップにまとめています。荷物が多い場合は、前倒しで計画してください。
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

      <H2 id="ng" num="3">避けるべき4つの行動</H2>
      <div className="space-y-4 mb-4">
        {ngActions.map((n) => (
          <div key={n.title} className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
            <h3 className="font-bold text-text-primary mb-2">{n.title}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">{n.body}</p>
          </div>
        ))}
      </div>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        悪質業者の手口と見分け方は<Link href="/guide/illegal-dumping/" className="text-primary underline underline-offset-2">違法業者の見分け方</Link>で詳しく解説しています。
      </p>

      <H2 id="gyousha" num="4">業者に頼んだほうがよいケース</H2>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        退去には締め切りがあるため、自力で間に合うかを早めに見極めます。次のいずれかに当てはまる場合は、早めに不用品回収・片付け業者へ見積もりをご依頼ください。
      </p>
      <ul className="space-y-2 mb-6 text-[15px] leading-8 text-text-secondary">
        {judgeSigns.map((s) => (
          <li key={s} className="flex gap-2">
            <span className="text-primary font-bold shrink-0">✓</span>
            <span>{s}</span>
          </li>
        ))}
      </ul>
      <p className="text-[15px] leading-8 text-text-secondary mb-6">
        費用は物量・間取り・搬出条件により異なります。東京での業者選びは<Link href="/area/tokyo/" className="text-primary underline underline-offset-2">東京の片付け業者比較</Link>を参考にしてください。
      </p>
      <div className="rounded-2xl border border-border bg-surface-alt p-6 text-center mb-6">
        <p className="text-sm text-text-secondary mb-4">
          退去期限に間に合わせるため、見積もりは早めにご依頼ください。業者の比較は以下のページをご覧ください。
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

      <H2 id="faq" num="5">よくある質問</H2>
      <div className="space-y-4 mb-4">
        {faqs.map((f) => (
          <div key={f.q} className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-text-primary mb-2">Q. {f.q}</h3>
            <p className="text-[15px] leading-8 text-text-secondary">A. {f.a}</p>
          </div>
        ))}
      </div>

      <H2 id="related" num="6">関連記事</H2>
      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        {related.map((r) => (
          <Link key={r.href} href={r.href} className="rounded-2xl border border-border bg-surface p-5 hover:border-primary transition-colors">
            <p className="font-bold text-primary mb-1">{r.label}</p>
            <p className="text-sm text-text-secondary">{r.desc}</p>
          </Link>
        ))}
      </div>

      <div className="mb-6 text-xs leading-6 text-text-muted">
        <p className="font-bold mb-1">出典（2026年12月3日確認）</p>
        <ul className="list-disc pl-5">
          {sources.map((x) => (
            <li key={x.url}>
              {x.org}：<a href={x.url} target="_blank" rel="noopener noreferrer" className="text-primary underline">{x.label}</a>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs text-text-muted">
        本記事は一般的な段取りの紹介であり、法的助言ではありません。原状回復の負担区分は契約内容により異なるため、契約書と管理会社への確認を優先してください。粗大ごみの申し込み方法・料金・日数は自治体により異なるため、お住まいの市区町村の案内をご確認ください。
      </p>
    </article>
  );
}
