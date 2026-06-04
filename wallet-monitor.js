const { TronWeb } = require('tronweb');

const Alert = require('./intelligence/alert');
const saveAlert = require('./alerts/saveAlert');

const tronWeb = new TronWeb({
    fullHost: 'https://api.trongrid.io'
});

const walletAddress =
'TNUC9Qb1rRpS5CbWLmNMxXBjyFoydXjWFR';

async function investigateWallet() {

    try {

        const balance =
        await tronWeb.trx.getBalance(walletAddress);

        const trxBalance =
        balance / 1000000;

        console.log('Wallet:', walletAddress);
        console.log('Balance:', trxBalance);

        if (trxBalance > 1000000) {

            const alert = new Alert(
                'WALLET',
                'TRON',
                'MEDIUM',
                'High Balance Wallet Detected',
                {
                    wallet: walletAddress,
                    balance: trxBalance
                }
            );

            saveAlert(alert);

            console.log('CERIP Alert Generated');
        }

    } catch (error) {

        console.error(error);

    }
}

investigateWallet();