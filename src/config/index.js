import dotenv from 'dotenv';

dotenv.config();

const config = {
  dbUri: process.env.DB_URI,
  hostUri: process.env.HOST_URI,
  jwtSecret: process.env.JWT_SECRET,
  mapKey: process.env.MAP_KEY,
  mailPort: process.env.MAIL_HOST,
  mailPort: process.env.MAIL_PORT,
  mailUser: process.env.MAIL_USER,
  mailPassword: process.env.MAIL_PASSWORD,
}

export default config;
