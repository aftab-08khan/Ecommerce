import 'dotenv/config'

const  reqiredVariables =  ['MONGODB_URI']


for (const variable of reqiredVariables){
    
    if(!process.env[variable]) throw new  Error(`Missing environment variables :${variable}`)
}



export const env = {
    PORT : Number(process.env.PORT) || 5000,
    NODE_ENV : process.env.NODE_ENV || 'development',
    CLIENT_URL : process.env.CLIENT_URL || 'http://localhost:3000',
    MONGODB_URI : process.env.MONGODB_URI
}