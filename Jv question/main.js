// Qustion1
let a ='Product A'
let b = 'Product B'
function swap(){
    [a,b]=[b,a]
 document.getElementById('a').textContent = `a = ${a}, b = ${b}`;

}
// .......................................................................
// Question 2
const att = [1,2,3,4]
for( let i=0; i< att.length;i++){
    if (att [i] % 2 == 0)
        console.log('section A')
    else if ( att[i] != 0)
        console.log('Section B')
   
}
// question 3
// .....................................................................
function factorial(n){
    if (n === 1 || n === 0){
        return 1;
    }
    return n * factorial(n-1)
}
console.log(factorial(7))
// question 4
// ......................................................................
function Palindrome(str){
    let pureStr1 = str.toLowerCase().replace(/[^a-z0-9]/g, '')
    let reversed = pureStr1.split('').reverse().join('');
    if (pureStr1 === reversed){
        return 'It is a Palindrome.'
    }
    return 'It is not a palindrome.'
}
function check(){
    const input = document.getElementById('word').value;
    if(input.trim() === ""){
        document.getElementById('result').textContent = "Input a word, plz."
        return;
    }
    const value = Palindrome(input);
    document.getElementById('result').textContent = value;


}
// question 5
// ..................................................................................
function maxNum(sale1,sale2,sale3){
   return Math.max(sale1,sale2,sale3)

}
 const LargestSale = maxNum(1000,2000,2500)
 console.log("Top sales number:",LargestSale);
//  question 6
// .....................................................................................

function Fibonacci(){
    const input1 = document.getElementById('Fibonacci').value;
      const days = parseInt(input1);

      
    if (isNaN(days) || days < 1) {
        document.getElementById('FResult').innerText = "Please enter a valid number greater than 0.";
        return;
    }
    
let fib =[]
    
    for (let ii = 0; ii < days; ii++) {
        if (ii === 0) {
            fib.push(0);
        } else if (ii === 1) {
            fib.push(1);
        } else {
            fib.push(fib[ii - 1] + fib[ii - 2]);
        }
         document.getElementById('FResult').innerText = fib.join(', ');
    }
}
   
    // question 7
    // ........................................................................

 function sumOfDigits(purchaseID) {
    const digits = purchaseID.toString().replace(/\D/g, '').split('');
    return digits.reduce((acc, digit) => acc + parseInt(digit), 0);
  }

  function calculateRewards() {
    const input = document.getElementById('purchaseID').value;
    const points = sumOfDigits(input);
    document.getElementById('rewardOutput').innerText = `Reward Points: ${points}`;
  }
// question 8
//.............................................................................. 
function isPrime(num) {
      if (num <= 1) return false;
      if (num <= 3) return true;
      if (num % 2 === 0 || num % 3 === 0) return false;

      for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) {
          return false;
        }
      }
      return true;
    }

    function checkPrime() {
      const input = document.getElementById('numberInput').value;
      const number = parseInt(input, 10);
      const resultDiv = document.getElementById('resultPrime');

      if (isNaN(number)) {
        resultDiv.textContent = "Enter valid number, p;z";
        resultDiv.style.color = "red";
        return;
      }

      if (isPrime(number)) {
        resultDiv.textContent = `Number ${number} is prime`;
        resultDiv.style.color = "green";
      } else {
        resultDiv.textContent = `Number ${number} is not prime`;
        resultDiv.style.color = "red";
      }
    }
// question 9
// ....................................................................................
function reverseString(str) {
    return str.split('').reverse().join('');
  }

  function showReverse() {
    const input = document.getElementById('text2').value;
    const reversed = reverseString(input);
    document.getElementById('result4').textContent = reversed;
  }
// question 10
// ....................................................................................

