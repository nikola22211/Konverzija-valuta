export const helpDate = function (oneMonth, threeMonths, oneYear) {
  const today = new Date();
  const dd = String(today.getDate() - 1).padStart(2, "0");
  let mm, yyyy;
  yyyy = today.getFullYear();
  if (oneMonth) {
    // console.log(`******`);
    mm = String(today.getMonth()).padStart(2, "0");
  } else if (threeMonths) {
    mm = String(today.getMonth() - 2).padStart(2, "0");
  } else {
    mm = String(today.getMonth() + 1).padStart(2, "0");
  }
  if (oneYear) {
    yyyy -= 1;
  }

  const today2 = yyyy + `-` + mm + `-` + dd;
  return today2;
};

export const helpDate2 = function () {
  const today = new Date();
  const dd = String(today.getDate() - 1).padStart(2, "0");
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const yyyy = today.getFullYear();

  const today2 = yyyy + `-` + mm + `-` + dd;
  return today2;
};
