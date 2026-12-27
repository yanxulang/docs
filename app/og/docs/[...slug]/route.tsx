import { getPageImage, source } from '@/lib/source';
import { notFound } from 'next/navigation';
import { ImageResponse } from 'next/og';

export const revalidate = false;

export async function GET(_req: Request, { params }: RouteContext<'/og/docs/[...slug]'>) {
  const { slug } = await params;
  const page = source.getPage(slug.slice(0, -1));
  if (!page) notFound();

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: '#f6f2e9',
        color: '#181714',
        padding: '68px 76px',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: '72%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: '#b33629', fontSize: 24, fontWeight: 700 }}>
          <span style={{ display: 'flex', width: 8, height: 34, background: '#b33629' }} />
          言序文档 · YANXU 1.5.0 LTS
        </div>
        <div style={{ display: 'flex', marginTop: 50, fontSize: 60, lineHeight: 1.18, fontWeight: 700, letterSpacing: '-0.032em' }}>
          {page.data.title}
        </div>
        <div style={{ display: 'flex', marginTop: 26, maxWidth: 760, color: '#5a5850', fontSize: 27, lineHeight: 1.52 }}>
          {page.data.description}
        </div>
        <div style={{ display: 'flex', marginTop: 'auto', alignItems: 'center', gap: 22, fontSize: 21, fontWeight: 600 }}>
          <span style={{ color: '#b33629' }}>docs.yanxu.dev</span>
          <span style={{ color: '#255b52' }}>· get.yanxu.dev 24 库官方注册表</span>
        </div>
      </div>
      <div style={{ display: 'flex', position: 'absolute', top: 86, right: 68, width: 196, height: 1, background: '#b33629' }} />
      <div style={{ display: 'flex', position: 'absolute', top: 80, right: 260, width: 14, height: 14, background: '#b33629' }} />
      <div style={{ display: 'flex', position: 'absolute', top: 172, right: 100, width: 112, height: 112, background: '#181714' }} />
      <div style={{ display: 'flex', position: 'absolute', top: 214, right: 212, width: 74, height: 74, background: '#b33629' }} />
      <div style={{ display: 'flex', position: 'absolute', top: 286, right: 56, width: 1, height: 214, background: '#7f7d74' }} />
      <div style={{ display: 'flex', position: 'absolute', top: 376, right: 56, width: 238, height: 1, background: '#7f7d74' }} />
      <div style={{ display: 'flex', position: 'absolute', top: 367, right: 286, width: 18, height: 18, border: '3px solid #255b52' }} />
      <div style={{ display: 'flex', position: 'absolute', top: 452, right: 146, width: 84, height: 84, background: '#255b52' }} />
      <div style={{ display: 'flex', position: 'absolute', top: 508, right: 86, width: 150, height: 1, background: '#b33629' }} />
    </div>,
    {
      width: 1200,
      height: 630,
    },
  );
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({
    lang: page.locale,
    slug: getPageImage(page).segments,
  }));
}
