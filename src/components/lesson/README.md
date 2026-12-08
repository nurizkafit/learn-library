# Komponen materi (interaktif)

Komponen di folder ini dipakai di file MDX materi. Semua materi memakai komponen yang sama.

- `.astro`: komponen statis, tanpa JavaScript di browser.
- `.tsx`: komponen interaktif (React island). Pakai dengan direktif `client:visible` atau `client:load`.

Contoh di MDX:

```mdx
import StepFlow from '@/components/lesson/StepFlow';

<StepFlow client:visible steps={[{ title: 'Langkah 1', body: '...' }]} />
```

## Komponen yang tersedia

| Komponen | Untuk | Library |
| --- | --- | --- |
| `StepFlow.tsx` | alur bertahap yang bisa diklik dan dinavigasi keyboard | base-ui (Tabs), motion |
| `FlowDiagram.tsx` | sitemap, hierarki, user flow yang bisa di-zoom dan digeser | React Flow (`@xyflow/react`) |
| `Mermaid.astro` | diagram dari teks (flowchart, sequence) | mermaid, dimuat hanya saat diagram terlihat |

Library UI yang dipakai mengikuti `.agent/skills/pick-ui-library`: base-ui untuk primitive aksesibel, motion untuk animasi, clsx untuk class kondisional.
