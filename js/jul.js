
/* ==========================================
   MARTYRS JUL – JULEMELDINGER

   Endre teksten mellom anførselstegnene.
   Bruk \n for linjeskift i meldingene.
   ========================================== */

const julemeldinger = {
    1: "Hei! Jeg håper denne kalenderen gleder litt. Lykke til med siste prøve i dag ❤️",
    2: "God morgen jenta mi! Jeg skriver denne imens jeg facetimer deg og du steller deg før bursdag. Du er vakker as! Nyt dagen - sees om 14 dager bare ❤️",
    3: "Husk at jeg alltid er tilgjengelig hvis du ønsker mitt selskap. Digger deg ❤️",
    4: `Allerede 4. desember!
    
    I dag vil jeg at du skal vite at du er vakker!
    Håret ditt ligger som et vakkert slør om ansiktet ditt med:
    Alt fra øynene og kinnbeina til nesen og smilet, som en tidløs cocktail.
    Kroppen din ser sunn og sterk ut!
    Aldri la noen overbevise deg om noe annet
    
    Veldig glad i deg ❤️`,
    5: `
    - "Hei Angel"

    - "Hei Stitch, hva skjer?"
    
    - "Jeg digger at du er min Boojiboo ❤️`,
    6: `
    Gooooood morgen (hvis du åpner denne på morgenen ;) ) hun kule! 
    
    Takk for tidenes overnatting natt til lørdag
    
    Vi sees om BARE 10 DAGER! ❤️`,
    7: `
    Jeg er veldig glad i deg Maria ❤️
    
Ha en strålende stranddag!`,
    8: `Halla søta ;)
    Gleder meg til å ta av deg klærne - venta, sa jeg det høyt?! ❤️`,
    9: `Noen ganger føler jeg at jeg lever i en film - for oss to: "It's been a movie"
    Og jeg gleder meg til fortsettelsen!
    Kos deg med middag og kino i dag ❤️`,
    10: `Det er allerede 10. desember - whaaaat!?
    Under en uke til jeg kan plage deg i timesvis i strekk
    Og som jeg gleder meg!
    Jeg er veldig takknemlig for deg; for hvor snill og god du er med meg ❤️`,
    11: `Tiden flyr! 2 dager til du reiser hjem og 5 til du reiser opp hit!
    Og jeg er så takknemlig for at du tar turen - da kan vi si skikkleig god jul ;)
    Veldig glad i deg - du er best ❤️`,
    12: `God morgen Maria ❤️
    Nyt den siste dagen din der nede. Så håper jeg du får litt godvær!
    Det virker som de siste ukene etter du flyttet har vær ganske fine - 
    og det er jeg veldig glad for!
    Digger deg og alle de hundrevis av gode samtalene våre!`,
    13: `Tenk at det i dag er 350 dager siden vår første date! 
    350 dager siden vi tok en kaffe på Adamstuen og gikk opp på toppen av St. Hanshaugen.
    Da kjente vi hverandre ikke i det hele tatt. Jeg viste bare at jeg stortrivdes i energien din.
    Du var hyggelig, blid og varm. Du fremstod samtidig klok og sterk.
    Og siden da har jeg hver dag fått bekreftet dette!
    Jeg er veldig glad i deg og god tur ❤️`,
    14: `Håper reisedagen går bra!
    I dag lander du i Oslo - helt utrolig ❤️`,
    15: "Kos deg hjemme i Oslo med Reggi og fam, vi sees i morgen ❤️",
    16: `Dagen er endelig kommet!
    Ha en behaglig og trygg reise
    Jeg venter på deg ❤️`,
    17: `"Psssst"
    "I dag kan du stjele så mange kyss du vil"
    "Og jeg skal ikke sette deg på "slemmelisten"
    - Julenissen ❤️`,
    18: `Takk for så utrolig hyggelige timer!
    Du aner ikke hvor taknemlig jeg er for at du gidder å besøke meg
    Du er best! ❤️`,
    19: `I dag er det ett år siden jeg så deg for første gang
    Det var et magisk øyeblikk og noe av det beste jeg vet er å gå igjennom den dagen om igjen og om igjen med deg
    Jeg kommer aldri til å bli lei av den historien
    God bedring, jeg digger deg så mye ❤️`,
    20: `God tur nedover i dag
    Jeg håper formen er bedre sånn at reisen ikke blir alt for slitsom
    Ønsker deg en strålende jul
    Veldig glad i deg
    - Titi ❤️`,
    21: `Wht det er bare tre dager til julaften!?
    Denne kalenderen har gått kjapt syns jeg. Vært veldig hyggelig å bruke kvelden eller pausene i lesingen på å skrive beskjeder til deg
    Fortsatt tre igjen hehe :)
    Det var så utrolig godt å se deg for noen dager siden.
    Gikk jo alt for fort og var helt umulig å ta innover meg at du er ferdig på utveksling og lande litt sammen
    Så jeg gleder meg til romjula og januar hvor vi får landet lit skikkelig
    DU er KUL – aldri tro noe annet ❤️`,
    22: `TO dager til julaften. Ville saker!
    I dag blir jeg ferdig med siste eksamen. Det er ulovelig sent.
    Jeg savner deg masse og håper du har det fint med fammen i Portugal
    Veldig glad i deg ❤️`,
    23: `Skjera peneste ;)
    Jeg syns du er råkul!
    Kos deg med fammelam og hils bestemor
    Takk for at du ringte i går, det satte jeg stor pris på
    Juleaften i morgen ❤️`,
    24: `GOOOOOD JUUUUUL
    For et år det har vært. Hele 2026 har handlet om å bli bedre og bedre kjent med deg!
    Jeg er stormforelsket. Det føles rart, men sååååå godt
    Glad i deg og ha en fin dag og kveld!  ❤️`
};

