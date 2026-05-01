import express from "express";
import {
  submitContact,
  getContacts,
  handleContact,
} from "../controllers/contactController.js";
import authUser from "../middlewares/authUser.js";
import authSeller from "../middlewares/authSeller.js";

const contactrouter = express.Router();

// POST /api/contact/contactbyuser (authenticated users)
contactrouter.post("/contactbyuser", authUser, submitContact);

// GET /api/contact/ (seller only) - list messages
contactrouter.get("/", authSeller, getContacts);

// PATCH /api/contact/:id/handle (seller only) - mark handled
contactrouter.patch("/:id/handle", authSeller, handleContact);

export default contactrouter;
