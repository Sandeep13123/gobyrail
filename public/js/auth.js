(()=>{
const $=id=>document.getElementById(id),modal=$("authModal"),login=$("loginForm"),signup=$("signupForm");

const users=()=>JSON.parse(localStorage.getItem("railUsers")||"[]");
const saveUsers=x=>localStorage.setItem("railUsers",JSON.stringify(x));

const validName=x=>/^[A-Za-z][A-Za-z .'-]{1,59}$/.test(x)&&/[A-Za-z]{2}/.test(x);
const validMobile=x=>/^[6-9]\d{9}$/.test(x);
const validGmail=x=>/^[A-Za-z0-9](?:[A-Za-z0-9.]{0,28}[A-Za-z0-9])?@gmail\.com$/i.test(x)&&!x.split("@")[0].includes("..");
const strongPassword=x=>x.length>=8&&/[A-Z]/.test(x)&&/[a-z]/.test(x)&&/\d/.test(x)&&/[^A-Za-z0-9]/.test(x);

function tab(which){
    const isLogin=which==="login";
    login.classList.toggle("hidden",!isLogin);
    signup.classList.toggle("hidden",isLogin);
    $("loginTab").classList.toggle("active",isLogin);
    $("signupTab").classList.toggle("active",!isLogin);
}

$("authBtn").onclick=()=>modal.classList.add("show");
$("authClose").onclick=()=>modal.classList.remove("show");
$("loginTab").onclick=()=>tab("login");
$("signupTab").onclick=()=>tab("signup");

signup.onsubmit=async e=>{
    e.preventDefault();

    $("signupError").textContent="";

    const name=$("signupName").value.trim().replace(/\s+/g," ");
    const email=$("signupEmail").value.trim().toLowerCase();
    const mobile=$("signupMobile").value.trim();
    const dob=$("signupDob").value;
    const pw=$("signupPassword").value;
    const confirm=$("signupConfirm").value;

    if(!name||!email||!mobile||!dob||!pw||!confirm){
        $("signupError").textContent="Every field is mandatory.";
        return;
    }

    if(!validName(name)){
        $("signupError").textContent="Enter a valid full name.";
        return;
    }

    if(!validGmail(email)){
        $("signupError").textContent="Enter a valid @gmail.com address.";
        return;
    }

    if(!validMobile(mobile)){
        $("signupError").textContent="Enter a valid 10-digit Indian mobile number.";
        return;
    }

    const birth=new Date(dob);
    const today=new Date();

    if(Number.isNaN(birth.getTime())||birth>=today){
        $("signupError").textContent="Enter a valid past date of birth.";
        return;
    }

    if(!strongPassword(pw)){
        $("signupError").textContent="Password needs 8+ characters with uppercase, lowercase, number and special character.";
        return;
    }

    if(pw!==confirm){
        $("signupError").textContent="Passwords do not match.";
        return;
    }

    if(!$("signupTerms").checked){
        $("signupError").textContent="You must accept the terms.";
        return;
    }

    try{

        const response=await fetch("/api/signup",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                name:name,
                email:email,
                phone:mobile,
                dob,
                password:pw
            })
        });

        const data=await response.json();

        if(!data.success){
            $("signupError").textContent=data.error;
            return;
        }

        localStorage.setItem(
            "railSession",
            JSON.stringify({
                name,
                email
            })
        );

        setSession();

        modal.classList.remove("show");

        signup.reset();

        alert("Registration Successful!");

    }catch(err){

        $("signupError").textContent="Unable to connect to server.";

        console.log(err);

    }

};

login.onsubmit = async e => {

    e.preventDefault();

    $("loginError").textContent = "";

    const email = $("loginEmail").value.trim().toLowerCase();
    const password = $("loginPassword").value;

    if (!email || !password) {
        $("loginError").textContent = "Email and password are mandatory.";
        return;
    }

    try {

        const response = await fetch("/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (!data.success) {
            $("loginError").textContent = data.message;
            return;
        }

        localStorage.setItem(
            "railToken",
            data.token
        );

        localStorage.setItem(
            "railSession",
            JSON.stringify(data.user)
        );

        setSession();

        modal.classList.remove("show");

        login.reset();

    } catch (err) {

        $("loginError").textContent = "Unable to connect to server.";

        console.error(err);

    }

};

function setSession(){

    window.dispatchEvent(new Event("railSessionChanged"));

    const user = JSON.parse(localStorage.getItem("railSession") || "null");

    $("user").textContent = user ? user.name : "Guest";

    $("authBtn").textContent = user ? "LOGOUT" : "LOGIN / SIGN UP";

    if(user){

        $("authBtn").onclick = () => {

            localStorage.removeItem("railSession");
            localStorage.removeItem("railToken");

            setSession();

        };

    }else{

        $("authBtn").onclick = () => {

            modal.classList.add("show");

        };

    }

}

setSession();

})();