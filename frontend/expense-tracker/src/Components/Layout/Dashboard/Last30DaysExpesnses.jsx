import React, { useEffect, useState } from 'react'
import { prepareExpenseLineChartData } from '../../../Utils/helper';
import CustomBarChart from '../Charts/CustomBarChart';
import CustomLineChart from '../Charts/CustomLineChart';

const Last30DaysExpenses = ({ data }) => {
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        const result = prepareExpenseLineChartData(data);
        setChartData(result);

        return () => { };
    }, [data]);

    return (
        <div className='card col-span-1'>
            <div className='flex items-center justify-between'>
                <h5 className='text-lg'>Last 30Days Expenses</h5>
            </div>
            <div className=''>
                {/* <CustomBarChart data={chartData}/> */}
                <CustomLineChart data={chartData} />
            </div>

        </div>
    )
}
export default Last30DaysExpenses;