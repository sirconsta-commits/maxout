/**
 * Kevyt ja turvallinen markdown-renderöijä (ei innerHTML:ää – XSS-turvallinen).
 * Tukee: ## ###, -, 1., **lihavointi**, *kursiivi*, > huomio, | taulukot |, [Tutkimus]-tyyppiset näyttömerkinnät.
 */
import type { ComponentChildren } from 'preact';

const EV: Record<string, string> = {
  tutkimus: 'green', asiantuntija: 'ice', mielikuva: 'amber', valmennusmielikuva: 'amber', hypoteesi: 'violet',
};

function inline(text: string): ComponentChildren[] {
  const out: ComponentChildren[] = [];
  const re = /(\*\*[^*]+\*\*|\[(?:Tutkimus|Asiantuntija|Mielikuva|Valmennusmielikuva|Hypoteesi)\]|\*[^*\s][^*]*\*)/gi;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0];
    if (t.startsWith('**')) out.push(<strong>{t.slice(2, -2)}</strong>);
    else if (t.startsWith('[')) {
      const k = t.slice(1, -1).toLowerCase();
      out.push(<span class={`ev tag ${EV[k] ?? ''}`}>{t.slice(1, -1)}</span>);
    } else out.push(<em>{t.slice(1, -1)}</em>);
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ text }: { text: string }) {
  const lines = (text ?? '').replace(/\r/g, '').split('\n');
  const blocks: ComponentChildren[] = [];
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('### ')) { blocks.push(<h3>{inline(l.slice(4))}</h3>); i++; continue; }
    if (l.startsWith('## ')) { blocks.push(<h2>{inline(l.slice(3))}</h2>); i++; continue; }
    if (l.startsWith('# ')) { blocks.push(<h2>{inline(l.slice(2))}</h2>); i++; continue; }
    if (/^\s*[-*•] /.test(l)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*•] /.test(lines[i])) { items.push(lines[i].replace(/^\s*[-*•] /, '')); i++; }
      blocks.push(<ul>{items.map(t => <li>{inline(t)}</li>)}</ul>);
      continue;
    }
    if (/^\s*\d+[.)] /.test(l)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+[.)] /.test(lines[i])) { items.push(lines[i].replace(/^\s*\d+[.)] /, '')); i++; }
      blocks.push(<ol>{items.map(t => <li>{inline(t)}</li>)}</ol>);
      continue;
    }
    if (l.startsWith('>')) {
      const q: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) { q.push(lines[i].replace(/^>\s?/, '')); i++; }
      blocks.push(<blockquote>{inline(q.join(' '))}</blockquote>);
      continue;
    }
    if (l.trim().startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
        if (!cells.every(c => /^:?-+:?$/.test(c))) rows.push(cells);
        i++;
      }
      const [head, ...body] = rows;
      blocks.push(<table><thead><tr>{head.map(c => <th>{inline(c)}</th>)}</tr></thead><tbody>{body.map(r => <tr>{r.map(c => <td>{inline(c)}</td>)}</tr>)}</tbody></table>);
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,3} |>|\s*[-*•] |\s*\d+[.)] |\|)/.test(lines[i])) { para.push(lines[i]); i++; }
    blocks.push(<p>{inline(para.join(' '))}</p>);
  }
  return <div class="md">{blocks}</div>;
}
