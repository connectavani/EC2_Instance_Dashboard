import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { syncAllRegions } from './regions.js';
import cron from 'node-cron';

dotenv.config();

const dbUrl = process.env.DB_URL || '';

const connectDB = async () => {
  try {
    await mongoose.connect(dbUrl).then((data) => {
      console.log(`✅ DataBase connected success ${data.connection.host}`);
    });
    // run initial
    await syncAllRegions();

    //  Schedule every 1 minutes to fetch ec2 service metadata the real time data form aws server 
    cron.schedule('*/1 * * * *', syncAllRegions);
  } catch (error) {
    console.log('❌ ' + error.message);
    setTimeout(connectDB, 5000);
  }
};

export default connectDB;
