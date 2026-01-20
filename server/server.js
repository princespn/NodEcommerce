
process.on('uncaughtException', (err) => {
    console.error(`Uncaught Exception: ${err.message}`);
    process.exit(1);
});

require('dotenv').config();

const app = require('./app');
const connectDatabase = require('./config/database');
const cloudinary = require('cloudinary').v2;

const PORT = process.env.PORT || 4001;

connectDatabase();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const server = app.listen(PORT, () => {
    console.log(
        `PetShop Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`
    );
});

process.on('unhandledRejection', (err) => {
    console.error(`Unhandled Rejection: ${err.message}`);
    server.close(() => {
        process.exit(1);
    });
});
