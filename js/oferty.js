const listaOfert = document.getElementById("lista-ofert");
const poleSzukaj = document.getElementById("szukaj");
const checkboxAktualne = document.getElementById("tylko-aktualne");
const liczbaOfert = document.getElementById("liczba-ofert");
const szczegolyKontener = document.getElementById("szczegoly-oferty");

let wszystkieOferty = [];

async function pobierzOferty() {
    try {
        const odpowiedz = await fetch("oferty.json");

        if (!odpowiedz.ok) {
            throw new Error("Nie udało się pobrać ofert (kod: " + odpowiedz.status + ").");
        }

        wszystkieOferty = await odpowiedz.json();

        if (listaOfert) {
            filtrujOferty();
        }

        if (szczegolyKontener) {
            wyswietlSzczegolyOferty(wszystkieOferty);
        }
    } catch (blad) {
        if (listaOfert) {
            listaOfert.textContent =
                "Wystąpił problem podczas ładowania ofert. Upewnij się, że uruchamiasz projekt przez serwer HTTP.";
        }
        if (szczegolyKontener) {
            szczegolyKontener.textContent =
                "Nie udało się wczytać szczegółów oferty.";
        }
        console.error(blad);
    }
}

function wyswietlOferty(oferty) {
    if (!listaOfert) return;

    listaOfert.innerHTML = "";

    if (liczbaOfert) {
        liczbaOfert.textContent = "Liczba znalezionych ofert: " + oferty.length;
    }

    if (oferty.length === 0) {
        listaOfert.textContent = "Nie znaleziono żadnych ofert.";
        return;
    }

    oferty.forEach(oferta => {
        const karta = document.createElement("article");
        karta.className = "tile";

        if (oferta.status === "zamknięta") {
            karta.classList.add("tile-closed");
        }

        const tytul = document.createElement("h3");
        tytul.textContent = oferta.tytul ?? "Bez tytułu";

        const przedmiot = document.createElement("p");
        przedmiot.textContent = "Przedmiot: " + (oferta.przedmiot ?? "nie podano");

        const grupy = document.createElement("p");
        grupy.textContent =
            (oferta.mojaGrupa ?? "?") + " → " + (oferta.szukanaGrupa ?? "?");

        const termin = document.createElement("p");
        termin.textContent = "Mój termin: " + (oferta.mojTermin ?? "nie podano");

        const status = document.createElement("p");
        status.textContent = "Status: " + (oferta.status ?? "nieznany");

        const doplata = document.createElement("p");
        const wartoscDoplaty = oferta.doplata ?? 0;
        doplata.textContent = "Dopłata: " + wartoscDoplaty + " zł";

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

function filtrujOferty() {
    const fraza = poleSzukaj ? poleSzukaj.value.trim().toLowerCase() : "";
    const tylkoAktualne = checkboxAktualne ? checkboxAktualne.checked : false;

    const przefiltrowane = wszystkieOferty.filter(oferta => {
        const nazwaPrzedmiotu = (oferta.przedmiot ?? "").toString().toLowerCase();
        const pasujeFraza = nazwaPrzedmiotu.includes(fraza);
        const pasujeStatus = !tylkoAktualne || oferta.status === "aktualna";
        return pasujeFraza && pasujeStatus;
    });

    wyswietlOferty(przefiltrowane);
}

function wyswietlSzczegolyOferty(oferty) {
    const parametry = new URLSearchParams(window.location.search);
    const idOferty = Number(parametry.get("id"));
    const oferta = oferty.find(item => item.id === idOferty);

    szczegolyKontener.innerHTML = "";

    if (!oferta) {
        szczegolyKontener.innerHTML =
            "<p>Nie znaleziono oferty o podanym identyfikatorze.</p>" +
            '<a class="offer-button" href="oferty.html">Wróć do listy ofert</a>';
        return;
    }

    const karta = document.createElement("article");
    karta.className = "tile";

    karta.innerHTML = `
        <h3>${oferta.tytul}</h3>
        <p><strong>Przedmiot:</strong> ${oferta.przedmiot}</p>
        <p><strong>Moja grupa:</strong> ${oferta.mojaGrupa} (${oferta.mojTermin})</p>
        <p><strong>Szukana grupa:</strong> ${oferta.szukanaGrupa} (${oferta.szukanyTermin})</p>
        <p><strong>Sala:</strong> ${oferta.sala}</p>
        <p><strong>Dopłata:</strong> ${oferta.doplata ?? 0} zł</p>
        <p><strong>Status:</strong> ${oferta.status}</p>
        <p><strong>Kontakt:</strong> <a href="mailto:${oferta.kontakt}">${oferta.kontakt}</a></p>
        <a class="offer-button" href="oferty.html">← Wróć do listy ofert</a>
    `;

    szczegolyKontener.appendChild(karta);
}

if (poleSzukaj) {
    poleSzukaj.addEventListener("input", filtrujOferty);
}

if (checkboxAktualne) {
    checkboxAktualne.addEventListener("change", filtrujOferty);
}

pobierzOferty();
