class CitationArticle extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const keys = (this.getAttribute('keys') || '')
            .split(',')
            .map(k => k.trim())
            .filter(Boolean);

        const refs = window.__ARTICLE_REFERENCES__ || {};

        const numbers = keys
            .map(k => refs[k])
            .filter(n => n !== undefined);

        this.shadowRoot.innerHTML = `
            <style>
                a {
                    color: #1565c0;
                    text-decoration: none;
                    font-size: 0.95em;
                }

                a:hover {
                    text-decoration: underline;
                }
            </style>

            <a href="#">
                [${numbers.join(',')}]
            </a>
        `;

        const link = this.shadowRoot.querySelector('a');

        link.addEventListener('click', e => {
            e.preventDefault();

            if (!numbers.length) return;

            const target = document.getElementById(
                `ref-${numbers[0]}`
            );

            if (!target) return;

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });

            target.classList.add('citation-highlight');

            setTimeout(() => {
                target.classList.remove('citation-highlight');
            }, 2000);
        });
    }
}
customElements.define('citation-article', CitationArticle);