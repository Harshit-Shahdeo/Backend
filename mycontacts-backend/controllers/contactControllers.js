const asynchandler = require("express-async-handler");
const Contact = require("../models/contactModel");



const getContact = asynchandler(async (req, res)=>{
    const contact = await Contact.find({user_id:req.user.User_id});

    res.status(200).json({contact})
});

const postContact = asynchandler(async(req,res)=>{
    console.log("The request body is ",req.body)
    const{name, email,phone} = req.body;
    if(!name||!email||!phone){
        res.status(400);
        throw new Error("All fields are mandatory")
    }

    const contact = await Contact.create({
        user_id:req.user.User_id,
        name,
        email,
        phone
    })
res.status(201).json({contact})
});

const getContactById = asynchandler(async(req,res)=>{
    const contact = await Contact.findById(req.params.id)
    if(!contact){
        res.status(404);
        throw new Error("Contact not found ");
    }
    res.status(200).json(contact)
});

const UpdateContact = asynchandler(async(req,res)=>{
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found ");
    }
   if(contact.user_id.toString() != req.user.User_id){
    res.status(400);
    throw new Error("You're not authorized to update this contact")
   }
    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    )
    res.status(200).json(updatedContact);
});

const deleteContact = asynchandler(async(req, res)=>{
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found ");
    }
    if(contact.user_id.toString() != req.user.User_id){
        res.status(400);
        throw new Error("You are not authorized to delete this conatact")
    }
     await contact.deleteOne({_id:req.params.id})
    res.status(200).json({message: "Contact deleted succesfully"})
});

module.exports = {getContact, getContactById, 
                  postContact, UpdateContact, 
                  deleteContact}