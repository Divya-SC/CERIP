class WalletInvestigation {

    constructor(
        wallet,
        network,
        transactions,
        smartContractInteractions
    ) {

        this.id = `INV-${Date.now()}`;
        this.timestamp = new Date().toISOString();

        this.wallet = wallet;
        this.network = network;

        this.transactions = transactions;
        this.smartContractInteractions =
            smartContractInteractions;

        this.riskIndicator =
            this.calculateRisk();
    }

    calculateRisk() {

        if (this.smartContractInteractions >= 5) {
            return 'HIGH';
        }

        if (this.smartContractInteractions >= 3) {
            return 'MEDIUM';
        }

        return 'LOW';
    }
}

module.exports = WalletInvestigation;