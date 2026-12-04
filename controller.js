import * as model from "./model.js";
import mainConversion from "./view/mainConversion.js";
import renderCompare from "./view/renderCompare.js";
import showHide from "./view/showHide.js";

const convertFun = function (val1, val2, amount) {
  const obj1 = model.valArr.find((el) => el.base === val1.value);
  const obj2 = model.valArr.find((el) => el.base === val2.value);

  console.log(obj1, obj2);

  const convertedAmount = (+amount.value / obj1.rate) * obj2.rate;
  console.log(+amount.value);
  return convertedAmount;
};

const init = async function () {
  showHide.showHide();

  for (const el of model.valArr) {
    await model.getCours(el.base.toLowerCase());
  }

  mainConversion.convert(convertFun, model.valArr);
  mainConversion.convertDropDownRegister(convertFun, model.valArr);
  renderCompare.renderCompare(model.valArr);
};
init();
