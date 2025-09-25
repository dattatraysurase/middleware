import express from "express";
import postlogin from "./controller/auth.control.js";
import user from "./data.js";




const app = express();

const port = 3000;

// middleware

app.use(express.json());  // post method use karnyasathi he don middle ware lagtat
app.use(express.urlencoded({ extended: true }));   // post method use karnyasathi he don middle ware lagtat



// middle ware function

const verifyuser = (req, res, next) => {
     try {
          // check username & password
          
          let { username, password } = req.body;

           let findeduser= user.find((user)=>user.username === username && user.password === password)

           if(!findeduser){
              return res.json({message:"please create account"})
           }
            
           next();

       }
      catch (error) {
           return res.json({ message: error.message });
     }
}

// app.use(verifyuser);  run for all route jitke bhi route astil tya saglyana apply hoto




// routes

app.post("/login",verifyuser,postlogin); // jar single route sathi use karaycha assel tar ass lihayach



app.get("/health",(req,res)=>{
     res.send({data:null,message:"server is healthy"})
})



app.listen(port,()=>{
    console.log("server is running")
})