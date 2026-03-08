const express = require("express");
const router = express.Router();

const{registerUser, loginUser, currentUser} =
 require("../controllers/userController");
const validateToken = require("../middlewares/validateTokenHandler");


router.route("/register").post(registerUser);

router.route("/user").post(loginUser);

router.route("/current").get(validateToken,currentUser); 

module.exports = router