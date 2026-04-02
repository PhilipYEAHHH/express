const express = require("express")
const app = express()
const PORT = 3000;
app.use(express.json())

app.get("/", (req, res) => {
    res.send("Hello frome my express app! lalalala"); 
});

app.post("/users", (req,res)=> {
    console.log(req.body);
    const {name, age, eamil, isAdmin} = req.body

    res.send(`Hello, ${name}, you are ${age}, your email is ${eamil} and you are a ${isAdmin}`)
});

app.post("/tasks", (req,res)=> {
    console.log(req.body);
    const {titel, urgency} = req.body

    res.send(`You ned to ${titel} and it is ${urgency} priorety`)
});

app.post("/products", (req,res)=> {
    console.log(req.body);
    const {name, price} = req.body

    res.send(`the product name is ${name} and costs ${price} kr`)
});

app.get("/about", (req, res) => {
    res.send("This is the about web servers");
});

app.get("/hello/:name", (req, res) => {
    res.send(`hello, ${req.params.name}`
)});

app.get("/>/:id", (req, res) => {
    res.send(`You are looking for ${req.params.id}`)
})

app.get("/users", (req, res) => {
    res.send("Frank, Leo, Philip, Alex");
});

app.get("/messages", (req, res) => {
    res.send("Hello there");
});

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});
