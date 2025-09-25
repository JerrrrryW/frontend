import React from 'react';
import {
    ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line
} from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658'];

// 1. 支出分类饼图
export const CategorySpendChart = ({ data }) => {
    const chartData = data.map(cat => ({ ...cat, total: Math.abs(cat.total) }));
    return (
        <div className="chart-card">
            <h3>支出分类</h3>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie data={chartData} dataKey="total" nameKey="category" cx="50%" cy="50%" outerRadius={100} label>
                        {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(value) => `¥${value.toLocaleString()}`} />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

// 2. 四账户资金流条形图
export const AccountFlowChart = ({ data }) => {
    const chartData = data.map(acc => ({ ...acc, flow: Math.abs(acc.flow) }));
    return (
        <div className="chart-card">
            <h3>四账户资金流</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis type="category" dataKey="account" width={80} />
                    <Tooltip formatter={(value) => `¥${value.toLocaleString()}`} />
                    <Bar dataKey="flow" fill="#8884d8">
                        {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

// 3. 净资产趋势线图
export const NetWorthTrendChart = ({ data }) => {
    if (!data) return null;
    const chartData = [
        { name: '上月', netWorth: data.start_net_worth },
        { name: '本月', netWorth: data.end_net_worth },
    ];
    return (
        <div className="chart-card">
            <h3>净资产趋势</h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value) => `¥${value.toLocaleString()}`} />
                    <Line type="monotone" dataKey="netWorth" stroke="#82ca9d" strokeWidth={2} activeDot={{ r: 8 }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};
