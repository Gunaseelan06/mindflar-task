const express = require("express");
const router = express.Router();
const { signup, login, updateUser, getAllUsers, getUsersExceptCurrent } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

router.post("/signup", signup);
router.post("/login", login);
router.put("/:id", protect, updateUser);
router.get("/", protect, getAllUsers);
router.get("/all-users", protect, getUsersExceptCurrent);

module.exports = router;
