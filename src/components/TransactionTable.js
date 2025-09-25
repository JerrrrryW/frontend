import React, { useState, useMemo } from 'react';

const useSortableData = (items, config = null) => {
    const [sortConfig, setSortConfig] = useState(config);

    const sortedItems = useMemo(() => {
        let sortableItems = [...items];
        if (sortConfig !== null) {
            sortableItems.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [items, sortConfig]);

    const requestSort = key => {
        let direction = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    }

    return { items: sortedItems, requestSort, sortConfig };
};

const TransactionTable = ({ transactions }) => {
    const [filter, setFilter] = useState('');
    const { items, requestSort, sortConfig } = useSortableData(transactions);

    const filteredTransactions = items.filter(t => 
        t.description.toLowerCase().includes(filter.toLowerCase())
    );

    const getSortDirection = (name) => {
        if (!sortConfig) return;
        return sortConfig.key === name ? (sortConfig.direction === 'ascending' ? ' ▲' : ' ▼') : undefined;
    };

    return (
        <div className="transaction-table-card">
            <h3>交易明细</h3>
            <input 
                type="text" 
                placeholder="搜索交易..." 
                className="search-input"
                value={filter}
                onChange={e => setFilter(e.target.value)}
            />
            <table>
                <thead>
                    <tr>
                        <th onClick={() => requestSort('date')}>
                            日期{getSortDirection('date')}
                        </th>
                        <th>描述</th>
                        <th onClick={() => requestSort('amount')}>
                            金额{getSortDirection('amount')}
                        </th>
                        <th>分类</th>
                        <th>账户</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredTransactions.map((t, index) => (
                        <tr key={index}>
                            <td>{t.date.split(' ')[0]}</td>
                            <td>{t.description}</td>
                            <td className={t.amount >= 0 ? 'positive' : 'negative'}>¥{t.amount.toLocaleString()}</td>
                            <td>{t.category}</td>
                            <td>{t.account}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TransactionTable;
