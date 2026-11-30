import Link from "next/link";
import type { ReactNode } from "react";

export type ArticleSection = {
  id: string;
  label: string;
};

function slugifyHeading(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

export function extractArticleSections(markdown: string): ArticleSection[] {
  const seen = new Map<string, number>();
  const sections: ArticleSection[] = [];
  let inCode = false;

  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    if (line.startsWith("## ")) {
      const raw = line.slice(3).trim();
      const base = slugifyHeading(raw) || `section-${sections.length + 1}`;
      const count = (seen.get(base) ?? 0) + 1;
      seen.set(base, count);
      const id = count === 1 ? base : `${base}-${count}`;
      const label = raw
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[*_`]/g, "");
      sections.push({ id, label });
    }
  }
  return sections;
}

function inline(text: string): ReactNode[] {
  const parts = text.split(
    /(\[[^\]]+\]\((?:https?:\/\/|\/(?!\/)|#)[^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g,
  );

  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const isSponsored =
        /affiliates\.|brightfunded\.com|ref_id=|campaign_id=/i.test(href);
      return /^https?:\/\//i.test(href) ? (
        <a
          key={index}
          href={href}
          target="_blank"
          rel={
            isSponsored ? "sponsored noopener noreferrer" : "noreferrer noopener"
          }
        >
          {label}
        </a>
      ) : (
        <Link key={index} href={href}>
          {label}
        </Link>
      );
    }

    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

export function MarkdownArticle({ markdown }: { markdown: string }) {
  const lines = markdown.split(/\r?\n/);
  const nodes: ReactNode[] = [];
  const headingSeen = new Map<string, number>();
  let list: string[] = [];
  let listType: "ol" | "ul" = "ul";
  let paragraph: string[] = [];
  let blockquote: string[] = [];
  let codeBlock: string[] = [];
  let inCode = false;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    nodes.push(
      <p key={`paragraph-${nodes.length}`}>{inline(paragraph.join(" "))}</p>,
    );
    paragraph = [];
  };

  const flushBlockquote = () => {
    if (!blockquote.length) return;
    nodes.push(
      <blockquote key={`quote-${nodes.length}`}>
        <p>{inline(blockquote.join(" "))}</p>
      </blockquote>,
    );
    blockquote = [];
  };

  const flushList = () => {
    if (!list.length) return;
    const items = list.map((item, index) => (
      <li key={`${nodes.length}-${index}`}>{inline(item)}</li>
    ));
    nodes.push(
      listType === "ol" ? (
        <ol key={`list-${nodes.length}`}>{items}</ol>
      ) : (
        <ul key={`list-${nodes.length}`}>{items}</ul>
      ),
    );
    list = [];
  };

  let table: string[][] = [];
  const cells = (row: string) =>
    row
      .trim()
      .replace(/^\||\|$/g, "")
      .split("|")
      .map((cell) => cell.trim());
  const flushTable = () => {
    if (!table.length) return;
    const [head, ...body] = table;
    nodes.push(
      <div key={`table-${nodes.length}`} className="article-table">
        <table>
          <thead>
            <tr>
              {head.map((cell, index) => (
                <th key={index} scope="col">
                  {inline(cell)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, index) => (
                  <td key={index}>{inline(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>,
    );
    table = [];
  };

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      if (inCode) {
        nodes.push(
          <pre key={`code-${nodes.length}`}>
            <code>{codeBlock.join("\n")}</code>
          </pre>,
        );
        codeBlock = [];
        inCode = false;
      } else {
        flushParagraph();
        flushBlockquote();
        flushList();
        flushTable();
        inCode = true;
      }
      continue;
    }

    if (inCode) {
      codeBlock.push(line);
      continue;
    }

    if (!line.trim()) {
      flushParagraph();
      flushBlockquote();
      flushList();
      flushTable();
      continue;
    }

    const quoteMatch = line.match(/^\s*>\s?(.*)$/);
    if (quoteMatch) {
      flushParagraph();
      flushList();
      flushTable();
      blockquote.push(quoteMatch[1].trim());
      continue;
    }
    flushBlockquote();

    if (/^\s*\|.*\|\s*$/.test(line)) {
      flushParagraph();
      flushList();
      // Skip the |---|---| separator row.
      if (!/^\s*\|[\s:|-]+\|\s*$/.test(line)) table.push(cells(line));
      continue;
    }
    flushTable();

    const unorderedItem = line.match(/^\s*[-*]\s+(.+)$/);
    const orderedItem = line.match(/^\s*\d+[.)]\s+(.+)$/);
    if (unorderedItem || orderedItem) {
      flushParagraph();
      const nextListType = orderedItem ? "ol" : "ul";
      if (list.length && listType !== nextListType) flushList();
      listType = nextListType;
      list.push((orderedItem ?? unorderedItem)![1]);
      continue;
    }

    flushList();
    if (line.trim() === "---" || line.trim() === "***") {
      flushParagraph();
      nodes.push(<hr key={`rule-${nodes.length}`} />);
      continue;
    }
    if (line.startsWith("# ")) {
      flushParagraph();
      continue;
    }
    if (line.startsWith("### ")) {
      flushParagraph();
      nodes.push(<h3 key={nodes.length}>{inline(line.slice(4))}</h3>);
      continue;
    }
    if (line.startsWith("## ")) {
      flushParagraph();
      const headingText = line.slice(3).trim();
      const base =
        slugifyHeading(headingText) || `section-${headingSeen.size + 1}`;
      const count = (headingSeen.get(base) ?? 0) + 1;
      headingSeen.set(base, count);
      const id = count === 1 ? base : `${base}-${count}`;
      nodes.push(
        <h2 key={nodes.length} id={id}>
          {inline(headingText)}
        </h2>,
      );
      continue;
    }
    paragraph.push(line.trim());
  }

  if (inCode && codeBlock.length) {
    nodes.push(
      <pre key={`code-${nodes.length}`}>
        <code>{codeBlock.join("\n")}</code>
      </pre>,
    );
  }
  flushParagraph();
  flushBlockquote();
  flushList();
  flushTable();
  return <>{nodes}</>;
}
