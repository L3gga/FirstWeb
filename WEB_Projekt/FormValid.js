{
    "use strict"

    /**
     * gibt dem Submitbutton einen EventListener
     * sobald submit geklickt wird --> angegebener Inhalt wird geloggt
     * alte Hinweise werden entfernt
     * user-input wird auf Vollständigkeit überprüft
     */

    const form = document.getElementById("formular");
    const userInput = document.getElementsByTagName("input");
    const age = form.getElementById("age");
    form.addEventListener("submit", function(){
            event.preventDefault(); //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
            console.log(form);
            if(form.querySelector("p")){
                delHint();
            }
            checkForm();
            checkAge();
    })

    /**
     * überprüft ob alle input-Felder ausgefüllt wurden
     * wenn nicht, wird ein neuer Paragraph erstellt (rot)
     * weist user darauf hin, dass dieses Feld noch ausgefüllt weden muss
     * 
     */
    function checkForm(){
        for(let i =0; i<userInput.length; i++){
                if(userInput[i].value == ""){
                   const newHint = document.createElement("p");
                   newHint.innerHTML = "ANGABEN WERDEN BENÖTIGT";
                   userInput[i].parentNode.appendChild(newHint);  //.parentNode da inputs kein Kinder-Elemente haben können 
                }
        }
        
    }

    /**
     * überprüft ob das angegebene Alter logisch sinnvoll ist
     * wenn alter außerhabl von [0;99] liegt, wird ein Hinweis-Paragraph erstellt
     */

    function checkAge (){
        if(age <= 0 || age >= 99){
            const ageHint = document.createElement("p");
            age.parentNode.appendChild(ageHint);
            ageHint.innerHTML = "BITTE EIN SINNVOLLES ALTER ANGEBEN";
        }
    }

    /**
     * speichert alle paragraphen innerhalb von form in einer collection (allHints)
     * while-loop --> solange Anzahl der Elemente nicht 0 ist wird der das erste Element gelöscht 
     */
    function delHint (){
        let allHints =  form.getElementsByTagName("p");
        while(allHints.length>0){
            allHints[0].remove;
        }
        
        
    }


    
}