//  Game Setup and Score Variables
info.setScore(0)
info.setLife(3)
game.splash("Coke Block Royale!", "Get 10 Cokes to Win!")
//  Create Player (Block Character)
let playerSprite = sprites.create(img`
        . . . . . . f f f f . . . . . .
        . . . . f f f 2 2 f f f . . . .
        . . . f f 2 2 2 2 2 2 f f . . .
        . . f f f f e e e e f f f f . .
        . . f e f b f 4 4 f b f e f . .
        . . f e e 4 1 f f 1 4 e e f . .
        . . . f e e e e e e e e f . . .
        . . . f e e e e e e e e f . . .
        . . . f f e e e e e e f f . . .
        . . f d d f f f f f f d d f . .
        . . f d d f 2 2 2 2 f d d f . .
        . . f f f f 5 5 5 5 f f f f . .
        . . . . f f 5 5 5 5 f f . . . .
        . . . . f f f f f f f f . . . .
        . . . . f f . . . . f f . . . .
        . . . . f f . . . . f f . . . .
        `, SpriteKind.Player)
controller.moveSprite(playerSprite, 100, 100)
playerSprite.setStayInScreen(true)
//  Create Coca-Cola Sprite
let cokeSprite = sprites.create(img`
        . . . . . . 2 2 2 . . . . . . .
        . . . . . . d d d . . . . . . .
        . . . . . 2 2 2 2 2 . . . . . .
        . . . . 2 2 2 2 2 2 2 . . . . .
        . . . . 2 2 1 2 2 2 2 . . . . .
        . . . . 2 2 1 1 2 2 2 . . . . .
        . . . . 2 2 2 1 1 2 2 . . . . .
        . . . . 2 2 2 2 1 2 2 . . . . .
        . . . . 2 2 2 2 2 2 2 . . . . .
        . . . . 2 2 2 2 2 2 2 . . . . .
        . . . . 2 2 2 2 2 2 2 . . . . .
        . . . . 2 2 2 2 2 2 2 . . . . .
        . . . . 2 2 2 2 2 2 2 . . . . .
        . . . . 2 2 2 2 2 2 2 . . . . .
        . . . . 2 2 2 2 2 2 2 . . . . .
        . . . . . 2 2 2 2 2 . . . . . .
        `, SpriteKind.Food)
cokeSprite.setPosition(randint(10, 150), randint(10, 110))
//  Handle Collecting Coca-Cola
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function on_on_overlap(sprite: Sprite, otherSprite: Sprite) {
    info.changeScoreBy(1)
    music.baDing.play()
    //  Check for Victory Royale Win condition
    if (info.score() >= 10) {
        game.over(true, effects.confetti)
    } else {
        //  Move Coke to a new random location
        otherSprite.setPosition(randint(10, 150), randint(10, 110))
    }
    
})
//  Spawn Fortnite Storm Enemies Game Loop
game.onUpdateInterval(3000, function on_update_interval() {
    let stormEnemy = sprites.create(img`
            . . . . b b b b b b b b . . . .
            . . . b a a a a a a a a b . . .
            . . b a a a a a a a a a a b . .
            . b a a b b b b b b b b a a b .
            . b a b 9 9 9 9 9 9 9 9 b a b .
            . b a b 9 b b 9 9 b b 9 b a b .
            . b a b 9 b b 9 9 b b 9 b a b .
            . b a b 9 9 9 9 9 9 9 9 b a b .
            . b a b 9 9 b b b b 9 9 b a b .
            . b a b 9 9 9 9 9 9 9 9 b a b .
            . b a b b b b b b b b b b a b .
            . b a a a a a a a a a a a a b .
            . . b a a a a a a a a a a b . .
            . . . b b b b b b b b b b . . .
            . . . . . . f f f f . . . . . .
            . . . . . . f f f f . . . . . .
            `, SpriteKind.Enemy)
    //  Position enemy randomly away from player
    stormEnemy.setPosition(randint(0, 1) * 160, randint(0, 1) * 120)
    //  Make enemy follow the player block
    stormEnemy.follow(playerSprite, 40)
})
//  Handle Storm Enemy Hits Player
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function on_on_overlap2(sprite2: Sprite, otherSprite2: Sprite) {
    otherSprite2.destroy(effects.disintegrate, 100)
    info.changeLifeBy(-1)
    music.knock.play()
    scene.cameraShake(4, 500)
})
