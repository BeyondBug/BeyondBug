'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeHighlight from 'rehype-highlight';
import { PortableText } from '@portabletext/react';
import type { Post } from '@/lib/types';
import { imageUrl } from '@/lib/urls';
import { safeUrl, slugify } from '@/lib/shared.mjs';

function Diagram({ source }: { source: string }) {
  const id = useId().replace(/:/g, '');
  const [svg, setSvg] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function render() {
      try {
        if (source.length > 20000) throw new Error('Diagram too large');
        const { default: mermaid } = await import('mermaid');
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          suppressErrorRendering: true,
          maxTextSize: 20000,
          theme: 'forest',
        });
        const rendered = await mermaid.render(
          `diagram-${id.replace(/[^a-zA-Z0-9-]/g, '')}`,
          source,
        );
        if (active) setSvg(rendered.svg);
      } catch {
        if (active) setError(true);
      }
    }

    void render();
    return () => { active = false; };
  }, [id, source]);

  if (error) return <pre>{`Diagram unavailable.\n${source}`}</pre>;
  if (!svg) return <p>Preparing diagram…</p>;

  return (
    <iframe
      title="Article diagram"
      sandbox=""
      className="diagram"
      style={{ width: '100%', height: 380, border: 0, background: '#e5eee7' }}
      srcDoc={`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:;"><style>body{margin:15px}svg{width:100%;height:auto;max-height:350px}</style>${svg}`}
    />
  );
}

function Code({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(ref.current?.textContent || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="code-block">
      <button type="button" className="copy-code" onClick={copyCode}>
        {copied ? 'Copied' : 'Copy code'}
      </button>
      <pre ref={ref}>{children}</pre>
    </div>
  );
}

export default function ArticleBody({ post }: { post: Post }) {
  const root = useRef<HTMLDivElement>(null);
  const [headings, setHeadings] = useState<{ id: string; text: string }[]>([]);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const found = Array.from(root.current?.querySelectorAll('h2,h3') || []).map((h, i) => {
      const id = `${slugify(h.textContent || 'section')}-${i}`;
      h.id = id;
      return { id, text: h.textContent || '' };
    });
    setHeadings(found);
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = root.current?.getBoundingClientRect();
        if (rect && progress.current) {
          const fraction = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)));
          progress.current.style.transform = `scaleX(${fraction})`;
        }
      });
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', update);
      cancelAnimationFrame(frame);
    };
  }, [post]);

  return (
    <>
      <div ref={progress} className="reading-progress" aria-hidden="true" style={{ transform: 'scaleX(0)' }} />
      <div className="article-layout">
        <nav className="toc" aria-label="Table of contents">
          <strong>IN THIS DISPATCH</strong>
          {headings.map(heading => <a key={heading.id} href={`#${heading.id}`}>{heading.text}</a>)}
        </nav>
        <div className="prose" ref={root}>
          {post.markdown ? (
            <ReactMarkdown
              skipHtml
              remarkPlugins={[remarkGfm, remarkMath]}
              rehypePlugins={[[rehypeKatex, { trust: false, strict: 'error' }], rehypeHighlight]}
              components={{
                a: ({ href, children }) => {
                  const target = href?.startsWith('#') ? href : safeUrl(href);
                  if (!target) return <span>{children}</span>;
                  return (
                    <a href={target} {...(target.startsWith('https:') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                      {children}
                    </a>
                  );
                },
                img: ({ src, alt }) => typeof src === 'string' && src.startsWith('https://cdn.sanity.io/')
                  ? <Image src={src} alt={alt || ''} width={1200} height={750} style={{ height: 'auto' }} />
                  : <span>[Image requires an approved Sanity upload]</span>,
                pre: ({ children }) => <Code>{children}</Code>,
                code: ({ className, children, ...props }) => className === 'language-mermaid'
                  ? <Diagram source={String(children).replace(/\n$/, '')} />
                  : <code className={className} {...props}>{children}</code>,
              }}
            >
              {post.markdown}
            </ReactMarkdown>
          ) : (
            <PortableText
              value={post.body || []}
              components={{
                marks: {
                  link: ({ value, children }) => safeUrl(value?.href)
                    ? <a href={safeUrl(value.href)} target="_blank" rel="noopener noreferrer">{children}</a>
                    : <span>{children}</span>,
                },
                types: {
                  image: ({ value }) => {
                    const src = imageUrl(value.asset?._ref);
                    return src ? (
                      <figure>
                        <Image src={src} alt={value.alt || ''} width={1200} height={750} />
                        {value.caption && <figcaption>{value.caption}</figcaption>}
                      </figure>
                    ) : null;
                  },
                  codeBlock: ({ value }) => <Code><code>{value.code}</code></Code>,
                  mermaid: ({ value }) => <Diagram source={value.source || ''} />,
                },
              }}
            />
          )}
        </div>
      </div>
    </>
  );
}
