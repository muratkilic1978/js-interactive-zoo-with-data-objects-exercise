// STEP 1: Aktiver strict mode


// STEP 2: Opret animalInfo array med 3 objekter


// STEP 6: Vent på HTML er klar
document.addEventListener("DOMContentLoaded", () => {
  
  // STEP 3: Hent infoboks-elementet fra DOM'en
  // Opret variabel 'infobox' og hent elementet med id "infobox"
  

  // STEP 4: Funktion der viser information
  function showInfoBox(text) {
      // TODO: Lav en if-sætning der tjekker om infobox eksisterer
      
          // TODO: Indsæt parameteren text i infobox elementets innerHTML
          
          // TODO: Tilføj CSS-klassen "show" til infobox elementet
          
          // Automatisk lukning efter 5 sekunder (denne kode er færdig)
          setTimeout(function() {
              infobox.classList.remove("show");
          }, 5000);
      
  }

  // STEP 5: Forbind dyr med klik-events
  // Gennemgå hvert dyr i animalInfo med forEach
  
      // Find alle HTML-elementer med dyrets className
      
          // Tilføj click event-listener til hvert element
          
              // Lav animalDetails med template literal
              
              // Kald showInfoBox funktionen
              
});