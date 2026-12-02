
const listaOfert = document.getElementById("lista-ofert");
const poleSzukaj = document.getElementById("szukaj");
const liczbaOfert = document.getElementById("liczba-ofert");

let wszystkieOferty = [];

async function pobierzOferty() {
    try {
        const odpowiedz = await fetch("data/oferty.json");

        if (!odpowiedz.ok) {
            throw new Error("Nie udało się pobrać ofert.");
        }

        wszystkieOferty = await odpowiedz.json();
        wyswietlOferty(wszystkieOferty);

    } catch (blad) {
        listaOfert.textContent =
            "Wystąpił problem podczas ładowania ofert. Spróbuj ponownie.";
        console.error(blad);
    }
}

function wyswietlOferty(oferty) {
    listaOfert.innerHTML = "";

    liczbaOfert.textContent =
        "Liczba znalezionych ofert: " + oferty.length;

    if (oferty.length === 0) {
        listaOfert.textContent = "Nie znaleziono żadnych ofert.";
        return;
    }

    oferty.forEach(oferta => {
        const karta = document.createElement("article");
        karta.className = "tile";

        const tytul = document.createElement("h3");
        tytul.textContent = oferta.tytul;

        const przedmiot = document.createElement("p");
        przedmiot.textContent = "Przedmiot: " + oferta.przedmiot;

        const grupy = document.createElement("p");
        grupy.textContent =
            oferta.mojaGrupa + " → " + oferta.szukanaGrupa;

        const termin = document.createElement("p");
        termin.textContent =
            "Termin: " + oferta.mojTermin;

        const status = document.createElement("p");
        status.textContent = "Status: " + oferta.status;

        const doplata = document.createElement("p");
        doplata.textContent =
            "Dopłata: " +
            (oferta.doplata ?? "nie podano");

        const przycisk = document.createElement("a");
        przycisk.className = "offer-button";
        przycisk.href = "szczegoly.html?id=" + encodeURIComponent(oferta.id);
        przycisk.textContent = "Zobacz szczegóły";

        karta.append(
            tytul,
            przedmiot,
            grupy,
            termin,
            status,
            doplata,
            przycisk
        );

        listaOfert.appendChild(karta);
    });
}

poleSzukaj.addEventListener("input", () => {
    const fraza = poleSzukaj.value.toLowerCase();

    const przefiltrowane = wszystkieOferty.filter(oferta =>
        oferta.przedmiot.toLowerCase().includes(fraza)
    );

    wyswietlOferty(przefiltrowane);
});

pobierzOferty();
