 function generateProfile() {
            var firstName = "Himanshu";
            var favouriteNumber = 7;
            var isStudent = true;

            var profile = `My name is ${firstName}. My favourite number is ${favouriteNumber}. I am ${isStudent ? "a student" : "not a student"}.`;

            document.getElementById("output").innerHTML = profile;
        }