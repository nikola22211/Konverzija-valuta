export const helpDate = function () {
  const today = new Date();
  const dd = String(today.getDate() - 1).padStart(2, "0");
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const yyyy = today.getFullYear();

  const today2 = yyyy + `-` + mm + `-` + dd;
  return today2;
};
