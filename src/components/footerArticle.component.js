class FooterArticle extends HTMLElement{
    constructor() { super(); this.attachShadow({ mode: 'open' }); }
    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;1,400&display=swap');
                :host { display: block;  }
                footer {
                    margin-bottom: 2rem;
                    font-family: 'Roboto', sans-serif;
                    font-size: 13px;
                    color: #757575;
                    background: #fff;
                    border-top: 1px solid #e0e0e0;
                }
                #me{
                    position: absolute;
                    left:40%;
                    color: #757575;
                    font-size:13px;
                }
            </style>
            <footer><slot></slot></footer>
            <div id="me"><p>Template used: <a href="https://github.com/mfelipesoares/research-template">Research Template</a> by @mfelipesoares(Github)</p></div
            `;
    }
}

customElements.define('footer-article', FooterArticle);