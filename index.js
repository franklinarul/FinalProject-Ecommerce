const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const app = express()
const cloudinary = require("./cloudinary")
const Razorpay =require("razorpay")
const crypto = require("crypto");
const { error } = require("console")
const { request } = require("http")
const { send } = require("process")
app.use(cors())
app.use(express.json())





mongoose.connect("mongodb+srv://franklinaruluser-3:3RKvRZjYyNtbbpLP@cluster0.878kf9l.mongodb.net/Todays-Deal?retryWrites=true&w=majority&appName=Cluster0").then(()=>{
    console.log("datanbase connect")
}).catch(()=>{
    console.log("failed to connect")
})


const deals = mongoose.model("deals",{img:String,P:String,h1:String},"productsCollections")
const homeappliance = mongoose.model("homeappliance",{name:String,cprice:String,oprice:String,ratings:String,image:String},"HomeAppliancecollections")
const AudioVedio = mongoose.model("AudioVedio",{name:String,cprice:String,oprice:String,ratings:String,image:String},"AudioVediocollections")
const Airconditioner = mongoose.model(
  "Airconditioner",
  {
    name: String,
    cprice: String,
    oprice: String,
    ratings: String,
    image: String
  },
  "Airconditionercollections"
);
const Kitchenappliance = mongoose.model(
  "Kitchenappliance",
  {
    name: String,
    cprice: String,
    oprice: String,
    ratings: String,
    image: String
  },
  "Kitchenappliancecollections"
);
const Refrigerator = mongoose.model(
  "Refrigerator",
  {
    name: String,
    cprice: String,
    oprice: String,
    ratings: String,
    image: String
  },
  "Refrigeratorcollections"
);

const Todays_deal = mongoose.model("Todays_deal",{
     
    name: String,
    cprice: String,
    oprice: String,
    ratings: String,
    image: String
  },"Todays_dealcollection");

const Userinfo = mongoose.model("Userinfo",{
    name:String,
    emailid:String,
},"Userinfo_colletion") 
const cartdata = mongoose.model("cartdata",{
    email:String,
    name: String,
    cprice: String,
    oprice: String,
    ratings: String,
    image: String,
    count:Number
},"Cartdata_collection")
app.post("/todaysdeal", async function(req,res){
    try{
const img_url = req.body.value.image
    const cloudinary_res =  await cloudinary.uploader.upload(img_url,{
        folder:"/product-img"
    })
    console.log(cloudinary_res.url)
    const{name,cprice,oprice,rating}=req.body.value
    const img =cloudinary_res.url 
   const newproductlist = new Todays_deal(
    {
           name:name,
            cprice:cprice,
            oprice:oprice,
            ratings:rating,
            image:img,

   }
);
newproductlist.save().then(()=>{
    console.log("todaysdealsaved")
})
    }
    catch(error){
 console.log(error)
    }
})

app.get("/rectodaysdeal",function(req,res){
    Todays_deal.find().then((data)=>{
    res.send(data)
}).catch(()=>{
    console.log("failed to rec")
})
})

app.get("/recdata",function(req,res){
    
deals.find().then((data)=>{
    res.send(data)
}).catch(()=>{
    console.log("failed to rec")
})
})


app.get("/submit",function(){
    console.log("hello franklin arul");
})

app.post("/add",function(req,res){
 
})

app.post("/uplodincloudinary", async function(req,res){
    try{
const img_url = req.body.value.img
    const cloudinary_res =  await cloudinary.uploader.upload(img_url,{
        folder:"/product-img"
    })
    console.log(cloudinary_res.url)
       const {name,count} =req.body.value
    const img =cloudinary_res.url 
   const newproductlist = new deals(
    {
        img:img,
        P:count,
        h1:name,

   }
);
newproductlist.save().then(()=>{
    console.log("saved")
})
    }
    catch(error){
 console.log(error)
    }
})

app.get("/rechomeappliance",function(req,res){
homeappliance.find().then((data)=>{
    res.send(data)
})
.catch((error)=>{
    console.log(error)
})
})

app.post("/submithomeapppliance",async function(req,res){
    try{
     const img_url = req.body.value.image
        const cloudinary_uplod = await cloudinary.uploader.upload(img_url,{
            folder:"/Audiovedio"
        })
        const image = cloudinary_uplod.url
    const{name,cprice,oprice,rating,}=req.body.value
    const newhomeappliance = new homeappliance(
        {
            name:name,
            cprice:cprice,
            oprice:oprice,
            ratings:rating,
            image:image,
        }
    )
     newhomeappliance.save().then(()=>{
        console.log("home appliance saved")
     })
    }
    catch{

    }
 
})

app.post("/Audiovediouplode",async function(req,res){

    try{
        const img_url = req.body.value.image
        const cloudinary_uplod = await cloudinary.uploader.upload(img_url,{
            folder:"/Audiovedio"
        }) 
        const{name,cprice,oprice,rating}=req.body.value
        const img =  cloudinary_uplod.url
        const newproduct = new AudioVedio({
             name:name,
            cprice:cprice,
            oprice:oprice,
            rating:rating,
            image:img,
        })
        newproduct.save().then(()=>{
            console.log("Audiovediouplode")
        })
    }
    catch(error){
        console.log(error)
    }

})

app.get("/recaudiovedio",function(req,res){
    AudioVedio.find().then((data)=>{
        res.send(data)
    })
})

