const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const WIDTH = canvas.width;
const HEIGHT = canvas.height;

let score = 0;
let gameOver = false;

const keys = {};

document.addEventListener("keydown",(e)=>{
    keys[e.key]=true;
});

document.addEventListener("keyup",(e)=>{
    keys[e.key]=false;
});

const car={
    x:WIDTH/2,
    y:HEIGHT/2,

    width:40,
    height:70,

    angle:-Math.PI/2,

    speed:2
};

const obstacles=[];
const rewards=[];

function random(min,max){
    return Math.random()*(max-min)+min;
}

function createObstacle(){
    obstacles.push({
        x:random(20,WIDTH-20),
        y:random(20,HEIGHT-20),
        r:20
    });
}

function createReward(){
    rewards.push({
        x:random(20,WIDTH-20),
        y:random(20,HEIGHT-20),
        r:12
    });
}

for(let i=0;i<15;i++){
    createObstacle();
}

for(let i=0;i<10;i++){
    createReward();
}

const carImage = new Image();
carImage.src = "car.png";

function drawCar(){

    ctx.save();

    ctx.translate(car.x,car.y);

    ctx.rotate(car.angle + Math.PI/2);

    ctx.drawImage(
        carImage,
        -car.width/2,
        -car.height/2,
        car.width,
        car.height
    );

    ctx.restore();

}

function drawObstacles(){

    ctx.fillStyle="black";

    obstacles.forEach(o=>{

        ctx.beginPath();
        ctx.arc(o.x,o.y,o.r,0,Math.PI*2);
        ctx.fill();

    });

}

function drawRewards(){

    ctx.fillStyle="gold";

    rewards.forEach(r=>{

        ctx.beginPath();
        ctx.arc(r.x,r.y,r.r,0,Math.PI*2);
        ctx.fill();

    });

}

function update(){

    if(gameOver) return;

    if(keys["ArrowLeft"]){

        car.angle-=0.05;

    }

    if(keys["ArrowRight"]){

        car.angle+=0.05;

    }

    if(keys["ArrowDown"]){

        car.angle+=Math.PI;

        keys["ArrowDown"]=false;

    }

    if(keys["Control"]){

        car.speed=5;

    }else{

        car.speed=2;

    }

    car.x+=Math.cos(car.angle)*car.speed;
    car.y+=Math.sin(car.angle)*car.speed;

    if(car.x<0) car.x=0;
    if(car.x>WIDTH) car.x=WIDTH;

    if(car.y<0) car.y=0;
    if(car.y>HEIGHT) car.y=HEIGHT;

    obstacles.forEach(o=>{

        const dx=car.x-o.x;
        const dy=car.y-o.y;

        const d=Math.sqrt(dx*dx+dy*dy);

        if(d<o.r+20){

            gameOver=true;

        }

    });

    rewards.forEach((r,index)=>{

        const dx=car.x-r.x;
        const dy=car.y-r.y;

        const d=Math.sqrt(dx*dx+dy*dy);

        if(d<r.r+20){

            score++;

            rewards.splice(index,1);

            createReward();

        }

    });

}

function draw(){

    ctx.clearRect(0,0,WIDTH,HEIGHT);

    drawObstacles();

    drawRewards();

    drawCar();

    ctx.fillStyle="white";
    ctx.font="25px Arial";

    ctx.fillText("Score : "+score,20,40);

    if(gameOver){

        ctx.fillStyle="red";
        ctx.font="60px Arial";
        ctx.fillText("GAME OVER",250,300);

    }

}

function gameLoop(){

    update();

    draw();

    requestAnimationFrame(gameLoop);

}

gameLoop();