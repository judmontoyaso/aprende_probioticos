import type { Metadata } from 'next';
import PageHead from '../../ui/PageHead';

export const metadata: Metadata = {
  title: 'Vídeos sobre probióticos',
  description: 'Vídeos cortos sobre qué son los probióticos, qué tipos hay y cómo se relacionan con el cerebro.',
  alternates: { canonical: '/blog/videos' },
};

const VIDEOS = [
  { file: 'que-son-probioticos - Made with Clipchamp (6).mp4', title: '¿Qué son los probióticos?', text: 'Qué son y cómo actúan en el intestino.' },
  { file: 'tiposprobioticos.mp4', title: 'Tipos de probióticos', text: 'Los géneros principales y sus aplicaciones.' },
  { file: 'intestino cerebro - Made with Clipchamp.mp4', title: 'Eje intestino-cerebro', text: 'Cómo se comunican tu intestino y tu cerebro.' },
  { file: 'probioticos ‐ Hecho con Clipchamp.mp4', title: 'Probióticos y salud', text: 'Un repaso a sus efectos sobre la salud general.' },
  { file: 'Probioticos 2 - Made with Clipchamp (4).mp4', title: 'Probióticos, un paso más', text: 'Para quien ya conoce lo básico.' },
];

export default function VideosPage() {
  return (
    <>
      <PageHead title="Vídeos" intro="Cinco piezas cortas para entender lo básico." crumbs={[{ href: '/blog', label: 'Blog' }]} />
      <div className="wrap grid gap-x-7 gap-y-12 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {VIDEOS.map((v) => (
          <div key={v.file} className="min-w-0">
            <video
              controls
              playsInline
              preload="metadata"
              aria-label={v.title}
              className="aspect-[9/16] max-h-[34rem] w-full rounded-lg bg-tinta object-contain"
              src={`/videos/${encodeURIComponent(v.file)}#t=0.5`}
            />
            <h2 className="mt-4 text-[1.35rem]">{v.title}</h2>
            <p className="mt-1">{v.text}</p>
          </div>
        ))}
      </div>
    </>
  );
}
