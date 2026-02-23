const express = require("express");
const {
  userRegisterController,
  userLoginController,
  logoutController,
} = require("../controllers/auth.controller");
const { authMiddleware } = require("../middlewares/auth.middleware");
const router = express.Router();

/* POST /api/auth/register */
router.post("/register", userRegisterController);

/* POST /api/auth/login */
router.post("/login", userLoginController);

router.post("/logout", authMiddleware, logoutController);

module.exports = router;
