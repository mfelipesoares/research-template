class AuthorsGrid extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                .authors-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 0.25rem;
                    max-width: 680px;
                    margin: 0.5rem auto 0;
                }

                @media (max-width: 540px) {
                    .authors-grid {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }
                }

                @media (max-width: 360px) {
                    .authors-grid {
                        grid-template-columns: 1fr;
                    }
                }
            </style>

            <div class="authors-grid">
                <slot></slot>
            </div>
        `;
    }
}
customElements.define('authors-grid', AuthorsGrid);