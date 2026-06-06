class HeaderArticle extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }

    _badgeColors(color) {
        const map = {
            blue:   { bg: '#e3f2fd', color: '#1565c0', border: '#bbdefb' },
            green:  { bg: '#e8f5e9', color: '#2e7d32', border: '#c8e6c9' },
            red:    { bg: '#ffebee', color: '#c62828', border: '#ffcdd2' },
            yellow: { bg: '#fffde7', color: '#f57f17', border: '#fff9c4' },
            purple: { bg: '#f3e5f5', color: '#6a1b9a', border: '#e1bee7' },
            gray:   { bg: '#f5f5f5', color: '#424242', border: '#e0e0e0' },
        };
        return map[color] || map.blue;
    }

    _parseLine(line) {
        const trimmed = line.replace(/^[-*]\s*/, '').trim();
        if (!trimmed) return null;
        const match = trimmed.match(/^(.+?)\s*\[(\w+)\]\s*$/);
        if (match) return { label: match[1].trim(), color: match[2].toLowerCase() };
        return { label: trimmed, color: 'blue' };
    }

    _parseBadges(md) {
        return md.split('\n').map(l => this._parseLine(l)).filter(Boolean);
    }

    _renderBadgesHTML(badges) {
        if (!badges.length) return '';
        const items = badges.map(({ label, color }) => {
            const c = this._badgeColors(color);
            return `<span class="badge" style="background:${c.bg};color:${c.color};border-color:${c.border};">${label}</span>`;
        }).join('');
        return `<div class="badges">${items}</div>`;
    }

    _buildShell(badgesHTML) {
        this.shadowRoot.innerHTML = `
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;1,400&display=swap');
                :host {
                    display: block;
                    border-bottom: 1px solid #e0e0e0;
                    background: #fff;
                    font-family: 'Roboto', sans-serif;
                }
                header {
                    max-width: 860px;
                    margin: 0 auto;
                    padding: 2rem 2rem 1.5rem;
                    text-align: center;
                }
                .journal {
                    font-size: 11px;
                    font-weight: 500;
                    color: #9e9e9e;
                    letter-spacing: 0.09em;
                    text-transform: uppercase;
                    margin-bottom: 1rem;
                }
                .badges {
                    display: flex;
                    gap: 8px;
                    margin-top: 1.1rem;
                    justify-content: center;
                    flex-wrap: wrap;
                }
                .badge {
                    font-size: 11px;
                    font-weight: 500;
                    font-family: 'Roboto', sans-serif;
                    padding: 3px 10px;
                    border-radius: 4px;
                    border: 1px solid transparent;
                }
            </style>
            <header>
                <div class="journal"><slot name="journal">ARTICLE</slot></div>
                <slot></slot>
                ${badgesHTML}
            </header>`;
    }

    async connectedCallback() {
        const src = this.getAttribute('badges');

        if (!src) {
            this._buildShell('');
            return;
        }

        // Renderiza sem badges enquanto carrega
        this._buildShell('');

        try {
            const res = await fetch(src);
            if (!res.ok) throw new Error(`Falha ao carregar ${src}`);
            const md     = await res.text();
            const badges = this._parseBadges(md);
            const badgesHTML = this._renderBadgesHTML(badges);
            if (badgesHTML) {
                this.shadowRoot.querySelector('header').insertAdjacentHTML('beforeend', badgesHTML);
            }
        } catch (err) {
            console.warn('[header-article] badges:', err.message);
        }
    }
}
customElements.define('header-article', HeaderArticle);