const express = require('express');
const path = require('path');

const app = express();

app.use(express.static(__dirname));

app.listen(3000, () => {
    console.log('Website running on port 3000');
});