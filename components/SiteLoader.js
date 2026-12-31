class SiteLoader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
      <style>
      #loader {
  position: fixed;
  inset: 0;
  background: #1A1A1A;
  display: grid;
  place-items: center;
  z-index: 99999;
}

#loader span img {
  width: 250px;
  height: auto;
  animation: logoPulse 1.6s ease-in-out infinite;
}

@keyframes logoPulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.85;
  }
  50% {
    transform: scale(1.08);
    opacity: 1;
  }
}

#loader.hide {
  opacity: 0;
  pointer-events: none;
  transition: opacity .5s ease;
}
      </style>
      <div id="loader">
  <span><img
    src="/images/logo/logo-monochrome.webp"
    srcset="/images/responsive/logo/logo-monochrome-480.webp 480w, /images/responsive/logo/logo-monochrome-768.webp 768w, /images/responsive/logo/logo-monochrome-1200.webp 1200w, /images/responsive/logo/logo-monochrome-1600.webp 1600w"
    sizes="250px"
    width="3563"
    height="1304"
    loading="eager"
    decoding="async"
    alt="Sahl logo"
  ></span>
</div>
      `;
        window.addEventListener('load', () => {
            document.getElementById('loader').classList.add('hide');
        });
    }
}

customElements.define('site-loader', SiteLoader);
