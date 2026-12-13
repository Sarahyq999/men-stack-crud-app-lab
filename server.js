const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const Coffee = require('./models/coffee.js');

const app = express();

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: false }));
app.use(methodOverride('_method'));
app.use(express.static('public'));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(error => console.log(error.message));

app.get('/', (req, res) => {
  res.render('index.ejs');
});

app.get('/coffees', async (req, res) => {
  const allCoffees = await Coffee.find();
  res.render('coffees/index.ejs', {
    coffees: allCoffees
  });
});

app.get('/coffees/new', (req, res) => {
  res.render('coffees/new.ejs');
});

app.post('/coffees', async (req, res) => {
  await Coffee.create(req.body);
  res.redirect('/coffees');
});

app.get('/coffees/:coffeeId', async (req, res) => {
  const foundCoffee = await Coffee.findById(req.params.coffeeId);
  res.render('coffees/show.ejs', {
    coffee: foundCoffee
  });
});

app.get('/coffees/:coffeeId/edit', async (req, res) => {
  const foundCoffee = await Coffee.findById(req.params.coffeeId);
  res.render('coffees/edit.ejs', {
    coffee: foundCoffee
  });
});

app.put('/coffees/:coffeeId', async (req, res) => {
  await Coffee.findByIdAndUpdate(
    req.params.coffeeId,
    req.body,
    { runValidators: true }
  );
  res.redirect(`/coffees/${req.params.coffeeId}`);
});

app.delete('/coffees/:coffeeId', async (req, res) => {
  await Coffee.findByIdAndDelete(req.params.coffeeId);
  res.redirect('/coffees');
});

app.listen(3000, () => {
  console.log('Listening on port 3000');
});