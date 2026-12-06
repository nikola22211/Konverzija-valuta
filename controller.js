import * as model from "./model.js";
import mainConversion from "./view/mainConversion.js";
import renderCompare from "./view/renderCompare.js";
import showHide from "./view/showHide.js";
import renderFav from "./view/renderFav.js";
import mainConvButtons from "./view/mainConvButtons.js";
import logger from "./view/logger.js";
import liveMarkets from "./view/liveMarkets.js";

const convertFun = function (val1, val2, amount) {
  const obj1 = model.valArr.find((el) => el.base === val1.value);
  const obj2 = model.valArr.find((el) => el.base === val2.value);

  const convertedAmount = (+amount.value / obj1.rate) * obj2.rate;
  console.log(+amount.value);
  return convertedAmount;
};

const putFavoriteInModel = function (favObject) {
  model.favTransactions.push(favObject);
  renderFav.renderFav(model.favTransactions);
};

const compareAll = function (input1, val1) {
  renderCompare.renderCompare(input1, val1, model.valArr);
};

const putInLog = function (str) {
  logger.renderLog(str);
};

const fetchChange = function (valuta1, valuta2) {
  model.loadCurrentChange(valuta1, valuta2);
};

const init = async function () {
  showHide.showHide();

  for (const el of model.valArr) {
    await model.getCours(el.base.toLowerCase());
  }

  mainConversion.convert(convertFun, model.valArr);
  mainConversion.convertDropDownRegister(convertFun, model.valArr);
  mainConversion.switchCurrencies();
  // renderCompare.renderCompare(model.valArr);
  liveMarkets.currentChange(fetchChange);
  //
  mainConversion.addingToCompare1(compareAll);
  mainConversion.addingToCompare2(compareAll);
  mainConvButtons.putInFavorites(putFavoriteInModel, model.valArr);
  renderCompare.favButtonPressed(putFavoriteInModel, model.valArr);
  mainConvButtons.logConversion(putInLog);
};
init();
