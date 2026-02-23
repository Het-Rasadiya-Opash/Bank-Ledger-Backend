const express = require("express");
const { authMiddleware } = require("../middlewares/auth.middleware");
const {
  createAccountController,
  getAccountBalanceController,
  getUserAccountsController,
} = require("../controllers/account.controller");
const router = express.Router();

/**
 * - POST /api/accounts/
 * - create a new Account
 * - protected route
 */

router.post("/", authMiddleware, createAccountController);

/**
 * - GET /api/accounts/
 * - Get all accounts of the logged-in user
 * - Protected Route
 */
router.get("/", authMiddleware, getUserAccountsController);

/**
 * - GET /api/accounts/balance/:accountId
 */
router.get("/balance/:accountId", authMiddleware, getAccountBalanceController);

module.exports = router;
