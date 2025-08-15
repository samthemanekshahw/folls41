// メインシーン

WorldVY = 5;
WorldRakkaVY = 5;

var GameMain;
phina.define('MainScene', {
  superClass: 'DisplayScene',
  // コンストラクタ
  // コンストラクタ
  init: function() {
    // 親クラス初期化
    this.superInit();

    GameMain = this;
    // 背景色
    this.backgroundColor = 'white';
    // canvas要素描画用
    var elem  = PlainElement({
      width: 640,
      height: 960, 
    }).addChildTo(this).setPosition(320, 480);
    // canvasパラメータ指定
    elem.canvas.context.strokeStyle = 'white';
    elem.canvas.context.lineWidth = 4;
    // プレイヤー
    var player = CircleShape().addChildTo(this);
    player.setPosition(320, 680).hide();
    this.speed =11;
    this.rakkaSpeed = 15;
    player.physical.velocity.x = this.speed;
    this.player = player;
    // 2番目い以降の点グループ
    this.pointGroup = DisplayElement().addChildTo(this);

    this.blockGroup = DisplayElement().addChildTo(this);

    // 最初の点追加
    this.addPoint();
    // 参照用
    this.elem = elem;

    WorldVY = this.rakkaSpeed;

    this.repop = 15;

    this.hitFLG = false;
    this.score = 1;

    this.level = 1;

    this.setLevel(this.level);

  },
  // タッチ開始
  onpointstart: function(e) {
    
    this.touchFLG = true;
    this.player.physical.velocity.x *= -1;

    this.addPoint();
    if(!this.hitFLG){
      SoundManager.play("pi");
    }




  },
  // タッチ移動中
  onpointmove: function(e) {


    
  },
  // タッチ終了
  onpointend: function() {

    this.touchFLG = false;
    /*
    this.player.physical.velocity.y = -this.speed;
    this.addPoint();
    */
  },

  setLevel:function(level){

    switch (level) {
      case 1:
        
        this.blockWidth = 22;
        this.blockHeight = 111;

        this.repop = 22;

        break;


      case 2:

        this.blockWidth = 100;
        this.blockHeight = 100;
        this.repop = 20;

        
        break;

      case 3:

        this.blockWidth = 11;
        this.blockHeight = 155;
        this.repop = 11;

        
        break;
        
      case 4:

        this.blockWidth = 155;
        this.blockHeight = 20;
        this.repop = 20;



        break;

      case 5:


        this.blockWidth = 180;
        this.blockHeight = 180;
        this.repop = 30;

        
        break;


      case 6:

        this.blockWidth = 10;
        this.blockHeight = 170;
        this.repop = 9;

        
        break;

      case 7:

        this.blockWidth = 22;
        this.blockHeight = 111;

        this.repop = 8;


        
        break;
        
      case 8:


        this.blockWidth = 155;
        this.blockHeight = 30;
        this.repop = 12;


        
        break;


      case 9:


        this.blockWidth = 80;
        this.blockHeight = 80;

        this.repop = 8;

        
        break;


      case 10:
        this.blockWidth = 22;
        this.blockHeight = 131;

        this.repop = 5;


        
        break;


      case 11:

        this.blockWidth = 10;
        this.blockHeight = 151;

        this.repop = 4;


        
        break;



      case 12:

      this.blockWidth = 53;
      this.blockHeight = 53;

      this.repop = 5;


        
        break;



      case 13:
        this.blockWidth = 100;
        this.blockHeight = 100;

        this.repop = 9;



        
        break;
    


      case 14:


        this.blockWidth = 80;
        this.blockHeight = 20;

        this.repop = 4;


        
        break;





      case 15:
        this.blockWidth = 22;
        this.blockHeight = 131;

        this.repop = 4;

        
        break;


        case 16:
        this.blockWidth = 44;
        this.blockHeight = 44;

        this.repop = 3;

        
        break;


      case 17:
        this.blockWidth = 22;
        this.blockHeight = 100;

        this.repop = 3;

        
        break;








      case 18:
        this.blockWidth = 100;
        this.blockHeight = 20;

        this.repop = 3;

        
        break;


        

      case 19:
        this.blockWidth = 50;
        this.blockHeight = 50;

        this.repop = 3;

        
        break;


            
      case 20:
      this.blockWidth = 22;
      this.blockHeight = 120;

      this.repop = 2;

      
      break;



        case 21:
        this.blockWidth = 80;
        this.blockHeight = 20;

        this.repop = 2;

        
        break;

      case 22:
        this.blockWidth = 50;
        this.blockHeight = 50;

        this.repop = 2;

        
        break;


        
        case 23:
        this.blockWidth = 100;
        this.blockHeight = 20;

        this.repop = 2;

        
        break;

      case 24:
        this.blockWidth = 70;
        this.blockHeight = 70;

        this.repop = 2;

        
        break;





      default:
        break;
    }


  }, 

  // 更新処理
  update: function(app) {
    this.score++;
    var player = this.player;
    var points = this.pointGroup.children;
    var blocks = this.blockGroup.children;

    var canvas = this.elem.canvas;

    if(app.frame % this.repop== 0){
      this.addBlock();      
    }
    
    if(this.score % 300 == 0){
      this.level++;
      this.setLevel(this.level);
      if(this.repop < 2){
        this.repop = 2;
      }

    }



    //ヒットチェック

    if(!this.hitFLG){

      for (let i = 1; i < this.speed / 10; i++) {

        if(player.physical.velocity.y > 0){
          //下向き
          if(player.physical.velocity.x > 0){
            //右向き
            var imagedata = canvas.context.getImageData(player.x + i,player.y + i,1,1);
            if(imagedata.data[0] === 255){
              this.hitFLG = true;
      
            }      
          }else{
            //左向き
            var imagedata = canvas.context.getImageData(player.x - i,player.y + i,1,1);
            if(imagedata.data[0] === 255){
              this.hitFLG = true;
      
            }    
          }
        }else{

          if(player.physical.velocity.x > 0 ){
            //右向き
            var imagedata = canvas.context.getImageData(player.x + i,player.y - i,1,1);
            if(imagedata.data[2] === 255){
              this.hitFLG = true;
  
            }      
            if(imagedata.data[3] > 0){
              this.hitFLG = true;




              var shape = CircleShape().addChildTo(this);
              // 位置を指定
              var scale = 1;
              shape.setPosition(this.player.x, this.player.y);
              shape.fill = 'red';
              shape.stroke = 'red';
              shape.strokeWidth = 4 * scale;
              shape.radius  = 44;
              shape.scaleX  = 2;
              shape.scaleY  = 2;
              shape.physical.velocity.y = WorldVY;
              shape.tweener
              .clear()
              .to({alpha:0,scaleX:0,scaleY:0}, 500,"easeOutCubic")
              .to({alpha:0}, 200,"easeOutQuint")
              .call(function(){
                shape.remove();
              })



              var result = Result().addChildTo(this);
              SoundManager.play("bon");


            }


          }else{
            //左向き
            var imagedata = canvas.context.getImageData(player.x - i,player.y - i,1,1);
            if(imagedata.data[2] === 255){
              console.log("hit");     
              this.hitFLG = true;
  

            }    
            if(imagedata.data[3] > 0){
              console.log("hit");      
              this.hitFLG = true;

              

              var shape = CircleShape().addChildTo(this);
              // 位置を指定
              var scale = 1;
              shape.setPosition(this.player.x, this.player.y);
              shape.fill = 'blue';
              shape.stroke = 'blue';
              shape.strokeWidth = 4 * scale;
              shape.radius  = 44;
              shape.scaleX  = 1;
              shape.scaleY  = 1;
              shape.physical.velocity.y = WorldVY;
              shape.tweener
              .clear()
              .to({alpha:0,scaleX:0,scaleY:0}, 500,"easeOutCubic")
              .to({alpha:0}, 200,"easeOutQuint")
              .call(function(){
                shape.remove();
              })

              var result = Result().addChildTo(this);
              
              SoundManager.play("bon");




            }

          }


        }

      }
    }


    // 画面端チェック
    if (player.x < 0) {
      player.x = 0;
      player.physical.velocity.x *= -1;
      this.addPoint();
      if(!this.hitFLG){
        SoundManager.play("pi");
      }

    }
    
    if (player.x > 640) {
      player.x = 640;
      player.physical.velocity.x *= -1;
      this.addPoint();
      if(!this.hitFLG){
        SoundManager.play("pi");
      }

    }
/*
    if (player.y < 540 && !this.touchFLG) {
      player.physical.velocity.y = 0;
      this.addPoint();
      WorldVY = this.speed;
    }
*/

    // 画面からある程度出た点は削除
    points.eraseIf(function(point) {
      if (point.y > 960 * 2) return true;
    });
    // canvasクリア
    canvas.clear();
    // プレイヤーから最後の点
    


    if (blocks.length > 0) {
      for(var i = 0; i < blocks.length; i++) {
        canvas.fillRect(blocks[i].x,blocks[i].y,blocks[i].width,blocks[i].height); 
//        canvas.strokeStyle = 'rgb(00,00,255)'; //枠線の色は青
//        canvas.fillStyle = 'rgb(00,00,255)'; //塗りつぶしの色は赤
          canvas.strokeStyle = blocks[i].color; //枠線の色は青
          canvas.fillStyle = blocks[i].color; //塗りつぶしの色は赤

          //canvas.strokeStyle = 'white'; //枠線の色は青
          //canvas.fillStyle = 'rgb(00,00,255)'; //塗りつぶしの色は赤


          canvas.fill();


      }

    }



    
    if(player.x < points.last.x){
      canvas.context.strokeStyle = 'blue';

    }else{
      canvas.context.strokeStyle = 'red';

    }

    if(!this.hitFLG){
      canvas.drawLine(player.x, player.y, points.last.x, points.last.y);

      


      // 2番目以降（逆から引く）
      if (points.length > 1) {
        for(var i = points.length - 1; i >=1; --i) {
          
          if(points[i].x < points[i -1].x){
            canvas.context.strokeStyle = 'blue';

          }else{
            canvas.context.strokeStyle = 'red';

          }
          canvas.drawLine(points[i].x, points[i].y, points[i - 1].x, points[i - 1].y);
        }
      }
  }





  },
  // 点追加
  addPoint: function() {
    var point = Point().addChildTo(this.pointGroup);

    point.setPosition(this.player.x, this.player.y).hide();
  },

    // ブロック追加
  addBlock: function() {

    var block = Block(this.blockWidth,this.blockHeight).addChildTo(this.blockGroup);
    var random = Math.floor(Math.random() * (640 - block.width));
    block.setPosition(random, -block.height).hide();

  },

  hitCheck: function(){

  },
  
  screenCheck: function(){
    if(this.player.x > this.gridX.width){
      this.vx *= -1;
      
      this.prev.x = this.player.x;
      this.prev.y = this.player.y;
    }
    if(this.player.x < 0){
      this.vx *= -1;
      
      this.prev.x = this.player.x;
      this.prev.y = this.player.y;
      
      
    }
/*
    if(this.player.y > this.gridY.width){
      this.vy *= -1;
    }
    if(this.player.y < 0){
      this.vy *= -1;
    }
*/

    
  },
  
  
});


phina.define("Block", {
  superClass: "RectangleShape",
  init: function(width,height) {
    this.superInit({
      width: width,
      height: height,
    });

    this.x = 0;
    this.y = 0;




    var rc = Math.floor(Math.random() * 360);
    this.color = "hsla({0}, 80%, 50%, 1)".format(rc);


    this.vy = 0;

  },

  update: function() {
    this.y += WorldVY;


    if(this.y > 1100){
      this.remove();
    }
  },

});





phina.define("Point", {
  superClass: "CircleShape",
  init: function() {
    this.superInit({
      width: 0,
      height: 0,
    });

    this.x = 0;
    this.y = 0;

    this.vy = 0;

  },

  update: function() {
    this.y += WorldVY;

  },

});
