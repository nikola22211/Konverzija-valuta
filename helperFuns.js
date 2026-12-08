export const helpDate = function (oneMonth, threeMonths, oneYear) {
  const today = Temporal.Now.plainDateISO();
  let beforeTime = today;
  if (oneMonth) {
    beforeTime = today.subtract({ months: 1 });
  } else if (threeMonths) {
    beforeTime = today.subtract({ months: 3 });
  } else if (oneYear) {
    beforeTime = today.subtract({ years: 1 });
  }

  console.log(beforeTime);
  return beforeTime;
};

export const helpDate2 = function () {
  const today = Temporal.Now.plainDateISO();
  const dayBefore = today.subtract({ days: 1 });

  return dayBefore;
};
