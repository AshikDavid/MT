const mongoose = require('mongoose');

const connectDB = async () =>{
    try{
        const mongoURL = process.env.MONGO_URL
        const conn = await mongoose.connect(mongoURL)
        console.log("Database Connected")
    }
    catch(error){
        console.log(`Database Connection error: ${error.message}`)
        process.exit(1)
    };
};

module.exports= connectDB