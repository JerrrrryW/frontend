import React from 'react';

const KPIGrid = ({ data }) => (
    <section className="kpi-grid">
        <div className="kpi-card">
            <h2>净资产 (Net Worth)</h2>
            <p>¥ {data.net_worth.toLocaleString()}</p>
        </div>
        <div className="kpi-card">
            <h2>本月净现金流</h2>
            <p className={data.flow_summary.net_flow >= 0 ? 'positive' : 'negative'}>
                ¥ {data.flow_summary.net_flow.toLocaleString()}
            </p>
        </div>
        <div className="kpi-card">
            <h2>总收入</h2>
            <p className="positive">¥ {data.flow_summary.total_income.toLocaleString()}</p>
        </div>
        <div className="kpi-card">
            <h2>总支出</h2>
            <p className="negative">¥ {data.flow_summary.total_expense.toLocaleString()}</p>
        </div>
        {data.reconciliation_summary && (
            <div className="kpi-card reconciliation">
                <h2>对账差异</h2>
                <p className={data.reconciliation_summary.discrepancy === 0 ? '' : 'warning'}>
                    ¥ {data.reconciliation_summary.discrepancy.toLocaleString()}
                </p>
            </div>
        )}
    </section>
);

export default KPIGrid;
