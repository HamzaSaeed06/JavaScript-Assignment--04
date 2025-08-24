//  *** Chapter No 01   (Alerts) ***

//      Question No 01

// alert("Welcome to Daraz Store!.");


//      Question No 02

// alert("Error! Please enter a valid password.");


//      Question No 03

// alert("Welcome to JS Land... \nHappy Coding!");


//      Question No 04

// alert("Welcome to JS Land...");

// alert("Happy Coding!");


//      Question No 05

// Generate the following message through browser’s developer console: hello... I can run JS through my Web browser console.


//  *** Chapter no 02    (Variables for Strings) ***

//      Question No 01

// var username  ;


//      Question No 02

// var myName = "Muhammad Hamza Saeed";


//      Question No 03

// var message = "Hello World!";
// alert(message);


//      Question No 04

// var studenrtName = "Muhammad Hamza Saeed";
// var age = 20;
// var course = "Certified Mobile Application Developement";

// alert(studenrtName);
// alert(age);
// alert(course);


//      Question No 05

// var food = "Pizza \nPizz \nPiz \nPi \nP";
// alert(food);


//      Question No 06

// var email = "hamzasaeed0619@gmail.com";
// alert("My email address is " + email);


//      Question No 07

// var book = "A smarter way to learn JawaScript";
// alert("I am tryping to learn from the Book " + book);


//      Question No 08

// document.write("Yah! I can write HTML content through JawaScript.")


//      Question No 09

// var flower = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬"
// alert(flower)


//  *** Chapter No 03   (Variables for Numbers) ***

//      Question No 01

// var age = 20;
// alert("I am " + age + " years Old.");


//      Question No 02

// var track = 14;
// alert("You have visited this site " + track + " times");


//      Question No 03

// var birthYear = 2006;

// document.write("My Birth year is " + birthYear + "<br>");
// document.write("Data type of my declared variable is " +  typeof birthYear);


//      Question No 04

// var visitorNmae = "Hamza";
// var productTitle = "T-Shirt";
// var quantity = 7;

// document.write(visitorNmae + " ordered " + quantity + " " + productTitle + " from XYS Clothing Store.");


//  *** Chapter No 04   (Varaibles Nmaes: Illegal and legal) ***

//      Question No 01

// var firstName, LastName, age ;


//      Question No 02

//      Legal Names

// var firstNmae, last_Name, FatherName, $age, amount1;

//      Illegal Names

// var first Name , 1lastName, for, 12age, &myname;


//      Question No 03

// document.write("<h1>Rules for naming JS variables</h1> <br /> Variables name can only contain: numbers, &, camelCase, snack_case, PascalCase <br /> variable must begin with a: &, name <br /> variables names are case sensitive <br /> variables name should not be JS Keywords");


//  *** Chapter No 05   (Math Expressions)

//      Question No 01 and 02

// var num1 = +prompt("Enter num 1.");
// var num2 = +prompt("Enter num 2.");
// var sum = num1 + num2;
// var sub = num1 - num2;
// var multi = num1 * num2;
// var divi = num1 / num2;
// var modulus = num1 % num2;

// document.write("Addition of " + num1 + " and " + num2 + " is " + sum + "<br />");
// document.write("Subtraction of " + num1 + " and " + num2 + " is " + sub + "<br />");
// document.write("Multiplicaation of " + num1 + " and " + num2 + " is " + multi + "<br />");
// document.write("Division " + num1 + " and " + num2 + " is " + divi + "<br />");
// document.write("Remainder of " + num1 + " and " + num2 + " is " + modulus + "<br />");


//      Question No 03

// var num  ;
// document.write("Vlaue afte declaration is: " + num + "<br />");
// num = 5;
// document.write("Intial values: " + num + "<br />");
// num++;
// document.write("Value after increment is " + num + "<br />");
// num += 7;
// document.write("Value afte addition is: " + num + "<br />");
// num--;
// document.write("Values afte decrement is " + num + "<br />");
// num = num % 3;
// document.write("Remainder is: " + num + "<br />")


