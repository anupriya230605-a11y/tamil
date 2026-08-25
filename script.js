function login(){
           let name = document.getElementById("name").value;
           let email = document.getElementById("email").value;
           let nationality = document.getElementById("nationality").value;
           let age = document.getElementById("age").value;
 //phone
         if(name){
            alert("Please enter your email");
         }     
      else if (email){
            alert("please enter your name");
        }
      else if (nationality){
             alert("please enter your nationality");
         }
         else if (age){
            alert("please enter you age");
         }
        else {
            alert("success" +email );
        }
}