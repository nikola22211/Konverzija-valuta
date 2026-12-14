import historyInfo from "./historyInfo.js";
import historyCours from "./historyCours.js";

class LiveMarkets {
  _container = document.querySelector(`.live-markets`);
  _valuta1 = document.querySelector(`.valc1`);
  _valuta2 = document.querySelector(`.valc2`);

  async currentChange(handler) {
    await handler(this._valuta1, this._valuta2);
  }

  changeVal(handler, handler2, handler3, data) {
    this._valuta1.addEventListener(`change`, async () => {
      data.length = 0;
      await handler(this._valuta1, this._valuta2);
      this.renderHeaderChanges(data);
      historyInfo.renderInfo(data);
      historyCours.getOldCoursesOnChange(handler2);
      historyInfo.renderBeforeGraph();
    });

    this._valuta2.addEventListener(`change`, () => {
      this.renderHeaderChanges(data);
      historyInfo.renderInfo(data);
      historyCours.getOldCoursesOnChange(handler2);
      historyInfo.renderBeforeGraph();
    });
  }

  async renderHeaderChanges(data) {
    let htmlStart = `<span class="live-market">live markets</span>`;

    const startingObj = data.find((el) => {
      return (
        el.base === this._valuta1.value && el.quote === this._valuta2.value
      );
    });

    if (!(startingObj.base === startingObj.quote)) {
      htmlStart += `
      <span class="${startingObj.changePercent <= 0 ? "conv-red" : "conv-green"}">${startingObj.changePercent.toFixed(2)}%</span>`;
    }

    const html = data
      .filter((el) => el.base === this._valuta1.value)
      .filter((el) => el.base !== el.quote)
      .map((el) => {
        return `<span class="conv-varies">${el.base}/${el.quote} ${el.rate.toFixed(4)} 
        <span class="${el.changePercent <= 0 ? "conv-red" : "conv-green"}">
        <span>${el.changePercent >= 0 ? "▲+" : "▼"}
        </span>
        ${el.changePercent.toFixed(3)}</span></span>`;
      })
      .join(``);

    this._container.innerHTML = ``;
    this._container.insertAdjacentHTML(`beforeend`, htmlStart);
    this._container.insertAdjacentHTML(`beforeend`, html);
    console.log(
      "BROJ PAROVA:",
      this._container.querySelectorAll(".conv-varies").length,
    );
  }
}

export default new LiveMarkets();
