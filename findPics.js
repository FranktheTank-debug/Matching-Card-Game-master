const {readdirSync} = require('fs')
const { builtinModules } = require('module')

const walk = dir => {
    const folder = []

    const files = readdirSync(dir)
    console.log(files)
    return files
}

const files = walk('./pictures/card-pictures')

const images = files => {
    let index = 0
    let dict = []
    console.log(files)
    console.log(typeof(files))
    files.forEach(pic => {
        index += 1 
        dict.push({number: index, picturePath: pic, used: 0})
    })
    console.log(dict)

    return dict
}

dict = images(files)

module.exports = dict