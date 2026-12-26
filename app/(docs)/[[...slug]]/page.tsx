import { getPageImage, getPageMarkdownUrl, source } from '@/lib/source';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { InlineTOC } from 'fumadocs-ui/components/inline-toc';
import { gitConfig } from '@/lib/shared';

const sectionLabels: Record<string, string> = {
  'getting-started': '壹 · 开始使用',
  language: '贰 · 语言指南',
  projects: '叁 · 项目工程',
  tooling: '肆 · 工具链',
  'standard-library': '伍 · 标准库',
  guides: '陆 · 实践指南',
  ecosystem: '柒 · 官方生态',
  reference: '捌 · 参考手册',
  design: '玖 · 设计与贡献',
};

export default async function Page(props: PageProps<'/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const isHome = !params.slug?.length;
  const sectionKey = params.slug?.[0];
  const sectionLabel = sectionKey ? sectionLabels[sectionKey] : undefined;
  const MDX = page.data.body;
  const markdownUrl = getPageMarkdownUrl(page).url;
  const canonicalUrl = new URL(page.url, 'https://docs.yanxu.dev/').toString();
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: page.data.title,
    description: page.data.description,
    url: canonicalUrl,
    inLanguage: 'zh-CN',
    isPartOf: { '@type': 'WebSite', name: '言序文档', url: 'https://docs.yanxu.dev/' },
    author: { '@type': 'Organization', name: 'YanXuLang', url: 'https://github.com/YanXuLang' },
  };

  return (
    <DocsPage
      toc={isHome ? [] : page.data.toc}
      full={isHome ? true : page.data.full}
      role="main"
      tableOfContent={{ container: { role: 'complementary', 'aria-labelledby': 'toc-title' } }}
      tableOfContentPopover={{ enabled: false }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replaceAll('<', '\\u003c') }}
      />
      {!isHome && (
        <>
          {sectionLabel && <p className="yx-chapter-eyebrow">{sectionLabel}</p>}
          <DocsTitle>{page.data.title}</DocsTitle>
          <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
          <div className="flex flex-row gap-2 items-center border-b pb-6">
            <MarkdownCopyButton markdownUrl={markdownUrl} />
            <ViewOptionsPopover
              markdownUrl={markdownUrl}
              githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${page.path}`}
            />
          </div>
          {page.data.toc.length > 0 && (
            <InlineTOC items={page.data.toc} className="xl:hidden">
              本页目录
            </InlineTOC>
          )}
        </>
      )}
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();
  const isHome = !params.slug?.length;

  return {
    title: isHome ? { absolute: '言序文档 · 现代中文编程语言' } : page.data.title,
    description: page.data.description,
    alternates: { canonical: page.url },
    openGraph: {
      type: 'article',
      locale: 'zh_CN',
      siteName: '言序文档',
      title: page.data.title,
      description: page.data.description,
      url: page.url,
      images: [{ url: getPageImage(page).url, width: 1200, height: 630, alt: page.data.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.data.title,
      description: page.data.description,
      images: [getPageImage(page).url],
    },
  };
}
