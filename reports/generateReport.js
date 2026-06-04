const fs = require('fs');
const path = require('path');

const investigationFile =
'INV-1780582681629.json';

const filePath = path.join(
    __dirname,
    '..',
    'data',
    investigationFile
);

try {

    const investigation =
    JSON.parse(
        fs.readFileSync(
            filePath,
            'utf8'
        )
    );

    console.log('');
    console.log('========================');
    console.log('CERIP Investigation Report');
    console.log('========================');
    console.log('');

    console.log(
        'Investigation ID:',
        investigation.id
    );

    console.log(
        'Timestamp:',
        investigation.timestamp
    );

    console.log(
        'Wallet:',
        investigation.wallet
    );

    console.log(
        'Network:',
        investigation.network
    );

    console.log(
        'Transactions:',
        investigation.transactions
    );

    console.log(
        'Smart Contract Activity:',
        investigation.smartContractInteractions
    );

    console.log(
        'Risk Indicator:',
        investigation.riskIndicator
    );

} catch (error) {

    console.error(
        'Report Error:',
        error.message
    );

}