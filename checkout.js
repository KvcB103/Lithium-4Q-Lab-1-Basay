const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processInfo() {
    let username = PARAMS.get("username");
    document.getElementById("greetings").innerText = `Hello, ${username}!`;

    let apples = PARAMS.get("apples");
    document.getElementById("apples").innerText = `You bought ${apples} apples`;

    let bananas = PARAMS.get("bananas");
    document.getElementById("bananas").innerText = `You bought ${bananas} bananas`;

    let money = PARAMS.get("money");
    document.getElementById("money").innerText = `You have ${money} money`;

    let result = money - (apples*20) + (bananas*25);

    if(result > money) {
        result = "you dont have enough money";
   } 

    document.getElementById("result").innerText = `You have ${result} of change`;
   
}