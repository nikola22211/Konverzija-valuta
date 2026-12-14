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

const fetchChange = async function (valuta1, valuta2) {
  for (const val1 of model.valArr) {
    await model.loadCurrentChange(valuta1, val1.base);
  }
  for (const val2 of model.valArr) {
    await model.loadCurrentChange(valuta2, val2.base);
  }
  historyInfo.renderInfo(model.valChange);
};

const getOldCoursesControl = async function (valuta1, valuta2, date) {
  await model.getHistoryCourses(valuta1, valuta2, date);
  graph.renderChart(model.historyVal);
};

const init = async function () {
  showHide.showHide();

  //Azuriraju se model.valArr objekti iz niza, dodaje im se quote i rate
  for (const el of model.valArr) {
    await model.getCours(el.base.toLowerCase());
  }

  //Pravi se lista istorije valuta sa izabranim DDM-dropDownMenu vrednostima
  //stavlja se i listener na dugme za izbor koliko se ide u proslost, za pocetak
  //se stavlja 3 meseca
  historyCours.getOldCourses(getOldCoursesControl);

  // PROPAGIRANJE ASYNC, AWAIT
  //Pravi se niz sa jucerasnjim i danasnjim vrednostima valuta za obe
  //izabrane valute i za svaku kombinaciju sa ostalim valutama
  /* npr. USD/JPY USD/CHF USD/EUR USD/GBP USD/USD
          JPY/USD JPY/CHF JPY/EUR JPY/GBP JPY/JPY za izabrano USD/JPY  */
  await liveMarkets.currentChange(fetchChange);
  //Upisuju se u header promene valute iz fetchChangea
  liveMarkets.renderHeaderChanges(model.valChange);
  //Ova funkcija je zapravi dobila siru primenu gde sam stavio i history info
  //da se azurira zajedno kada se promeni vrednost prve ili druge valute
  //ali fetchChange se poziva samo za izmenu prve valute jer on onda
  //azurira i moguce vrednosti druge valute
  liveMarkets.changeVal(fetchChange, getOldCoursesControl, model.valChange);
  //Ova funkcija menja u glavnom kontejneru valute iz prve izabrane u drugu
  //poziva se convertFun iz kontrolera koji vrsi konverziju i vraca se
  //vrednost u mainConversion i upisuje u output
  mainConversion.convert(convertFun, model.valArr);
  //Ova funkcija isto vrsi konverziju ali pazi i na promenu valuta i DDM-a
  //takodje i poziva liveMarkets i menja u fetchChange-u valutu koja je glavna za
  //jucerasnje vrednosti
  mainConversion.convertDropDownRegister(convertFun, fetchChange, model.valArr);

  //Za dugme za razmenu valuta ona vrsi azuriranje grafikona i live marketsa
  mainConversion.switchCurrencies(
    getOldCoursesControl,
    fetchChange,
    model.valChange,
  );

  //Ove nema potrebe objasnjavati
  mainConversion.addingToCompare1(compareAll);
  mainConversion.addingToCompare2(compareAll);
  mainConvButtons.putInFavorites(putFavoriteInModel, model.valArr);

  renderFav.deleteFavorite(model.favTransactions);

  historyInfo.renderBeforeGraph();
  renderCompare.favButtonPressed(putFavoriteInModel, model.valArr);
  mainConvButtons.logConversion(putInLog);

  console.log(model.historyVal);
  graph.renderChart(model.historyVal);
};
init();
