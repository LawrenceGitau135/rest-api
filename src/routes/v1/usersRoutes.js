import express from "express"

import {getAllUsers, getUserById, createUser, upadateUser, deleteUser} from "../../contollers/UsersController.js"

const router = express.Router();

// this is where our endpoints will go to
router.get("/", getAllUsers);

router.get("/:id", getUserById);

router.post("/", createUser);

router.put("/:id", upadateUser);

router.delete("/:id", deleteUser);

export default router;

// app.get("/api/v1/users", (req, res) => {
//     res.status(200).send("this is the list of users")
// });

// app.post("/api/v1/users", (req, res) => {
//     res.status(201).json({message:"message created successfully"})
// });

// app.put("/api/v1/users/:id", (req, res) => {
//     res.status(200).json({message:"user updated successfully"})
// })

// app.delete("/api/v1/users/:id", (req, res) => {
//     res.status(200).json({message:"user deleted successfully"})
// })