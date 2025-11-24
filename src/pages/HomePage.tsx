import { useRef } from "react";
import { IRefPhaserGame, PhaserGame } from "../game/PhaserGame";

function HomePage() {
    //  References to the PhaserGame component (game and scene are exposed)
    const phaserRef = useRef<IRefPhaserGame | null>(null);

    // Event emitted from the PhaserGame component
    const currentScene = (scene: Phaser.Scene) => {
        console.log("current Scene");
    };
    return <PhaserGame ref={phaserRef} currentActiveScene={currentScene} />;
}

export default HomePage;
