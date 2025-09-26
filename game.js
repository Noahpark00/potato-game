var config = {
    type: Phaser.AUTO,
    width: 600,
    height: 600,
    physics: {
        default: 'arcade',
    },
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var game = new Phaser.Game(config);

const pHealth = document.querySelector('#playerHealth')
const eHealth = document.querySelector('#enemyHealth')

let player
let playerHealth = 10
let stopPress = false
let tile = 60
let enemies = []
let enemyHealth = 10

function preload ()
{
    this.load.image('ground', 'assets/ground.png')
    this.load.image('player', 'assets/player.png')
    this.load.image('enemy', 'assets/enemy.png')
}

function create ()
{
    //draw ground
    for(let x = 30; x < 600; x += 60){
        for(let y = 30; y < 600; y += 60){
            this.add.image(x, y, 'ground')
        }
    }

    //draw player
    player = this.physics.add.sprite(30, 570, 'player')

    //init keys
    cursors = this.input.keyboard.createCursorKeys()

    //make enemies
    enemy = this.physics.add.sprite(570, 30, 'enemy')
    enemies.push(enemy)
}

function update (){
    //right move
    if(cursors.right.isDown){
        if(stopPress === false && player.x < 570){
            player.setX(player.x += tile)
            enemyMove()
            stopPress = true
        }
    }
    //left move
    if(cursors.left.isDown){
        if(stopPress === false && player.x > 30){
            player.setX(player.x -= tile)
            enemyMove()
            stopPress = true
        }
    }
    //up move
    if(cursors.up.isDown){
        if(stopPress === false && player.y > 30){
            player.setY(player.y -= tile)
            enemyMove()
            stopPress = true
        }
    }
    //down move
    if(cursors.down.isDown){
        if(stopPress === false &&  player.y < 570){
            player.setY(player.y += tile)
            enemyMove()
            stopPress = true
        }
    }

    if(cursors.right.isUp && cursors.left.isUp && cursors.up.isUp && cursors.down.isUp){
        stopPress = false
    }


    pHealth.innerHTML = 'Player health: ' + playerHealth
    eHealth.innerHTML = 'Enemy health: ' + enemyHealth

}

function enemyMove(){
    for(let i = 0; i < enemies.length; i++){
        let enemy = enemies[i]
        let dx = Math.abs(enemy.x - player.x)
        let dy = Math.abs(enemy.y - player.y)
        if(dx >= dy){
            if(enemy.x < player.x && player.x > enemy.x + tile){
                enemy.setX(enemy.x += tile)
                break
            }
            if(enemy.x > player.x && player.x < enemy.x - tile){
                enemy.setX(enemy.x -= tile)
                break
            }
        }
        else{
            if(enemy.y < player.y && player.y > enemy.y + tile){
                enemy.setY(enemy.y += tile)
                break
            }
            if(enemy.y > player.y && player.y < enemy.y - tile){
                enemy.setY(enemy.y -= tile)
                break
            }
        }
    }
}