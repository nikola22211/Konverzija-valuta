import { helpDate } from "../helperFuns.js";

class HistoryCours {
  _container = document.querySelector(`.history`);
  _valuta1 = document.querySelector(`.valc1`);
  _valuta2 = document.querySelector(`.valc2`);

  getOldCourses(handler) {
    this._container.addEventListener(`click`, (e) => {
      const btn1 = e.target.closest(`.btn-date`);
      if (!btn1) {
        return;
      }

      let date;
      if (btn1.classList.contains(`one-month`)) {
        date = helpDate(true, false, false);
      } else if (btn1.classList.contains(`three-months`)) {
        date = helpDate(false, true, false);
      } else if (btn1.classList.contains(`one-year`)) {
        date = helpDate(false, false, true);
      }
      console.log(date);
      handler(this._valuta1, this._valuta2, date);
    });
  }
}

export default new HistoryCours();
