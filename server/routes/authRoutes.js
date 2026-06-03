const router = require('express').Router;
const { login, register }= require("../controllers/authController.js");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

export default router;
