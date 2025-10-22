
let inwentarz = {
    elektronika: [],
    spozywcze: [],
    odziez: []
};


function dodajProdukt(kategoria, produkt) {
    if (!inwentarz[kategoria]) {
        console.log("Taka kategoria nie istnieje!");
        return;
    }
    inwentarz[kategoria].push(produkt);
    console.log("Dodano produkt:", produkt.nazwa);
}


function usunProdukt(kategoria, indeks) {
    if (!inwentarz[kategoria] || !inwentarz[kategoria][indeks]) {
        console.log("Nieprawidłowa kategoria lub indeks!");
        return;
    }
    let usuniety = inwentarz[kategoria].splice(indeks, 1);
    console.log("Usunięto produkt:", usuniety[0].nazwa);
}


function generujRaportKategorii(kategoria) {
    let produkty = inwentarz[kategoria];
    if (!produkty || produkty.length === 0) {
        console.log("Brak produktów w tej kategorii!");
        return;
    }

    console.log("Raport dla kategorii:", kategoria);
    console.log("Liczba produktów:", produkty.length);

    let suma = 0;
    for (let p of produkty) {
        suma += p.ilosc * p.cena;
    }
    console.log("Łączna wartość:", suma.toFixed(2), "zł");
}


function znajdzProdukt(nazwa) {
    let znaleziony = false;

    for (let kategoria in inwentarz) {
        for (let p of inwentarz[kategoria]) {
            if (p.nazwa.toLowerCase().includes(nazwa.toLowerCase())) {
                console.log(`Znaleziono: ${p.nazwa} w kategorii ${kategoria}`);
                znaleziony = true;
            }
        }
    }

    if (!znaleziony) console.log("Nie znaleziono produktu:", nazwa);
}


dodajProdukt("elektronika", { nazwa: "Laptop", ilosc: 5, cena: 3500 });
dodajProdukt("spozywcze", { nazwa: "Mleko", ilosc: 10, cena: 3.5 });
dodajProdukt("odziez", { nazwa: "Koszulka", ilosc: 8, cena: 40 });

generujRaportKategorii("elektronika");
znajdzProdukt("lap");
usunProdukt("spozywcze", 0);
