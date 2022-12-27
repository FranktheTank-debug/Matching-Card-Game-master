//Model
dict = [{ number: 1, picturePath: './pictures/card-pictures/Ace-of-clubs.png', used: 0 },
{ number: 2, picturePath: './pictures/card-pictures/Ace-of-diamonds.png', used: 0 },
{ number: 3, picturePath: './pictures/card-pictures/Ace-of-hearts.png', used: 0 },
{ number: 4, picturePath: './pictures/card-pictures/Ace-of-spades.png', used: 0 }]

let noUse = false
let pic = ''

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


//view

const render = () => {
    const cardGrid = document.getElementById('cardGrid')

    let amountOfCards = 0;
    while (amountOfCards < dict.length *2) {
        pic = ''
        amountOfCards += 1
        let element = document.createElement('img')
        element.id = 'Card ' + amountOfCards
        randomImage()
        element.src = pic
        element.className = 'card'
        cardGrid.appendChild(element)
    }
}

render()
