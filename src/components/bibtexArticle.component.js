class BibtexArticle extends HTMLElement {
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
            <p class="loading">Carregando referências…</p>`;

        try {
            const response = await fetch(src);
            const bibtex   = await response.text();
            const worker   = new Worker('./worker.js');
            worker.postMessage(bibtex);
            worker.onmessage = (e) => { this.render(e.data); worker.terminate(); };
        } catch (err) {
            this.shadowRoot.innerHTML = `
                <style>${ROBOTO}</style>
                <p style="color:#c62828;font-family:'Roboto',sans-serif;font-size:14px;">Erro ao processar BibTeX: ${err.message}</p>`;
        }
    }
    
    render(references) {
        this.shadowRoot.innerHTML = `
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;1,400&display=swap');
                :host {
                    display: block;
                    padding: 1.5rem 2rem;
                    border-top: 1px solid #e0e0e0;
                    background: #ffffff;
                    font-family: 'Roboto', sans-serif;
                }
                .inner { max-width: 760px; margin: 0 auto; }
                h3 {
                    font-size: 11px;
                    font-weight: 500;
                    color: #9e9e9e;
                    letter-spacing: 0.09em;
                    text-transform: uppercase;
                    margin-bottom: 1rem;
                }
                .ref-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
                .ref-item { display: flex; gap: 10px; font-size: 13px; color: #424242; line-height: 1.55; }
                .ref-num  { flex-shrink: 0; min-width: 24px; color: #9e9e9e; font-weight: 500; padding-top: 1px; }
                em { font-style: italic; }
            </style>
            <div class="inner">
                <h3>Referências</h3>
                <ol class="ref-list">
                    ${references.map((ref, i) => `
                        <li class="ref-item">
                            <span class="ref-num">[${i + 1}]</span>
                            <span>${this.formatIEEE(ref)}</span>
                        </li>`).join('')}
                </ol>
            </div>`;
    }

    formatIEEE(ref) {
        const author  = ref.author  ? ref.author.split(' and ')[0] : 'Autor Desconhecido';
        const title   = ref.title   ? `"${ref.title},"` : '';
        const journal = ref.journal ? `<em>${ref.journal}</em>,` : '';
        const year    = ref.year    ? `${ref.year}.` : '';
        return `${author}, ${title} ${journal} ${year}`;
    }
}
customElements.define('bibtex-article', BibtexArticle);