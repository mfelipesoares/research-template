class ImageCompare extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const before = this.getAttribute('before');
        const after = this.getAttribute('after');

        if (!before || !after) {
            this.shadowRoot.innerHTML = `
                <p style="color:red">
                    image-compare requer os atributos before e after.
                </p>
            `;
            return;
        }

        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    margin: 1.5rem 0;
                }

                .container {
                    position: relative;
                    width: 100%;
                    overflow: hidden;
                    border-radius: 8px;
                    user-select: none;
                }

                .base-image,
                .overlay-image {
                    display: block;
                    width: 100%;
                    height: auto;
                }

                .overlay-wrapper {
                    position: absolute;
                    inset: 0;
                    width: 50%;
                    overflow: hidden;
                }

                .overlay-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .slider {
                    position: absolute;
                    top: 0;
                    left: 50%;
                    width: 2px;
                    height: 100%;
                    background: white;
                    box-shadow: 0 0 4px rgba(0,0,0,0.4);
                    transform: translateX(-50%);
                    cursor: ew-resize;
                }

                .handle {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: white;
                    border: 2px solid #ccc;
                    transform: translate(-50%, -50%);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 20px;
                    font-weight: bold;
                    box-shadow: 0 2px 6px rgba(0,0,0,.25);
                }

                .label {
                    position: absolute;
                    top: 10px;
                    padding: 4px 8px;
                    background: rgba(0,0,0,.6);
                    color: white;
                    font-size: 12px;
                    border-radius: 4px;
                    z-index: 2;
                }

                .before-label {
                    left: 10px;
                }

                .after-label {
                    right: 10px;
                }
            </style>

            <div class="container">
                <span class="label before-label">Before</span>
                <span class="label after-label">After</span>

                <img class="base-image" src="${before}" alt="before">

                <div class="overlay-wrapper">
                    <img class="overlay-image" src="${after}" alt="after">
                </div>

                <div class="slider">
                    <div class="handle">↔</div>
                </div>
            </div>
        `;

        const container = this.shadowRoot.querySelector('.container');
        const overlay = this.shadowRoot.querySelector('.overlay-wrapper');
        const slider = this.shadowRoot.querySelector('.slider');

        let dragging = false;

        const update = (clientX) => {
            const rect = container.getBoundingClientRect();

            let x = clientX - rect.left;
            x = Math.max(0, Math.min(x, rect.width));

            const percent = (x / rect.width) * 100;

            overlay.style.width = `${percent}%`;
            slider.style.left = `${percent}%`;
        };

        const startDrag = () => dragging = true;
        const stopDrag = () => dragging = false;

        slider.addEventListener('mousedown', startDrag);

        window.addEventListener('mouseup', stopDrag);

        window.addEventListener('mousemove', (e) => {
            if (!dragging) return;
            update(e.clientX);
        });

        container.addEventListener('click', (e) => {
            update(e.clientX);
        });

        // suporte touch
        slider.addEventListener('touchstart', startDrag);

        window.addEventListener('touchend', stopDrag);

        window.addEventListener('touchmove', (e) => {
            if (!dragging) return;
            update(e.touches[0].clientX);
        });
    }
}
customElements.define('image-compare', ImageCompare);