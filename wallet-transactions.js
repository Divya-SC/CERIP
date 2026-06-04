const axios = require('axios');
const WalletInvestigation =
require('./investigations/walletInvestigation');
const saveInvestigation =
require('./investigations/saveInvestigation');

const walletAddress =
'TNUC9Qb1rRpS5CbWLmNMxXBjyFoydXjWFR';

async function getTransactions() {

    try {

        const url =
        `https://api.trongrid.io/v1/accounts/${walletAddress}/transactions?limit=5`;

        const response =
        await axios.get(url);

        const transactions =
        response.data.data;

        const smartContractCount =
transactions.filter(
    tx =>
    tx.raw_data.contract[0].type ===
    'TriggerSmartContract'
).length;

const investigation =
new WalletInvestigation(
    walletAddress,
    'TRON',
    transactions.length,
    smartContractCount
);

console.log('');
console.log('========================');
console.log('CERIP Investigation');
console.log('========================');
console.log(investigation);
saveInvestigation(
    investigation
);

console.log('');
console.log(
    'Smart Contract Interactions:',
    smartContractCount
);

if (smartContractCount >= 5) {

    console.log('');
    console.log(
        'CERIP ALERT: High Smart Contract Activity'
    );

}

        console.log('========================');
        console.log('CERIP Transaction Intelligence');
        console.log('========================');

        console.log('Transactions Found:',
            transactions.length);

        transactions.forEach((tx, index) => {

            console.log('');
            console.log(`Transaction ${index + 1}`);

            console.log('TX ID:',
                tx.txID);

            console.log('Block:',
                tx.blockNumber);

            console.log('Timestamp:',
                new Date(tx.block_timestamp)
                .toISOString());

            const contract =
                tx.raw_data.contract[0];

            console.log('Type:',
                contract.type);

        });

    } catch (error) {

        console.error(error.message);

    }
}

getTransactions();