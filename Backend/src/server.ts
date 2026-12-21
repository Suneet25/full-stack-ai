import { loadEnv } from "./env";
import express from "express";
import cors from "cors";
import { structuredOutput } from "./structured-output";
loadEnv()


const app = express()


app.use(cors({
    origin:"http://localhost:3000",
    credentials:false,
    methods:["POST","GET","DELETE","PUT","PATCH"],
    allowedHeaders:["content-type","Authorization"]
}))

app.use(express.json());

app.post("/ask",async(req,res)=>{
    try {
        const {query} = req?.body ?? {}
        
        if(!query || !String(query.trim())) {
            return res.status(400).json({error:"Please enter valid query!"})
        }
        console.log("alkdlaksdlkasd",query);

        const result = await structuredOutput(query);
        
        res.status(200).json({status:"Success",result})
        
    } catch (error) {
        res.status(500).json({error:"Something went wrong , cant generate anything currently, please try again!"})
    }
})

app.get("/",(req,res)=>{
    res.send("Server is running. Welcome!")
})

app.listen(5001,()=>{
    console.log("Server is running on port 5001");
    
})

