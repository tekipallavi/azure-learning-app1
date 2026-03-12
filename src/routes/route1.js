const express = require('express');
const router = express.Router();

router.get('/getapi', (req, res) => {
    res.send('get is working in azure')
})

router.post('/postapi', (req, res) => {
    res.send('get is working in azure')
})

module.exports =  router;