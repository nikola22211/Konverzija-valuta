class MainConversion {
  _valuta1 = document.querySelector(`.valc1`);
  _valuta2 = document.querySelector(`.valc2`);
  _input1 = document.querySelector(`.input1`);
  _outputVal = document.querySelector(`.output-val`);
  _handlerFun;

  convert(handler, valArr) {
    this._input1.addEventListener(`input`, (e) => {
      //this.helperFun(e);
      if (this._input1.value.toString().length > 7) {
        this._input1.value /= 10;
        this._input1.value = Math.floor(+Number.parseFloat(this._input1.value));
      }
      this._handlerFun = handler;
      const res = handler(this._valuta1, this._valuta2, this._input1);

      const format = valArr.find((el) => el.format === this._valuta2.value);

      console.log(res);
      this._outputVal.textContent = new Intl.NumberFormat(format).format(res);
    });
  }

  convertDropDownRegister(handler, valArr) {
    this._valuta1.addEventListener(`change`, () => {
      this.helperFun(handler, valArr);
    });

    this._valuta2.addEventListener(`change`, () => {
      this.helperFun(handler, valArr);
    });
  }

  addingToCompare(handler) {
    this._input1.addEventListener(`blur`, () => {
      handler(this._input1, this._valuta1);
    });
  }

  switchCurrencies() {
    const btn = document.querySelector(`.btn-exc`);
    btn.addEventListener(`click`, (e) => {
      const pom = this._valuta1.value;
      this._valuta1.value = this._valuta2.value;
      this._valuta2.value = pom;

      this._input1.value = 0;
      this._outputVal.textContent = `0`;
    });
  }

  helperFun(handler, valArr) {
    const res = handler(this._valuta1, this._valuta2, this._input1);
    const format = valArr.find((el) => el.format === this._valuta2.value);
    this._outputVal.textContent = new Intl.NumberFormat(format).format(res);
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
