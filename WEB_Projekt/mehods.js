{
    "use strict";

    //Entgegennahme Infos User
    let name = prompt("Hallo, wie heißt du?");
    if(name)
    {
    alert("Hallo " + name + "!!!");
    }else alert("Hallo!!! Dann halt ohne Namen")

    //Methoden um auf Elemente im HTML Dokument zuzugreifen
    //Einzelne Elemente
    const p5 = document.getElementById("p5");
    if(p5)
        {
            console.log(p5);
        }
   // console.log(p5.innerHTML); 
    //?????????????????????????????????????????

    const submit = document.querySelector("[type=submit]");
    console.log(submit);

    const pwd = document.getElementsByName("pwd");
    console.log(pwd);
    console.log(pwd.innerHTML);


    //Mehrere Elemente
    const allP = document.getElementsByTagName("p");
    console.log(allP);
    console.log(allP[0].innerHTML);
    console.log(allP[0].childNodes); //Kinderelemente

    const allUn = document.getElementsByClassName("unterschied");
    console.log(allUn);
    console.log(allUn[0].childNodes);

    const allBass = document.getElementsByClassName("bass_band");
    console.log(allBass);
    console.log(allBass[0].childNotes);

    const allCheck = document.querySelectorAll("[type=checkbox]");
    console.log(allCheck);

    const allLab = document.querySelectorAll("label");
    console.log(allLab)

    const allHeader = document.getElementsByTagName("h2");
    console.log(allHeader.innerHTML);

    //Daten Formular
    let n = document.getElementById("name");
    let age = document.getElementById("age");

    let str = document.getElementById("strt");
    let  hausN = document.getElementById("Hausnummer");
    let plz = document.getElementById("PLZ");

    const user =
    {
        first : n.innerHTML,
        age : age.innerHTML,
        addres : str.innerHTML + hausN.innerHTML + plz.innerHTML,
    }
    console.log(user);
    

    //das Forms object ist vordefiniert,
    //finden die andere solche Objekte
    console.log(document.forms[0], typeof document.forms[0]);

}