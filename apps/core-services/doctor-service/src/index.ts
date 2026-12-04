import express,{Request,Response} from "express"
import cors from "cors"
const app = express();

app.use(cors(
    {
        origin: ['https://localhost:3002', 'https://localhost:3003'],
        credentials: true
    }
))

app.get('/',(req:Request,response:Response)=>{
    response.end("Doctor Endpoints Works")
})
app.listen(8000, () => {
    console.log("Doctor server running on Port : 8000")
})