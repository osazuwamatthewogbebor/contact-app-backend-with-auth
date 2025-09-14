const express = require("express");
const router = express.Router();
const validateToken = require("../middleware/validateTokenHandler");


const { 
    getContacts, 
    createContact, 
    getContactWithId, 
    updateContactWithId, 
    deleteContactWithId 
} = require("../controllers/contactController");

router.use(validateToken);
router.route("/")
    .get(getContacts)
    .post(createContact);

router.route("/:id")
    .get(getContactWithId)
    .put(updateContactWithId)
    .delete(deleteContactWithId)


module.exports = router;