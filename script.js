document.getElementById("loginForm").addEventListener("submit",
    function(e){
        const email=document.getElementById("email").value;
        if(!email.includes("@")){
            alert("Please Enter Valid Email");
        }else{
            alert("Logged In!");
        }
    }
);