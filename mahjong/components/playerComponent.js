class Player extends HTMLElement {
  connectedCallback() {
    this.dataset.position = this.className.split('-')[1];
    this.audio = new Audio();
    this.resetTime();
    this.onclick = () => {
      const spent = consumeTime();
      this.audio.currentTime = 0;
      this.audio.play().catch(() => {}); // A muted device must still keep time.
      this.secondsPassed += spent;
      const left = Number(limit.value) - this.secondsPassed;
      const text = (left < 0 ? '−' : '') + formatTime(Math.abs(left));
      const low = left < 60 || left / Number(limit.value) < .2;
      this.classList.toggle('player-component-time-exceeded', left < 0);
      this.setAttribute('aria-label', this.dataset.position + ' seat, ' + text);
      this.innerHTML = `<div class="player-component-wraper${text.length > 5 ? ' long' : ''}">
        ${spent ? '<span class="player-consumed-time-animated">−' + spent + 's</span>' : ''}
        <p class="${low ? 'player-time-flash-red' : 'player-time'}">${text}</p>
      </div>`;
    };
    this.onkeydown = event => {
      if (!event.repeat && !shortcuts.has(event.code) && ['Enter', ' '].includes(event.key)) {
        event.preventDefault();
        this.click();
      }
    };
  }

  resetTime() {
    this.classList.remove('player-component-time-exceeded');
    this.secondsPassed = 0;
    this.setAttribute('aria-label', this.dataset.position + ' seat');
    this.innerHTML = '<div class="player-component-wraper player-start-text">Tap to start</div>';
  }
}
customElements.define('player-component', Player);
