let sumFizz = 0;

for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    alert("FizzBuzz");
  } else if (i % 3 === 0) {
    alert("Fizz");
    sumFizz += i; 
  } else if (i % 5 === 0) {
    alert("Buzz");
  } else {
    alert(i);
  }
}

document.writeln("Tổng các số in ra Fizz là:", sumFizz);