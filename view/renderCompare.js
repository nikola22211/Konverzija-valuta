class RenderCompare {
  _compareTab = document.querySelector(`.nav-compare`);
  _compareInfo = document.querySelector(`.compare`);
  _valuta1 = document.querySelector(`.valc1`);
  _input1 = document.querySelector(`.input1`);

  renderCompare(input1, value1, data) {
    const html = data
      .map((el) => {
        const objBetween = data.find((el) => el.base === value1.value);
        const rateBetween = objBetween.rate;
        return ` <div class="grid-small" data-cours="${el.base}"
        data-rate="${el.rate}">
          <img class="flag" src="./icons/img${el.base}.png" />
          <div class="currency-acr">${el.base}</div>
          <div class="rate">${this.numberFormat(input1, rateBetween, el)}</div>
          <button class="btn-add-fav">★</button>
          <div class="currency-full">${el.fullName}</div>
          </div>`;
      })
      .join(``);
    this._compareInfo.innerHTML = ``;
    this._compareInfo.insertAdjacentHTML(`beforeend`, html);
  }

  favButtonPressed(handler, data) {
    this._compareInfo.addEventListener(`click`, (e) => {
      const btnFav = e.target.closest(`.btn-add-fav`);
      if (!btnFav) {
        return;
      }
      const divCours = btnFav.closest(`.grid-small`);
      if (!divCours) {
        return;
      }

      console.log(+divCours.dataset.rate);

      const rateBetween2 = data.find((el) => el.base === this._valuta1.value);
      const finalRate = rateBetween2.rate;

      const finalFormat1 = data.find((el) => {
        if (el.base === divCours.dataset.cours) {
          return el.format;
        }
      });

      const newFavObject = {
        cours1: rateBetween2.base,
        cours2: divCours.dataset.cours,
        // rate: finalRate,
        amount: this._input1.value,
        tranferedAmount:
          (this._input1.value / finalRate) * +divCours.dataset.rate,
        finalFormat: finalFormat1,
      };

      handler(newFavObject);
    });
  }

  numberFormat(input1, rateBetween, element) {
    return new Intl.NumberFormat(element.format).format(
      (input1.value / rateBetween) * element.rate,
    );
  }
}

export default new RenderCompare();
