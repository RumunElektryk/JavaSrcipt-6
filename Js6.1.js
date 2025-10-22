
let listaZadan = ["Kupić mleko", "Zadzwonić do dentysty", "Ukończyć projekt"];


console.log("Lista zadań:", listaZadan);
console.log("Długość listy:", listaZadan.length);


console.log("Pierwsze zadanie:", listaZadan[0]);
console.log("Ostatnie zadanie:", listaZadan[listaZadan.length - 1]);


listaZadan.push("Przygotować prezentację");
console.log("Po dodaniu nowego zadania:", listaZadan);


console.log("Zadanie o indeksie 10:", listaZadan[10]);
//  undefined


let zadanieMieszane = ["Umyć samochód", 2, false];
console.log("Tablica mieszana:", zadanieMieszane);