//      Question No 04

// var ticketPrize = 600;
// var quantity = 5;
// var total = ticketPrize * quantity;

// document.write("Total cost to buy  " + quantity + " tickets to a movie is " + total + "PKR");


//      Question No 05

// var table = 4;

// document.write("Table of " + table + "<br /><br />");
// document.write(table + " x 1 = " + table * 1 + "<br />");
// document.write(table + " x 2 = " + table * 2 + "<br />");
// document.write(table + " x 3 = " + table * 3 + "<br />");
// document.write(table + " x 4 = " + table * 4 + "<br />");
// document.write(table + " x 5 = " + table * 5 + "<br />");
// document.write(table + " x 6 = " + table * 6 + "<br />");
// document.write(table + " x 7 = " + table * 7 + "<br />");
// document.write(table + " x 8 = " + table * 8 + "<br />");
// document.write(table + " x 9 = " + table * 9 + "<br />");
// document.write(table + " x 10 = " + table * 10 + "<br />");


//      Question No 06

// var celsius = 25;
// var fahrenheit = 70;

// document.write(celsius + "<sup>0</sup>C is " + ((celsius * 9 / 5) + 32) + "<sup>0</sup>F <br />");
// document.write(fahrenheit + "<sup>0</sup>F is " + ((fahrenheit - 32) * 5 / 9) + "<sup>0</sup>C");


//      Question No 07

// var price1 = 650;
// var quantity1 = 3;
// var price2 = 100;
// var quantity2 = 7;
// var shippingCharges = 100;
// var totalCharges = price1*quantity1 + price2*quantity2 + shippingCharges;

// document.write("<h1>Shopping Cart</h1>");
// document.write("Price of item 1 is " + price1 + "<br />");
// document.write("Quantity of item 1 is " + quantity1 + "<br />");
// document.write("Prize of item 2 is " + price2 + "<br />")
// document.write("Quantity of item 2 is " + quantity2 + "<br />");
// document.write("Shipping Charges: " + shippingCharges + "<br /> <br />");
// document.write("Total Cost od your order is " + totalCharges + "<br />");


//      Question No 08

// var totalMarks = 550;
// var markObtained = 450;
// var perc = markObtained / totalMarks * 100;

// document.write("<h1>Marks Sheet</h1> <br /> <br />");
// document.write("Total Marks: " + totalMarks + "<br />");
// document.write("Obtained Marks: " + markObtained + "<br />");
// document.write("Percentage: " + perc + "%");


//      Question No 09

// var dollar = 10;
// var saudi = 25;
// var total = 10 * 104 + 25 * 28;

// document.write("<h1>Currency in PKR</h1> <br /> <br />");
// document.write("The total currency in PKR is:" + total);


//      Question No 10

// var num = 5;

// document.write((num + 5) * 10 / 2);


//      Question No 11

// var currentYear = 2025;
// var birthYear = 2006;
// var age = currentYear - birthYear;

// document.write("<h1>Age Calculator</h1> <br /> <br />");
// document.write("Current Year: " + currentYear + "<br />");
// document.write("Birth Year: " + birthYear + "<br />");
// document.write("Your Agr is: " + age + "<br />");


//      Question No 12

// var radius = 20;
// var circumference = 2 * 3.142 * radius;
// var area = 3.142 * radius * radius;

// document.write("The Geometrizer <br /> <br />")
// document.write("Radius of a Circle is: " + radius + "<br />");
// document.write("The Circumference is: " + circumference + "<br />");
// document.write("The area is: " + area);


//      Question No 13

// var snacksName = "Fry O";
// var snacksQuantityPerDay = 3;
// var currentAge = 15;
// var estimatedAge = 65;
// var total = (estimatedAge - currentAge) * 365 * snacksQuantityPerDay;

