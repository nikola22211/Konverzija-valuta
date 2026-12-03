class ShowHide {
  _navBar = document.querySelector(`.nav-bar`);

  showHide() {
    this._navBar.addEventListener(`click`, (e) => {
      const btn = e.target.closest(`.nav-option`);
      if (!btn) {
        return;
      }

      let i = 0;

      const navElements = document.querySelectorAll(`.nav-option`);
      navElements.forEach((el, j) => {
        if (el === btn) {
          i = j;
        }
        el.classList.remove(`active`);
      });

      btn.classList.add(`active`);

      const infoElements = document.querySelectorAll(`.nav-el`);
      infoElements.forEach((el, j) => {
        el.classList.add(`hidden`);
        if (i === j) {
          el.classList.remove(`hidden`);
        }
      });
    });
  }
}

export default new ShowHide();
