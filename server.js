
require('dotenv').config();

const app = require("./src/app")
const connectDB = require("./src/config/database")

console.log('MONGO_URI from env:', process.env.MONGO_URI);

connectDB();

app.listen(3000, ()=>{
    console.log("server is running")
})