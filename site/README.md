# Site (Astro + Sveltia CMS)

Novo site de Emerson Del Ponte. Todo o conteúdo fica em arquivos Markdown/YAML neste repositório,
o painel em `/admin` edita esses arquivos e faz o commit, e o GitHub Actions reconstrói e publica o site.

## Onde está cada coisa

| Conteúdo | Arquivo(s) | No painel |
| --- | --- | --- |
| Posts (um por pasta, com as imagens) | `src/content/posts/<data-titulo>/index.md` | Posts |
| Textos das páginas About e Lab | `src/content/pages/about.md`, `lab.md` | Pages |
| Pessoas do lab e ex-alunos | `src/content/people.yaml` | Lab people |
| Livros | `src/content/books/*.md` | Books |
| Apps | `src/content/apps/*.yaml` | Apps |
| Nome, redes sociais, fotos da home, números, tópicos | `src/content/settings/site.yaml` | Home & profile |
| Imagens compartilhadas | `src/assets/images/` | Biblioteca de mídia |

## Usar o painel

1. Abra `https://<seu-site>/admin/`.
2. Clique em **Sign In Using Access Token** e cole um token do GitHub
   (GitHub → Settings → Developer settings → Fine-grained tokens → acesso só a este repositório,
   permissão *Contents: Read and write*). O token fica salvo só no seu navegador.
3. Edite e clique em **Save**. Cada salvamento vira um commit em `master`, e o site é
   reconstruído em 1 a 2 minutos.

## Rodar localmente

```sh
cd site
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```

## Publicação

O workflow `.github/workflows/site.yml` compila o site a cada mudança em `site/` (verificação).
Se um dia o site for para o GitHub Pages:

1. Settings → Pages → Source: **GitHub Actions** (e o domínio personalizado, se houver).
2. Settings → Secrets and variables → Actions → Variables: crie `DEPLOY_TARGET` = `github-pages`.

O site é hospedado no Netlify: o `netlify.toml` na raiz do repositório manda o Netlify compilar
`site/` e publicar `site/dist` a cada commit em `master` (inclusive os feitos pelo painel).

Para publicar num subcaminho (ex.: `https://emdelponte.github.io/emersondelponte/`), defina
`BASE_PATH=/emersondelponte/` e `SITE_URL=https://emdelponte.github.io` no passo de build.
