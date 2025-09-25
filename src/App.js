import React, { useState, useEffect } from 'react';
import './App.css';

import KPIGrid from './components/KPIGrid';
import BalanceSheetView from './components/BalanceSheetView';
import { CategorySpendChart, AccountFlowChart, NetWorthTrendChart } from './components/Charts';
import TransactionTable from './components/TransactionTable';

const App = () => {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('/dashboard_data.json')
            .then(response => response.ok ? response.json() : Promise.reject(response.statusText))
            .then(setData)
            .catch(error => {
                console.error("Fetch error:", error);
                setError("Failed to load dashboard_data.json. Ensure backend script ran successfully and data was copied to frontend/public.");
            });
    }, []);

    if (error) return <div className="container"><h1>Error</h1><p>{error}</p></div>;
    if (!data) return <div className="container"><h1>Loading Financial Data...</h1></div>;

    return (
        <div className="container">
            <header>
                <h1>个人战略资产管理仪表盘 (PSAM)</h1>
                {data.period && (
                    <p className="subtitle">
                        账单周期: {data.period.start_date} ~ {data.period.end_date}
                    </p>
                )}
            </header>
            <main>
                <KPIGrid data={data} />
                <div className="main-grid">
                    <div className="main-col">
                        <NetWorthTrendChart data={data.reconciliation_summary} />
                        <AccountFlowChart data={data.account_summary} />
                        <CategorySpendChart data={data.category_summary} />
                    </div>
                    <div className="side-col">
                        <BalanceSheetView assets={data.assets} liabilities={data.liabilities} />
                    </div>
                </div>
                <TransactionTable transactions={data.transactions} />
            </main>
        </div>
    );
}

export default App;