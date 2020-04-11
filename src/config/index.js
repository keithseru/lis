import dotenv from 'dotenv';

dotenv.config();

const config = {
  "dbUri": process.env.DB_URI,
  "jwtSecret": process.env.JWT_SECRET,
  "mapKey": process.env.MAP_KEY
}

export default config;
