import DepthKeys from '../consts/DepthKeys'
import SceneKeys from '../consts/SceneKeys'

export default class Victory extends Phaser.Scene {
  constructor() {
    super(SceneKeys.Victory)
  }

  create() {
    this.input.addPointer(1)
    
    // Victory message
    this.add
      .bitmapText(
        Math.floor(this.scale.width / 2),
        Math.floor(this.scale.height / 2) - 50,
        'pixel-white',
        'VICTORY!',
        32,
        1
      )
      .setOrigin(0.5)
      .setDepth(DepthKeys.UserInterface)
      .setTint(0x00ff00) // Green color

    // Instructions
    this.add
      .bitmapText(
        Math.floor(this.scale.width / 2),
        Math.floor(this.scale.height / 2) + 20,
        'pixel-white',
        'Press SPACE or touch the screen\nto play again.',
        24,
        1
      )
      .setOrigin(0.5)
      .setDepth(DepthKeys.UserInterface)
      .setInteractive()

    this.input.on(
      'gameobjectdown',
      (pointer: Phaser.Input.Pointer, gameObject: Phaser.GameObjects.Image) => {
        this.restartGame()
      }
    )

    this.input.keyboard.once('keydown-SPACE', () => {
      this.restartGame()
    })
  }

  private restartGame() {
    this.scene.stop(SceneKeys.Victory)

    this.scene.stop(SceneKeys.MainScene)
    this.scene.start(SceneKeys.MainScene)
  }
}


