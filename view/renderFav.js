class RenderFav {
  _container = document.querySelector(`.favorites`);

  renderFav(data) {
    const html = data
      .map((el) => {
        return `<div class="grid-favorite" data-course1=${el.cours1}
        data-course2=${el.cours2} data-amount="${el.amount}">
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

  deleteFavorite(data) {
    this._container.addEventListener(`click`, (e) => {
      const rmvBtn = e.target.closest(`.btn-rmv`);
      if (!rmvBtn) {
        return;
      }
      const elemDomRmv = rmvBtn.closest(`.grid-favorite`);
      const elemDataRmv = data.find((el) => {
        return (
          el.cours1 === elemDomRmv.dataset.course1 &&
          el.cours2 === elemDomRmv.dataset.course2 &&
          el.amount === elemDomRmv.dataset.amount
        );
      });

      const index = data.indexOf(elemDataRmv);
      if (index !== -1) {
        data.splice(index, 1);
      }

      this.renderFav(data);
    });
  }
}

export default new RenderFav();
