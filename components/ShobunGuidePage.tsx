import type { ReactNode } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import { H2, P, Summary, Toc, FaqList, SourceList, RelatedGrid, RankingCta, ArticleHeader, JsonLd, type Source, type Faq, type Related } from "@/components/ArticleParts";

export type GuideSection = { id: string; title: string; body: ReactNode };

export function DataTable({ head, rows, minWidth = 640 }: { head: string[]; rows: ReactNode[][]; minWidth?: number }) {
  return (
    <div className="overflow-x-auto mb-3 rounded-2xl border border-border">
      <table className="w-full text-sm border-collapse" style={{ minWidth }}>
        <thead>
          <tr className="bg-primary text-white">
            {head.map((h) => (
              <th key={h} className="px-3 py-2.5 text-left">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 === 1 ? "bg-surface-alt" : "bg-surface"}>
              {r.map((c, j) => (
                <td key={j} className={`px-3 py-2.5 border-t border-border align-top ${j === 0 ? "font-bold whitespace-nowrap" : ""}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TableNote({ children }: { children: ReactNode }) {
  return <p className="text-xs text-text-muted mb-6">{children}</p>;
}

export default function ShobunGuidePage({
  title,
  desc,
  path,
  crumb,
  published,
  checked,
  lead,
  points,
  sections,
  faqs,
  sources,
  related,
  note,
  label = "品目別の処分ガイド",
}: {
  title: string;
  desc: string;
  path: string;
  crumb: string;
  published: string;
  checked: string;
  lead: ReactNode;
  points: string[];
  sections: GuideSection[];
  faqs: Faq[];
  sources: Source[];
  related: Related[];
  note: string;
  label?: string;
}) {
  const tail = [
    { id: "faq", title: "よくある質問" },
    { id: "shutten", title: "出典・参考にした公式情報" },
    { id: "related", title: "関連記事" },
  ];
  const n = sections.length;
  const toc = [...sections, ...tail].map((s, i) => ({ href: `#${s.id}`, label: `${i + 1}｜${s.title}` }));
  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <JsonLd title={title} desc={desc} path={path} crumb={crumb} faqs={faqs} published={published} updated={published} />
      <Breadcrumb items={[{ label: crumb }]} />
      <header className="mt-2">
        <ArticleHeader label={label} title={title} published={published} updated={published} />
        {lead}
      </header>
      <Summary points={points} />
      <Toc items={toc} />
      {sections.map((s, i) => (
        <section key={s.id}>
          <H2 id={s.id} num={String(i + 1)}>{s.title}</H2>
          {s.body}
        </section>
      ))}
      <RankingCta />
      <H2 id="faq" num={String(n + 1)}>よくある質問</H2>
      <FaqList faqs={faqs} />
      <H2 id="shutten" num={String(n + 2)}>出典・参考にした公式情報</H2>
      <P>本記事の手数料・区分・手順の記述は、以下の公式情報にもとづいています。</P>
      <SourceList sources={sources} checked={checked} />
      <H2 id="related" num={String(n + 3)}>関連記事</H2>
      <RelatedGrid items={related} />
      <p className="text-xs text-text-muted">{note}</p>
    </article>
  );
}
