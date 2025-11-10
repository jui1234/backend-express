const express=require("express");
const { getContact, createContact, updateContact, getContactById, deleteContact } = require("../controllers/contactController");
const router=express.Router();
const validationToken = require("../middleware/validationOfToken");
router.use(validationToken)
router.route("/").get(getContact).post(createContact)

router.route("/:id").get(getContactById).put(updateContact).delete(deleteContact)

module.exports=router;