// document.write("<h1>Life Time Supply Calculator</h1> <br /> <br />");
// document.write("Current Age: " + currentAge + "<br />");
// document.write("Estimates Maximum Age: " + estimatedAge + "<br />");
// document.write("The amount of Snacks per Day: " + snacksQuantityPerDay + "<br />");
// document.write("You will need " + total + " " + snacksName + " to last you until the ripe old age of " + (estimatedAge - currentAge));


//  *** Chapter No 06 to 09   (Math Expressions) ***

//      Question No 01

// var a = 10;

// document.write("Result <br />");
// document.write("The value of a is: " + a + "<br />");

// document.write("The value of ++a is: " + ++a + "<br />");
// document.write("Now the value of a is: " + a + "<br />");

// document.write("The value of a++ is: " + a++ + "<br />");
// document.write("Now the value of a is: " + a + "<br />");

// document.write("The value of --a is: " + --a + "<br />");
// document.write("Now the value of a is: " + a + "<br />");

// document.write("The value of a-- is: " + a-- + "<br />");
// document.write("Now the value of a is: " + a + "<br />");


//      Question No 02

// var a = 2, b = 1;

// document.write("The value of a is: " + a + "<br />");
// document.write("The value of b is: " + b + "<br />");
// var result = --a - --b + ++b + b--;

// document.write("The value of a after --a is: 1" + "<br />");
// document.write("The value of b after --b is: 0" + "<br />");

// document.write("The value of --a - --b: 1"+ "<br />");
// document.write("The value of --a - --b + ++b is: 2" + "<br />");
// document.write("The value of --a - --b + ++b + b-- is: 3" + "<br />");

// document.write("Result: " + result);


//     Question No 03

// var name = prompt("Enter your name: ");
// alert("Hello! " + name + " How are You!");


//     Question No 04

// var table = +prompt("Enter a number: ", 5);

// document.write("Table of " + table + "<br /><br />");
// document.write(table + " x 1 = " + table * 1 + "<br />");
// document.write(table + " x 2 = " + table * 2 + "<br />");
// document.write(table + " x 3 = " + table * 3 + "<br />");
// document.write(table + " x 4 = " + table * 4 + "<br />");
// document.write(table + " x 5 = " + table * 5 + "<br />");
// document.write(table + " x 6 = " + table * 6 + "<br />");
// document.write(table + " x 7 = " + table * 7 + "<br />");
// document.write(table + " x 8 = " + table * 8 + "<br />");
// document.write(table + " x 9 = " + table * 9 + "<br />");
// document.write(table + " x 10 = " + table * 10 + "<br />");


//     Question No 05

var subj1 = prompt("Enter name of your subject 1");
var subj2 = prompt("Enter name of your subject 2");
var subj3 = prompt("Enter name of your subject 3");
var subjtotalmarks = 100;
var Obtained1 = +prompt("Enter marks of: " + subj1);
var Obtained2 = +prompt("Enter marks of: " + subj2);
var Obtained3 = +prompt("Enter marks of: " + subj3);
var perc = (Obtained1 + Obtained2 + Obtained3) / (subjtotalmarks + subjtotalmarks + subjtotalmarks) * 100;

document.write("<table><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th>" + "<tr><td>" + subj1 + "</td>" + "<td>" + subjtotalmarks + "</td>" + "<td>" + Obtained1 + "</td>" + "<td>" + Obtained1 + "%</td>" + "</tr>"  + "<tr><td>" + subj2 + "</td>" + "<td>" + subjtotalmarks + "</td>" + "<td>" + Obtained2 + "</td>" + "<td>" + Obtained2 + "%</td>" + "</tr>"  + "<tr><td>" + subj3 + "</td>" + "<td>" + subjtotalmarks + "</td>" + "<td>" + Obtained3 + "</td>" + "<td>" + Obtained3 + "%</td>" + "</tr>" + "<td>Total Marks</td>" + "<td>" + (subjtotalmarks + subjtotalmarks + subjtotalmarks) + "</td>" + "<td>" + (Obtained1 + Obtained2 + Obtained3) + "</td>" + "<td>" + perc + "%</td></tr>" +  "</table>");







