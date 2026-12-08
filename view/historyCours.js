import { helpDate } from "../helperFuns.js";
import graph from "./graph.js";
import mainConversion from "./mainConversion.js";

class HistoryCours {
  _container = document.querySelector(`.history`);
  _valuta1 = document.querySelector(`.valc1`);
  _valuta2 = document.querySelector(`.valc2`);
  _btns = document.querySelectorAll(`.btn-date`);
  _date;

  getOldCoursesOnChange(handler2) {
    handler2(this._valuta1, this._valuta2, this._date);
  }

  getOldCourses(handler) {
    this._date = helpDate(true, false, false);
    handler(this._valuta1, this._valuta2, this._date);

    this._container.addEventListener(`click`, (e) => {
      const btn = e.target.closest(`.btn-date`);
      if (!btn) {
        return;
      }

      this._btns.forEach((el) => {
        if (el === btn) {
          el.classList.add(`active`);
        } else {
          el.classList.remove(`active`);
        }
      });

      let date2;
      if (btn.classList.contains(`one-month`)) {
        date2 = helpDate(true, false, false);
      } else if (btn.classList.contains(`three-months`)) {
        date2 = helpDate(false, true, false);
      } else if (btn.classList.contains(`one-year`)) {
        date2 = helpDate(false, false, true);
      }

      this._date = date2;

      console.log(this._date);
      handler(this._valuta1, this._valuta2, this._date);
    });
  }
}

export default new HistoryCours();
