const c = document.getElementById("myCanvas");
const canvasHeight = c.clientHeight;
const canvasWidth = c.width;
const ctx = c.getContext("2d");
let circle_x = 160;
let circle_y = 60;
let radius = 20;
let xSpeed = 20;
let ySpeed = 20;
let ground_x = 100;
let ground_y = 500;
let ground_height = 5;
let brinkArray = [];
let count = 0;

//min, max
//範例 100, 500
function getRandomArbitrary(min, max) {
  return min + Math.floor(Math.random() * (max - min));
}

class Brick {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 50;
    this.height = 50;
    brinkArray.push(this);
    this.visible = true;
  }

  drawBrick() {
    ctx.fillStyle = "lightgreen";
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }

  touchBall(ballX, ballY) {
    return (
      ballX + radius >= this.x &&
      ballX - radius <= this.x + this.width &&
      ballY - radius <= this.y + this.height &&
      ballY + radius >= this.y
    );
  }
}

//製作所有的brick
for (let i = 0; i < 10; i++) {
  new Brick(getRandomArbitrary(0, 950), getRandomArbitrary(0, 550));
}

c.addEventListener("mousemove", (e) => {
  ground_x = e.clientX;
});

function drawCircle() {
  //確認球是否有打到磚塊
  brinkArray.forEach((brick, index) => {
    if (brick.visible && brick.touchBall(circle_x, circle_y)) {
      count++;
      console.log(count);
      brick.visible = false;
      //改變x, y方向速度，並且從brinkArray中移除
      //從下方撞擊
      if (circle_y >= brick.y + brick.height) {
        ySpeed *= -1;
        //從上方撞擊
      } else if (circle_y <= brick.y) {
        ySpeed *= -1;
      }

      //從左方撞擊
      if (circle_x <= brick.x) {
        xSpeed *= -1;
        //從右方撞擊
      } else if (circle_x >= brick.x + brick.width) {
        xSpeed *= -1;
      }

      // brinkArray.splice(index, 1);
      // if(brinkArray.length == 0){
      //   alert("遊戲結束");
      //   clearInterval(game);
      // }
      if (count == 10) {
        alert("遊戲結束");
        clearInterval(game);
      }
    }
  });

  //確認球有沒有打到邊界
  if (circle_x + radius >= canvasWidth || circle_x - radius <= 0) {
    xSpeed *= -1;
  }

  if (circle_y + radius >= canvasHeight || circle_y - radius <= 0) {
    ySpeed *= -1;
  }

  //確認球有沒有打到橘色地板
  if (
    circle_y + radius >= ground_y &&
    circle_y < ground_y &&
    circle_x + radius >= ground_x &&
    circle_x - radius <= ground_x + 200
  ) {
    circle_y -= 40;
    ySpeed *= -1;
  }

  if (
    circle_y - radius <= ground_y + ground_height &&
    circle_y > ground_y + ground_height &&
    circle_x + radius >= ground_x &&
    circle_x - radius <= ground_x + 200
  ) {
    circle_y += 40;
    ySpeed *= -1;
  }

  //更動圓的座標
  circle_x += xSpeed;
  circle_y += ySpeed;

  //劃出黑色背景
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  //畫出所有的brick
  brinkArray.forEach((brick) => {
    if (brick.visible) {
      brick.drawBrick();
    }
  });

  //劃出可控制的橘色地板
  ctx.fillStyle = "orange";
  ctx.fillRect(ground_x, ground_y, 200, ground_height);

  //劃出圓球
  ctx.beginPath();
  ctx.arc(circle_x, circle_y, radius, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = "yellow";
  ctx.fill();
}

let game = setInterval(drawCircle, 25);
