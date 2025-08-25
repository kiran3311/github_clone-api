const {createclient, getallclients} = require("../controllers/client.controller")
const express = require("express")
const router = express.Router()
const authMiddleware = require('../middleware/authMiddleware');


router.post('/createClient',authMiddleware(['admin'] ), createclient )
router.get('/getAllClients', authMiddleware(['admin', 'user']), getallclients)


module.exports = router;