function factorial(n) {
  if (n < 0) return "Factorial is not defined for negative numbers.";

  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

  function showFac() {
    const input = document.getElementById('number2').value;
    const fa =  factorial(input);
    document.getElementById('result5').textContent = fa;
  }
// question 11
// .....................................................................................
function GCD(x,y){
     while (y !== 0) {
      const temp = y;
      y = x % y;
      x = temp;
    }
    return x;
  }
function calGCD(){
   const n1 = document.getElementById('num1').value;
    const n2 = document.getElementById('num2').value;
    const GCDRes = document.getElementById('gcdresult');
    if(isNaN(n1) || isNaN(n2) || n1.trim() === "" || n2.trim() === ""){
      GCDRes.textContent ="Enter valid number,Plz."
      return;

    }

const resultt = GCD(n1,n2)
GCDRes.textContent = `The GCD of ${n1} and ${n2} is ${resultt}.`
}
// question 12
// ............................................................................

function PerfectNumber(num) {
  if (num <= 0) return false;

  let sum = 0;

 
  for (let p = 1; p <= num / 2; p++) {
    if (num % p === 0) {
      sum += p;
    }
  }

  return sum === num;
  
}
function checkPerfect(){
  const num3 = document.getElementById('num3').value;
  const perfectRes = document.getElementById('perfectRes');
   if(isNaN(num3) || num3.trim() === "" ){
      perfect.textContent ="Enter valid number,Plz."
      return;

    }
    if ( PerfectNumber(num3)) {
        perfectRes.textContent = `${num3} It is a perfect number `;
      } else {
         perfectRes.textContent = `${num3} Its not a perfect number `;
      }
    
}
// question13
// .................................................................................
function LCM(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / GCD(a, b);
}
function LCMResult(){
   const n1 = document.getElementById('num4').value;
    const n2 = document.getElementById('num5').value;
    const LCMRes = document.getElementById('LCMRes');
    if(isNaN(n1) || isNaN(n2) || n1.trim() === "" || n2.trim() === ""){
      GCDRes.textContent ="Enter valid number,Plz."
      return;

    }

const resultLCM = LCM(n1,n2)
LCMRes.textContent = `The LCM of ${n1} and ${n2} is ${resultLCM}.`
}
// question 14
// ..........................................................................
const numbers = [1, 2, 2, 3, 4, 4, 5];
const unique = [...new Set(numbers)];

console.log(unique); 
// question 15
// ..............................................................................
function calculateTotal(cartItems) {
  let total = 0;

  for (const item of cartItems) {
    total += item.price;
  }

  return total;
}
const cart = [
  { name: 'Laptop', price: 700.00 },
  { name: 'Mouse', price: 25.50 },
  { name: 'Keyboard', price: 45.00 }
];

const totalPrice = calculateTotal(cart);

console.log(`Total Price: $${totalPrice.toFixed(2)}`);

// question 16
// ..................................................................................
function getMaxSteps(stepsArray) {
  if (stepsArray.length === 0) return 0; 
  return Math.max(...stepsArray);
}
const dailySteps = [4200, 8900, 12300, 7650, 10200, 13400, 9800];

const highestSteps = getMaxSteps(dailySteps);

console.log(`Your best day had ${highestSteps} steps!`);


// question 17
// .....................................................................................
function getMinExpense(expenseArray) {
  if (expenseArray.length === 0) return 0;
  return Math.min(...expenseArray);
}

const monthlyExpenses = [1200, 950, 1025, 880, 1100, 995];

const lowestExpense = getMinExpense(monthlyExpenses);

console.log(`Your lowest spending month was $${lowestExpense}`);


// question 18
// ..................................................................................
function getCommonMovies(list1, list2) {
  
  const set2 = new Set(list2);
  
  return list1.filter(movie => set2.has(movie));
}
const watchlistUserA = ['Pocahontas', 'The Expendables ', 'Fast X', 'Home alone'];
const watchlistUserB = ['The Matrix', 'Pocahontas', 'Fast and Furios', 'Fast X'];

const commonMovies = getCommonMovies(watchlistUserA, watchlistUserB);

console.log('Common Movies:', commonMovies);


// question 19
// ..............................................................................
function countProductOccurrences(inventory, productId) {
  let count = 0;
  
  for (const id of inventory) {
    if (id === productId) {
      count++;
    }
  }
  
  return count;
}
const warehouseInventory = ['A101', 'B202', 'A101', 'C303', 'A101', 'B202'];

const productToCheck = 'A101';

const occurrences = countProductOccurrences(warehouseInventory, productToCheck);

console.log(`Product ${productToCheck} appears ${occurrences} times in inventory.`);
// question 20
//...........................................................................................
 const playlist = [
      { title: "Shape of You", artist: "Ed Sheeran" },
      { title: "Blinding Lights", artist: "The Weeknd" },
      { title: "Levitating", artist: "Dua Lipa" },
      { title: "Bad Guy", artist: "Billie Eilish" }
    ];

    function findSongIndex(playlist, songTitle) {
      return playlist.findIndex(song => song.title.toLowerCase() === songTitle.toLowerCase());
    }
    function findSong() {
      const inputS = document.getElementById('songInput').value.trim();
      const resultDiv = document.getElementById('resultS');

      if (!inputS) {
        resultDiv.textContent = "Input the song name";
        resultDiv.style.color = "red";
        return;
      }
     const index = findSongIndex(playlist, inputS);

      if (index !== -1) {
        resultDiv.textContent = `The song "${playlist[index].title}" exist ${index} in playlist.`;
        resultDiv.style.color = "green";
      } else {
        resultDiv.textContent = `The song is not exist${inputS}" in playlist.`;
        resultDiv.style.color = "red";
      }
    }
// question 21
 // ................................................................//............
   const tasks = [
  { id: 1, title: 'mission 1', dueDate: '2025-08-15' },
  { id: 2, title: 'mission 2 ', dueDate: '2025-07-31' },
  { id: 3, title: 'mission 3', dueDate: '2025-09-01' },
  { id: 4, title: 'mission 4', dueDate: '2025-07-20' }
];
function sortTasksByDate(taskList) {
  return taskList.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
}
const sortedTasks = sortTasksByDate(tasks);

console.log('The mission according the date:');
sortedTasks.forEach(task => {
  console.log(` mission ${task.id} - ${task.title} - deadline: ${task.dueDate}`);
});

// question 22
//.........................................................................................
function stringToCharArray(text) {
  return text.split('');
}
const inputText = 'hello';

const charArray = stringToCharArray(inputText);

console.log(charArray);

// question 23
//...................................................................................
function charArrayToString(charArray) {
  return charArray.join('');
}
const messageChars = ['H', 'e', 'l', 'l', 'o' ];

const message = charArrayToString(messageChars);

console.log(message);

//question 24
//...........................................................................................
function getBioLength(bio) {
  return bio.length;
}
const userBio = "asdfghjkl, kojijih";

const bioLength = getBioLength(userBio);

console.log(`Bio length: ${bioLength} characters`);

// question 25
//.................................................................
function convertToUppercase(text) {
  return text.toUpperCase();
}
const Title = "convert to upper case";

const upperTitle = convertToUppercase(Title);

console.log(upperTitle);


//question 26
//.......................................................................
function convertToLowercase(text) {
  return text.toLowerCase();
}

const Product = "CONVERT TO LOWER CASE";

const lowerCase = convertToUppercase(Product);

console.log(lowerCase);

//question 27
//.........................................................................
function containsWord(post, word) {
  return post.toLowerCase().includes(word.toLowerCase());
}
const userPost = "This is a friendly post with no bad content.";
const bannedWord = "bad";

if (containsWord(userPost, bannedWord)) {
  console.log(" Inappropriate word detected!");
} else {
  console.log(" Post is clean.");
}
// qyestion 28
//..................................................................................
function trimSpace(text) {
  return text.trim();
}
const Name = "   Alaa Alaa   ";

const trimmedName = trimSpace(Name);

console.log(`User name: "${trimmedName}"`);

//question 29
//...........................................................................
function getCharAtIndex(str, index) {
  if (index < 0 || index >= str.length) {
    return "Invalid index";
  }
  return str[index];
}
const text5 = "JavaScript";

console.log(getCharAtIndex(text5, 4)); 
console.log(getCharAtIndex(text5, 20));
// question 30
// .....................................................................
function startsWithSubstring(email, substring) {
  return email.toLowerCase().startsWith(substring.toLowerCase());
}
const email = "user@example.com";

console.log(startsWithSubstring(email, "user"));    
console.log(startsWithSubstring(email, "admin")); 
// question 31
// .............................................................................
function endsWithSubstring(str, substring) {
  return str.endsWith(substring);
}
const email2 = "alaa@gmail.com";

console.log(endsWithSubstring(email2, ".com"));    
console.log(endsWithSubstring(email2, "@gmail"));  
// question 32
//.............................................................................
function getMessagePreview(message, length) {
   return message.slice(0, length);
 
}
const fullMessage = "hello hello abcdefg";
const preview = getMessagePreview(fullMessage, 10);

console.log(preview);
//question 33
//............................................................//..............
function startCountdown(duration = 10) {
  let timeLeft = duration;

  const intervalId = setInterval(() => {
    console.log(`Time left: ${timeLeft} seconds`);
    
    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(intervalId);
      console.log("Time's up!");
    
    }
  }, 1000);
}

