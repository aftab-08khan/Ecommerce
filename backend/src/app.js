import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import morgan from 'morgan'
import { env } from './config/env.js'
const app = express();
app.use(helmet());
app.use(cors({
    origin : env.CLIENT_URL ,
    credentails : true,

}))

app.use(express.json({
    limit : '10kb'
}))

app.use(express.urlencoded({
    extended : true,
}))
if(process.env.NODE_ENV === 'development'){
    app.use(morgan)
}
app.get('/api/v1/health', (req , res)=>{
    res.status(200).json({
        success : true,
        message : 'Server is running'
    })
})

export default app;