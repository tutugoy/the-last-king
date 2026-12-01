import { Scene, GameObjects } from 'phaser';

export class HealthBar
{
    private background: GameObjects.Rectangle;
    private fill: GameObjects.Rectangle;
    private width: number;
    private height: number;

    constructor(scene: Scene, x: number, y: number, width: number, height: number)
    {
        this.width = width;
        this.height = height;

        this.background = scene.add.rectangle(
            x, y, width, height, 0x333333
        );

        this.fill = scene.add.rectangle(
            x, y, width, height, 0x00ff00
        );

        this.background.setOrigin(0, 0);
        this.fill.setOrigin(0, 0);

        this.background.setScrollFactor(0);
        this.fill.setScrollFactor(0);
    }

    setHealth(currentHealth: number, maxHealth: number)
    {
        const safeMaxHealth = maxHealth > 0 ? maxHealth : 1;
        const percentage = Math.max(0, Math.min(1, currentHealth / safeMaxHealth));

        this.fill.setSize(this.width * percentage, this.height);
    }
}
