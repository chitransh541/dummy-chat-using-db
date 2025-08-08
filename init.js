const mongoose = require("mongoose");
const Chat = require("./Models/chat.js");

main()
   .then(()=>{
    console.log("connection successful");
   })
   .catch((err)=>console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
} 
let allchats = [
    {
        from:"pranjul",
        to:"riti",
        message:"No homecoming",
        created_at:new Date(),
    },
    {
        from:"pranjul",
        to:"Bhaiya",
        message:"send me some dry fruits",
        created_at:new Date(),
    },
    {
        from:"Riti",
        to:"Pranjul",
        message:"Give me my gift",
        created_at:new Date(),
    },
    {
        from:"pranjul",
        to:"Family",
        message:"Hey i got placed",
        created_at:new Date(),
    },
    {
        from:"pranjul",
        to:"Shivam Bhaiya",
        message:"I got the best placement",
        created_at:new Date(),
    }
]

Chat.insertMany(allchats);