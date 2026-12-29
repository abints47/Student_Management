
const express = require('express');
const app = express();
const path  = require('path');
const port = 3000;


app.use(express.static('public'));

app.get('/',(req,res) =>{
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/about', (req,res) => {
    res.send("<h1>About Page</h1>");
})

app.post('/', (req,res) =>{

})

app.listen(port, ()=>{
    console.log(`App listening app  https://localhost: ${port}`);


})