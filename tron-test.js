const { TronWeb } = require('tronweb');

const tronWeb = new TronWeb({
    fullHost: 'https://api.trongrid.io'
});

async function testConnection() {
    try {
        const block = await tronWeb.trx.getCurrentBlock();

        console.log('CERIP Connected to TRON');
        console.log('Current Block:', block.block_header.raw_data.number);

    } catch (error) {
        console.error('Connection Error:', error);
    }
}

testConnection();