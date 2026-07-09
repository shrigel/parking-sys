import express from "express";
import UserController from "../controller/UserController.js";
import Authenticate from "../middleware/Authenticate.js";
import ParkController from "../controller/ParkController.js";

const router = express.Router();

//Login route
router.post("/login", UserController.login);

//User routes
router.get("/user/me", Authenticate, UserController.me);
router.post("/user", UserController.create);
router.post("/user/register", UserController.register);
router.get("/user", UserController.get);
router.get("/user/:id", UserController.detail);
router.put("/user/:id", UserController.update);
router.delete("/user/:id", UserController.delete);

//Parking routes
router.post("/parking", Authenticate, ParkController.order)
router.get("/parking", Authenticate, ParkController.get)
router.put("/parking/:id", Authenticate, ParkController.update)
router.delete("/parking/:id", Authenticate, ParkController.cancel)

export default router;