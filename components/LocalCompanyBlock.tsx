import { localCompanies } from "@/data/localCompanies";

/** その市に拠点がある許可業者を1社紹介する。広告ではないため計測リンクは使わない。 */
export default function LocalCompanyBlock({ slug }: { slug: string }) {
  const c = localCompanies[slug];
  if (!c) return null;
  const rows = [
    ["所在地", c.address],
    ["許可", c.permit],
    ["対応エリア", c.area],
    ["料金の目安", c.price],
  ];
  return (
    <section id="jimoto" className="scroll-mt-20 mb-14">
      <h3 className="text-lg sm:text-xl font-bold text-text-primary border-b-2 border-primary pb-2 mb-5">
        {c.city}{c.licensedOnly ? "の許可を受けている業者" : "に拠点がある許可業者"}｜{c.name}
      </h3>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        上で紹介したサービスとは別に、許可業者へ直接頼む方法もあります。家庭の不用品を運ぶには、市町村の一般廃棄物収集運搬業の許可が必要です。公式サイトで許可を示している{c.licensedOnly ? "" : "地元の"}業者を1社紹介します。
      </p>
      <div className="overflow-hidden rounded-2xl border border-border mb-4">
        <table className="w-full text-sm">
          <tbody>
            {rows.map(([k, v], i) => (
              <tr key={k} className={i % 2 ? "bg-surface-alt" : "bg-surface"}>
                <th className="text-left align-top font-semibold text-text-primary px-4 py-3 w-28 sm:w-32">{k}</th>
                <td className="px-4 py-3 text-text-secondary leading-7">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="rounded-2xl bg-surface-alt border border-border p-5 space-y-2 mb-4">
        {c.points.map((p) => (
          <li key={p} className="flex items-start gap-3 text-sm leading-7 text-text-secondary">
            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
      <p className="text-xs leading-6 text-text-muted mb-4">
        出典：
        {c.sources.map((s, i) => (
          <span key={s.url}>
            {i > 0 && "、"}
            <a href={s.url} target="_blank" rel="noopener" className="underline underline-offset-2">
              {c.name} {s.label}
            </a>
          </span>
        ))}
        （{c.checked}確認）。広告ではなく、当サイトとの提携はありません。料金と許可の内容は変わることがあるため、依頼の前に業者へ確認してください。
      </p>
      <a
        href={c.url}
        target="_blank"
        rel="noopener"
        className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-blue-300 text-blue-700 font-bold hover:bg-blue-50 transition-colors"
      >
        公式サイトを見る
      </a>
    </section>
  );
}
