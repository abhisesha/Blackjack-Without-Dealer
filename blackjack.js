let cards = [getRandomcard() , getRandomcard()]
sum = cards[0] + cards[1]

let isBlackjack = false
let isAlive = false
let messageEL = document.getElementById("question_txt")
let sumEL = document.querySelector("#sum_txt")
let cardEL = document.querySelector("#card_txt")

function startgame(){
    rendergame()
}

function getRandomcard(){
    let temp_num = Math.floor(Math.random()*13)+1
    if(temp_num === 1){
        return 11
    }
    else if(temp_num > 10){
        return 10
    }
    else{
        return temp_num
    }
}

function rendergame() {
    if (sum <= 20) {
        cardEL.textContent = "CARDS: "
        for(i=0 ; i<cards.length ; i++){
            cardEL.textContent += cards[i] + " "
        }
        sumEL.textContent = "SUM: " + sum
        messageEL.textContent = "Do You want to Draw A New Card ?"
        isAlive = true
    }
    else if (sum === 21) {
        cardEL.textContent = "CARDS: " + cards
        sumEL.textContent = "SUM: " +  sum
        messageEL.textContent = "Congrats , You have got the Black Jack!"
        isBlackjack = true
    }

    else {
        cardEL.textContent = "CARDS: " + cards
        sumEL.textContent = "SUM: " +  sum
        messageEL.textContent = "You have Lost :("
        isAlive = false
    }
}

function newcard() {
    if(isAlive === true){
        cards.push(getRandomcard())
        sum += cards[cards.length-1]
        rendergame()
    }
}