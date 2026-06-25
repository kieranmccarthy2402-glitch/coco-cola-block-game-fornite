# Game Setup and Score Variables
info.set_score(0)
info.set_life(3)
game.splash("Coke Block Royale!", "Get 10 Cokes to Win!")
# Create Player (Block Character)
playerSprite = sprites.create(img("""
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
        """),
    SpriteKind.player)
controller.move_sprite(playerSprite, 100, 100)
playerSprite.set_stay_in_screen(True)
# Create Coca-Cola Sprite
cokeSprite = sprites.create(img("""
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
        """),
    SpriteKind.food)
cokeSprite.set_position(randint(10, 150), randint(10, 110))
# Handle Collecting Coca-Cola

def on_on_overlap(sprite, otherSprite):
    info.change_score_by(1)
    music.ba_ding.play()
    # Check for Victory Royale Win condition
    if info.score() >= 10:
        game.over(True, effects.confetti)
    else:
        # Move Coke to a new random location
        otherSprite.set_position(randint(10, 150), randint(10, 110))
sprites.on_overlap(SpriteKind.player, SpriteKind.food, on_on_overlap)

# Spawn Fortnite Storm Enemies Game Loop

def on_update_interval():
    stormEnemy = sprites.create(img("""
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
            """),
        SpriteKind.enemy)
    # Position enemy randomly away from player
    stormEnemy.set_position(randint(0, 1) * 160, randint(0, 1) * 120)
    # Make enemy follow the player block
    stormEnemy.follow(playerSprite, 40)
game.on_update_interval(3000, on_update_interval)

# Handle Storm Enemy Hits Player

def on_on_overlap2(sprite2, otherSprite2):
    otherSprite2.destroy(effects.disintegrate, 100)
    info.change_life_by(-1)
    music.knock.play()
    scene.camera_shake(4, 500)
sprites.on_overlap(SpriteKind.player, SpriteKind.enemy, on_on_overlap2)
