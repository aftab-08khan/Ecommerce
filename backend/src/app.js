import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import morgan from 'morgan'
const app = express();
app.use(helmet());
app.use(cors({
    origin : process.env.ClIENT_URL || "http://localhost:3000",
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