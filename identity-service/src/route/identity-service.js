const express = require('express');
const router = express.Router();
const {Registration} = require('../controller/identity-controller')

router.post('/register', Registration);

module.exports = router;