const express = require('express');

const app = express();

app.get("/api/users/:id", async (req, res) => {
  try {
    const user_id = req.params.id;
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${user_id}`,
    );
    const user = await response.json();
    res.json(user.name);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch user",
      error: "error.message",
    });
  }
});

app.post('/api/users', async (req,res) => {
  try{
    const newUser = req.body;
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/users',
      {
        method: 'POST',
        headers: {
          'content-type': 'applications/json'
        },
        body: JSON.stringify(newUser)
      } 
    );
    const createdUser = await response.json()
    res.status(201).json(createdUser);
  }
  catch(error){
    res.status(500).json({
      message: 'Failed to create user',
      error: error.message
    });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});