import DepthKeys from "../consts/DepthKeys";
import EventKeys from "../consts/EventKeys";
import SceneKeys from "../consts/SceneKeys";
import TextureKeys from "../consts/TextureKeys";
import Player from "../objects/Player";
import { sceneEvents } from "../events/EventCenter";
import { store } from "../../store";

export default class UserInterface extends Phaser.Scene {
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    private player!: Player;
    private hearts!: Phaser.GameObjects.Group;
    private coinsLabel!: Phaser.GameObjects.BitmapText;

    constructor() {
        super({ key: SceneKeys.UserInterface });
    }

    init(data: {
        cursors: Phaser.Types.Input.Keyboard.CursorKeys;
        player: Player;
    }) {
        this.cursors = data.cursors;
        this.player = data.player;
    }

    create() {
        this.input.addPointer(1);
        const userdata = store.getState().user.userdata;
        const hasWeapon = userdata && (userdata as any).weapon != null;
        // Show knife button by default (for demo purposes) or if player has weapon
        if (hasWeapon || true) {
            const knifeButton = this.add
                .image(
                    this.scale.width - 52 - 40,
                    this.scale.height - 52 - 90,
                    TextureKeys.FlyingKnifeButton
                )
                .setScale(2)
                .setDepth(DepthKeys.UserInterface)
                .setInteractive();
            
            // Store reference for touch events
            (this as any).knifeButton = knifeButton;
        }
        this.input.on(
            "gameobjectdown",
            (
                _pointer: Phaser.Input.Pointer,
                gameObject: Phaser.GameObjects.Image
            ) => {
                // Check if this is the knife button
                if (gameObject.texture && gameObject.texture.key === TextureKeys.FlyingKnifeButton) {
                    if ((this.cursors as any).space) {
                        (this.cursors as any).space.isDown = true;
                    }
                    gameObject.setTint(0x999999);
                }
            }
        );
        this.input.on(
            "gameobjectup",
            (
                _pointer: Phaser.Input.Pointer,
                gameObject: Phaser.GameObjects.Image
            ) => {
                // Check if this is the knife button
                if (gameObject.texture && gameObject.texture.key === TextureKeys.FlyingKnifeButton) {
                    if ((this.cursors as any).space) {
                        (this.cursors as any).space.isDown = false;
                    }
                    gameObject.clearTint();
                }
            }
        );

        this.hearts = this.add.group({
            classType: Phaser.GameObjects.Image,
        });
        console.log("player health", this.player.health);
        const maxHearts =
            this.player.maxHealth % 2 === 0
                ? this.player.maxHealth / 2
                : (this.player.maxHealth + 1) / 2;
        this.hearts.createMultiple({
            key: TextureKeys.UIHeartFull,
            setXY: {
                x: 20,
                y: 70,
                stepX: 32,
            },
            quantity: maxHearts,
        });
        this.handlePlayerHealthChanged(this.player.health);
        this.hearts.setDepth(DepthKeys.UserInterface);
        sceneEvents.on(
            EventKeys.PlayerHealthChanged,
            this.handlePlayerHealthChanged,
            this
        );

        const coinIcon = this.add.sprite(6, 84, TextureKeys.Coin);
        coinIcon.setOrigin(0, 0);
        
        // Create coin label - ensure font is loaded first
        // Wait a frame to ensure bitmap font is fully initialized
        this.time.delayedCall(0, () => {
            try {
                if (this.cache.bitmapFont.exists("pixel-white")) {
                    this.coinsLabel = this.add.bitmapText(26, 86, "pixel-white", "0", 16);
                    this.coinsLabel.setDepth(DepthKeys.UserInterface);
                } else {
                    // If font doesn't exist, create it anyway (might be loading)
                    this.coinsLabel = this.add.bitmapText(26, 86, "pixel-white", "0", 16);
                    this.coinsLabel.setDepth(DepthKeys.UserInterface);
                }
            } catch (error) {
                console.warn("Error creating coin label:", error);
            }
        });
        
        sceneEvents.on(EventKeys.PlayerCoinsChanged, (coins: number) => {
            this.updateCoinText(coins);
        });

        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            sceneEvents.off(
                EventKeys.PlayerHealthChanged,
                this.handlePlayerHealthChanged,
                this
            ),
                sceneEvents.off(EventKeys.PlayerCoinsChanged);
        });
    }

    private handlePlayerHealthChanged(health: number) {
        if (!this.hearts || !this.hearts.children) {
            console.log("player health NaN", health);
            return;
        }
        this.hearts.children.each((gameObject, index) => {
            const hearth = gameObject as Phaser.GameObjects.Image;

            if (index * 2 + 1 <= health) {
                if (health - (index * 2 + 2) >= 0) {
                    hearth.setTexture(TextureKeys.UIHeartFull);
                } else {
                    hearth.setTexture(TextureKeys.UIHeartHalf);
                }
            } else {
                hearth.setTexture(TextureKeys.UIHeartEmpty);
            }
            return true;
        });
    }

    private updateCoinText(coins: number) {
        if (!this.coinsLabel || !this.coinsLabel.active) {
            // If label doesn't exist yet, create it now
            if (this.cache.bitmapFont.exists("pixel-white")) {
                this.coinsLabel = this.add.bitmapText(26, 86, "pixel-white", coins.toString(), 16);
                this.coinsLabel.setDepth(DepthKeys.UserInterface);
            }
            return;
        }
        
        try {
            // Check if the bitmap text's font data is available
            const fontData = (this.coinsLabel as any).fontData;
            if (fontData && fontData.chars) {
                this.coinsLabel.setText(coins.toString());
            } else {
                // Font data not ready, try to recreate the label
                this.coinsLabel.destroy();
                this.coinsLabel = this.add.bitmapText(26, 86, "pixel-white", coins.toString(), 16);
                this.coinsLabel.setDepth(DepthKeys.UserInterface);
            }
        } catch (error) {
            console.warn("Error updating coin text, recreating label:", error);
            try {
                if (this.coinsLabel) {
                    this.coinsLabel.destroy();
                }
                this.coinsLabel = this.add.bitmapText(26, 86, "pixel-white", coins.toString(), 16);
                this.coinsLabel.setDepth(DepthKeys.UserInterface);
            } catch (retryError) {
                console.error("Failed to recreate coin label:", retryError);
            }
        }
    }
}
