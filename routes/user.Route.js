const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { createuser, loginuser, getAllUsers , logoutuser, changepassword, updateUserAccessBulk, deleteuserbyid, updateuserbyid} = require('../controllers/user.controller')

router.post('/loginuser', loginuser);
router.post('/createuser',authMiddleware(["admin"]), createuser);
router.get('/getallusers', authMiddleware(["admin"]), getAllUsers);
router.get('/logoutuser/:id', logoutuser);
router.post('/changepassword/:id',authMiddleware(["admin", "user"]), changepassword);
router.put('/updateaccess',authMiddleware(["admin"]), updateUserAccessBulk);
router.delete("/deleteuserbyid/:id", authMiddleware(["admin"]), deleteuserbyid);
router.put('/edituserbyid/:id',authMiddleware(["admin"]), updateuserbyid);





module.exports = router;