//Model
dict = [{ number: 1, picturePath: './pictures/card-pictures/Ace-of-clubs.png', used: 0 },
{ number: 2, picturePath: './pictures/card-pictures/Ace-of-diamonds.png', used: 0 },
{ number: 3, picturePath: './pictures/card-pictures/Ace-of-hearts.png', used: 0 },
{ number: 4, picturePath: './pictures/card-pictures/Ace-of-spades.png', used: 0 }]

let amountOfCards = 0;
let pic = ''
let cardSelected = []
let score = 0
let buttonsChanged = []
let lives = 3

const randomImage = () => {
    let randNum = Math.floor(Math.random() * dict.length) + 1
    dict.forEach(item => {
        if(item.number === randNum){
            if(item.used < 2){
                item.used += 1
                lastPicId = item.number
                pic = item.picturePath
            }else if(item.used === 2){  
                randomImage()
            }
        }
    })
}

const addingSelection = (coverButtonId) => {
    let array = coverButtonId.split(' ')
    let element = document.getElementById('card ' + array[1])
    cardSelected.push(element)
    setTimeout(() => {
        if(cardSelected.length === 2){
            checkingSelection()
        }
    }, 800)
   
}


//view

const render = () => {
    console.log('Rerendering')
    const cardGrid = document.getElementById('cardGrid')
    const page = document.getElementById('page')
    score = 0
    amountOfCards = 0
    while (amountOfCards < dict.length *2) {
        pic = ''
        amountOfCards += 1


        const cardDiv = document.createElement('div')
        cardDiv.id = 'cardCover' + amountOfCards
        cardDiv.className = 'card-divs'
        cardGrid.appendChild(cardDiv)

        const element = document.createElement('img')
        element.id = 'card ' + amountOfCards
        randomImage()
        element.src = pic
        element.className = 'card'
        cardDiv.appendChild(element)

        const cardCover = document.createElement('div')
        cardCover.id = "cardButton " + amountOfCards
        cardCover.className = 'card-covers'
        cardDiv.appendChild(cardCover)
        cardCover.onclick = reveal
    }
    
    const scoreDisplay = document.createElement('p')
    scoreDisplay.innerText = `Score: ${score}`
    scoreDisplay.id = 'scoreDisplay'
    cardGrid.appendChild(scoreDisplay)

    const livesDisplay = document.createElement('p')
    livesDisplay.innerText = `Lives: ${lives}`
    livesDisplay.id = 'livesDisplay'
    cardGrid.appendChild(livesDisplay)

    
}

//Controll

const reveal = (event) => {
    const coverButton = event.target
    const coverButtonId = coverButton.id
    console.log('opacity is being changed on' + coverButton.id)
    coverButton.style.opacity = 0
    buttonsChanged.push(coverButton)
    addingSelection(coverButtonId)
}

const checkingSelection = () => {
    if(cardSelected[0].src === cardSelected[1].src){
        score += 1
        alert('Great Job')
        document.getElementById('scoreDisplay').innerText = `Score: ${score}`
    }else{
        lives -=1
        alert('That aint it chief')
        document.getElementById('livesDisplay').innerText = `Lives: ${lives}`
        buttonsChanged.forEach(button => {
            button.style.opacity = 1
        })
    }
    cardSelected = []
    buttonsChanged = []
    check()
}

const check = () => {
    console.log('scoreCheck activated')
    if(score === amountOfCards/2){
        document.getElementById('victoryModalContainer').style.opacity = 1
    }else if(lives === 0){
        document.getElementById('gameOverModalContainer').style.opacity = 1
    }
}

const tryAgain = () =>{
    window.location.reload()
}

render()
