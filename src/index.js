import connectDB from "./db/connectdb.js";
import dns from 'node:dns';
import dotenv from "dotenv";

dns.setServers(['8.8.8.8', '8.8.4.4']);

dotenv.config({
    path: "./env"
});


connectDB();