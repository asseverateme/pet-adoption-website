const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 4000;

app.use(express.static(__dirname));

app.use('/node_modules', express.static(path.join(__dirname, 'node_modules')));

app.use(express.urlencoded({ extended: true }));


// Function to combine header, content, and footer
function renderPage(contentFile, res) {
  const header = fs.readFileSync('header.html', 'utf8');
  const content = fs.readFileSync(contentFile, 'utf8');
  const footer = fs.readFileSync('footer.html', 'utf8');
  res.send(header + content + footer);
}

// Define routes for each page
app.get('/', (req, res) => renderPage('home.html', res));
app.get('/home', (req, res) => renderPage('home.html', res));
app.get('/browse_pets', (req, res) => renderPage('browse_pets.html', res));
app.get('/cat_care', (req, res) => renderPage('cat_care.html', res));
app.get('/dog_care', (req, res) => renderPage('dog_care.html', res));
app.get('/contact_us', (req, res) => renderPage('contact_us.html', res));
app.get('/disclaimer', (req, res) => renderPage('disclaimer.html', res));
app.get('/find_dog_cat', (req, res) => renderPage('find_dog_cat.html', res));
app.get('/have_pet_to_give', (req, res) => renderPage('have_pet_to_give.html', res));
app.get('/create_account', (req, res) => renderPage('create_account.html', res));


const loginData = [];
const petData = [];

// Read the contents of login.txt
fs.readFile('login.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Could not read login.txt:', err);    // print error message if the file could not be found
  } else {
    const lines = data.trim().split('\n');  // remove any extra white spaces and split into lines
    // For each line, split into username and password and store as an object
    lines.forEach(line => {
      const [username, password] = line.split(':'); // separated by a semicolon
      loginData.push({ username, password });   // store in the array
    });
    console.log('Loaded login.txt:', loginData);
  }
});

// Read the contents of pets.txt
fs.readFile('pets.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Could not read pets.txt:', err); // print error message in case of error
  } else {
    const lines = data.trim().split('\n');  // split into lines
    // For each line, split into pet info and convert it into an object
    lines.forEach(line => {
      const [number, user, type, breed, age, gender] = line.split(':'); // separated by a semicolon
      petData.push({ number, user, type, breed, age: parseInt(age), gender });
    });
    console.log('Loaded pets.txt:', petData);
  }
});


// Handle the creation of account
// Route to handle account creation form submission
app.post('/createAccount', (req, res) => {
    // Extract the form data submitted by the user
    const { username, password } = req.body;
  
    // Regular expression to check if the username is made of letters and digits only
    const usernamePattern = /^[A-Za-z0-9]+$/;
  
    // Regular expression to check if the password contains only letters and digits
    const passwordPattern = /^[A-Za-z0-9]+$/;
  
    // These checks ensure that the password has at least one letter and at least one digit
    const hasLetter = /[A-Za-z]/.test(password);
    const hasDigit = /[0-9]/.test(password);
  
    // Check if the username is valid: contains only letters and digits
    const isUsernameValid = usernamePattern.test(username);
  
    // Check if the password is valid:
    // - at least 4 characters long
    // - only contains letters and digits
    // - contains at least one letter and one digit
    const isPasswordValid = (
      password.length >= 4 &&
      passwordPattern.test(password) &&
      hasLetter &&
      hasDigit
    );
  
    // If either the username or password are invalid, return a descriptive error message
    if (!isUsernameValid || !isPasswordValid) {
      let errorMessage = `<h3>Invalid input</h3><ul>`;
  
      if (!isUsernameValid) {
        errorMessage += `<li>Username must contain only letters and digits.</li>`;
      }
  
      if (!isPasswordValid) {
        errorMessage += `<li>Password must be at least 4 characters long, contain only letters and digits, and include at least one letter and one digit.</li>`;
      }
  
      errorMessage += `</ul>`;
  
      const header = fs.readFileSync('header.html', 'utf8');
      const footer = fs.readFileSync('footer.html', 'utf8');
      return res.send(header + errorMessage + footer);
    }
  
    // Read the existing login.txt file to check if the username is already taken
    fs.readFile('login.txt', 'utf8', (err, data) => {
      if (err) {
        // If there's an error reading the file, return an error message
        return res.send('Error: Could not read login.txt file.');
      }
  
      // Split the file into lines and check if any username matches the one submitted
      const lines = data.trim().split('\n');
      const existingUser = lines.find(line => line.split(':')[0] === username);
  
      if (existingUser) {
        // If the username is already in use, return an appropriate message
        const takenMessage = `<h3>The username "${username}" is already taken. Please choose another one.</h3>`;
        const header = fs.readFileSync('header.html', 'utf8');
        const footer = fs.readFileSync('footer.html', 'utf8');
        return res.send(header + takenMessage + footer);
      }
  
      // If the username is valid and unique, prepare the new line to be added to the file
      const newAccount = `${username}:${password}\n`;
  
      // Append the new username/password pair to login.txt
      fs.appendFile('login.txt', newAccount, (err) => {
        if (err) {
          // If there's an error writing to the file, return an error
          return res.send('Error: Could not save new account to login.txt.');
        }
  
        // If successful, confirm account creation
        const successMessage = `<h3>Account successfully created for "${username}". You may now log in.</h3>`;
        const header = fs.readFileSync('header.html', 'utf8');
        const footer = fs.readFileSync('footer.html', 'utf8');
        res.send(header + successMessage + footer);
      });
    });
  });
  

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
