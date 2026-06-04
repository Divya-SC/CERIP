const fs = require('fs');
const path = require('path');

function saveInvestigation(investigation) {

    const fileName =
        `${investigation.id}.json`;

    const filePath = path.join(
        __dirname,
        '..',
        'data',
        fileName
    );

    fs.writeFileSync(
        filePath,
        JSON.stringify(
            investigation,
            null,
            2
        )
    );

    console.log(
        `Investigation saved: ${fileName}`
    );
}

module.exports =
    saveInvestigation;