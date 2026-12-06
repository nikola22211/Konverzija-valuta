class LiveMarkets {
  _container = document.querySelector(`.live-markets`);
  _valuta1 = document.querySelector(`.valc1`);
  _valuta2 = document.querySelector(`.valc2`);

  async currentChange(handler) {
    await handler(this._valuta1);
  }

  renderHeaderChanges(data) {
    const arr1 = data.toSorted((el1, el2) => {
      return el1.change - el2.change;
    });

    const arr2 = data.toSorted(function (el1, el2) {
      return el2.change - el1.change;
    });

    const arr3 = arr1.concat(arr2);
    console.log(arr3);

    const startingObj = arr3.find((el) => {
      return (
        el.base1 === this._valuta1.value && el.base2 === this._valuta2.value
      );
    });

    console.log(startingObj);

    const htmlStart = `<span class="live-market">live markets</span>
    <span class="percent">${startingObj.changePercent}</span>`;

    // arr3
    //   .map((el) => {
    //     return `<span class="live-market">live markets</span>
    // <span class="percent">-0.14%</span>
    // <span class="conv-varies">${el.base1}/${el.base2} ${el.newRate} +0.04%</span>`;
    //   })
    //   .join(``);

    this._container.insertAdjacentHTML(`beforeend`, htmlStart);
  }
}

export default new LiveMarkets();
