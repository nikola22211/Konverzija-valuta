class MainConversion {
  _valuta1 = document.getElementById(`.valuta1`);
  _valuta2 = document.getElementById(`.valuta2`);
  _spanValue = document.querySelector(`.val1-1`);

  convert(valArr) {
    this._spanValue.addEventListener(`input`, (e) => {
      console.log(`Radi`);
    });
  }
}

export default new MainConversion();
