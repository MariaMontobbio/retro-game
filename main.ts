controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    reimu,
    assets.animation`reimu_front_anim`,
    200,
    true
    )
})
let reimu: Sprite = null
reimu = sprites.create(assets.image`reimu_sprite`, SpriteKind.Player)
controller.moveSprite(reimu)
