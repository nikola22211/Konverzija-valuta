class RenderFav {
  _container = document.querySelector(`.favorites`);

  renderFav(data) {
    const html = data
      .map((el) => {
        return `<div class="grid-favorite">
          <img class="flag-new" src="./icons/img${el.cours1}.png" />
          <div class="currency-acr1">${el.cours1}</div>
          <div class="rate1">${el.amount}</div>
          <img class="flag-new" src="./icons/img${el.cours2}.png" />
          <div class="currency-acr2">${el.cours2}</div>
          <div class="rate2">${this.numberFormat(el)}</div>
          <button class="btn-rmv">?</button>
        </div>`;
      })
      .join(``);

    this._container.innerHTML = ``;
    this._container.insertAdjacentHTML(`beforeend`, html);
  }

  numberFormat(element) {
    return new Intl.NumberFormat(element.format).format(
      element.tranferedAmount,
    );
  }
}

export default new RenderFav();
