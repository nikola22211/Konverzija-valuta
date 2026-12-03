class MainConversion {
  _valuta1 = document.getElementById(`.valuta1`);
  _valuta2 = document.getElementById(`.valuta2`);
  _spanValue = document.querySelector(`.input-val`);

  convert(valArr) {
    this._spanValue.addEventListener(`keydown`, (e) => {
      this.helperFun(e);
    });
  }

  helperFun(e) {
    if (
      (e.keyCode < 48 || e.keyCode > 57) &&
      e.keyCode !== 8 &&
      e.keyCode !== 37 &&
      e.keyCode !== 39
    ) {
      e.preventDefault();
    }
    if (this._spanValue.textContent === ``) {
      this._spanValue.textContent = `0`;
    }
    if (this._spanValue.textContent.length === 1 && e.keyCode === 8) {
      this._spanValue.textContent = `0`;
    }
    if (
      this._spanValue.textContent === `0` &&
      e.keyCode >= 48 &&
      e.keyCode <= 57
    ) {
    }
    if (this.allSameChars(this._spanValue.textContent)) {
      this._spanValue.textContent = `0`;
      if (e.keyCode === 48) {
        e.preventDefault();
      }
    }
    if (
      this._spanValue.textContent.length > 6 &&
      e.keyCode >= 48 &&
      e.keyCode <= 57
    ) {
      e.preventDefault();
    }
    console.log(this._spanValue.textContent);
    // console.log(this.allSameChars(`0001`));
  }
  allSameChars(str) {
    return str.split(``).every((el) => el === `0`);
  }
}

export default new MainConversion();
