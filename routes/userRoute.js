const express=require("express");
const { registerUSer, getUser, loginUser } = require("../controllers/userController");
const validationToken = require("../middleware/validationOfToken");
const router=express.Router();

router.route("/register").post(registerUSer)
router.route("/login").post(loginUser)
router.route("/user").get(validationToken,getUser)
// .post(createUSer)

// router.route("/:id").get(getUSerByID).put(updateUserById).delete(deleteUserById)

module.exports=router;