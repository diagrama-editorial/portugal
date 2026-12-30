# Portugal — Caminhos, encontros e origens

Versão estática de aprovação. Não foi publicada nem associada a uma conta GitHub.

## Prévia
Abra `index.html` em navegador moderno. As 19 fotografias, os scripts, os estilos e a base geográfica Natural Earth são locais. As ruas e detalhes de OpenStreetMap dependem de conexão; o mapa continua com os limites geográficos, marcadores e percurso esquemático mesmo sem os mosaicos externos. É possível também executar `python3 -m http.server 8000` neste diretório e abrir http://localhost:8000/.

## Publicar após aprovação
1. Crie um repositório público no GitHub (ex.: `portugal`).
2. Envie TODOS os arquivos e a pasta assets do ZIP para a raiz do repositório. Não envie o ZIP fechado. Inclua `.nojekyll`.
3. Abra **Settings → Pages**. Em **Build and deployment**, escolha **Deploy from a branch**; selecione `main` e `/ (root)`, salve.
4. Aguarde o GitHub concluir a implantação. O endereço indicado nas configurações poderá ser compartilhado. Exemplo ilustrativo: https://SEU-USUARIO.github.io/portugal/.
5. Para atualizar a viagem, edite os arquivos e envie os mesmos caminhos ao repositório.

Referência oficial: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

O site não precisa de banco de dados, servidor próprio, API key ou processo de compilação. O GitHub Pages gratuito usa repositórios públicos. Não inclua dados privados, endereços pessoais, nomes de familiares ou datas de ausência da residência sem decisão explícita. O site usa noindex,nofollow, o que não constitui controle de acesso.

## Estrutura
- index.html — estrutura editorial
- assets/style.css — design e responsividade
- assets/details.js — fichas histórico-culturais dos 19 destinos com fontes e destaques
- assets/data.js — destinos, dias, pernoites, créditos de fotos
- assets/app.js — interações e mapa
- assets/geography.js — base Natural Earth (domínio público), https://www.naturalearthdata.com/
- assets/leaflet.js, leaflet.css, leaflet-LICENSE.txt — Leaflet 1.9.4, licença BSD-2-Clause
- assets/photos — 19 fotografias reais do Wikimedia Commons
- assets/photos.json — metadados e licenças das imagens (a cópia operativa está em data.js)

As fotografias são redimensionadas e recomprimidas; o enquadramento exibido é definido pelo CSS. Devem permanecer acompanhadas de autor, licença e link para a página original, disponíveis no rodapé. Fotografias CC BY-SA mantêm sua licença original. Cartografia © OpenStreetMap contributors. Traçado aproximado, não rota de navegação.

## Roteiro
Roteiro de 21 dias e 20 noites: dois dias inteiros no Porto (além do dia de chegada), um dia dedicado a Braga, outro para Ponte de Lima e Barcelos. Pernoite previsto em Braga. Dias 9–11: Válega; 12–13: Aveiro; 14: Coimbra; 15: Nazaré e Mosteiro da Batalha; 16: Alcobaça e Óbidos; 17: Sintra e Lisboa; 18–20: Lisboa; 21: regresso. A viagem abrange o Norte e o Centro de Portugal, além de Lisboa e Évora; não inclui o Algarve. Nenhuma data, reserva, custo ou nome de viajante foi inventado; nomes e endereços privados não foram incluídos na versão preparada para hospedagem pública.

O mapa oferece seleção, navegação por setas e rótulos permanentes com redução de sobreposição; use o zoom para revelar os nomes próximos. A ficha detalhada abre pelo mapa ou pelos cartões dos destinos. A base cartográfica contínua permanece a mesma.
