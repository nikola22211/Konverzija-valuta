class MainConversion {
  _valuta1 = document.querySelector(`.valc1`);
  _valuta2 = document.querySelector(`.valc2`);
  _input1 = document.querySelector(`.input1`);
  _outputVal = document.querySelector(`.output-val`);
  _handlerFun;

  convert(handler) {
    this._input1.addEventListener(`input`, (e) => {
      //this.helperFun(e);
      this._handlerFun = handler;
      const res = handler(this._valuta1, this._valuta2, this._input1);

      console.log(res);
      this._outputVal.textContent = res.toFixed(2);
    });
  }

  convertDropDownRegister(handler) {
    this._valuta1.addEventListener(`change`, (e) => {
      const res1 = handler(this._valuta1, this._valuta2, this._input1);
      this._outputVal.textContent = res1.toFixed(2);
    });

    this._valuta2.addEventListener(`change`, (e) => {
      const res2 = handler(this._valuta1, this._valuta2, this._input1);
      this._outputVal.textContent = res2.toFixed(2);
    });
  }

  allSameChars(str) {
    return str.split(``).every((el) => el === `0`);
  }
}

export default new MainConversion();

// helperFun(e) {
//   if (
//     (e.keyCode < 48 || e.keyCode > 57) &&
//     e.keyCode !== 8 &&
//     e.keyCode !== 37 &&
//     e.keyCode !== 39
//   ) {
//     e.preventDefault();
//   }
//   if (this._spanValue.textContent === ``) {
//     this._spanValue.textContent = `0`;
//   }
//   if (this._spanValue.textContent.length === 1 && e.keyCode === 8) {
//     this._spanValue.textContent = `0`;
//   }
//   if (
//     this._spanValue.textContent === `0` &&
//     e.keyCode >= 48 &&
//     e.keyCode <= 57
//   ) {
//   }
//   if (this.allSameChars(this._spanValue.textContent)) {
//     this._spanValue.textContent = `0`;
//     if (e.keyCode === 48) {
//       e.preventDefault();
//     }
//   }
//   if (this._spanValue.textContent.startsWith(`0`)) {
//     this._spanValue.textContent = 1;
//   }

//   if (
//     this._spanValue.textContent.length > 6 &&
//     e.keyCode >= 48 &&
//     e.keyCode <= 57
//   ) {
//     e.preventDefault();
//   }
// }
