import * as model from "./model.js";
import mainConversion from "./view/mainConversion.js";
import renderCompare from "./view/renderCompare.js";
import showHide from "./view/showHide.js";
import renderFav from "./view/renderFav.js";
import mainConvButtons from "./view/mainConvButtons.js";
import logger from "./view/logger.js";
import liveMarkets from "./view/liveMarkets.js";
import historyInfo from "./view/historyInfo.js";
import historyCours from "./view/historyCours.js";
import { helpDate } from "./helperFuns.js";
import graph from "./view/graph.js";

const convertFun = function (val1, val2, amount) {
  const obj1 = model.valArr.find((el) => el.base === val1.value);
  const obj2 = model.valArr.find((el) => el.base === val2.value);

  const convertedAmount = (+amount.value / obj1.rate) * obj2.rate;
  return convertedAmount;
};

const putFavoriteInModel = function (favObject) {
  model.pushInFavTransactions(favObject);
  renderFav.renderFav(model.favTransactions);
};

const compareAll = function (input1, val1) {
  renderCompare.renderCompare(input1, val1, model.valArr);
};

const putInLog = function (str) {
  logger.renderLog(str);
};

const fetchChange = async function (valuta1) {
  for (const val1 of model.valArr) {
    await model.loadCurrentChange(valuta1, val1.base);
  }
};

const getOldCoursesControl = async function (valuta1, valuta2, date) {
  await model.getHistoryCourses(valuta1, valuta2, date);
  graph.renderChart(model.historyVal);
};

const init = async function () {
  showHide.showHide();

  for (const el of model.valArr) {
    await model.getCours(el.base.toLowerCase());
  }

  ////////////////
  const danas = Temporal.Now.plainDateISO();
  const juce = danas.subtract({ days: 30 });
  console.log(juce);

  ///////////
  historyCours.getOldCourses(getOldCoursesControl);

  // PROPAGIRANJE ASYNC , AWAIT
  await liveMarkets.currentChange(fetchChange);
  liveMarkets.renderHeaderChanges(model.valChange);
  liveMarkets.changeVal(fetchChange, getOldCoursesControl, model.valChange);
  //
  mainConversion.convert(convertFun, model.valArr);
  mainConversion.convertDropDownRegister(
    convertFun,
    fetchChange,
    model.valChange,
    model.valArr,
  );
  mainConversion.switchCurrencies(getOldCoursesControl);

  mainConversion.addingToCompare1(compareAll);
  mainConversion.addingToCompare2(compareAll);
  mainConvButtons.putInFavorites(putFavoriteInModel, model.valArr);

  renderFav.deleteFavorite(model.favTransactions);

  renderCompare.favButtonPressed(putFavoriteInModel, model.valArr);
  historyInfo.renderInfo(model.valChange);
  mainConvButtons.logConversion(putInLog);

  console.log(model.historyVal);
  graph.renderChart(model.historyVal);
};
init();
