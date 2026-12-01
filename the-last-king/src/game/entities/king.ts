import { Scene, GameObjects, Physics } from 'phaser';

export class King extends GameObjects.Rectangle{
        constructor(scene: Scene, x: number, y: number)
            {
                        super(scene, x, y, 40, 50, 0x4169e1);

                        scene.add.existing(this);
                                        scene.physics.add.existing(this);

                                                const body = this.body as Physics.Arcade.Body;

                                                        body.setMaxVelocity(250, 600);
                                                                body.setDragX(600);
            }
        }