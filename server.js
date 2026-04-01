const express = require("express")
const app = express()

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hello frome my express app! lalalala"); 
});

app.get("/about", (req, res) => {
    res.send("This is the about web servers");
});

app.get("/hello/:name", (req, res) => {
    res.send(`hello, ${req.params.name}`
)});

app.get("/product/:id", (req, res) => {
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
