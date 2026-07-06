export const formatIndianNumber = (value: string) => {
  if (!value) return "";

  const num = value.replace(/,/g, "");

  const lastThree = num.slice(-3);
  const otherNumbers = num.slice(0, -3);

  if (otherNumbers !== "") {
    return otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree;
  }

  return lastThree;
};
