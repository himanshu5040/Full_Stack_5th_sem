//write a program to convert a user entered number into binary and hexadecimal value.

 function convertNumber() {
let number = parseInt(document.getElementById("num").value);
  if (isNaN(number)) {
                alert("Please enter a valid number.");
                return;
            }
let binary = number.toString(2);
let hexadecimal = number.toString(16).toUpperCase();
document.getElementById("binary").innerHTML ="Binary: " + binary;
document.getElementById("hexadecimal").innerHTML ="Hexadecimal: " + hexadecimal;
        }