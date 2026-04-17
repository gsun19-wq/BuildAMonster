class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;
        
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my;   // create an alias to this.my for readability

        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.
        my.sprite.armRight = this.add.sprite(this.bodyX + 75, this.bodyY + 60, "monsterParts", "arm_greenB.png");
        my.sprite.armLeft = this.add.sprite(this.bodyX - 75, this.bodyY + 60, "monsterParts", "arm_greenB.png");
        my.sprite.armLeft.flipX = true;

        my.sprite.legLeft = this.add.sprite(this.bodyX - 35, this.bodyY + 90, "monsterParts", "leg_greenB.png");
        my.sprite.legRight = this.add.sprite(this.bodyX + 35, this.bodyY + 90, "monsterParts", "leg_greenB.png");
        my.sprite.legLeft.flipX = true;

        my.sprite.leftEar = this.add.sprite(this.bodyX - 65, this.bodyY - 70, "monsterParts", "detail_green_ear.png");
        my.sprite.rightEar = this.add.sprite(this.bodyX + 65, this.bodyY - 70, "monsterParts", "detail_green_ear.png");
        my.sprite.leftEar.flipX = true;

        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");

        my.sprite.leftEye = this.add.sprite(this.bodyX + 35, this.bodyY, "monsterParts", "eye_yellow.png");
        my.sprite.RightEye = this.add.sprite(this.bodyX - 35, this.bodyY, "monsterParts", "eye_blue.png");

        my.sprite.fangsMouse = this.add.sprite(this.bodyX, this.bodyY + 50, "monsterParts", "mouthI.png");
        my.sprite.smileMouse = this.add.sprite(this.bodyX, this.bodyY + 50, "monsterParts", "mouth_closed_happy.png");
        my.sprite.fangsMouse.visible = false;

        this.sKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.fKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);
        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    }

    update() {
        let my = this.my;    // create an alias to this.my for readability

       if (Phaser.Input.Keyboard.JustDown(this.sKey)) {
            my.sprite.smileMouse.visible = true;
            my.sprite.fangsMouse.visible = false;
        }

        if (Phaser.Input.Keyboard.JustDown(this.fKey)) {
            my.sprite.smileMouse.visible = false;
            my.sprite.fangsMouse.visible = true;
        }

        if (this.aKey.isDown && !this.dKey.isDown) {
            for (let part in my.sprite) {
                my.sprite[part].x -= 1;
            }
        }

        if (this.dKey.isDown && !this.aKey.isDown) {
            for (let part in my.sprite) {
                my.sprite[part].x += 1;
            }
        }
    }

}