const {uploadCode, uploadData, downloaddata,findclintbyproduct, getAllProjects, getProjectHierarchy, downloadMultipleData} = require('../controllers/upload.controller.js');
const authMiddleware = require('../middleware/authMiddleware');
const express = require('express'); 
const router = express.Router();
router.post('/upload',authMiddleware(["admin", "user"]), uploadData);
router.get('/downloadfile/:id', downloaddata)
router.post('/getclientsbyproduct', authMiddleware(["admin", "user"]), findclintbyproduct)
router.get('/getAllProjects', authMiddleware(["admin", "user"]), getAllProjects)
router.get('/getProjectHierarchy', authMiddleware(["admin", "user"]), getProjectHierarchy)
router.post('/downloadMultiFiles', authMiddleware(["admin", "user"]), downloadMultipleData)


module.exports = router;