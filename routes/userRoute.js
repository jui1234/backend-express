const express=require("express");
const { registerUSer, getUser } = require("../controllers/userController");
const router=express.Router();

router.route("/register").post(registerUSer)
router.route("/user").get(getUser)
// .post(createUSer)

// router.route("/:id").get(getUSerByID).put(updateUserById).delete(deleteUserById)

module.exports=router;