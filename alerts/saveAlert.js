const fs = require('fs');
const path = require('path');

function saveAlert(alert) {
    const fileName = `${alert.id}.json`;

    const filePath = path.join(
        __dirname,
        '..',
        'data',
        fileName
    );

    fs.writeFileSync(
        filePath,
        JSON.stringify(alert, null, 2)
    );

    console.log(`Alert saved: ${fileName}`);
}

module.exports = saveAlert;