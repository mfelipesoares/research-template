const ORCID_ICON = `<svg width="16" height="16" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" aria-label="ORCID" style="vertical-align:-3px; flex-shrink:0;">
  <path d="M128 0C57.3 0 0 57.3 0 128s57.3 128 128 128 128-57.3 128-128S198.7 0 128 0z" fill="#A6CE39"/>
  <path d="M86.3 186.2H70.9V79.1h15.4v107.1zM108.9 79.1h41.6c39.6 0 57 28.3 57 53.6 0 27.5-21.5 53.6-56.8 53.6h-41.8V79.1zm15.4 93.3h24.5c34.9 0 42.9-26.5 42.9-39.7C191.7 111 178.3 93 148 93h-23.7v79.4zM88.7 56.8c0 5.5-4.5 10.1-10.1 10.1s-10.1-4.6-10.1-10.1c0-5.6 4.5-10.1 10.1-10.1s10.1 4.6 10.1 10.1z" fill="#fff"/>
</svg>`;

class AuthorArticle extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }
    connectedCallback() {
        const orcid = this.getAttribute('orcid') || '#';
        const affiliations =
            (this.getAttribute('affiliations') || '')
            .split(',')
            .map(x => x.trim())
            .filter(Boolean);
        const affiliationHTML = affiliations.length ? `<sup>${affiliations.join(',')}</sup>` : '';
        const photo = this.getAttribute('photo') || '';

        this.shadowRoot.innerHTML = `
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;1,400&display=swap');
                :host { display: block; font-family: 'Roboto', sans-serif; }
                .card {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                    gap: 6px;
                    padding: 0.75rem 0.5rem;
                }
                .avatar {
                    width: 56px;
                    height: 56px;
                    border-radius: 50%;
                    background: #e3f2fd;
                    color: #1565c0;
                    font-size: 16px;
                    font-weight: 700;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    user-select: none;
                    margin-bottom: 4px;
                    overflow: hidden;
                    border: 2px solid #e0e0e0;
                }
                .avatar img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    display: block;
                    border-radius: 50%;
                }
                .name {
                    font-size: 14px;
                    font-weight: 500;
                    color: #212121;
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    justify-content: center;
                    flex-wrap: wrap;
                }
                .orcid-link {
                    display: inline-flex;
                    align-items: center;
                    text-decoration: none;
                    line-height: 1;
                }
                .orcid-link:hover { opacity: 0.75; }
                .assoc {
                    font-size: 11px;
                    color: #757575;
                    line-height: 1.3;
                }
            </style>
            <div class="card">
                <div class="avatar" id="av">
                    ${photo ? `<img src="${photo}" alt="" id="photo-img">` : ''}
                </div>
                <div class="name">
                    <span><slot></slot>${affiliationHTML}</span>
                    <a class="orcid-link" href="${orcid}" target="_blank" rel="noopener" title="ORCID: ${orcid}">
                        ${ORCID_ICON}
                    </a>
                </div>
            </div>`;

        const av = this.shadowRoot.getElementById('av');

        if (photo) {
            const img = this.shadowRoot.getElementById('photo-img');
            img.addEventListener('error', () => {
                img.remove();
                this._setInitials(av);
            });
        } else {
            const slot = this.shadowRoot.querySelector('slot');
            const setInitials = () => this._setInitials(av, slot);
            slot.addEventListener('slotchange', setInitials);
            setInitials();
        }
    }

    _setInitials(av, slot) {
        const nodes = slot ? slot.assignedNodes() : [];
        const txt   = nodes.map(n => n.textContent.trim()).join('') || this.textContent.trim();
        av.textContent = txt.split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || '?';
    }
}
customElements.define('author-article', AuthorArticle);