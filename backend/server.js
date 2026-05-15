import app from "./src/app.js";
import dotenv from 'dotenv';
import connectDB from "./src/config/databse.js";
dotenv.config()

const PORT = process.env.PORT || 3000;

const init = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

init();