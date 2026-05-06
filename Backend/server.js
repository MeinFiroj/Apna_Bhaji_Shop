import { config } from 'dotenv';
import app from './src/app.js';
import dbConnection from './src/db.js';
config()

const PORT = process.env.PORT;



dbConnection()
app.listen(PORT, ()=>{
    console.log(`server is running on port ${PORT}`)
})