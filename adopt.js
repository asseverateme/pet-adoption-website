// Display date and time
function displayRealDateTime() {
    // Place to display
    const displayDateTime = document.getElementById("displayDateTime");
    const realTimeDate = new Date();

    // Names of days and months
    const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

    // Get all data
    let currentDay = days[realTimeDate.getDay()];
    let currentMonth = months[realTimeDate.getMonth()];
    let currentDate = realTimeDate.getDate();
    let currentYear = realTimeDate.getFullYear();
    let hours = realTimeDate.getHours();
    let minutes = realTimeDate.getMinutes();
    let seconds = realTimeDate.getSeconds();

    // Format time into HH:MM:SS
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    // Format date and time
    const time = `${hours}:${minutes}:${seconds}`;
    const date = `${currentDay}, ${currentMonth} ${currentDate}, ${currentYear}`;

    // Display date and time
    displayDateTime.innerHTML = `${date} ${time}`;
}
// Update every second
setInterval(displayRealDateTime, 1000);
//display on load
displayRealDateTime();



// Validate dog form
function validateDogForm(event) {
    // Prevent form submission
    event.preventDefault();

    // Get all checkboxes and radio buttons for the dog form
    var dogBreedCheckboxes = document.querySelectorAll('#dogForm input[name="preferredBreed"]');
    var dogGenderRadios = document.querySelectorAll('#dogForm input[name="gender"]');
    var dogFriendsCheckboxes = document.querySelectorAll('#dogForm input[name="getAlongWith"]');
    
    // Check if at least one checkbox/radio button in each section is checked
    var isDogBreedChecked = false;
    var isDogGenderChecked = false;
    var isDogFriendsChecked = false;

    // Check if at least one dog breed checkbox is checked
    dogBreedCheckboxes.forEach(function(checkbox) {
        if (checkbox.checked) {
            isDogBreedChecked = true;
        }
    });

    // Check if radio button is checked
    dogGenderRadios.forEach(function(radio) {
        if (radio.checked) {
            isDogGenderChecked = true;
        }
    });

    // Check if at least one fellow friends checkbox is checked
    dogFriendsCheckboxes.forEach(function(checkbox) {
        if (checkbox.checked) {
            isDogFriendsChecked = true;
        }
    });

    // Alerts
    if (isDogBreedChecked && isDogGenderChecked && isDogFriendsChecked) {
        alert("Form was submitted.");
        document.getElementById('dogForm').submit();
    } else {
        if (!isDogBreedChecked) {
            alert("Please select at least one dog breed or choose the Doesn't matter option.");
        }
        if (!isDogGenderChecked) {
            alert("Please select a preferred dog gender.");
        }
        if (!isDogFriendsChecked) {
            alert("Please select at least one fellow friend option for your dog.");
        }
    }
}



// Validate cat form
function validateCatForm(event) {
    // Prevent form submission
    event.preventDefault();

    // Get all checkboxes and radio buttons for the cat form
    var catBreedCheckboxes = document.querySelectorAll('#catForm input[name="preferredBreed"]');
    var catGenderRadios = document.querySelectorAll('#catForm input[name="gender"]');
    var catFriendsCheckboxes = document.querySelectorAll('#catForm input[name="getAlongWith"]');
    
    // Check if at least one checkbox/radio button in each section is checked
    var isCatBreedChecked = false;
    var isCatGenderChecked = false;
    var isCatFriendsChecked = false;

    // Check if at least one cat breed checkbox is checked
    catBreedCheckboxes.forEach(function(checkbox) {
        if (checkbox.checked) {
            isCatBreedChecked = true;
        }
    });

    // Check if radio button is checked
    catGenderRadios.forEach(function(radio) {
        if (radio.checked) {
            isCatGenderChecked = true;
        }
    });

    // Check if at least one fellow friends checkbox is checked
    catFriendsCheckboxes.forEach(function(checkbox) {
        if (checkbox.checked) {
            isCatFriendsChecked = true;
        }
    });

    // Alerts
    if (isCatBreedChecked && isCatFriendsChecked && isCatGenderChecked) {
        alert("Form was submitted.");
        document.getElementById('catForm').submit();
    } else {
        if (!isCatBreedChecked) {
            alert("Please select at least one cat breed or choose the Doesn't matter option.");
        }
        if (!isCatGenderChecked) {
            alert("Please select a preferred cat gender.");
        }
        if (!isCatFriendsChecked) {
            alert("Please select at least one fellow friend option for your cat.");
        }
    }
}



// Validate pet give form
function validatePetGiveForm(event) {
    // Prevent form submission
    event.preventDefault();

    // Checkboxes and radio buttons for the form
    var petTypeRadios = document.querySelectorAll('input[name="catOrDog"]');
    var breedRadios = document.querySelectorAll('input[name="breedForAdoption"]');
    var genderRadios = document.querySelectorAll('input[name="gender"]');
    var getAlongCheckboxes = document.querySelectorAll('input[name="getAlongWith"]');
    
    // Text inputs
    var petDescription = document.querySelector('textarea[name="petDescription"]').value.trim();
    var firstName = document.querySelector('input[name="firstName"]').value.trim();
    var lastName = document.querySelector('input[name="lastName"]').value.trim();
    var email = document.querySelector('input[name="email"]').value.trim();
    
    // Check if at least one checkbox/radio button in each section is checked
    var isPetTypeChecked = false;
    var isBreedChecked = false;
    var isGenderChecked = false;
    var isGetAlongChecked = false;
    
    // Email validation
    var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

    // Check if at least one pet type radio button is checked
    petTypeRadios.forEach(function(radio) {
        if (radio.checked) {
            isPetTypeChecked = true;
        }
    });

    // Check if at least one breed radio button is checked
    breedRadios.forEach(function(radio) {
        if (radio.checked) {
            isBreedChecked = true;
        }
    });

    // Check if at least one gender radio button is checked
    genderRadios.forEach(function(radio) {
        if (radio.checked) {
            isGenderChecked = true;
        }
    });

    // Check if at least one get along checkbox is checked
    getAlongCheckboxes.forEach(function(checkbox) {
        if (checkbox.checked) {
            isGetAlongChecked = true;
        }
    });

    // Alerts
    if (isPetTypeChecked && isBreedChecked && isGenderChecked && isGetAlongChecked && petDescription && firstName && lastName && email && emailPattern.test(email)) {
        alert("Form was submitted.");
        document.querySelector('form').submit();
    } else {
        if (!isPetTypeChecked) {
            alert("Please select a pet type (Cat or Dog).");
        }
        if (!isBreedChecked) {
            alert("Please select a breed for adoption.");
        }
        if (!isGenderChecked) {
            alert("Please select a gender.");
        }
        if (!isGetAlongChecked) {
            alert("Please select at least one 'gets along with' option.");
        }
        if (!petDescription) {
            alert("Please tell us something about your pet.");
        }
        if (!firstName) {
            alert("Please enter your first name.");
        }
        if (!lastName) {
            alert("Please enter your last name.");
        }
        if (!email) {
            alert("Please enter your email.");
        } else if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
        }
    }
}