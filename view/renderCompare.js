class RenderCompare {
  _compareTab = document.querySelector(`.nav-compare`);
  _compareInfo = document.querySelector(`.compare`);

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

  favButtonPressed(handler) {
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

      const newFavObject = {
        cours1: "EUR",
        cours2: divCours.dataset.cours,
        rate: +divCours.dataset.rate,
        amount: 1000,
        tranferedAmount: divCours.dataset.rate * 1000,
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
