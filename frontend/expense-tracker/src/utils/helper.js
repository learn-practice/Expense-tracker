import moment from "moment";

export const validateEmail = (email) => {
  const regex = /^[^\$@]+@[^\$@]+\.[^\$@]+$/;
  return regex.test(email);
};

export const getInitial = (name) => {
  if (!name) return "";
  const word = name.split(" ");
  let initial = "";
  for (let i = 0; i < Math.min(word.length, 2); i++) {
    initial += word[i][0];
  }
  return initial.toUpperCase();
};

export const addThousandSeperator = (nums) => {
  if (nums === null || nums === undefined || isNaN(Number(nums))) return "";

  const [integerPart, fractionPart] = nums.toString().split(".");
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return fractionPart
    ? `${formattedInteger}.${fractionPart}`
    : formattedInteger;
};

export const prepareExpenseBarChartData = (data) => {
  return data.map((item) => ({
    category: item?.category ?? "Unknown",
    amount: item?.amount ?? 0,
  }));
};

export const prepareIncomeBarChartData = (data) => {
  const sortedData = [...data].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
  const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format("Do MMM"),
    amount: item?.amount ?? 0,
    category: item?.source || "Unknown",
  }));
  return chartData;
};

export const prepareExpenseLineChartDate = (data = []) => {
  const sortedData = [...data].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
  const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format("Do MMM YYYY"),
    amount: item?.amount,
    category: item?.category,
  }));
  return chartData;
};
