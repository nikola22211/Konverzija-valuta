class LiveMarkets {
  _container = document.querySelector(`.live-markets`);
  _valuta1 = document.querySelector(`.valc1`);
  _valuta2 = document.querySelector(`.valc2`);

  currentChange(handler) {
    handler(this._valuta1, this._valuta2);
  }
}

export default new LiveMarkets();
