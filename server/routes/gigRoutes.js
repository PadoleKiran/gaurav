import express from "express";
import { verifyToken } from "../middleware/jwt.js";
import { createGig, deleteGig, getGig, getGigs } from "../controllers/gigController.js";

const router = express.Router();

//CREATE A GIG
router.post("/", verifyToken, createGig);

//DELETE A GIG
router.delete("/:id", verifyToken, deleteGig);

//GET A GIG
router.get("/single/:id", verifyToken, getGig);

//GET ALL GIGS
router.get("/", verifyToken, getGigs);



export default router;