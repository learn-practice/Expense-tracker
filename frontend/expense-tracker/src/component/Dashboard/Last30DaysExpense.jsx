import React, { useEffect, useState } from "react";
import { prepareExpenseBarChartData } from "../../utils/helper";
import CustomBarChart from "../Charts/CustomBarChart";

const Last30DaysExpense = ({ data }) => {
  const [charData, setChartData] = useState([]);
  // console.log("Last30DaysExpense data prop:", data);

  useEffect(() => {
    const safeData = Array.isArray(data) ? data : [];
    const result = prepareExpenseBarChartData(safeData);
    setChartData(result);
  }, [data]);

  return (
    <div className="card col-span-1">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Last 30 Days Expense</h5>
      </div>
      <CustomBarChart data={charData} />
    </div>
  );
};

export default Last30DaysExpense;
