class BindKey extends HTMLElement {
  connectedCallback() {
    this.position = this.id.split('-')[0];
    this.button = document.createElement('button');
    this.button.type = 'button';
    this.append(this.button);
    this.button.onclick = () => {
      if (binding) binding.cancel();
      if (this.code) {
        shortcuts.delete(this.code);
        this.code = null;
        this.cancel();
      } else {
        binding = this;
        this.button.textContent = 'Press a key';
        this.button.className = 'bind-button-active';
      }
    };
    this.cancel();
  }

  cancel() {
    binding = null;
    this.button.className = '';
    this.button.textContent = this.code ? 'Unbind ' + this.code : 'Bind key';
    this.button.setAttribute('aria-label', this.position + ' seat, ' + this.button.textContent);
  }

  assign(code) {
    if (shortcuts.has(code)) {
      this.button.textContent = 'Key in use';
      return;
    }
    this.code = code;
    shortcuts.set(code, document.querySelector('.player-' + this.position));
    this.cancel();
  }
}
customElements.define('bind-key-component', BindKey);