app.post("/Airconditioner",async function(req,res){
    try{
       const img_url = req.body.value.image
       const cloudinary_uplod = await cloudinary.uploader.upload(img_url,{
        folder:"/airconditionerimg"
       })
       const {name,cprice,oprice,rating} = req.body.value
       const img = cloudinary_uplod.url
       console.log("img url is",img)
       const newproduct = new Airconditioner({
            name:name,
            cprice:cprice,
            oprice:oprice,
            ratings:rating,
            image:img,
       });
       newproduct.save().then(()=>{
        console.log("Airconditionerproduct saved")
       })
    }
    catch(error){
         console.log(error)
    }
})

app.get("/recairconditioner",function(req,res){
    Airconditioner.find().then((data)=>{
         res.send(data)
    })
})

app.post("/Kitchenappliances",async function(req,res){
 try{
     const img_url = req.body.value.image
     const cloudinary_uplod = await cloudinary.uploader.upload(img_url,{
        folder:"/Kitchenappliances"
     })
     const {name,cprice,oprice,rating} = req.body.value
     const img =  cloudinary_uplod.url


     const newproduct = new Kitchenappliance({
            name:name,
            cprice:cprice,
            oprice:oprice,
            rating:rating,
            image:img,
     })
     newproduct.save().then(()=>{
        console.log("savedkitchenappliances")
     })
 }
 catch{

 }
})

app.get("/reckitchenappliances",function(req,res){
    Kitchenappliance.find().then((data)=>{
        res.send(data)
    })
})


app.post("/Kitchenappliances",async function(req,res){
    try{
    const img_url = req.body.value.image
    const cloudinary_uplod = await cloudinary.uploader.upload(img_url,{
        folder:"/Kitchenappliances"
    })
    const {name,cprice,oprice,rating} = req.body.value
     const img =  cloudinary_uplod.url

     const newproduct = new Kitchenappliances({
            name:name,
            cprice:cprice,
            oprice:oprice,
            rating:rating,
            image:img,
     })
     newproduct.save().then(()=>{
        console.log("kitchenappliances saved")
     })
    }
    
 catch (error){
  console.log(error)
}
})

app.post("/Refrigerator",async function(req,res){
    try{
        
    const img_url = req.body.value.image
    const cloudinary_uplod = await cloudinary.uploader.upload(img_url,{
        folder:"/Refrigerator"
    })
     const {name,cprice,oprice,rating} = req.body.value
     const img =  cloudinary_uplod.url

     const newproduct = new Refrigerator({
            name:name,
            cprice:cprice,
            oprice:oprice,
            ratings:rating,
            image:img,
     })
     newproduct.save().then(()=>{
        console.log("refigirator saved")
     })
    }
    catch{

    }
})
app.get("/recRefirigirator",function(req,res){
    Refrigerator.find().then((data)=>{
          res.send(data)
    })
})
app.post("/payment",function(req,res){
    console.log(req.body.amount)
    try{
         const razarpayinstance = new Razorpay({
            key_id:"rzp_test_RRdJkC9EV7YKIh",
            key_secret:"X7d5TAw3gvriqGxvlNFK8c7x"
         });
         const options ={
            amount:req.body.amount * 100,
            currency:"INR",
            receipt:crypto.randomBytes(10).toString("hex")
         };
         razarpayinstance.orders.create(options,(error,order)=>{
            if(error){
                console.log(error)
            };
            res.status(200).json({data:order})
         })
    }
    catch(error){
 console.log(error)
    }
});


app.post("/verify",(req,res)=>{
    console.log("verifyed")
 try{
       const {razorpay_payment_id,razorpay_order_id,razorpay_signature}=req.body;

    const expectdsign = crypto.createHmac("sha256","X7d5TAw3gvriqGxvlNFK8c7x").update(razorpay_order_id+'|'+razorpay_payment_id).digest("hex");
    console.log(expectdsign)
    console.log(razorpay_signature)

    if(expectdsign === razorpay_signature){
        res.send(true)
    }else{
        res.send(false)
    }
 }
 catch(error){
      console.log(error)
 }
})

app.post("/signinuser",function(req,res){
    const username =req.body.username
    const email = req.body.email
    const newuser = new Userinfo({
        name:username,
        emailid:email,
    })
    newuser.save().then(()=>{
        console.log("usersaved")
    })
})
app.post("/addincart",function(req,res){
    const{name,cprice,oprice,rating,image}=req.body.data
    const emailid = req.body.email
    console.log(emailid)
    const newcart = new cartdata({
            email:emailid,
            name:name,
            cprice:cprice,
            oprice:oprice,
            ratings:rating,
            image:image,
            count:1
    })
    newcart.save().then(()=>{
        console.log("cartsaved")    
    })
})
app.post("/getcartdata",function(req,res){
      
        const emailid = req.body.email
       cartdata.find({email:emailid}).then((data)=>{
             res.send(data)
      })
})
app.post("/getusername",function(req,res){
    const username = req.body.email
    console.log(username)
    Userinfo.findOne({emailid:username}).then(function(data){
        res.send(data)
    })
})

app.post("/updatecart",function(req,res){
   const count=req.body.count
   const _id=req.body.id
    cartdata.findByIdAndUpdate(_id,
       { $set: { count: count } },
        {new:true}
    ).then(updated => {
        console.log("Updated Cart:");
    })
})
app.delete("/removedata/:index",function(req,res){
    id=req.params.index
    console.log(id)
    cartdata.deleteOne({_id:id}).then(()=>{
        console.log("data deleted")
    })
})
app.listen(5000,function(){
    console.log("server start")
})