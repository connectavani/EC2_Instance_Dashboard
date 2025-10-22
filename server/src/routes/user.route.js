// import express from 'express';
// import {
//   registrationsUser,
//   loginUser,
//   logoutUser,
//   updateAccessToken,
//   forgotPassword,
//   resetPasswordWithLink,
//   getResetPasswordPage,
//   getAllUser,
//   getUserById,
// } from '../controllers/user.controller.js';
// import { isAuthenticated } from '../middleware/auth.js';
// import { registrationValidation } from '../validations/user.validations.js';
// import validate from '../middleware/validate.js';

// const userRouter = express.Router();

// userRouter.post(
//   '/registration',
//   validate(registrationValidation),
//   registrationsUser,
// );

// userRouter.post('/login', loginUser);

// userRouter.get('/logout', isAuthenticated, logoutUser);

// userRouter.get('/refresh', updateAccessToken);

// userRouter.post('/forgotPassword', forgotPassword);

// userRouter.post('/resetPassword/:token', resetPasswordWithLink);

// userRouter.get('/form/resetPassword/:token', getResetPasswordPage);

// userRouter.get('/', getAllUser);

// userRouter.get('/:userId', getUserById);

// export default userRouter;
