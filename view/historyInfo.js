class HistoryInfo {
  _open = document.querySelector(`.open-div`);
  _last = document.querySelector(`.last-div`);
  _change = document.querySelector(`.change-div`);
  _changePercent = document.querySelector(`.change-percent-div`);
  _valuta1 = document.querySelector(`.valc1`);
  _valuta2 = document.querySelector(`.valc2`);

  renderInfo(data) {
    console.log(`(((((((((())))))))))`);
    console.log(data.length);

    const currentVal = data.find((el) => {
      return (
        el.base === this._valuta1.value && el.quote === this._valuta2.value
      );
    });

    this._open.innerHTML = ``;
    this._last.innerHTML = ``;
    this._change.innerHTML = ``;
    this._changePercent.innerHTML = ``;

    const openHtml = `
     <div class="his-div">OPEN</div><span class="hist-info">${currentVal.rate}</span>`;
    const lastHtml = `
     <div class="his-div">LAST</div><span class="hist-info">${currentVal.newRate}</span>`;
    const changeHtml = `
     <div class="his-div">PERCENT</div><span class="hist-info ${currentVal.change <= 0 ? "conv-red" : "conv-green"}">
    ${currentVal.change.toFixed(4)}</span>`;
    const changePercentHtml = `
     <div class="his-div">% PERCENT</div><span class="hist-info ${currentVal.change <= 0 ? "conv-red" : "conv-green"}">
    ${currentVal.change >= 0 ? "▲+" : "▼"}${currentVal.changePercent.toFixed(2)}</span>`;
    this._open.insertAdjacentHTML(`beforeend`, openHtml);
    this._last.insertAdjacentHTML(`beforeend`, lastHtml);
    this._change.insertAdjacentHTML(`beforeend`, changeHtml);
    this._changePercent.insertAdjacentHTML(`beforeend`, changePercentHtml);
  }
}

export default new HistoryInfo();
