class AffiliationsArticle extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const affiliations = [...this.children];

        this.shadowRoot.innerHTML = `
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;1,400&display=swap');

                :host {
                    display: block;
                    margin-top: 1rem;
                    font-family: 'Roboto', sans-serif;
                }

                .affiliation {
                    font-size: 12px;
                    color: #616161;
                    line-height: 1.4;
                    margin-bottom: 4px;
                }

                .number {
                    font-weight: 600;
                    margin-right: 6px;
                }
            </style>
            ${affiliations.map(el => `
                <div class="affiliation">
                    <span class="number">${el.id}</span>
                    ${el.innerHTML}
                </div>
            `).join('')}
        `;
    }
}

customElements.define('affiliations-article', AffiliationsArticle);