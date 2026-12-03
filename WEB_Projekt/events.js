{
    "use strict";

    //Verweis-Arrays
    const newLink = new Array(3);
    newLink[0] = "pics/bass_gitarre_2.jpg";
    newLink[1] = "pics/bass_saiten_2.jpg";
    newLink[2] = "pics/zender_on_stage.jpg";

    const oldLink = (["pics/Bass_Gitarre.jpg", "pics/Basssaiten_closeup.jpg","pics/Flea_Onstage.webp"]);


    //loop iteriert durch alle Paragraphen --> highlight
    const quAll = document.getElementsByTagName("p");
    for(let i =0; i< quAll.length; i++){
        quAll[i].addEventListener("toggle", () => {
            quAll[i].classList.add("altP")
        });
    }

    //loop iteriert durch alle Tabelleneinträge --> highlight
    const tdAll = document.getElementsByTagName("td");
    for(let i=0; i<tdAll.length; i++){
        tdAll[i].addEventListener("toggle", () => {
            tdAll[i].classList,add("altTd");
        });
    }


    //Bild-Events --> Buttons????

    const allpics = document.getElementsByTagName("img");
    for(let i=0; i<allpics.length;i++){
        allpics[i].addEventListener("click", function(){
            if(allpics[i].src = newLink[i]){
                allpics[i].src = oldLink[i];
            }else allpics[i].src = newLink[i];  
        });
    };
    



    //Alte Variante (ohne loop-iteration)
    const pic1 = document.getElementById("pic1");
    pic1.addEventListener("click",function(){
        pic1.src = verw[0];
        if(pic2.src = verw[0]){
            pic2.src = "pics/Bass_Gitarre.jpg";
        }
    });

    const pic2 = document.getElementById("pic2");
    pic2.addEventListener("click", function(){
        pic2.src = verw[1];
    });

    const pic3 = document.getElementById("pic3");
    pic3.addEventListener("click", function(){
        pic3.src = verw[2];
    })
}
    