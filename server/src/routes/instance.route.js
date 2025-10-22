import express from 'express';
import { getInstances } from '../controllers/instances.controller.js';


const instanceRouter = express.Router();

instanceRouter.get('/', getInstances);

export default instanceRouter;
