# Chá de Casa Nova — Nubia & Daniel

Site de convite interativo em estilo **rústico e aconchegante**, pronto para ser hospedado gratuitamente no **GitHub Pages** (sem precisar de servidor ou etapa de build).

## O que tem no site
- **Pensado para todas as idades (inclusive idosos):** letras grandes e bem legíveis com botão **`A− / A+`** no topo para aumentar a fonte, alto contraste, botões grandes e fáceis de tocar, atalhos rápidos logo na capa e barra fixa inferior no celular (`Início`, `Local`, `Presentes`, `Pix`, `Confirmar`)
- **Capa personalizada** com estilo rústico acolhedor e prévia bonita (Open Graph) ao compartilhar no WhatsApp
- **Contagem regressiva** ao vivo até o dia do evento
- **Data, horário e local** com botões para **Google Maps**, **Waze**, copiar endereço e **salvar na agenda (`.ics`)**
- **Lista de presentes interativa** com filtro por categoria, busca e opções de avisar no WhatsApp, contribuir via Pix ou abrir link de loja
- **Área Pix completa** que gera automaticamente o **QR Code oficial (BR Code)** e o **Pix Copia e Cola** para valor livre ou valores sugeridos
- **Álbum de fotos estilo Polaroid** com visualizador ampliado (lightbox) e suporte a deslizar no celular
- **Confirmação de presença (RSVP) via WhatsApp** com contagem de acompanhantes, recadinho e mensagem pronta

---

## Como personalizar em 2 minutos

Quase tudo fica centralizado no arquivo **`config.js`**:

1. **Data e horário:** altere `evento.dataISO`, `evento.dataTexto` e `evento.horario`.
2. **Local:** preencha `local.enderecoLinha1`, `local.bairroCidade`, `local.googleMapsUrl` e `local.wazeUrl`.
   - *Privacidade:* se não quiser deixar o número exato da casa público na internet, mude `local.ocultarEnderecoExato` para `true`.
3. **WhatsApp:** coloque o número com DDI + DDD em `whatsapp.numero` (ex.: `"5511987654321"`) e altere `whatsapp.ehExemplo` para `false`.
4. **Pix:** coloque sua chave real em `pix.chave`, ajuste `pix.tipoChave`, `pix.titular` e `pix.cidade`, e altere `pix.ehExemplo` para `false`.
5. **Fotos do Casal e Lista de Presentes (Área Escondida `admin.html`):**
   - Acesse **`admin.html`** diretamente no endereço do site (ex.: `https://seu-usuario.github.io/seu-repo/admin.html`) **ou dê 5 toques rápidos no nome "Nubia & Daniel" no rodapé** do convite.
   - Na aba **Lista de Presentes**, cadastre produtos com **link da loja** (Amazon, Mercado Livre, Shopee, Magalu, etc.), foto, valor, observação e marque itens como **já presenteados**.
   - Na aba **Fotos do Casal**, envie fotos de Nubia & Daniel direto do celular/PC (otimizadas automaticamente) com legenda e etiqueta, e ordene como preferir.
   - Para atualizar o site público no GitHub Pages em 1 clique, cole um **Fine-grained Personal Access Token** do GitHub (salvo apenas no seu navegador) e clique em **Publicar Alterações no Site Agora** — ou baixe `presentes.json` / `fotos.json` e substitua na pasta `data/`.

---

## Como publicar de graça no GitHub Pages

1. Crie um repositório **público** no GitHub (por exemplo, `cha-daniel-e-nubia`).
2. Envie todos os arquivos desta pasta para a branch `main`.
3. No repositório no GitHub, vá em **Settings → Pages**.
4. Em **Build and deployment → Source**, selecione **Deploy from a branch**, escolha **`main`** e pasta **`/ (root)`**, e clique em **Save**.
5. Em cerca de 1 minuto o convite ficará no ar em `https://seu-usuario.github.io/cha-daniel-e-nubia/`.
