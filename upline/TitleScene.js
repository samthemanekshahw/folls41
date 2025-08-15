phina.define('TitleScene', {
  superClass: 'DisplayScene',

  init: function() {
    this.superInit({
    });
    this.backgroundColor = '#FFFFFF';



    this.StartFLG = false;

    this.flg = false;

    var elem  = PlainElement({
      width: 640,
      height: 960, 
    }).addChildTo(this).setPosition(320, 480);

    this.speed = 5;

    player.physical.velocity.x = this.speed;
    this.player = player;
    // 2番目い以降の点グループ
    this.pointGroup = DisplayElement().addChildTo(this);

    this.blockGroup = DisplayElement().addChildTo(this);

    // 最初の点追加
    this.addPoint();
    // 参照用
    this.elem = elem;

    WorldVY = 15;


  },

  update: function(app){


  },

  onpointend: function(){

    if(!this.StartFLG){
      this.Start();
      this.StartFLG = true;

      //Debug
      //this.exit();
      //
    }
  },

  Start: function(){
    this.exit();
  },

});



var GameMain;
phina.define('TitleScene', {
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
    this.rakkaSpeed = 22;
    player.physical.velocity.x = this.speed;
    this.player = player;
    // 2番目い以降の点グループ
    this.pointGroup = DisplayElement().addChildTo(this);

    this.blockGroup = DisplayElement().addChildTo(this);

    // 最初の点追加
    this.addPoint();
    // 参照用
    this.elem = elem;


    this.repop = 15;

    this.hitFLG = false;
    this.score = 0;


    // ラベルを表示
    this.startlabel = Label('UpLine').addChildTo(this);
    this.startlabel.setPosition(this.gridX.center(0),this.gridY.center(-3));
    this.startlabel.fill = 'red'; // 色を変更
    this.startlabel.strokeWidth = 8;
    this.startlabel.fontSize = 64; // フォントサイズを変更
    this.startlabel.fontFamily = 'def'; // フォントサイズを変更


    // ラベルを表示
    this.startlabel = Label('Start').addChildTo(this);
    this.startlabel.setPosition(this.gridX.center(0),this.gridY.center(6.3));
    this.startlabel.fill = 'blue'; // 色を変更
    this.startlabel.strokeWidth = 8;
    this.startlabel.fontSize = 64; // フォントサイズを変更
    this.startlabel.fontFamily = 'def'; // フォントサイズを変更
    this.startlabel.tweener
      .clear()
      .to({alpha:1,scaleX:1,scaleY:1}, 700,"easeOutSine")
      .wait(400)
      .to({alpha:0.5,scaleX:0.8,scaleY:0.5}, 700,"easeInSine")
      .setLoop(true);




  },

 
  onclick(){
    var context = phina.asset.Sound.getAudioContext();
    context.resume();
    
        if(!this.StartFLG){
          SoundManager.play("pi");
          this.exit();
    
          //Debug
          //this.exit();
          //
        }
  },
  
  // 更新処理
  update: function(app) {
    this.score++;
    var player = this.player;
    var points = this.pointGroup.children;
    var blocks = this.blockGroup.children;

    var canvas = this.elem.canvas;



    //ヒットチェック

    if(!this.hitFLG){

      for (let i = 1; i < this.speed / 10; i++) {

        if(player.physical.velocity.y > 0){
          //下向き
          if(player.physical.velocity.x > 0){
            //右向き
            var imagedata = canvas.context.getImageData(player.x + i,player.y + i,1,1);
            if(imagedata.data[0] === 255){
              console.log("hit");  
              this.hitFLG = true;
      
            }      
          }else{
            //左向き
            var imagedata = canvas.context.getImageData(player.x - i,player.y + i,1,1);
            if(imagedata.data[0] === 255){
              console.log("hit");  
              this.hitFLG = true;
      
            }    
          }
        }else{

          if(player.physical.velocity.x > 0 ){
            //右向き
            var imagedata = canvas.context.getImageData(player.x + i,player.y - i,1,1);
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
    }
    
    if (player.x > 640) {
      player.x = 640;
      player.physical.velocity.x *= -1;
      this.addPoint();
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

    var block = Block(22,122).addChildTo(this.blockGroup);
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



