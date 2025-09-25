import React from 'react';

const BalanceSheetView = ({ assets, liabilities }) => (
    <div className="balance-sheet-view">
        <div className="sheet-section">
            <h3>资产 (Assets) - ¥{assets.total.toLocaleString()}</h3>
            <table>
                <tbody>
                    {assets.items.map((item, index) => (
                        <tr key={index}>
                            <td>{item.item}</td>
                            <td>¥{item.amount.toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        <div className="sheet-section">
            <h3>负债 (Liabilities) - ¥{liabilities.total.toLocaleString()}</h3>
            <table>
                <tbody>
                    {liabilities.items.map((item, index) => (
                        <tr key={index}>
                            <td>{item.item}</td>
                            <td>¥{item.amount.toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

export default BalanceSheetView;
