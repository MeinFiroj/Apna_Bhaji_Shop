import mongoose from "mongoose";


const dbConnection = async () => {
    try {
         
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Database connected successfully')
    } catch (error) {
        console.log('Unsuccessful in Database conncetion', error)
    }
}

export default dbConnection