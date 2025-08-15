
/*
 * メイン処理
 */

phina.globalize();

var ASSETS = {
  image: {
    'cachacacha':'img/logo.png',
    'Retry':'img/Retry.png',
    'Reload':'img/reload.png',

    'Tweet':'img/Tweet.png',

    'utyo':'img/utyo.png',

    'Back':'img/Back.png',

  },
  sound: {
    'pi': './sound/cursor1.mp3',
    'bon': './sound/Explosion.wav',

  },

  font:{
    'def': './font/x14y24pxHeadUpDaisy.ttf',
  },




};

// SceneSequenceクラス
phina.define("SceneSequence", {
  superClass: "phina.game.ManagerScene",

  // 初期化
  init: function() {
    this.superInit({
      scenes: [

        {
          label: "Loading", // ラベル。参照用
          className: "LoadingScene", // シーンAのクラス名
          nextLabel:"Title",
//          nextLabel:"Main",

        },

        {
          label: "Title", // ラベル。参照用
          className: "TitleScene", // シーンAのクラス名
     //     nextLabel:"Tutorial",
    //      nextLabel:"Main",

        },

        {
          label: "Main",
          className: "MainScene",
        },

        {
          label: "Result",
          className: "ResultScene",
        }

      ]
    });
  }
});

phina.define("LoadingScene", {
  superClass: "phina.game.LoadingScene",

  init: function(params) {
    this.superInit({
      assets: ASSETS,
      exitType: "auto",

    });

  }

});

phina.main(function() {
  // アプリケーションを生成
  var app = GameApp({
    assets: ASSETS,
  });
  app.replaceScene(SceneSequence());

  // fps変更
  app.fps = 30;
  // 実行
  app.run();
});