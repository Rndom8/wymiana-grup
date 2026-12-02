/* ============================================================
   Wspólne elementy wszystkich ekranów:
   - nagłówek z nawigacją i stopka (zdefiniowane w jednym miejscu),
   - wczytywanie danych z pliku dane.json,
   - drobne funkcje pomocnicze.
   ============================================================ */

const NAWIGACJA = [
    { id: 'start', etykieta: 'Start', plik: 'index.html' },
    { id: 'oferty', etykieta: 'Oferty wymiany', plik: 'oferty.html' },
    { id: 'formularz', etykieta: 'Dodaj ofertę', plik: 'formularz.html' }
];

const NAZWA_ZESPOLU = 'Zespół 17';

/* Nagłówek i stopka - ta sama treść na każdym ekranie */
function renderujRamy(aktywny) {
    const naglowek = document.getElementById('naglowek');
    if (naglowek) {
        naglowek.className = 'naglowek';
        naglowek.innerHTML =
            '<div class="naglowek__pasek">' +
                '<a class="logo" href="index.html">Wymiana grup</a>' +
                '<nav class="nawigacja" aria-label="Nawigacja główna">' +
                    NAWIGACJA.map(function (pozycja) {
                        const atrybut = pozycja.id === aktywny
                            ? ' class="aktywny" aria-current="page"'
                            : '';
                        return '<a href="' + pozycja.plik + '"' + atrybut + '>' +
                               pozycja.etykieta + '</a>';
                    }).join('') +
                '</nav>' +
            '</div>';
    }

    const stopka = document.getElementById('stopka');
    if (stopka) {
        stopka.className = 'stopka';
        stopka.innerHTML = '<p>Projekt studencki · Metody opracowywania interfejsów użytkownika · ' +
            NAZWA_ZESPOLU + '</p>';
    }
}

/* Dane z pliku JSON */
async function wczytajDane() {
    let odpowiedz;
    try {
        odpowiedz = await fetch('dane.json');
    } catch (blad) {
        throw new Error('Nie udało się wczytać pliku dane.json. Otwórz projekt przez serwer lokalny, ' +
            'np. w terminalu: python -m http.server 8000 i wejdź na http://localhost:8000');
    }
    if (!odpowiedz.ok) {
        throw new Error('Plik dane.json odpowiedział błędem ' + odpowiedz.status + '.');
    }
    return odpowiedz.json();
}

/* Wstawianie tekstu do HTML bez psucia znaczników */
function bezpiecznie(tekst) {
    return String(tekst === null || tekst === undefined ? '' : tekst)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

/* Inicjały do awatara, gdy oferta nie ma zdjęcia */
function inicjaly(osoba) {
    return String(osoba || '?')
        .split(' ')
        .filter(function (czesc) { return czesc.length > 0; })
        .slice(0, 2)
        .map(function (czesc) { return czesc[0].toUpperCase(); })
        .join('');
}

/* Awatar: zdjęcie, a gdy go nie ma - koło z inicjałami */
function awatar(oferta) {
    if (oferta.zdjecie) {
        return '<img class="awatar" src="' + bezpiecznie(oferta.zdjecie) + '" alt="">';
    }
    return '<span class="awatar awatar--skrot" aria-hidden="true">' +
        bezpiecznie(inicjaly(oferta.osoba)) + '</span>';
}

function dataPL(iso) {
    const czesci = String(iso).split('-');
    if (czesci.length !== 3) return iso;
    return czesci[2] + '.' + czesci[1] + '.' + czesci[0];
}

/* Wspólny komunikat o błędzie wczytywania danych */
function pokazBlad(tekst) {
    const glowny = document.querySelector('main');
    if (glowny) {
        glowny.innerHTML = '<div class="karta"><h1>Nie udało się wczytać danych</h1>' +
            '<p class="podtytul">' + bezpiecznie(tekst) + '</p></div>';
    }
}
