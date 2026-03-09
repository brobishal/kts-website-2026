const express = require('express');
const router = express.Router();
const {userLogin, userLogout,forgotPassword,resetPassword, userAuthorization} = require('../controller/user.controller');

router.post("/login",userLogin);
router.post("/logout",userLogout);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:id/:token", resetPassword);
router.post("/user-authorization",userAuthorization)

module.exports = router;


