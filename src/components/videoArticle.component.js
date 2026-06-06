class VideoArticle extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    extractYoutubeId(src) {
        if (!src) return null;

        // Apenas o ID
        if (/^[a-zA-Z0-9_-]{11}$/.test(src)) {
            return src;
        }

        // youtube.com/watch?v=
        const watchMatch = src.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
        if (watchMatch) {
            return watchMatch[1];
        }

        // youtu.be/
        const shortMatch = src.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
        if (shortMatch) {
            return shortMatch[1];
        }

        // youtube.com/embed/
        const embedMatch = src.match(/embed\/([a-zA-Z0-9_-]{11})/);
        if (embedMatch) {
            return embedMatch[1];
        }

        return null;
    }

    connectedCallback() {
        const src = this.getAttribute("src");

        if (!src) {
            this.shadowRoot.innerHTML = `
                <p style="color:red">Atributo "src" não informado.</p>
            `;
            return;
        }

        const youtubeId = this.extractYoutubeId(src);

        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    margin: 1.5rem 0;
                }

                .container {
                    position: relative;
                    width: 100%;
                    border-radius: 8px;
                    overflow: hidden;
                }

                .youtube-wrapper {
                    position: relative;
                    width: 100%;
                    padding-bottom: 56.25%;
                    height: 0;
                }

                iframe {
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    border: none;
                }

                video {
                    width: 100%;
                    display: block;
                    border-radius: 8px;
                    background: #000;
                }
            </style>

            <div class="container">
                ${
                    youtubeId
                    ? `
                    <div class="youtube-wrapper">
                        <iframe
                            src="https://www.youtube.com/embed/${youtubeId}"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowfullscreen>
                        </iframe>
                    </div>
                    `
                    : `
                    <video controls preload="metadata">
                        <source src="${src}">
                        Seu navegador não suporta vídeos.
                    </video>
                    `
                }
            </div>
        `;
    }
}
customElements.define("video-article", VideoArticle);