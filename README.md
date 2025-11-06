# 🦁 Zoologisk Have - Selvstændig øvelse

## Formål
I skal lave et interaktivt system hvor man kan klikke på forskellige dyr og få vist information om dem i en infoboks.


---

## 📁 Mappestruktur

Opret følgende mappestruktur:
```
zoo-projekt/
│
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

---

## 📝 STEP 1: Opret index.html

### Opgave 1A: Grundlæggende HTML-struktur
Opret en HTML-fil med:
- Doctype declaration
- `<html>` tag med `lang="da"`
- `<head>` sektion med:
  - UTF-8 charset
  - Viewport meta tag
  - Title: "Zoologisk Have"
  - **Link til style.css filen i css-mappen**
- `<body>` sektion

### Opgave 1B: Tilføj indhold i body
I `<body>` skal du lave følgende elementer:

1. **Overskrift:**
   - Lav en `<h1>` med teksten: "Klik på et dyr for at se information"

2. **Container til dyrene:**
   - Lav en `<div>` med class `"zoo-container"`
   - Inde i denne div skal du lave **3 div-elementer** med:
     - `class="animal1"` - Indhold: 🦁 (emoji)
     - `class="animal2"` - Indhold: 🐘 (emoji)
     - `class="animal3"` - Indhold: 🦒 (emoji)

3. **Infoboks:**
   - Lav en kommentar: `<!-- Dette er infoboksen hvor information skal vises -->`
   - Lav en tom `<div>` med `id="infobox"`

4. **Link til JavaScript:**
   - **Link til script.js filen i js-mappen** (nederst i body, før `</body>`)

**Tip til emojis:**
- 🦁 Løve: Windows (Win + .) eller Mac (Cmd + Ctrl + Space)
- Eller copy-paste: 🦁 🐘 🦒

---

## 📁 STEP 2: Opret style.css

### Opgave 2A: Opret CSS-filen
I `css` mappen skal du oprette `style.css` filen.

Copy-paste denne CSS-kode:
```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    padding: 20px;
    background-color: #f0f8f0;
}

h1 {
    text-align: center;
    color: #2d5016;
    margin-bottom: 30px;
}

.zoo-container {
    display: flex;
    justify-content: center;
    gap: 30px;
    margin-bottom: 40px;
}

/* Styling af hvert dyr */
.animal1, .animal2, .animal3 {
    width: 120px;
    height: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 60px;
    background-color: #fff;
    border: 3px solid #2d5016;
    border-radius: 10px;
    cursor: pointer;
    transition: transform 0.2s, box-shadow 0.2s;
}

.animal1:hover, .animal2:hover, .animal3:hover {
    transform: scale(1.1);
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
}

/* Infoboksen - skjult som standard */
#infobox {
    display: none;
    max-width: 400px;
    margin: 0 auto;
    padding: 20px;
    background-color: #fff9e6;
    border: 3px solid #f4a742;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}

/* Når infoboksen skal vises */
#infobox.show {
    display: block;
}
```

**Vigtige CSS-regler at bemærke:**
- 🎯 **`#infobox`** er skjult med `display: none`
- 🎯 **`#infobox.show`** gør den synlig med `display: block`
- 🎯 **`.animal1`, `.animal2`, `.animal3`** kan klikkes på (cursor: pointer)

---


## Her er et overblik over script.js strukturen

### 🎯 Overordnet struktur (skelet til script.js)
```javascript
// STEP 3A: Aktiver strict mode


// STEP 3B: Opret animalInfo array med 3 objekter


// STEP 4: Vent på HTML er klar
document.addEventListener("DOMContentLoaded", () => {
  
  // STEP 5: Hent infoboks-elementet fra DOM'en
  // Opret variabel 'infobox' og hent elementet med id "infobox"
  

  // STEP 6: Funktion der viser information
  function showInfoBox(text) {
      // Din kode her
  }

  // STEP 7: Forbind dyr med klik-events
  // Gennemgå hvert dyr i animalInfo med forEach
  
      // Find alle HTML-elementer med dyrets className
      
          // Tilføj click event-listener til hvert element
          
              // Lav animalDetails med template literal
              
              // Kald showInfoBox funktionen
              
});
```


