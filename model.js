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

export const loadCurrentChange = async function () {};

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

  console.log(valFind);
};
