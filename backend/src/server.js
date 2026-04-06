import express from 'express';

const PORT = 6000;
const app = express();

app.get('/', (req, res) => {
  res.send("Hello World!");
})

app.listen(PORT, () => {
  console.log(`Server is running on PORT:`, PORT);
});