class MarkdownContent extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }

    async connectedCallback() {
        const src = this.getAttribute('src');
        if (!src) return;

        this.shadowRoot.innerHTML = `
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;1,400&display=swap');
                :host { display: block; font-family: 'Roboto', sans-serif; }
                .loading { color: #9e9e9e; font-size: 14px; font-style: italic; }
            </style>
            <p class="loading">Carregando conteúdo…</p>`;

        try {
            const response = await fetch(src);
            if (!response.ok) throw new Error('Falha ao carregar o arquivo');
            let markdown  = await response.text();
            let mathBlocks = [];
            markdown = markdown.replace(/\$\$\s*([\s\S]*?)\s*\$\$/g, (match, formula) => {
                const id = `MATH_BLOCK_${mathBlocks.length}`;
                mathBlocks.push({ id, formula });
                return id; // Substitui por um placeholder único
            });
            
            markdown = markdown.replace(
                 /!\[video\]\((.*?)\)/gi,
                (_, src) => `<video-article src="${src.trim()}"></video-article>`
            );
            markdown = markdown.replace(
                /!COMPARE\[\s*([\s\S]*?)\|\s*([\s\S]*?)\]/g,
                (_, before, after) =>
                `<image-compare before="${before.trim()}" after="${after.trim()}"></image-compare>`
            );
            let rawHtml   = marked.parse(markdown);
            // 3. Reinsere os blocos como componentes reais
            mathBlocks.forEach(block => {
                rawHtml = rawHtml.replace(block.id, `<math-article block>${block.formula}</math-article>`);
            });
            // 4. Trata o inline $...$
            rawHtml = rawHtml.replace(/\$([^\$\n]+)\$/g, '<math-article>$1</math-article>');

            this.shadowRoot.innerHTML = `
                <style>
                    @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;1,400&display=swap');
                    :host {
                        display: block;
                        font-family: 'Roboto', sans-serif;
                        font-size: 15px;
                        line-height: 1.75;
                        color: #212121;
                    }
                    h1, h2, h3, h4 {
                        font-family: 'Roboto', sans-serif;
                        font-weight: 700;
                        color: #212121;
                        margin: 1.75rem 0 0.5rem;
                        line-height: 1.3;
                    }
                    h1 { font-size: 1.4rem; }
                    h2 { font-size: 1.15rem; border-bottom: 1px solid #e0e0e0; padding-bottom: 0.3rem; }
                    h3 { font-size: 1rem; }
                    p  { margin: 0 0 1rem; }
                    a  { color: #1565c0; text-decoration: none; }
                    a:hover { text-decoration: underline; }
                    blockquote {
                        border-left: 3px solid #bdbdbd;
                        margin: 1rem 0;
                        padding: 0.5rem 1rem;
                        color: #616161;
                        font-style: italic;
                        background: #fafafa;
                        border-radius: 0 4px 4px 0;
                    }
                    pre {
                        background: #f5f5f5;
                        border: 1px solid #e0e0e0;
                        border-radius: 4px;
                        padding: 1rem;
                        overflow-x: auto;
                        font-size: 13px;
                    }
                    code {
                        font-family: 'Roboto Mono', 'Courier New', monospace;
                        font-size: 13px;
                        background: #f5f5f5;
                        padding: 2px 5px;
                        border-radius: 3px;
                    }
                    pre code { background: none; padding: 0; }
                    table { border-collapse: collapse; width: 100%; margin: 1rem 0; font-size: 14px; }
                    th { background: #f5f5f5; font-weight: 500; padding: 8px 12px; border: 1px solid #e0e0e0; text-align: left; }
                    td { padding: 8px 12px; border: 1px solid #e0e0e0; }
                    tr:nth-child(even) td { background: #fafafa; }
                    img { max-width: 100%; border-radius: 4px; display: block; margin: 1rem auto; }
                    ul, ol { padding-left: 1.5rem; margin: 0 0 1rem; }
                    li { margin-bottom: 0.25rem; }
                    hr { border: none; border-top: 1px solid #e0e0e0; margin: 1.5rem 0; }
                </style>
                <div class="content"></div>`;

                const container = this.shadowRoot.querySelector('.content');

                container.innerHTML = DOMPurify.sanitize(rawHtml, {
                    ADD_TAGS: ['video-article', 'image-compare', 'math-article'],
                    ADD_ATTR: ['src', 'before', 'after', 'block']
                });

                container.querySelectorAll('video-article').forEach(el => {
                    customElements.upgrade(el);
                });
        } catch (err) {
            this.shadowRoot.innerHTML = `
                <style>@import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;1,400&display=swap');</style>
                <p style="color:#c62828;font-family:'Roboto',sans-serif;font-size:14px;">Erro: ${err.message}</p>`;
        }
    }
}
customElements.define('markdown-content', MarkdownContent);