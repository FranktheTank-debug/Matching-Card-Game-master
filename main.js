//Model
dict = [{ number: 1, picturePath: './pictures/card-pictures/Ace-of-clubs.png', used: 0 },
{ number: 2, picturePath: './pictures/card-pictures/Ace-of-diamonds.png', used: 0 },
{ number: 3, picturePath: './pictures/card-pictures/Ace-of-hearts.png', used: 0 },
{ number: 4, picturePath: './pictures/card-pictures/Ace-of-spades.png', used: 0 }]

let notUsable = []
let noUse = false

const randomImage = () => {
    if(noUse === false){
        console.log('numbers not usable are: ' + notUsable)
        let randNum = Math.floor(Math.random() * dict.length) + 1
        console.log('random number is: ' + randNum)
        if(notUsable.length === dict.length){
        noUse = true
        }
        notUsable.forEach(number => {
            if(randNum === number){
            console.log(number)
            console.log(randNum)
            console.log('cant be used')
            randomImage(dict)
            }
        })
        let item = loopForNum(randNum,dict,notUsable)

        if(typeof(item) === undefined){
            randomImage(dict)
        }else{
            console.log('the path is: ' + item)
            return item
        }
        }
}

const loopForNum = (randNum) => {
    let itemPath = ''
    console.log('activated')
    dict.forEach(item => {
        console.log('item number is: ' + item.number)
        console.log('item used number is: ' + item.used)
        if (item.number === randNum && item.used < 2){
                item.used += 1
                itemPath = item.picturePath
                console.log(itemPath)
        }else if(item.used === 2){
            notUsable.push(randNum)
            randomImage(dict)
        }
        })
    return itemPath
}

//view

const render = () => {
    const cardGrid = document.getElementById('cardGrid')

    let amountOfCards = 0;
    while (amountOfCards < dict.length *2) {
        amountOfCards += 1
        let element = document.createElement('img')
        element.id = 'Card ' + amountOfCards
        let dictonaryCard =  randomImage()
        console.log(dictonaryCard)
        element.src = dictonaryCard
        element.className = 'card'
        cardGrid.appendChild(element)
    }
}

render()
