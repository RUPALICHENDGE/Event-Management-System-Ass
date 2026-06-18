import express from "express";
import {
  createEvent,
  deleteEvent,
  getAllEvents,
  updateEvents,
  getEventDetails,
  registerForEvent,
  unregisterForEvent,
} from "../controllers/event.controller.js";
import { isAdmin, isAuth } from "../../middleware/auth.js";

const eventRouter = express.Router();

eventRouter.get("/all-event", getAllEvents);
eventRouter.get("/event-details", getEventDetails);
eventRouter.post("/register-event", isAuth, registerForEvent);
eventRouter.post("/unregister-event", isAuth, unregisterForEvent);
eventRouter.post("/create-event", isAdmin, createEvent);
eventRouter.post("/update-event", isAdmin, updateEvents);
eventRouter.delete("/delete-event", isAdmin, deleteEvent);

export default eventRouter;
