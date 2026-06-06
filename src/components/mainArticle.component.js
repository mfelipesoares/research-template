class MainArticle extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }
    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;1,400&display=swap');
                :host { display: block; font-family: 'Roboto', sans-serif; }
                main {
                    max-width: 760px;
                    margin: 0 auto;
                    padding: 2.5rem 2rem;
                }
            </style>
            <main><slot></slot></main>`;
    }
}
customElements.define('main-article', MainArticle);