## 📁 STEP 3: Opret script.js

I `js` mappen skal du oprette `script.js` filen.

### STEP 3A: Aktiver strict mode
Start filen med at aktivere strict mode.

**Tip:** Skriv `"use strict";` øverst i filen.

---

### STEP 3B: Lav data-struktur med dyr

**Opgave:**
Opret et **array** med navnet `animalInfo` der indeholder **3 objekter** (ét for hvert dyr).

**Hvert objekt skal have disse egenskaber:**
- `className` - matcher HTML class (f.eks. `"animal1"`)
- `name` - dyrets navn (vælg selv)
- `species` - dyrets art (f.eks. "Løve")
- `age` - alder i år (tal)
- `food` - hvad spiser det? (tekst)

**Tip:** 
- Array oprettes med `[ ]`
- Objekter oprettes med `{ }`
- Objekter i array adskilles med komma

---
### STEP 4 Lav eventListener som venter til alle elementer på web-siden er indlæst - Vent på HTML er klar
**Opgave:**
Indtast nedenstående js-kode
```jacascript
// Vent på HTML er klar
document.addEventListener("DOMContentLoaded", () => {

// Husk at du skal indtaste resten af javascript-koden fra de øvrige step her....

});
```

---

### STEP 5: Hent infoboks-elementet fra DOM'en

**Opgave:**
Opret en variabel med navnet `infobox` og hent elementet med id-attributten `infobox` fra HTML'en.

**Tip:** Brug metoden til at hente elementer via id-attribut.

---

### STEP 6: Lav funktion med en parameter `showInfoBox(text)`

**Opgave:**
Udfyld funktionen nedenfor ved at erstatte `// TODO` kommentarerne med din kode.

**Du skal:**
1. **Tjekke om `infobox` variablen eksisterer** (med en if-sætning)
2. **Hvis `infobox` eksisterer**, skal du lave to nye krøllede parenteser `{ }` efter if-sætningen
3. **Inde i disse krøllede parenteser** skal du:
   - Tage fat i `infobox` variablen og indsætte parameteren `text` i elementets innerHTML
   - Tilføje CSS-klassen `"show"` til `infobox` så boksen bliver synlig

**Tip:** 
- Brug `.innerHTML` til at indsætte HTML-indhold
- Brug `.classList.add()` til at tilføje klasser

**Funktions-skelet:**
```javascript
function showInfoBox(text) {
    // TODO: Lav en if-sætning der tjekker om infobox eksisterer
    
        // TODO: Indsæt parameteren text i infobox elementets innerHTML
        
        // TODO: Tilføj CSS-klassen "show" til infobox elementet
        
        // Automatisk lukning efter 5 sekunder (denne kode er færdig)
        setTimeout(function() {
            infobox.classList.remove("show");
        }, 5000);
    
}
```

**Forklaring af bonus-koden:**
- `setTimeout()` venter 5000 millisekunder (5 sekunder)
- Derefter fjernes `"show"` klassen så infoboksen skjules igen
- `infobox.classList.remove("show")` fjerner CSS-klassen

---

### STEP 7: Forbind dyr med klik-events

**Dette er den svære del!** Du skal:

#### Del 7A: Gennemgå alle dyr
Brug `.forEach()` til at gennemgå hvert objekt i `animalInfo` arrayet.

#### Del 7B: Find HTML-elementer med dyrets className
For hvert dyr skal du:
- Hente **alle** elementer fra DOM'en der har class-attributten som matcher dyrets `className` (f.eks. "animal1")
- Brug en metode der kan finde flere elementer baseret på CSS-selector
- Husk at tilføje punktum (`.`) foran class-navnet når du laver CSS-selector
- Brug `.forEach()` til at gennemgå alle fundne elementer

**Tip:** Der findes en metode til at hente alle elementer der matcher en selector.

