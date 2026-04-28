# Performance Optimization Log

Data: 2026-04-27

## Relatorio recebido

- URL auditada: `https://pravalercursosterapias.com/`
- Lighthouse mobile: Performance 68
- FCP: 2,7s
- LCP: 12,5s
- TBT: 0ms
- CLS: 0
- Speed Index: 4,3s
- Principal alerta relacionado a este trabalho: entrega de imagens, com payload total reportado de aproximadamente 24.874 KiB.

## Inventario antes da alteracao

- `public`: aproximadamente 32 MB.
- `src/assets`: aproximadamente 4,6 MB.
- Imagens de maior impacto no carregamento inicial:
  - `public/images/hero-mobile-principal.png` (~1,4 MB)
  - `public/dr-luis-paulo.png` (~1,5 MB)
  - `public/images/background-hero.png` (~1,5 MB)
  - `public/images/hero-dr-luis-paulo-cutout.png` (~1,5 MB)
  - `src/assets/neural-bg.png` (~1,1 MB)
- Outras imagens grandes usadas em secoes da pagina:
  - `public/images/sessao2.png`
  - `public/images/resultado-raiz.png`
  - `public/images/problema-ciclo.png`
  - `public/images/sintomas-alerta.png`
  - `public/images/sintomas-ciclo.png`
  - `public/images/quem-sou.png`
  - `public/images/modulo-01.png` a `modulo-05.png`

## Plano seguro

1. Gerar arquivos `.webp` ao lado dos originais, mantendo os `.png` e `.jpg` existentes como backup.
2. Atualizar apenas as referencias usadas pela pagina para apontarem aos `.webp`.
3. Preservar dimensoes, proporcoes e transparencias onde existirem.
4. Nao alterar a estrutura do hero mobile durante esta etapa.
5. Validar com `npm run build`.

## Riscos e mitigacoes

- Risco: WebP com transparencia perder recorte do Dr. Luis Paulo.
  - Mitigacao: usar Sharp mantendo alpha no `.webp` e validar build.
- Risco: alguma referencia de imagem ficar quebrada.
  - Mitigacao: atualizar referencias via busca global e confirmar com `rg`.
- Risco: alteracao visual inesperada no hero mobile.
  - Mitigacao: nao alterar CSS de layout, apenas extensoes de arquivo nas URLs.

## Implementado

- Criado script reexecutavel: `scripts/convert-images-to-webp.mjs`.
- Gerados WebPs para as imagens usadas pela pagina.
- Atualizadas referencias em:
  - `src/main.js`
  - `src/style.css`
  - `index.html`
- Adicionados preloads responsivos para as imagens principais de hero:
  - mobile: `/images/hero-mobile-principal.webp`
  - desktop: `/images/background-hero.webp`
- Adicionados `width` e `height` nos elementos `<img>` renderizados pelo app.
- Adicionados `loading="lazy"` e `decoding="async"` nas imagens abaixo da dobra.

## Resultado local

- Soma aproximada dos WebPs gerados: 1,6 MB.
- O bundle passou a emitir `src/assets/neural-bg.webp` com cerca de 55 KB.
- `npm run build` executado com sucesso.
- Busca por referencias `.png`, `.jpg` ou `.jpeg` no app nao encontrou ocorrencias em `src` ou `index.html`.

## Observacoes pendentes

- Os arquivos originais `.png` e `.jpg` foram mantidos no projeto como backup para reduzir risco.
- Depois do deploy, rodar PageSpeed novamente para medir o impacto real em LCP e payload de rede.
- O alerta de `robots.txt` invalido pertence a SEO e deve ser tratado em uma etapa separada.
