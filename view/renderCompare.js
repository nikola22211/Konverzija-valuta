class RenderCompare {
  _compareTab = document.querySelector(`.nav-compare`);
  _compareInfo = document.querySelector(`.compare`);

  renderCompare(data) {
    const html = data
      .map((el) => {
        return ` <div class="grid-small">
          <img class="flag" src="./icons/img${el.base}.png" />
          <div class="currency-acr">${el.base}</div>
          <div class="rate">${this.numberFormat(el)}</div>
          <button class="btn-add-fav">★</button>
          <div class="currency-full">${el.fullName}</div>
          </div>`;
      })
      .join(``);

    this._compareInfo.insertAdjacentHTML(`beforeend`, html);
  }

  numberFormat(element) {
    return new Intl.NumberFormat(element.format).format(element.rate * 1000);
  }
}

export default new RenderCompare();
