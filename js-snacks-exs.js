/*
 JSnack 1
 L’utente inserisce due numeri in successione, con due prompt. Il software stampa il maggiore
*/
/*
let firstInput = prompt('inserisci il primo numero')
let secondInput = prompt('inserisci il secondo numero')

let firstNumber = parseInt(firstInput)
let secondNumber = parseInt(secondInput)


if (firstNumber > secondNumber) {
    console.log(firstNumber);

} else if (firstNumber < secondNumber) {
    console.log(secondNumber);

} else {
    console.log('sono uguali');
}
*/

/*
JSnack 3
 Il software deve chiedere per 5 volte all’utente di inserire un numero. 
 Il programma stampa la somma di tutti i numeri inseriti. 
 Esegui questo programma in due versioni, con il for e con il while (facoltativo)
*/

let sum = 0 //punto di partenza somma che é 0

for (let i = 0; i < 5; i++) {
    const inputNmbrs = parseInt(prompt('inserisci un numero'));
    sum += inputNmbrs;
}
console.log(sum);