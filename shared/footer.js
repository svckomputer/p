(function () {
  const mount = document.querySelector("[data-shared-footer]");

  if (!mount) {
    return;
  }

  const assetPath = mount.dataset.assetPath || ".";

  mount.innerHTML = `
    <footer class="footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <img src="${assetPath}/file/logo.jpg" alt="Logo Sentra Variant Computer" />
          <p>&copy; <span id="year"></span> Sentra Variant Computer. Semua hak cipta dilindungi.</p>
        </div>
        <a href="https://wa.me/6285246713111" target="_blank" rel="noreferrer">WhatsApp: 0852-4671-3111</a>
      </div>
    </footer>
  `;
})();

