const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { createproduct, getallproducts } = require('../controllers/product.controller')


router.post('/createproduct', authMiddleware(["admin"]), createproduct);
router.get('/getallproducts', authMiddleware(["admin", "user"]), getallproducts);


module.exports = router;