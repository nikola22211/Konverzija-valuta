import * as model from "./model.js";
import mainConversion from "./view/mainConversion.js";
import renderCompare from "./view/renderCompare.js";
import showHide from "./view/showHide.js";

const init = async function () {
  showHide.showHide();

  // console.log(model.valArr.map((el) => el.base));

  for (const el of model.valArr) {
    await model.getCours(el.base.toLowerCase());
  }

  mainConversion.convert(model.valArr);
  renderCompare.renderCompare(model.valArr);
};
init();
