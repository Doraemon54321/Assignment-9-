const express = require('express');
const router = express.Router();
const rectangleController = require('../controllers/rectangle.controller');

router.get('/', rectangleController.index);

router.post('/', rectangleController.calculatorPerimeter);

module.exports = router;