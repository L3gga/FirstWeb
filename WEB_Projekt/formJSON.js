{
    "use strict"

    // speichert formular über forms-collection (myForms)
    const myForm = document.forms[0]; 
    console.log(myForm);
    //EventListener auf den submit-Button
    //Alternative : "submit" EventListener auf myForm
    const subButton = document.querySelector("[type=submit]");
    


    /**
     * preventDefault() verhindert standard submit
     * stattdessen wird beim clicken auf submit ein neues FormData Objekt erstellt
     * gibts keys/values aus
     * erstellt aus formData ein normales Objekt und wandelt dieses dann in JSON um
     */
    subButton.addEventListener("click", (event) =>{
        event.preventDefault();
        const formData = new FormData(myForm);
        formData.forEach((value,key)=> {
            console.log(value, key);
        })

        const tempObject = Object.fromEntries(formData.entries());
        console.log(tempObject);
        console.log(typeof tempObject);

        const jsonFlat = JSON.stringify(tempObject);
        console.log(jsonFlat);
        console.log(typeof jsonFlat);   

        
    });

    

    

    
    



}