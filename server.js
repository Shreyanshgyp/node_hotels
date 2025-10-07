const express = require('express')
const app = express();
const db =require('./db')

const bodyParser = require('body-parser');
app.use(bodyParser.json()); //req.body 

const Person = require('./models/Person');
const MenuItem = require('./models/MenuItem');




app.get('/', (req, res) => {
  res.send('Welecome to my hotel')
})

// POST route to add a person
app.post('/person', async(req, res) =>{
  try{
    const data = req.body// assiming the request body contains the person data

    //Create a new person  document using the mongoose model
     const newPerson = new Person(data); // <-- ✅ Fix: create new instance

    const response = await newPerson.save();
    console.log('data saved');
    res.status(200).json(response);
  }
  catch(err){
    console.log(err);
    res.status(500).json({error:'Interal server error'});
    
  }
})

// Get method to get the person
app.get('/person', async (req, res) => { // <-- Correct path is '/person'
  try {
    const data = await Person.find();
    console.log('data fetched');
    res.status(200).json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal server error' }); // <-- Fix typo
  }
})

// POST route to add a Menu Item
app.post('/menu', async (req, res) => {
  try {
    const data = req.body;  // expecting menu item data from request body

    const newMenu = new MenuItem(data);

    const response = await newMenu.save();
    console.log('data saved');
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET route to fetch all Menu Items
app.get('/menu', async (req, res) => {
  try {
    const data = await MenuItem.find();
    console.log('data fetched');
    res.status(200).json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});


app.listen(3000, ()=>{
    console.log('listening on port no 3000');
})