const Alert = require('./intelligence/alert');
const saveAlert = require('./alerts/saveAlert');

const alert = new Alert(
    'TOKEN',
    'TRON',
    'HIGH',
    'New Token Detected',
    {
        contract: 'TXXXXXXXXXXXXXXXXXXXXXXXX',
        creator: 'TYYYYYYYYYYYYYYYYYYYYYYYY',
        note: 'Initial token intelligence record'
    }
);

saveAlert(alert);

console.log(alert);