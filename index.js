const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
main()
  .then(() => console.log("✅ MongoDB Connection Successful"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/postsDB");
}
const postSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
const Post = mongoose.model("Post", postSchema);



app.get('/',(req,res)=>{
    res.render("index");
});


app.get('/read', async (req,res)=>{
    let users = await userModel.find();
    res.render("read",{users});
});

app.get('/edit/:userid',async(req,res)=>{
    let users = await userModel.findOne({_id:req.params.userid});
    res.render("edit",{users});
});

app.get('/delete/:id',async(req,res)=>{
    let users = await userModel.findOneAndDelete({_id:req.params.id});
    res.redirect("/read");
});


app.get('/update/:userid',async(req,res)=>{
    let {name,email,password}=req.body;
    let users = await userModel.findOne({_id:req.params.userid},{
        name,
        email,
        password
    });
    res.render("edit",{users});
});



app.post('/create', async(req,res)=>{
    let { name,email,password }=req.body;
    let createuser =  await userModel.create({
        name,
        email,
        password
    });
    res.redirect("/read");
});

app.listen(3045, () => {
  console.log(`🚀 Server listening on http://localhost:${3045}`);
});
