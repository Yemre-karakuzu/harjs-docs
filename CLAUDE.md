@AGENTS.md

# HarJS docs: yazım kuralları

Site arayüzü ve sayfa metinleri İngilizce, kod açıklamaları Türkçe yazılır.

## Yeni React bileşeni

1. `content/react/components/<kategori>/<ad>.mdx`: Import, Usage, Examples, (Accessibility, Best practices), Props.
2. Her örnek için `components/demos/react/<kategori>/<ad>/<örnek>.tsx`; import yolu `@/lib/ui`.
3. Kayıtlar: `lib/ui.ts`, `lib/navigation.ts`, `components/mdx-react.tsx`.

## Yeni Vue bileşeni

1. `content/vue/components/<kategori>/<ad>.mdx`. React sayfasıyla aynı yolu kullanır; dosya eklenince menüdeki "Soon" etiketi kendiliğinden kalkar.
2. Her örnek için `components/demos/vue/<kategori>/<ad>/<örnek>.vue` (`<script setup lang="ts">`). Kayıt gerekmez, MDX'te `<Example file="<kategori>/<ad>/<örnek>" />` yazılır.
3. Örnekler yalnız `vue` ve `@harjs/vue-ui` import eder. `NotificationProvider` ve `LoadingProvider` önizlemede hazırdır.
4. Metinde Vue karşılıkları kullanılır: slot, `@event`, kebab-case prop. Pakette olmayan prop ya da alt bileşen yazılmaz.

## Yeni Angular bileşeni

1. `content/angular/components/<kategori>/<ad>.mdx`. React sayfasıyla aynı yolu kullanır; dosya eklenince menüdeki "Soon" etiketi kendiliğinden kalkar.
2. Her örnek için `components/demos/angular/<kategori>/<ad>/<örnek>.ts`: şablonu `template` içinde olan, dışa açık tek bileşen. Kayıt gerekmez, MDX'te `<Example file="<kategori>/<ad>/<örnek>" />` yazılır.
3. Örnekler yalnız `@angular/core` ve `@harjs/angular-ui` import eder, içerik ve yerleşim React örneğiyle aynıdır. Örnekler tarayıcıda derlenir: örnek sınıfında `input()`, `output()` ve `viewChild()` kullanılmaz, şablon referansı ve `signal` kullanılır.
4. Angular, yalnız boşluktan oluşan metni siler; iki satır içi eleman arasında boşluk gerekiyorsa `&ngsp;` yazılır.
5. Metinde Angular karşılıkları kullanılır: `[input]`, `(output)`, `[(value)]`, `ng-template`. Pakette olmayan input ya da alt bileşen yazılmaz.

## Kurallar

- Docs yalnız npm'de yayınlanmış sürümü anlatır.
- İç bağlantılar framework'ü içerir: `/docs/react/...`, `/docs/vue/...` ya da `/docs/angular/...`.
- `styles/` üretilir (`npm run styles`), elle düzenlenmez.
- `lib/tokens.json`, React reposundaki `src/scripts/tokens/tokens.json` dosyasının kopyasıdır; token değişince güncellenir.
- PR öncesi `npm run typecheck`, `npm test` ve `npm run build` geçmelidir.
