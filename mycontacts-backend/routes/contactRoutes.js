const express = require('express')
const router = express.Router()
const {
    getContact,
    getContactById,
    postContact,
    UpdateContact,
    deleteContact
} = require('../controllers/contactControllers')
const validateToken = require("../middlewares/validateTokenHandler");

router.use(validateToken);

router.route("/").get(getContact)


router.route("/").post(postContact)

router.route("/:id").get(getContactById)

router.route("/:id").put(UpdateContact)

router.route("/:id").delete(deleteContact)

module.exports = router
