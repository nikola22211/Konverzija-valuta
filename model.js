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

export const loadCurrentChange = async function (valuta1, valuta2) {
  const res1 = await fetch(
    `https://api.frankfurter.dev/v2/rates?from=2026-12-05&quotes=${valuta1.value}`,
  );
  const res2 = await fetch(
    `https://api.frankfurter.dev/v2/rates?from=2026-12-05&quotes=${valuta2.value}`,
  );
  if (!res1.ok || !res2.ok) {
    throw new Error(`Greska ${res1.status}, ${res2.status}`);
  }

  console.log(valuta1.value, valuta2.value);

  const rateTwoDays1 = await res1.json();
  const rateTwoDays2 = await res2.json();

  console.log(rateTwoDays1);
  console.log(rateTwoDays2);

  const changeVal1 = rateTwoDays1[1].rate - rateTwoDays1[0].rate;
  const changeVal2 = rateTwoDays2[1].rate - rateTwoDays2[0].rate;
  const change = changeVal1 + changeVal2;
  const newRate1 = rateTwoDays2[1].rate / rateTwoDays1[1].rate;
  const oldRate1 = newRate1 - change;

  const changeObj = {
    base1: rateTwoDays1[0].quote,
    base2: rateTwoDays2[1].quote,
    change: changeVal1 + changeVal2,
    newRate: newRate1,
    oldRate: newRate1 - change,
    changePercent: (100 * newRate1) / oldRate1 - 100,
  };

  if (
    valChange.find((el) => {
      return el.base1 === changeObj.base1 && el.base2 === changeObj.base2;
    })
  ) {
    return;
  }

  valChange.push(changeObj);
  console.log(valChange);
};

export const favTransactions = [];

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
