const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");


//@desc Get all contacts
//@route Get /api/contacts
//@access private
const getContacts = asyncHandler(async (req, res) => {
    const contacts = await Contact.find({ user_id: req.user.id });
    res.status(200).json(contacts)
})

//@desc Create new contact
//@route Post /api/contacts
//@access private
const createContact = asyncHandler(async (req, res) => {
    const { name, email, age } = req.body;
    if (!name || !email || !age) {
        res.status(400);
        throw new Error("All fields are required.");
    };

    const contact = await Contact.create({
        name,
        email,
        age,
        user_id: req.user.id
    });

    res.status(201).json(contact);
});


//@desc Get single contact with id
//@route Get /api/contacts/:id
//@access private
const getContactWithId = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    };
    res.status(200).json(contact)
});

//@desc Update contact with id
//@route Put /api/contacts/:id
//@access private
const updateContactWithId = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    };

    if (contact.user_id.toString() !== req.user.id) {
        res.status(403);
        throw new Error("User don't have permission to update other user contacts");
    };

    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new: true}
    );

    res.status(200).json(updatedContact);
});

//@desc Delete contact with id
//@route Delete /api/contacts/:id
//@access private
const deleteContactWithId = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    };

    if (contact.user_id.toString() !== req.user.id) {
        res.status(403);
        throw new Error("User don't have permission to update other user contacts");
    };

    await Contact.findByIdAndDelete(req.params.id);

    res.status(200).json(contact);
});


module.exports = {
    getContacts, 
    createContact, 
    getContactWithId,
    updateContactWithId,
    deleteContactWithId,
};