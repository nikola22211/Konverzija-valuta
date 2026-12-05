class MainConvButtons {
  _valuta1 = document.querySelector(`.valc1`);
  _valuta2 = document.querySelector(`.valc2`);
  _input1 = document.querySelector(`.input1`);
  _outputVal = document.querySelector(`.output-val`);
  _btnFav = document.querySelector(`.btn-fav`);
  _btnLog = document.querySelector(`.btn-log`);

  putInFavorites(handler, data) {
    this._btnFav.addEventListener(`click`, () => {
      const finalFormat1 = data.find((el) => {
        if (el.base === this._outputVal.value) {
          return el.format;
        }
      });

      const cours1 = data.find((el) => el.base === this._valuta1.value).rate;
      const cours2 = data.find((el) => el.base === this._valuta2.value).rate;

      const transAmount = (this._input1.value / cours1) * cours2;

      const newFavObject = {
        cours1: this._valuta1.value,
        cours2: this._valuta2.value,
        // rate: 0,
        amount: this._input1.value,
        tranferedAmount: transAmount,
        finalFormat: finalFormat1,
      };

      handler(newFavObject);
    });
  }

  logConversion(handler) {
    this._btnLog.addEventListener(`click`, () => {
      if (this._input1.value === `NaN` || this._outputVal.textContent === ``) {
        return;
      }
      const loggerStr = `Converted ${this._input1.value} ${this._valuta1.value} to ${this._outputVal.textContent} ${this._valuta2.value}`;
      handler(loggerStr);
    });
  }
}

export default new MainConvButtons();
