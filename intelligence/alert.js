class Alert {
    constructor(type, network, severity, title, details) {
        this.id = `CERIP-${Date.now()}`;
        this.timestamp = new Date().toISOString();

        this.type = type;
        this.network = network;
        this.severity = severity;

        this.title = title;
        this.details = details;
    }
}

module.exports = Alert;