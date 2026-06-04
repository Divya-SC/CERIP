const axios = require('axios');

const walletAddress =
'TNUC9Qb1rRpS5CbWLmNMxXBjyFoydXjWFR';

async function analyzeCounterparties() {

    try {

        const url =
        `https://api.trongrid.io/v1/accounts/${walletAddress}/transactions?limit=10`;

        const response =
        await axios.get(url);

        const transactions =
        response.data.data;
        const owners = new Set();
        const contracts = new Set();

        console.log('');
        console.log('========================');
        console.log('CERIP Counterparty Analysis');
        console.log('========================');

        console.log(
            'Transactions:',
            transactions.length
        );

        transactions.forEach((tx, index) => {

            console.log('');
            console.log(
                `Transaction ${index + 1}`
            );

            console.log(
                'TX ID:',
                tx.txID
            );

            console.log(
                'Type:',
                tx.raw_data.contract[0].type
            );
            const value =
tx.raw_data.contract[0].parameter?.value;
if (value?.owner_address) {
    owners.add(
        value.owner_address
    );
}

if (value?.contract_address) {
    contracts.add(
        value.contract_address
    );
}

if (value) {

    console.log(
        'Owner:',
        value.owner_address || 'N/A'
    );

    console.log(
        'Contract:',
        value.contract_address || 'N/A'
    );

}

        });
        console.log('');
console.log('========================');
console.log('CERIP Relationship Summary');
console.log('========================');

console.log(
    'Unique Owners:',
    owners.size
);

console.log(
    'Unique Contracts:',
    contracts.size
);

    } catch (error) {

        console.error(error.message);

    }
}



analyzeCounterparties();