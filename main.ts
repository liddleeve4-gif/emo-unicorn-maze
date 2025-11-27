scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile0`, function (sprite, location) {
    tiles.setTileAt(location, sprites.dungeon.floorDark0)
    for (let value of tiles.getTilesByType(sprites.dungeon.doorOpenEast)) {
        tiles.setTileAt(value, sprites.dungeon.floorDark0)
        tiles.setWallAt(value, false)
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile1`, function (sprite, location) {
    info.changeLifeBy(1)
    tiles.setTileAt(location, sprites.dungeon.floorDark0)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile`, function (sprite, location) {
    info.changeLifeBy(-1)
    tiles.setTileAt(location, sprites.dungeon.floorDark0)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.setImage(assets.image`fat dino`)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairWest, function (sprite, location) {
    for (let value of tiles.getTilesByType(sprites.dungeon.doorOpenSouth)) {
        tiles.setTileAt(value, sprites.dungeon.floorDark0)
        tiles.setWallAt(value, false)
        game.gameOver(false)
    }
})
function createlevel () {
    if (level == 1) {
        tiles.setCurrentTilemap(tilemap`level1`)
        game.showLongText("Level 1", DialogLayout.Top)
    } else if (level == 2) {
        tiles.setCurrentTilemap(tilemap`level2`)
        mySprite = sprites.create(assets.image`fat dino`, SpriteKind.Player)
        game.showLongText("Level 2", DialogLayout.Top)
    } else if (level == 3) {
        tiles.setCurrentTilemap(tilemap`level3`)
        mySprite = sprites.create(assets.image`fat dino`, SpriteKind.Player)
        game.showLongText("Level 3", DialogLayout.Top)
    } else if (level == 4) {
        tiles.setCurrentTilemap(tilemap`level4`)
        mySprite = sprites.create(assets.image`fat dino`, SpriteKind.Player)
        game.showLongText("Level 4", DialogLayout.Top)
    }
    controller.moveSprite(mySprite)
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.collectibleInsignia)
    scene.cameraFollowSprite(mySprite)
}
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.purpleSwitchDown, function (sprite, location) {
    tiles.setTileAt(location, sprites.dungeon.floorDark0)
    for (let value of tiles.getTilesByType(sprites.dungeon.doorOpenSouth)) {
        tiles.setTileAt(value, sprites.dungeon.floorDark0)
        tiles.setWallAt(value, false)
    }
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    info.changeScoreBy(-1)
    tiles.setTileAt(location, sprites.dungeon.floorDark0)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.setImage(assets.image`fat dino`)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.hazardLava1, function (sprite, location) {
    game.gameOver(false)
    mySprite.startEffect(effects.fire)
})
function clearlevel () {
    for (let value of sprites.allOfKind(SpriteKind.Player)) {
        sprites.destroy(value)
    }
    level += 1
    createlevel()
}
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.hazardSpike, function (sprite, location) {
    game.gameOver(true)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.purpleSwitchUp, function (sprite, location) {
    tiles.setTileAt(location, sprites.dungeon.floorDark0)
    for (let value of tiles.getTilesByType(sprites.dungeon.doorOpenNorth)) {
        tiles.setTileAt(value, sprites.dungeon.floorDark0)
        tiles.setWallAt(value, false)
    }
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.collectibleRedCrystal, function (sprite, location) {
    game.gameOver(false)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestOpen, function (sprite, location) {
    info.changeScoreBy(1)
    tiles.setTileAt(location, sprites.dungeon.floorDark0)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairSouth, function (sprite, location) {
    clearlevel()
})
let mySprite: Sprite = null
let level = 0
level = 1
mySprite = sprites.create(assets.image`fat dino`, SpriteKind.Player)
controller.moveSprite(mySprite)
scene.cameraFollowSprite(mySprite)
info.setLife(3)
info.startCountdown(300)
createlevel()
