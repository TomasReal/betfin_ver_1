const express = require('express');
const router = express.Router();
const { version } = require('../package.json'); // lee la versión del package.json

router.get('/', (req, res) => {
    res.status(200).json({
        status: 'ok',
        version,
    });
});

module.exports = router;
