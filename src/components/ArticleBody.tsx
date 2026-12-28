import React from "react";

/*
 * Renders a blog post body the same way sabidub.com/blog/[slug] does
 * (keep the two copies in step: sabidub portal/app/blog/ArticleBody.tsx, the editor preview).
 *
 * Blocks, one per line:
 *   # Big heading   ## Heading   ### Small heading
 *   - bullet   1. numbered   > quote   --- divider   ![caption](https://image)
 * Inline:
 *   **bold**   *italic* or _italic_   ~~strike~~   ==highlight==   [text](https://link)
 */

const INLINE =
    /(\*\*\*(.+?)\*\*\*|\*\*(.+?)\*\*|~~(.+?)~~|==(.+?)==|\[([^\]]+)\]\(([^)\s]+)\)|(?<![\w*])\*(?![\s*])(.+?)(?<![\s*])\*(?![\w*])|(?<![\w_])_(?![\s_])(.+?)(?<![\s_])_(?![\w_]))/g;

const safeHref = (url: string) => (/^(https?:\/\/|mailto:|\/)/i.test(url) ? url : null);

export function renderInline(text: string, key = "i"): React.ReactNode[] {
    const out: React.ReactNode[] = [];
    let last = 0;
    let n = 0;
    const re = new RegExp(INLINE.source, "g");
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
        const start = m.index;
        if (start > last) out.push(text.slice(last, start));
        const k = `${key}-${n++}`;
        if (m[2] !== undefined) {
            out.push(<strong key={k} className="font-bold text-gray-900"><em>{renderInline(m[2], k)}</em></strong>);
        } else if (m[3] !== undefined) {
            out.push(<strong key={k} className="font-bold text-gray-900">{renderInline(m[3], k)}</strong>);
        } else if (m[4] !== undefined) {
            out.push(<s key={k}>{renderInline(m[4], k)}</s>);
        } else if (m[5] !== undefined) {
            out.push(<mark key={k} className="rounded bg-amber-200/70 px-1 text-inherit">{renderInline(m[5], k)}</mark>);
        } else if (m[6] !== undefined) {
            const href = safeHref(m[7]);
            out.push(
                href ? (
                    <a key={k} href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#014751] underline underline-offset-4">
                        {renderInline(m[6], k)}
                    </a>
                ) : (
                    m[0]
                ),
            );
        } else {
            out.push(<em key={k}>{renderInline(m[8] ?? m[9] ?? "", k)}</em>);
        }
        last = start + m[0].length;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
}

export default function ArticleBody({ content }: { content: string }) {
    const blocks: React.ReactNode[] = [];
    let list: { ordered: boolean; items: string[] } | null = null;
    let quote: string[] = [];

    const flush = (key: string) => {
        if (list) {
            const items = list.items.map((item, i) => (
                <li key={i} className="pl-1">{renderInline(item, `${key}-${i}`)}</li>
            ));
            blocks.push(
                list.ordered ? (
                    <ol key={`ol${key}`} className="my-5 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-[#014751]">{items}</ol>
                ) : (
                    <ul key={`ul${key}`} className="my-5 list-disc space-y-2 pl-6 marker:text-[#014751]">{items}</ul>
                ),
            );
            list = null;
        }
        if (quote.length) {
            blocks.push(
                <blockquote key={`q${key}`} className="my-6 border-l-4 border-[#014751] bg-[#014751]/5 px-5 py-3 text-lg italic text-gray-700">
                    {quote.map((q, i) => (
                        <p key={i}>{renderInline(q, `q${key}-${i}`)}</p>
                    ))}
                </blockquote>,
            );
            quote = [];
        }
    };

    (content || "").split("\n").forEach((rawLine, i) => {
        const line = rawLine.trim();
        const bullet = line.match(/^[-*•]\s+(.*)$/);
        const numbered = line.match(/^\d+[.)]\s+(.*)$/);
        if (bullet || numbered) {
            if (quote.length) flush(`${i}`);
            const ordered = !!numbered;
            if (list && list.ordered !== ordered) flush(`${i}`);
            if (!list) list = { ordered, items: [] };
            list.items.push((bullet ?? numbered)![1]);
            return;
        }
        if (line.startsWith(">")) {
            if (list) flush(`${i}`);
            quote.push(line.replace(/^>\s?/, ""));
            return;
        }
        flush(`${i}`);
        if (!line) return;

        const img = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
        if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) {
            blocks.push(<hr key={i} className="my-10 border-gray-200" />);
        } else if (img && /^https?:\/\//i.test(img[2])) {
            blocks.push(
                <figure key={i} className="my-8">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img[2]} alt={img[1]} className="w-full rounded-xl object-cover" loading="lazy" />
                    {img[1] && <figcaption className="mt-2 text-center text-sm text-gray-500">{img[1]}</figcaption>}
                </figure>,
            );
        } else if (line.startsWith("### ")) {
            blocks.push(<h4 key={i} className="mt-8 mb-3 text-xl font-bold text-gray-900">{renderInline(line.slice(4), `${i}`)}</h4>);
        } else if (line.startsWith("## ")) {
            blocks.push(<h3 key={i} className="mt-10 mb-4 text-2xl sm:text-3xl font-bold text-gray-900">{renderInline(line.slice(3), `${i}`)}</h3>);
        } else if (line.startsWith("# ")) {
            blocks.push(<h2 key={i} className="mt-12 mb-5 text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight text-gray-900">{renderInline(line.slice(2), `${i}`)}</h2>);
        } else {
            blocks.push(<p key={i} className="my-5">{renderInline(line, `${i}`)}</p>);
        }
    });
    flush("end");
    return <div className="text-[17px] sm:text-lg leading-8 text-gray-700">{blocks}</div>;
}
