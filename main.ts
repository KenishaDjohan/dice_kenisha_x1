function Roll_Dice () {
    list[randint(0, 5)].showImage(0)
}
function pattern () {
    list = [
    images.createImage(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `),
    images.createImage(`
        . . . . .
        . . . . .
        . # . # .
        . . . . .
        . . . . .
        `),
    images.createImage(`
        . . . . .
        . # . . .
        . . # . .
        . . . # .
        . . . . .
        `),
    images.createImage(`
        . . . . .
        . # . # .
        . . . . .
        . # . # .
        . . . . .
        `),
    images.createImage(`
        . . . . .
        . # . # .
        . . # . .
        . # . # .
        . . . . .
        `),
    images.createImage(`
        . . . . .
        . # . # .
        . # . # .
        . # . # .
        . . . . .
        `)
    ]
}
input.onGesture(Gesture.Shake, function () {
    Roll_Dice()
})
let list: Image[] = []
pattern()
Roll_Dice()
