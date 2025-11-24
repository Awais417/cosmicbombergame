import DepthKeys from "../consts/DepthKeys";
import EventKeys from "../consts/EventKeys";
import SceneKeys from "../consts/SceneKeys";
import TextureKeys from "../consts/TextureKeys";
import Lizard01 from "../objects/Lizard01";
import Player from "../objects/Player";
import TreasureChest from "../objects/TreasureChest";
import { sceneEvents } from "../events/EventCenter";
import { debugDraw } from "../utils/debug";

export default class MainScene extends Phaser.Scene {
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    private player!: Player;
    private flyingKnifes!: Phaser.Physics.Arcade.Group;
    private lizards01!: Phaser.Physics.Arcade.Group;
    private playerLizards01Collider!: Phaser.Physics.Arcade.Collider;
    private chests!: Phaser.Physics.Arcade.StaticGroup;
    private totalChests = 0;
    private openedChests = 0;
    private totalEnemies = 0;
    private defeatedEnemies = 0;

    constructor() {
        super({ key: SceneKeys.MainScene });
    }

    preload() {
        this.cursors = this.input.keyboard.createCursorKeys();
        // Add SPACE key to cursors
        (this.cursors as any).space = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    }

    create() {
        const map = this.make.tilemap({ key: TextureKeys.Forest01 });
        const tileset = map.addTilesetImage(
            "forest01",
            TextureKeys.Forest01Tiles,
            32,
            32
        );
        this.physics.world.setBounds(
            0,
            0,
            map.widthInPixels,
            map.heightInPixels
        );
        const groundLayer = map.createLayer("ground", tileset);
        groundLayer.setDepth(DepthKeys.Ground);
        groundLayer.setCollisionByProperty({ collides: true });
        debugDraw(groundLayer, this);
        const wallsLayer = map.createLayer("walls", tileset);
        wallsLayer.setDepth(DepthKeys.Walls);
        wallsLayer.setCollisionByProperty({ collides: true });
        debugDraw(wallsLayer, this);
        const upperWallsLayer = map.createLayer("upper-walls", tileset);
        upperWallsLayer.setDepth(DepthKeys.UpperWalls);
        upperWallsLayer.setCollisionByProperty({ collides: true });
        debugDraw(upperWallsLayer, this);

        this.chests = this.physics.add.staticGroup({
            classType: TreasureChest,
        });
        const chestsLayer = map.getObjectLayer("treasure-chests");
        this.totalChests = chestsLayer.objects.length;
        this.openedChests = 0;
        chestsLayer.objects.forEach((chest) => {
            this.chests.get(chest.x, chest.y, TextureKeys.TreasureChest);
        });

        this.flyingKnifes = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            // maxSize: 3
        });

        const playerSpawn = map.getObjectLayer("player-spawn");
        playerSpawn.objects.forEach((position) => {
            this.player = new Player(
                this,
                Number(position.x),
                Number(position.y),
                TextureKeys.Faune
            );
        });
        this.player.setFlyingKnifes(this.flyingKnifes);

        this.lizards01 = this.physics.add.group({
            classType: Lizard01,
        });
        const lizards01Layer = map.getObjectLayer("lizards01");
        this.totalEnemies = lizards01Layer.objects.length;
        this.defeatedEnemies = 0;
        lizards01Layer.objects.forEach((lizard01) => {
            this.lizards01.get(lizard01.x, lizard01.y, TextureKeys.Lizard01);
        });

        this.physics.add.collider(this.player, [
            groundLayer,
            wallsLayer,
            upperWallsLayer,
        ]);
        this.physics.add.collider(this.lizards01, [
            groundLayer,
            wallsLayer,
            upperWallsLayer,
        ]);
        this.physics.add.collider(
            this.flyingKnifes,
            [groundLayer, wallsLayer, upperWallsLayer],
            this.handleFlyingKnifesWallsCollision,
            undefined,
            this
        );

        this.physics.add.collider(
            this.player,
            this.chests,
            this.handlePlayerChestCollision,
            undefined,
            this
        );

        this.playerLizards01Collider = this.physics.add.collider(
            this.player,
            this.lizards01,
            this.handlePlayerLizard01Collision,
            undefined,
            this
        );

        this.physics.add.collider(
            this.flyingKnifes,
            this.lizards01,
            this.handleFlyingKnifesLizards01Collision,
            undefined,
            this
        );

        this.cameras.main.setBounds(
            0,
            0,
            map.widthInPixels,
            map.heightInPixels
        );
        this.cameras.main.startFollow(this.player, true);

        this.scene.run(SceneKeys.JoyStickInterface, {
            cursors: this.cursors,
        });
        console.log("this.player", this.player);
        this.scene.run(SceneKeys.UserInterface, {
            cursors: this.cursors,
            player: this.player,
        });

        // Listen for chest opened events
        sceneEvents.on(EventKeys.ChestOpened, this.onChestOpened, this);
        
        // Clean up event listeners on shutdown
        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            sceneEvents.off(EventKeys.ChestOpened, this.onChestOpened, this);
        });
    }

    update(time: number, delta: number) {
        if (!this.cursors || !this.player) return;

        this.flyingKnifes.children.each(this.removeIfOutOfBounds, this);

        this.player.update(delta, this.cursors);
    }

    private handlePlayerChestCollision(
        object1: Phaser.Types.Physics.Arcade.GameObjectWithBody,
        object2: Phaser.Types.Physics.Arcade.GameObjectWithBody
    ) {
        console.log("handle Player Chest Collision");
        const chest = object2 as TreasureChest;
        this.player.setChest(chest);
    }

    private onChestOpened() {
        this.openedChests++;
        this.checkWinCondition();
    }

    private handlePlayerLizard01Collision(
        object1: Phaser.Types.Physics.Arcade.GameObjectWithBody,
        object2: Phaser.Types.Physics.Arcade.GameObjectWithBody
    ) {
        const lizard01 = object2 as Lizard01;

        const dx = this.player.x - lizard01.x;
        const dy = this.player.y - lizard01.y;

        const direction = new Phaser.Math.Vector2(dx, dy).normalize().scale(75);

        this.player.handleDamage(direction);

        sceneEvents.emit(EventKeys.PlayerHealthChanged, this.player.health);

        if (this.player.health <= 0) {
            this.playerLizards01Collider.destroy();
        }
    }

    private handleFlyingKnifesLizards01Collision(
        object1: Phaser.Types.Physics.Arcade.GameObjectWithBody,
        object2: Phaser.Types.Physics.Arcade.GameObjectWithBody
    ) {
        console.log("knife Lizards01 collision");
        this.flyingKnifes.remove(object1, true, true);

        const lizard01 = object2 as Lizard01;

        lizard01.handleDamage();
        
        // Check if enemy died
        if (lizard01.health <= 0) {
            this.defeatedEnemies++;
            this.checkWinCondition();
        }
    }

    private handleFlyingKnifesWallsCollision(
        object1: Phaser.Types.Physics.Arcade.GameObjectWithBody,
        object2: Phaser.Types.Physics.Arcade.GameObjectWithBody
    ) {
        console.log("knife wall collision");
        this.flyingKnifes.remove(object1, true, true);
    }

    private removeIfOutOfBounds(body: Phaser.GameObjects.GameObject) {
        const sprite = body as Phaser.Physics.Arcade.Sprite;

        if (
            !Phaser.Geom.Rectangle.Overlaps(
                this.physics.world.bounds,
                sprite.getBounds()
            )
        ) {
            this.flyingKnifes.remove(sprite, true, true);
        }
    }

    private checkWinCondition() {
        // Win condition: Defeat all enemies OR open all chests
        const allEnemiesDefeated = this.defeatedEnemies >= this.totalEnemies;
        const allChestsOpened = this.openedChests >= this.totalChests;

        if (allEnemiesDefeated || allChestsOpened) {
            console.log("Victory! Enemies defeated:", this.defeatedEnemies, "/", this.totalEnemies, 
                       "Chests opened:", this.openedChests, "/", this.totalChests);
            this.scene.run(SceneKeys.Victory);
        }
    }
}
