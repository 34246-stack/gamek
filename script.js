//intro Canvas
/*const canvas  = document.getElementById('board');
const context = board.getContext('2d');

//console.log(context);
/*const myImage = new Image();
myImage.src = "Main/main.png";
myImage.onload  = function (){
    context.drawImage(myImage,10,30,110,120);
}  */

//เริ่มเกมโว้ย

//หน้าจอ
let board;
let boardWidth =800;
let boardHeight =300;
let context;

//ตั้งค่ามินเนี่ยน
let playerWidth = 110 ;
let playerHeight = 85;
let playerX =50;
let playerY  =  boardHeight - playerHeight;
let playerImg;
let player ={
    x:playerX,
    y:playerY,
    width:playerWidth,
    height:playerHeight,
}
let gameOver = false;
let score =0;
let time =0;

//อุปสัก
let boxImg;
let boxWidth=60;
let boxHeight=70;
let boxX=700;
let boxY =boardHeight-boxHeight;

//เซ้ดอุปสัก
let boxesArray =[];
let boxSpeed = -3; 

//เเรงโหทถ่วง เหยียบพื้น
let velocityY = 0;
let gravity = 0.28; 

console.log(player);

//กำหนดเหตุหารดริ่มต้นเกม
window.onload  = function(){
    //DISPLAY
    board =   document.getElementById('board');
    board.height =boardHeight;
    board.width = boardWidth;
    context = board.getContext('2d');
    //player
    playerImg=  new Image();
    playerImg.src = "Main/pngegg.png";
    playerImg.onload  = function (){
        context.drawImage(playerImg,player.x,player.y,player.width,player.height);  
    }

    //request animation frame
    requestAnimationFrame(update);

    // ดักกระโดด
    document.addEventListener("keydown", movePlayer);
    
    //สร้าง box
    boxImg  = new Image();
    boxImg.src ="Main/wee.png";  
    setInterval(createBox,2000);

}

//function update 
function update(){
    requestAnimationFrame(update);//อัพเดดอนิเมชั้นตลอดเวลา  

    if(gameOver){
        return //ตรวจสออบว่าเกมโอเว้อมั้ย
    } 

    context.clearRect( 0,0,board.width , board.height); //เครียภภาพซ้อน
    velocityY += gravity;

    //create play object
    player.y =Math.min(player.y + velocityY,playerY);
    context.drawImage(playerImg,player.x,player.y,player.width,player.height);

    //สร้างอุปสัก 
    for(let i =0; i<boxesArray.length ; i++){
        let  box =boxesArray[i];
        box.x += boxSpeed;
        context.drawImage(box.img , box.x , box.y, box.width, box.height);
        
        //ตรวจสออบเวื่อไขการชนของอุปสรรค
        if(onCollision(player,box)){
            gameOver =true;
            //เเจ้งเตือนผุ้เล่น
            context.font ="normal bold 40px  Arial";
            context.textAlign="center";
            context.fillText("GameOver!",boardWidth/2 ,boardHeight/2);
            context.font ="normal bold 30px  Arial";
            context.fillText("Score : " + (score+1) ,boardWidth/2 , 200  );

        }
    }
    //นับคะเเนน
    score++;
    context.font ="normal bold 20px  Arial";
    context.textAlign="left";
    context.fillText("score :"+ score,10,30);

    //นับเวลา 
    time += 0.01;
    context.font ="normal bold 20px  Arial";
    context.textAlign="right";
    context.fillText("Time :"+ (time.toFixed(2)),765,30);


}

//เครื่อนตัวละคร 
function  movePlayer(e){
    if(gameOver){
        return;
    }
    if(e.code == "Space"&& player.y == playerY){
        velocityY=  -11 ;
    }
}
function createBox(){
    if(gameOver){
        return;
    }
    let box ={
        img:boxImg,
        x:boxX,
        y:boxY,
        width:boxWidth,
        height:boxHeight,
    }
    boxesArray.push(box);

    if(boxesArray.length > 5){
        boxesArray.shift ; 
    }
}
function onCollision(obj1 ,obj2){
    return obj1.x < (obj2.x + obj2.width)&&
            (obj1.x+ obj1.width)>obj2.x //ชนกันเเนวนอน
            &&
            obj1.y <(obj2.y + obj2.height)&&
            (obj1.y + obj1.height) > obj2.y //ชนกันแนวตั้ง
}

// restart game
function restartGame() {
    location.reload();
}