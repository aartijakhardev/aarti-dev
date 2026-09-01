import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { projectsData } from '@/data/projectsData';

/**
 * The font is vendored and loaded explicitly rather than relying on the one
 * bundled inside @vercel/og: its internal path resolution throws
 * ERR_INVALID_URL on Windows when the project directory contains a space.
 * Passing the buffer ourselves sidesteps that and behaves identically on
 * Linux, so the image renders the same locally and on deploy.
 */
const fontData = readFileSync(join(process.cwd(), 'src/assets/og-font.ttf'));

/**
 * Per-project social preview card.
 *
 * Previously every project shared as the Serviwo logo, because `image` was a
 * placeholder on 14 of 17 projects. Since links get pasted into LinkedIn and
 * email, the preview is often the first thing a prospect sees — so generate a
 * real card carrying the project name, category and stack.
 */

export const alt = 'Serviwo project';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return projectsData.map((project) => ({ id: project.id }));
}

export default async function Image({ params }: { params: { id: string } }) {
  const project = projectsData.find((p) => p.id === params.id);

  const title = project?.title ?? 'Serviwo';
  const category = project?.category ?? 'Software Development';
  const stack = (project?.technologies ?? []).slice(0, 5);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background:
            'linear-gradient(135deg, #0c4a6e 0%, #075985 45%, #0369a1 100%)',
          fontFamily: 'Noto Sans',
        }}
      >
        {/* Top: brand + category */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 46,
              height: 46,
              borderRadius: 12,
              background: '#38bdf8',
              color: '#0c4a6e',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            S
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: '#ffffff',
              letterSpacing: '0.02em',
            }}
          >
            SERVIWO
          </div>
          <div
            style={{
              marginLeft: 'auto',
              display: 'flex',
              padding: '10px 20px',
              borderRadius: 999,
              border: '1px solid rgba(186,230,253,0.35)',
              background: 'rgba(186,230,253,0.12)',
              color: '#bae6fd',
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            {category}
          </div>
        </div>

        {/* Title */}
        <div
          style={{
            display: 'flex',
            fontSize: title.length > 42 ? 60 : 72,
            fontWeight: 700,
            color: '#ffffff',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            maxWidth: 1000,
          }}
        >
          {title}
        </div>

        {/* Stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {stack.map((tech) => (
            <div
              key={tech}
              style={{
                display: 'flex',
                padding: '10px 20px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(255,255,255,0.18)',
                color: '#e0f2fe',
                fontSize: 22,
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Noto Sans', data: fontData, style: 'normal', weight: 400 }],
    }
  );
}