#### Del 7C: Tilføj event-listener
Tilføj en event-listener til hvert element:
- Event-typen er `"click"`
- Når der klikkes skal der ske to ting:
  1. **Lav en variabel `animalDetails`** med dyrets information ved hjælp af **template literals**
  2. **Kald `showInfoBox()`** funktionen med `animalDetails` som argument

**Template literal struktur:**
```javascript
const animalDetails = `
    <strong>${animal.????}</strong><br>
    Art: ${animal.????}<br>
    Alder: ${animal.????} år<br>
    Føde: ${animal.????}
`;
```

**Husk:**
- Backticks `` ` `` (ikke `"` eller `'`)
- `${variabel}` til at indsætte værdier
- `<br>` til linjeskift
- `<strong>` til fed skrift
- Brug `animal.` efterfulgt af egenskabsnavnet

---


---

## 📚 DOM-metoder du skal bruge

I denne opgave skal du bruge følgende metoder til at arbejde med DOM'en:

- **Hente ét element via id:** `document.getElementById("id-navn")`
- **Hente flere elementer via CSS-selector:** `document.querySelectorAll(".class-navn")`
- **Indsætte HTML-indhold:** `element.innerHTML = "indhold"`
- **Tilføje CSS-klasse:** `element.classList.add("klasse-navn")`
- **Fjerne CSS-klasse:** `element.classList.remove("klasse-navn")`
- **Tilføje event-listener:** `element.addEventListener("event-type", () => { })`

---

## ✅ Test din kode

**Forventet resultat:**
1. Du ser 3 dyr-emojis på siden (🦁 🐘 🦒)
2. Dyrene har hover-effekt (zoomer lidt)
3. Når du klikker på et dyr:
   - Infoboksen vises med dyrets information
   - Boksen lukker automatisk efter 5 sekunder (hvis du har lavet bonus)
4. Du kan klikke på forskellige dyr og få forskellige informationer

---

## 🆘 Debug-guide

**Hvis det ikke virker:**

1. **Tjek mappestrukturen:**
   - Er filerne i de rigtige mapper?
   - Er stien til CSS og JS korrekt i HTML'en?

2. **Åbn konsollen** (F12 → Console)
   - Ser du fejl? Læs fejlmeddelelsen!

3. **Test dine data:**
```javascript
   console.log(animalInfo);
   console.log(animalInfo[0].name);
```

4. **Test om du har hentet elementet:**
```javascript
   console.log(infobox); // Skal IKKE vise null
```

5. **Test funktionen:**
```javascript
   showInfoBox("Test besked");
```

**Hyppige fejl:**
- ❌ Forkert sti til CSS eller JavaScript
- ❌ Glemmer `"use strict";`
- ❌ Glemmer backticks i template literal
- ❌ Glemmer punktum foran className i querySelector
- ❌ Forkert egenskabsnavn på objektet
- ❌ Glemmer at kalde `showInfoBox()`

---

## 🎓 Refleksionsspørgsmål

Når du er færdig, overvej:

1. **Hvorfor bruger vi `.forEach()` to gange i STEP 5?**
2. **Hvad er forskellen på `getElementById()` og `querySelectorAll()`?**
3. **Hvad er forskellen på `animalDetails` variablen og `text` parameteren?**
4. **Hvorfor bruger vi ikke `return` i nogen af funktionerne?**
5. **Hvorfor skal vi bruge `"use strict";`?**
6. **Hvad sker der hvis du skriver `"animal1"` direkte i stedet for `animal.className`?**

---

## 🌟 Udvidelser (hvis du er færdig)

**Prøv at tilføje:**
- En "Luk"-knap i infoboksen
- Forskellige baggrundsfarver for forskellige dyr
- Tæl hvor mange gange hvert dyr er klikket
- Tilføj flere dyr (🐻 🐼 🦓 🦘)
- Gem "favorit-dyr" i et array
- Tilføj lyd-effekter når man klikker på dyrene

---

**Held og lykke!** 🎉