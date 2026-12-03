{
    "use strict"

    /**
     * DOM Manipulation
     * 
     * 
     *  link1 : "pics/bass_gitarre_2.jpg",
        link2 : "pics/bass_saiten_2.jpg",
        link3 : "pics/zender_on_stage.jpg",
     */


    //speichert alle captions
    const figCap = document.getElementsByTagName("figcaption");
    //speichert alle img-Elemente
    const AllImg = document.getElementsByTagName("img"); //geht das s0??????


   //Objekt fasst alle Bilder + captions zusammen
    const pic_cap = 
    {
      cap1 : figCap[0],
      img1 : AllImg[0],

      cap2 : figCap[1],
      img2 : AllImg[1],

      cap3 : figCap[2],
      img3 : AllImg[2]
      
    }

    /**
     * speichert das figure-Element aus dem Header und fügt einen EventListener hinzu
     * falls click werden das img-element und die caption aus fig0 aufgerufen 
     * je nachdem welche Zahl (1-3) genriert wurde, wird img/cap auf entsprechende Attribute von pic_cap umgewandelt
     */
   const fig0 = document.getElementById("fig0");
   const img = fig0.getElementsByTagName("img");                                      
   const cap = fig0.getElementsByTagName("figcaption");
   const originalPar = fig0.getElementsByTagName("p"); 
    img.addEventListener("click", function() {
      assignNew();
      extraText();
        

   });


   /**
    * Funktion erzeugt neues paragraph-element
    * deklariert es als Geschwisterelement vom Titelbild
    * füllt p mit Text
    */
   function extraText(){
      
      originalPar.remove();
      const newPar = document.createElement("p");
      fig0.getElementByTagName("img").append(newPar);
      newPar.innerHTML = "lalalalalalalalalalalalalalalalalalalalalal neuer Text hier lalalalalalalalalalalal";
   };
    /**
       * Math.random generiert zufällige zahl zwischen 1 und 0 (Faktor 3 --> Zahl zwischen 0-3)
       * +1 sorgt für 1-4
       * Math.floor rundet ab (ganze Zahl)
       */
   let rand = Math.floor((Math.random() * 3) + 1); 
   function assignNew(){
      if(rand == 1){
         img.src = pic_cap.img1;
         cap.innerHTML = pic_cap.cap1;
      }
      if(rand == 2){
         img.src = pic_cap.img2;
         cap.innerHTML = pic_cap.cap2;
      }
      if(rand == 3){
         img.src = pic_cap.img3;
         cap.innerHTML = pic_cap.cap3;
      }
   };


}