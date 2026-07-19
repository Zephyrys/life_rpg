// Import app
const app = require('./app')

// IMPORT DB CONNECT
const connectDB = require('./config/db')

// Creating server port
const PORT = 3000


const startServer=async()=>
{
    try{
        // CONNECTING TO DB
        await connectDB()

        // Listening to the PORT
        app.listen(PORT, ()=>{
            console.log(`Server started on port: ${PORT}`)
        })
    }
    catch(error){
            console.log(error)
            process.exit(1);
    }
}

startServer();