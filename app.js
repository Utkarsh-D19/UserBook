const express = require("express")
const app = express();
const path = require("path");

const userModel = require('./models/user');

app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, 'public')));


app.get('/', function (req, res) {
    res.render("index")
})

app.get('/read', async function (req, res) {
    let users = await userModel.find()
    res.render("read", { users });
})

app.get('/edit/:userid', async (req,res) =>{
    let user = await userModel.findOne({_id:req.params.userid})
    res.render("edit",{user});
})

app.post('/update/:userid', async (req,res) =>{
    let {name, image, email} = req.body;

    let user = await userModel.findOneAndUpdate({_id:req.params.userid} , {name,image,email}, {new:true})
    res.redirect("/read");
})

app.get('/delete/:id',async (req,res) =>{
    let users = await userModel.findOneAndDelete({_id: req.params.id});
    res.redirect("/read")
})


app.post('/create', async (req, res) => {
    let { name, email, image } = req.body;

    let createdUser = await userModel.create({
        name,
        email,
        image
    });

    res.redirect("/read");

})



// app.get('/create', async function (req, res) {
//     let createdUser = await userModel.create({
//         name: "Anjali",
//         username: "anu@19",
//         email: "anjali@19.com"
//     })
//     res.send(createdUser);
// })

// app.get('/update', async (req, res) => {
//     let updateduser = await userModel.findOneAndUpdate({ username: "utk@19" }, { name: "rishu" }, { new: true })
//     res.send(updateduser)
// })

// app.get('/read', async function(req,res){
//     let users = await userModel.find()
//     res.send(users);
// })

// app.get('/delete', async (req,res)=>{
//     let users = await userModel.findOneAndDelete({userrname : "utk@19"});
//     res.send(users);
// })

app.listen(3000);
