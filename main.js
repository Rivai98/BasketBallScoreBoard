homeScore = document.getElementById("home-score");
guestScore = document.getElementById("guest-score");

let homeCount = 0;
let guestCount = 0;

homeScore.textContent = homeCount
guestScore.textContent = guestCount 

function add1Point(team){
    
    if(team =="home"){
        homeCount++
        homeScore.textContent = homeCount
    }
    else if(team =="guest"){
        guestCount++
        guestScore.textContent = guestCount
    }
    if (homeCount > guestCount) {
        homeScore.style.color = "#10B981"
        guestScore.style.color = "#F94F6D"
    } else if(guestCount > homeCount) {
        guestScore.style.color = "#10B981"
        homeScore.style.color = "#F94F6D"
          
        
    }else{
        homeScore.style.color = "#F94F6D"
        guestScore.style.color = "#F94F6D"
    }

}
function add2Points(team) {
    if (team == "home") {
        homeCount+=2
        homeScore.textContent = homeCount
    }
    else if (team == "guest") {
        guestCount+=2
        guestScore.textContent = guestCount
    }

    if (homeCount > guestCount) {
        homeScore.style.color = "#10B981"
        guestScore.style.color = "#F94F6D"
    } else if (guestCount > homeCount) {
        guestScore.style.color = "#10B981"
        homeScore.style.color = "#F94F6D"


    } else {
        homeScore.style.color = "#F94F6D"
        guestScore.style.color = "#F94F6D"
    }

}

function add3Points(team) {
    if (team == "home") {
        homeCount += 3
        homeScore.textContent = homeCount
    }
    else if (team == "guest") {
        guestCount += 3
        guestScore.textContent = guestCount
    }

    if (homeCount > guestCount) {
        homeScore.style.color = "#10B981"
        guestScore.style.color = "#F94F6D"
    } else if (guestCount > homeCount) {
        guestScore.style.color = "#10B981"
        homeScore.style.color = "#F94F6D"


    } else {
        homeScore.style.color = "#F94F6D"
        guestScore.style.color = "#F94F6D"
    }

}

function resetGame() {
    homeCount = 0;
    guestCount = 0;
    homeScore.textContent = homeCount
    guestScore.textContent = guestCount
    homeScore.style.color = "#F94F6D"
    guestScore.style.color = "#F94F6D"
}