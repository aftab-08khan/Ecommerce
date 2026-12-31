
import 'dotenv/config'
import app from './app.js'
import connectDatabase from './config/database.js'
const PORT = process.env.PORT || 5000

const startSerer  = async ()=>{
 try{
   await connectDatabase()
 const server = app.listen(PORT, ()=>{
    console.log(`Server running on PORT ${PORT}`);
    console.log(`Environment ${process.env.NODE_ENV}`);
    console.log(`API : http://localhost:${PORT}/api/v1`);
    return server;

 })
 }catch(error){
    console.error('Failed :', error.message);
    process.exit(1)
    

 }




}
startSerer()