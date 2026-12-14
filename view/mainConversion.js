import liveMarkets from "./liveMarkets.js";
import { helpDate } from "../helperFuns.js";
import historyInfo from "./historyInfo.js";
import { valChange } from "../model.js";

class MainConversion {
  _valuta1 = document.querySelector(`.valc1`);
  _valuta2 = document.querySelector(`.valc2`);
  _input1 = document.querySelector(`.input1`);
  _outputVal = document.querySelector(`.output-val`);
  _btns = document.querySelectorAll(`.btn-date`);
  _handlerFun;
  _date;

  convert(handler, valArr) {
    this._input1.addEventListener(`input`, (e) => {
      //this.helperFun(e);
      if (this._input1.value.toString().length > 7) {
        this._input1.value /= 10;
        this._input1.value = Math.floor(+Number.parseFloat(this._input1.value));
      }
      this._handlerFun = handler;
      const res = handler(this._valuta1, this._valuta2, this._input1);

      const format = valArr.find((el) => el.base === this._valuta2.value);
      this._outputVal.textContent = new Intl.NumberFormat(format).format(res);
    });
  }

  convertDropDownRegister(handler, handler2, valArr) {
    this._valuta1.addEventListener(`change`, () => {
      this.helperFun(handler, valArr);
      liveMarkets.currentChange(handler2);
    });

    this._valuta2.addEventListener(`change`, () => {
      this.helperFun(handler, valArr);
      liveMarkets.currentChange(handler2);
    });
  }

  addingToCompare1(handler) {
    this._input1.addEventListener(`blur`, () => {
      handler(this._input1, this._valuta1);
    });
  }

  addingToCompare2(handler) {
    this._valuta1.addEventListener(`change`, () => {
      handler(this._input1, this._valuta1);
    });
  }

  switchCurrencies(handler, handler2, valChange) {
    const btn = document.querySelector(`.btn-exc`);
    btn.addEventListener(`click`, async (e) => {
      const pom = this._valuta1.value;
      this._valuta1.value = this._valuta2.value;
      this._valuta2.value = pom;

      this._input1.value = 0;
      this._outputVal.textContent = `0`;

      this._date = helpDate(true, false, false);
      ////////////////////
      this._btns.forEach((el) => {
        el.classList.remove(`active`);
      });
      console.log(valChange);
      const btnOneMonth = document.querySelector(`.one-month`);
      btnOneMonth.classList.add(`active`);
      /////////////////////

      historyInfo.renderBeforeGraph();
      handler2(this._valuta1, this._valuta2);
      await handler(this._valuta1, this._valuta2, this._date);
      liveMarkets.renderHeaderChanges(valChange);
    });
  }

  helperFun(handler, valArr) {
    const res = handler(this._valuta1, this._valuta2, this._input1);
    const format = valArr.find((el) => el.base === this._valuta2.value);
    this._outputVal.textContent = new Intl.NumberFormat(format).format(res);
  }

  allSameChars(str) {
    return str.split(``).every((el) => el === `0`);
  }
}

export default new MainConversion();
