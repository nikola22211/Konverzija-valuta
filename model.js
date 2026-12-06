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
    `https://api.frankfurter.dev/v2/rates?from=2026-12-05&quotes=${valuta2}`,
  );
  if (!res1.ok || !res2.ok) {
    throw new Error(`Greska ${res1.status}, ${res2.status}`);
  }

  const rateTwoDays1 = await res1.json();
  const rateTwoDays2 = await res2.json();

  console.log(rateTwoDays1, rateTwoDays2);

  const oldRate_ = rateTwoDays1[0].rate - rateTwoDays2[0].rate;
  const newRate_ = rateTwoDays1[1].rate - rateTwoDays2[1].rate;

  const change = newRate_ - oldRate_;

  const changeObj = {
    base1: rateTwoDays1[0].quote,
    base2: rateTwoDays2[1].quote,
    change: change,
    newRate: newRate_,
    oldRate: oldRate_,
    changePercent: (change / oldRate_) * 100,
  };

  console.log(changeObj);

  if (
    valChange.find((el) => {
      return el.base1 === changeObj.base1 && el.base2 === changeObj.base2;
    })
  ) {
    return;
  }

  valChange.push(changeObj);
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
