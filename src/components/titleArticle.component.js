class TitleArticle extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }
    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;1,400&display=swap');
                :host { display: block; }
                h1 {
                    font-family: 'Roboto', sans-serif;
                    font-size: 2rem;
                    font-weight: 700;
                    color: #212121;
                    line-height: 1.25;
                    margin: 0 0 0.5rem;
                    letter-spacing: -0.02em;
                    text-align: center;
                }
            </style>
            <h1><slot>Título Padrão</slot></h1>`;
    }
}
customElements.define('title-article', TitleArticle);