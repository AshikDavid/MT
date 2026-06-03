const router = require('express').Router;
const  { getMe, updateMe }=require("../controllers/userController.js");



router.get("/me", getMe);
router.put("/me", updateMe);

export default router;
