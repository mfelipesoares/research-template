class MathArticle extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }

    connectedCallback() {
        const formula = this.textContent.trim();
        const displayMode = this.hasAttribute('block');
    
        this.shadowRoot.innerHTML = `
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css">
            <style>
                :host { display: ${displayMode ? 'block' : 'inline-block'}; margin: ${displayMode ? '1em 0' : '0'}; }
                .katex-display { margin: 0 !important; }
            </style>
            <span id="math"></span>
        `;
        
        const container = this.shadowRoot.getElementById('math');
        try {
            katex.render(formula, container, {
                displayMode: displayMode,
                throwOnError: false,
                trust: true,
                output: 'html' 
            });
        } catch (e) {
            container.innerHTML = `<span style="color:red">Erro: ${e.message}</span>`;
        }
    }
}
customElements.define('math-article', MathArticle);