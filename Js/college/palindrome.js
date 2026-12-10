const isPalindrome = (str) => {
            str = str.toLowerCase();
            return str === str.split("").reverse().join("");
        };

        function palindrome() {
            let input = document.getElementById("text").value;

            if (input === "") {
                document.getElementById("result").innerHTML = "Please enter a word!";
                return;
            }

            if (isPalindrome(input)) {
                document.getElementById("result").innerHTML = input + " is a Palindrome";
            } else {
                document.getElementById("result").innerHTML = input + " is Not a Palindrome";
            }
        }