//question 34
//......................................................................
function getDise(min, max) {
  return Math.floor(Math.random() * (max - min + 1) ) + min;
}
const diceRoll = getDise(1, 6);
console.log("You rolled:", diceRoll);
// question 35
// .................................................................
function convertNumberToString(number) {
  return number.toString();
}
const age = 33;
const ageAsString = convertNumberToString(age);

//question 36
// ............................................................
function convertStringToNumber(str) {
  return parseFloat(str);
}
const strNum = "865.9";
const convertStr = convertStringToNumber(strNum);

console.log(typeof convertStr);

//question 37
//........................................................................
function getCurrentDateTime() {
  const logTime = new Date();
  return logTime.toString(); 
}
const loginTime = getCurrentDateTime();
console.log("User logged in at:", loginTime);

//question 38
//...............................................................
function getCurrentDayOfWeek() {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const today = new Date();
  return days[today.getDay()];
}
const currentDay = getCurrentDayOfWeek();
console.log("Today is:", currentDay);

//question 39
//............................................................//........
function containsProduct(products, productId) {
  return products.includes(productId);
}

const productList = [100, 200, 300, 400];
const targetProduct = 400;

if (containsProduct(productList, targetProduct)) {
  console.log("The product exists.");
} else {
  console.log("The product does not exist.");
}

//question 40
//................................................................................
function getInventoryCount(products) {
  return products.length;
}

const productList2 = [101, 202, 303, 404];
console.log("The element :", getInventoryCount(productList2)); 
