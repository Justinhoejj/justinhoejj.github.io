class SelectSound extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<select aria-label="${this.id.split('-')[0]} seat sound" class="sound-select">
      <option value="sfx/player-click.mp3">Key</option>
      <option value="sfx/mouse-click.mp3">Mouse</option>
      <option value="sfx/light-switch.mp3">Light</option>
      <option value="sfx/shooting-sfx.mp3">Bop</option>
    </select>`
  }
}

customElements.define("select-sound-component", SelectSound);
