# Komponen materi (interaktif)

Komponen di folder ini dipakai di file MDX materi. Semua materi memakai komponen yang sama.

- `.astro`: komponen statis, tanpa JavaScript di browser.
- `.tsx`: komponen interaktif (React island). Pakai dengan direktif `client:visible` atau `client:load`.

Contoh di MDX:

```mdx
import StepFlow from '@/components/lesson/StepFlow';

<StepFlow client:visible steps={[{ title: 'Langkah 1', body: '...' }]} />
```
