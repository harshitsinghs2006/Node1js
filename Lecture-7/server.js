const express1 = require('express') // WE IMPORT EXPRESS BLUEPRINT

const app = express1(); // HERE APP STORES YOUR EXPRESS FUNCTION

app.get('/', (req, res)=> {
    res.send('Hello to my server') 
})

app.get('/idli', (req, res)=> {
    var customized_idli = {
        name : 'rava idli',
        size : 10,
        is_chutney: true
    }
    res.send(customized_idli);
});

app.get('/chicken', (req, res)=> {
    console.log("Saved");
});

app.post('/items',(req, res)=> {
    res.send('Data is saved');
});

app.listen(3000, () => {
    console.log("sucess");
})  // PORT NUMBER(HOUSE NUMBER)