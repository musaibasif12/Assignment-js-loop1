// Taking number from the user
let table = prompt("Enter number for the table");

//table kahan tk likna h
for (let i = 1; i <= 12; i++) {
  //result calculate krne keley like {5(table) x 2(i) =  => 10(result) <=}
  let result = table * i;
//printing
  console.log(table + " x " + i + " = " + result);
}
