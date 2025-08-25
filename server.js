const express = require('express');
const dotenv = require('dotenv');
const app = express();
dotenv.config();

const ExpressError = require('./ExpressError.js');  

const port = process.env.PORT || 3000;


app.get('/test',(req,res)=>{
  const {token} = req.query;
  if(token == "TejasMehar"){
    res.status(200).send("Congradulations! You have passed the token");
  }else{
      throw new ExpressError("This is an error", 400);
  }

});

////For handleling normal error we can use 
// throw new Error("This is an error"); 
// Express Automaticall The next function


//If We want to handle the Async error we have to use next function
// next(new Error("This is an async error")); like this



app.use((err,req,res,next)=>{
  const {status = 500, message = "Something went wrong"} = err;
  res.status(status).send(message);
})

app.use((req,res)=>{
    res.status(404).send('Page Not Found');
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});