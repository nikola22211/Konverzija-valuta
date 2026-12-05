class Logger {
  _container = document.querySelector(`.log`);

  renderLog(str) {
    const html = `<p class="logger-line">${str}</p>`;

    this._container.insertAdjacentHTML(`beforeend`, html);
  }
}

export default new Logger();
