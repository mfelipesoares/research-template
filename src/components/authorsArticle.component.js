class AuthorsArticle extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: flex;
                    justify-content: center;
                    flex-wrap: wrap;
                    gap: 24px;
                    margin-top: 1rem;
                }
            </style>
            </br></br>
            <slot></slot>
        `;
    }
}

customElements.define('authors-article', AuthorsArticle);