/* ==========================================
   KALENDERFUNKSJONER
   ========================================== */

const kalenderAar = 2026;

const calendarGrid = document.getElementById("calendar-grid");
const modal = document.getElementById("calendar-modal");
const modalTitle = document.getElementById("modal-title");
const modalMessage = document.getElementById("modal-message");
const modalClose = document.getElementById("modal-close");

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Oslo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
});

function norskDato() {
    const parts = dateFormatter.formatToParts(new Date());

    const getPart = type =>
        Number(parts.find(part => part.type === type).value);

    return {
        year: getPart("year"),
        month: getPart("month"),
        day: getPart("day")
    };
}

function kanAapnes(dag) {
    const today = norskDato();

    if (today.year > kalenderAar) {
        return true;
    }

    if (today.year < kalenderAar) {
        return false;
    }

    if (today.month > 12) {
        return true;
    }

    if (today.month < 12) {
        return false;
    }

    return today.day >= dag;
}

function erAapnet(dag) {
    return localStorage.getItem(
        `martyrs-jul-${kalenderAar}-${dag}`
    ) === "opened";
}

function lagKalender() {
    calendarGrid.innerHTML = "";

    for (let dag = 1; dag <= 24; dag++) {
        const tilgjengelig = kanAapnes(dag);
        const aapnet = erAapnet(dag);

        const luke = document.createElement("button");
        luke.type = "button";
        luke.className = "calendar-door";

        if (!tilgjengelig) {
            luke.classList.add("locked");
            luke.disabled = true;
            luke.setAttribute(
                "aria-label",
                `${dag}. desember – låst`
            );
        } else if (aapnet) {
            luke.classList.add("opened");
        }

        if (dag === 24) {
            luke.classList.add("christmas-eve");
        }

        const nummer = document.createElement("span");
        nummer.className = "door-number";
        nummer.textContent = dag;

        const ikon = document.createElement("span");
        ikon.className = "door-icon";

        if (!tilgjengelig) {
            ikon.textContent = "🔒";
        } else if (aapnet) {
            ikon.textContent = "♥";
        } else {
            ikon.textContent = "✦";
        }

        luke.append(nummer, ikon);

        if (tilgjengelig) {
            luke.addEventListener("click", () => {
                aapneLuke(dag);
            });
        }

        calendarGrid.appendChild(luke);
    }
}

let previousFocus = null;

function aapneLuke(dag) {
    // Sjekk datoen på nytt ved hvert klikk
    if (!kanAapnes(dag)) {
        return;
    }

    localStorage.setItem(
        `martyrs-jul-${kalenderAar}-${dag}`,
        "opened"
    );

    modalTitle.textContent = `${dag}. desember`;
    modalMessage.textContent = julemeldinger[dag];

    previousFocus = document.activeElement;
    modal.hidden = false;

    modalClose.focus();

    lagKalender();
}

function lukkLuke() {
    modal.hidden = true;

    if (previousFocus && previousFocus.isConnected) {
        previousFocus.focus();
    }
}

modalClose.addEventListener("click", lukkLuke);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        lukkLuke();
    }
});

document.addEventListener("keydown", event => {
    if (modal.hidden) return;

    if (event.key === "Escape") {
        lukkLuke();
    }

    // Hold tastaturfokus inne i meldingsvinduet
    if (event.key === "Tab") {
        event.preventDefault();
        modalClose.focus();
    }
});

// Oppdater kalenderen når siden åpnes igjen
document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        lagKalender();
    }
});

window.addEventListener("focus", lagKalender);

// Første visning
lagKalender();