import { helpDate, helpDate2 } from "./helperFuns.js";

const val1 = {
  base: "EUR",
  fullName: "European Euro",
  format: "de-DE",
};
const val2 = {
  base: "CHF",
  fullName: "Swiss Franc",
  format: "de-DE",
};
const val3 = {
  base: "JPY",
  fullName: "Japanese Yen",
  format: "ja-JP",
};
const val4 = {
  base: "GBP",
  fullName: "Britain Pound",
  format: "de-DE",
};
const val5 = {
  base: "USD",
  fullName: "American Dollar",
  format: "en-US",
};

export const valArr = [val1, val2, val3, val4, val5];

export const valChange = [];

export let historyVal;

export const loadCurrentChange = async function (valuta1, valuta2) {
  const res1 = await fetch(
    `https://api.frankfurter.dev/v2/rates?from=${helpDate2()}&base=${valuta1.value}&quotes=${valuta2}`,
  );

  if (!res1.ok) {
    throw new Error(`Greska ${res1.status}`);
  }

  const rateTwoDays = await res1.json();

  const change1 = rateTwoDays[1].rate - rateTwoDays[0].rate;

  const changeObj = {
    base: rateTwoDays[0].base,
    quote: rateTwoDays[0].quote,
    rate: rateTwoDays[0].rate,
    change: change1,
    newRate: rateTwoDays[1].rate,
    changePercent: (change1 / rateTwoDays[0].rate) * 100,
  };

  if (
    valChange.find((el) => {
      return el.base === changeObj.base && el.quote === changeObj.quote;
    })
  ) {
    return;
  }
  valChange.push(changeObj);
};

export const favTransactions = [];

export const pushInFavTransactions = function (newObject) {
  const elemFound = favTransactions.find((el) => {
    return (
      el.cours1 === newObject.cours1 &&
      el.cours2 === newObject.cours2 &&
      el.amount === newObject.amount
    );
  });

  console.log(elemFound);

  if (!elemFound) {
    favTransactions.push(newObject);
  }
};

export const getCours = async function (val) {
  const res = await fetch(`https://api.frankfurter.dev/v2/rates?quotes=${val}`);
  if (!res.ok) {
    throw new Error(`Greska ${res.status}`);
  }

  const response = await res.json();
  const valFind = valArr.find((el) => el.base.toLowerCase() === val);

  valFind.quote = response[0].quote;
  valFind.rate = response[0].rate;
};

export const getHistoryCourses = async function (valuta1, valuta2, date) {
  const res = await fetch(
    `https://api.frankfurter.dev/v2/rates?from=${date}&base=${valuta1.value}&quotes=${valuta2.value}`,
  );

  if (!res.ok) {
    throw new Error(`Greska ${res.status}`);
  }

  const response = await res.json();

  historyVal = response;
};
