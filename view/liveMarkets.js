class LiveMarkets {
  _container = document.querySelector(`.live-markets`);
  _valuta1 = document.querySelector(`.valc1`);
  _valuta2 = document.querySelector(`.valc2`);

  async currentChange(handler) {
    await handler(this._valuta1);
  }

  changeVal(handler, data) {
    this._valuta1.addEventListener(`change`, async () => {
      data.length = 0;
      await handler(this._valuta1);
      this.renderHeaderChanges(data);
    });

    this._valuta2.addEventListener(`change`, () => {
      this.renderHeaderChanges(data);
    });
  }

  async renderHeaderChanges(data) {
    //(handler,data)
    let htmlStart = `<span class="live-market">live markets</span>`;

    const startingObj = data.find((el) => {
      return (
        el.base1 === this._valuta1.value && el.base2 === this._valuta2.value
      );
    });

    console.log(startingObj);
    if (!(startingObj.base1 === startingObj.base2)) {
      htmlStart += `
      <span class="percent">${startingObj.changePercent.toFixed(2)}%</span>`;
    }

    const mixedData = data.map((el, i) => {
      let pom;
      if (i % 2 === 0) {
        pom = el.base1;
        el.base1 = el.base2;
        el.base2 = pom;
      }
    });

    const html = data
      .filter((el) => el.base1 !== el.base2)
      .map((el) => {
        return `<span class="conv-varies">${el.base1}/${el.base2} ${el.changePercent.toFixed(2)}</span>`;
      })
      .join(``);

    this._container.innerHTML = ``;
    this._container.insertAdjacentHTML(`beforeend`, htmlStart);
    this._container.insertAdjacentHTML(`beforeend`, html);
  }
}

export default new LiveMarkets();
