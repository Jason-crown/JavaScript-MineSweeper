(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"minesweeper For fun_atlas_1", frames: [[1282,587,541,528],[0,1250,1247,395],[1282,0,557,585],[0,0,1280,1248],[1249,1250,768,432]]},
		{name:"minesweeper For fun_atlas_2", frames: [[1513,549,174,78],[1513,348,262,102],[1513,452,211,95],[1726,531,211,95],[1328,1078,317,122],[1240,654,252,206],[0,994,1326,155],[1494,654,529,82],[1782,0,82,529],[1494,738,529,82],[1328,862,216,214],[1440,0,340,346],[1024,0,414,384],[504,0,518,424],[500,498,480,484],[0,0,502,496],[0,498,498,494],[982,654,256,256],[1024,386,487,266]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.CachedBmp_13 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_12 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_11 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_9 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_10 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_7 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_6 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_5 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_4 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_3 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_2 = function() {
	this.initialize(ss["minesweeper For fun_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_1 = function() {
	this.initialize(ss["minesweeper For fun_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap14 = function() {
	this.initialize(ss["minesweeper For fun_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap3 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap4 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap5 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap6 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap7 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap8 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap9 = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.bomb = function() {
	this.initialize(ss["minesweeper For fun_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.Flag = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.Startbg = function() {
	this.initialize(ss["minesweeper For fun_atlas_2"]);
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.Winscreen = function() {
	this.initialize(ss["minesweeper For fun_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.an_TextInput = function(options) {
	this.initialize();
	this._element = new $.an.TextInput(options);
	this._el = this._element.create();
}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,22);

p._tick = _tick;
p._handleDrawEnd = _handleDrawEnd;
p._updateVisibility = _updateVisibility;
p.draw = _componentDraw;



(lib.Resetbutton = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Reset", "10px 'Impact'", "#666666");
	this.text.textAlign = "center";
	this.text.lineHeight = 14;
	this.text.lineWidth = 26;
	this.text.parent = this;
	this.text.setTransform(119.494,10.45,7.8293,5.2174);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#999999").ss(10,1,1).p("Ay5mtMAlzAAAIAANbMglzAAAg");
	this.shape.setTransform(121,42.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CCCCCC").s().p("Ay5GuIAAtbMAlzAAAIAANbg");
	this.shape_1.setTransform(121,42.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1,p:{scaleX:1,scaleY:1,x:121,y:42.975}},{t:this.shape,p:{scaleX:1,scaleY:1,x:121,y:42.975}},{t:this.text,p:{color:"#666666",scaleX:7.8293,scaleY:5.2174,x:119.494,y:10.45}}]}).to({state:[{t:this.shape_1,p:{scaleX:1,scaleY:1,x:121,y:42.975}},{t:this.shape,p:{scaleX:1,scaleY:1,x:121,y:42.975}},{t:this.text,p:{color:"#999999",scaleX:7.8293,scaleY:5.2174,x:119.494,y:10.45}}]},1).to({state:[{t:this.shape_1,p:{scaleX:0.9422,scaleY:0.9422,x:121.0049,y:43.0185}},{t:this.shape,p:{scaleX:0.9422,scaleY:0.9422,x:121.0049,y:43.0185}},{t:this.text,p:{color:"#333333",scaleX:7.3764,scaleY:4.9156,x:119.6115,y:12.3}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5,-5,252,96);


(lib.an_RadioButton = function(options) {
	this.initialize();
	this._element = new $.an.RadioButton(options);
	this._el = this._element.create();
}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,22);

p._tick = _tick;
p._handleDrawEnd = _handleDrawEnd;
p._updateVisibility = _updateVisibility;
p.draw = _componentDraw;



(lib.playbutton2withflags = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.CachedBmp_9();
	this.instance.setTransform(23.35,3.85,0.5,0.5);

	this.instance_1 = new lib.Flag();
	this.instance_1.setTransform(126.2,14.4,0.1095,0.1095,14.9926);

	this.instance_2 = new lib.Flag();
	this.instance_2.setTransform(27.1,14.4,0.1095,0.1095,0,-14.9926,165.0074);

	this.instance_3 = new lib.CachedBmp_10();
	this.instance_3.setTransform(-2.5,-2.45,0.5,0.5);

	this.instance_4 = new lib.CachedBmp_11();
	this.instance_4.setTransform(23.35,3.85,0.5,0.5);

	this.instance_5 = new lib.CachedBmp_13();
	this.instance_5.setTransform(32.85,8.15,0.5,0.5);

	this.instance_6 = new lib.CachedBmp_12();
	this.instance_6.setTransform(11.2,2.55,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2,p:{skewX:-14.9926,skewY:165.0074,x:27.1,y:14.4,scaleX:0.1095,scaleY:0.1095}},{t:this.instance_1,p:{rotation:14.9926,x:126.2,y:14.4,scaleX:0.1095,scaleY:0.1095}},{t:this.instance}]}).to({state:[{t:this.instance_3},{t:this.instance_2,p:{skewX:15.0024,skewY:-164.9976,x:28.1,y:10.8,scaleX:0.1095,scaleY:0.1095}},{t:this.instance_1,p:{rotation:-15.0024,x:125.2,y:10.75,scaleX:0.1095,scaleY:0.1095}},{t:this.instance_4}]},1).to({state:[{t:this.instance_6},{t:this.instance_2,p:{skewX:-29.9956,skewY:150.0044,x:25.85,y:15.15,scaleX:0.09,scaleY:0.09}},{t:this.instance_1,p:{rotation:29.9956,x:127.15,y:15.65,scaleX:0.09,scaleY:0.09}},{t:this.instance_5}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6.2,-2.4,165.79999999999998,61);


(lib.playbutton = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Play", "10px 'Impact'", "#333333");
	this.text.textAlign = "center";
	this.text.lineHeight = 14;
	this.text.lineWidth = 21;
	this.text.parent = this;
	this.text.setTransform(166.4,21.45,12.2961,7.0728);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#999999").ss(10,1,1).p("EggagMkMBA1AAAIAAZJMhA1AAAg");
	this.shape.setTransform(166.231,64.4785,0.8011,0.8011);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CCCCCC").s().p("EggaAMlIAA5JMBA1AAAIAAZJg");
	this.shape_1.setTransform(166.231,64.4785,0.8011,0.8011);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1,p:{scaleX:0.8011,scaleY:0.8011,x:166.231,y:64.4785}},{t:this.shape,p:{scaleX:0.8011,scaleY:0.8011,x:166.231,y:64.4785}},{t:this.text,p:{color:"#333333",scaleX:12.2961,scaleY:7.0728,x:166.4,y:21.45}}]}).to({state:[{t:this.shape_1,p:{scaleX:0.8011,scaleY:0.8011,x:166.231,y:64.4785}},{t:this.shape,p:{scaleX:0.8011,scaleY:0.8011,x:166.231,y:64.4785}},{t:this.text,p:{color:"#999999",scaleX:12.2961,scaleY:7.0728,x:166.4,y:21.45}}]},1).to({state:[{t:this.shape_1,p:{scaleX:0.5525,scaleY:0.5525,x:166.2461,y:64.4739}},{t:this.shape,p:{scaleX:0.5525,scaleY:0.5525,x:166.2461,y:64.4739}},{t:this.text,p:{color:"#000000",scaleX:8.4804,scaleY:4.878,x:166.35,y:34.75}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5,-5,342.5,139);


(lib.loadtypeFlag = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Flag();
	this.instance.setTransform(6.3,0,0.0954,0.0954,14.9987);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.loadtypeFlag, new cjs.Rectangle(0,0,29.9,29.9), null);


(lib.instantGlow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Flag();
	this.instance.setTransform(6.3,0,0.0954,0.0954,14.9987);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.instantGlow, new cjs.Rectangle(0,0,29.9,29.9), null);


(lib.flagandnumberofflags = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.flag_txt = new cjs.Text("", "19px 'Arial'", "#CCCCCC");
	this.flag_txt.name = "flag_txt";
	this.flag_txt.textAlign = "center";
	this.flag_txt.lineHeight = 23;
	this.flag_txt.lineWidth = 100;
	this.flag_txt.parent = this;
	this.flag_txt.setTransform(90.05,7.9);

	this.instance = new lib.Flag();
	this.instance.setTransform(0,0,0.1992,0.1992);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.flag_txt}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flagandnumberofflags, new cjs.Rectangle(0,0,142.1,51), null);


(lib.expl = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_10 = function() {
		this.stop()
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(10).call(this.frame_10).wait(1));

	// Balle_de_feu
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(42,37,33,0.678)").s().p("AkTEUQhyhzAAihQAAihByhyQBzhyCgAAQCiAABxByQBzByAAChQAAChhzBzQhxByiiAAQigAAhzhyg");
	this.shape.setTransform(0.0001,0.0155,0.7692,0.7692);

	this.instance = new lib.Bitmap3();
	this.instance.setTransform(-35,-35,0.3273,0.3273);

	this.instance_1 = new lib.Bitmap4();
	this.instance_1.setTransform(-43,-44,0.2529,0.2529);

	this.instance_2 = new lib.Bitmap5();
	this.instance_2.setTransform(-78,-72,0.3747,0.3747);

	this.instance_3 = new lib.Bitmap6();
	this.instance_3.setTransform(-137,-112,0.5277,0.5277);

	this.instance_4 = new lib.Bitmap7();
	this.instance_4.setTransform(-117,-118,0.4875,0.4875);

	this.instance_5 = new lib.Bitmap8();
	this.instance_5.setTransform(-144,-142,0.5744,0.5744);

	this.instance_6 = new lib.Bitmap9();
	this.instance_6.setTransform(-114,-113,0.4575,0.4575);

	this.instance_7 = new lib.CachedBmp_7();
	this.instance_7.setTransform(-63,-51.95,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-144,-142,288.4,284.9);


(lib.box = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_16 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(16).call(this.frame_16).wait(1));

	// Layer_7
	this.instance = new lib.expl();
	this.instance.setTransform(30,29.05,0.6333,0.6333);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(5).to({_off:false},0).wait(12));

	// Layer_6
	this.instance_1 = new lib.bomb();
	this.instance_1.setTransform(11,8,0.0336,0.0336);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(4).to({_off:false},0).wait(13));

	// Layer_5
	this.instance_2 = new lib.Flag();
	this.instance_2.setTransform(4,4,0.1992,0.1992);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(3).to({_off:false},0).to({_off:true},1).wait(13));

	// Layer_3
	this.NumOfBombs = new cjs.Text("?", "bold 25px 'Comic Sans MS'", "#FF0066");
	this.NumOfBombs.name = "NumOfBombs";
	this.NumOfBombs.textAlign = "center";
	this.NumOfBombs.lineHeight = 37;
	this.NumOfBombs.lineWidth = 41;
	this.NumOfBombs.parent = this;
	this.NumOfBombs.setTransform(28.5,16.05);
	this.NumOfBombs._off = true;

	this.timeline.addTween(cjs.Tween.get(this.NumOfBombs).wait(2).to({_off:false},0).to({_off:true},1).wait(14));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#999999").ss(1,1,1).p("Aj5j5IHzAAIAAHzInzAAg");
	this.shape.setTransform(28.5,28.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CCCCCC").s().p("Aj5D6IAAnzIHzAAIAAHzg");
	this.shape_1.setTransform(28.5,28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_1},{t:this.shape}]},1).wait(16));

	// Layer_1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#CCCCCC").ss(1,1,1).p("AkckcII5AAIAAI5Io5AAg");
	this.shape_2.setTransform(28.5,28.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#999999").s().p("AkcEdIAAo5II5AAIAAI5g");
	this.shape_3.setTransform(28.5,28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(17));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,59,60);


// stage content:
(lib.minesweeperForfun = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,1,2,3,4];
	// timeline functions:
	this.frame_0 = function() {
		var _this = this;
		this.stop();
		this.play_btn.addEventListener('click', play)
		function play (){
			_this.gotoAndStop(1);
		}
	}
	this.frame_1 = function() {
		var _this = this;
		this.TimedGlow.visible = true
		this.instantGlow.visible = false
		this.play2_btn.addEventListener('click', enterGameSet)
		function enterGameSet() {
			// Parse as whole numbers; anything non-numeric or out of range is clamped
			// so Random() can always reach the requested bomb count.
			var hight = Math.floor(Number($('#gameHight').val()))
			var length = Math.floor(Number($('#gameLength').val()))
			var bomb = Math.floor(Number($('#bombAmount').val()))
			if (!(hight >= 1)) {
				hight = 1
			}
			if (!(length >= 1)) {
				length = 1
			}
			if (!(bomb >= 0)) {
				bomb = 0
			}
			if (bomb > hight * length) {
				bomb = hight * length
			}
			$('#gameHight').val(hight)
			$('#gameLength').val(length)
			$('#bombAmount').val(bomb)
			framfunction(hight, length, bomb)
			_this.gotoAndStop(2)
		}
		$('#dom_overlay_container').on('click', '#Instant_rb', function () {
			Load = $('#Instant_rb').val();
			_this.instantGlow.visible = true
			_this.TimedGlow.visible = false
			typeFunction(Load)
		}.bind(_this));
		$('#dom_overlay_container').on('click', '#Timed_rb', function () {
			Load = $('#Timed_rb').val();
			_this.TimedGlow.visible = true
			_this.instantGlow.visible = false
				typeFunction(Load)
		}.bind(_this));
	}
	this.frame_2 = function() {
		this.stop();
		var newbombs = bomb;
		var stageshight = hight;
		if (stageshight < 1) {
			stageshight = 1
		}
		var stageslength = length;
		if (stageslength < 1) {
			stageslength = 1
		}
		var zeros = true
		var gameSizes = stageshight * stageslength
		var _this = this;
		var remember_arr = [];
		var posX = 0;
		var posY = 0;
		var size = 57;
		var Xcheck = 0;
		var Ycheck = 0;
		var wrong_arr = []
		var boxSpace = new createjs.Container();
		var thing = 0;
		var sizeChange = 1;
		var bombarr = [];
		var clicks = 0;
		var bombamount = 0
		var flagmode = false
		this.flag_mc.visible = false
		this.addChild(boxSpace);
		var bombsleft = 0;
		var bombsCount = 0
		var checkmode = false;
		var EXPLOD = null;
		var boxTimer = null;
		var checkFlag = 0;
		var flag_arr = []
		var flagevent = false;
		var multiclickmode = false;
		var flev = false
		var zob = null
		var multi_arr = []
		var click = 0
		var cubickIndex = false;
		var CI = 0;
		createVariables();
		start()
		// Only ever keep one Shift listener, even if this frame runs again.
		if (window.minesweeperKeyDown) {
			document.removeEventListener('keydown', window.minesweeperKeyDown);
		}
		window.minesweeperKeyDown = keyDown;
		document.addEventListener('keydown', keyDown);
		function keyDown(evt) {
			if (evt.which == 16) {
				flagmode = !flagmode
				if (flagmode) {
					_this.flag_mc.visible = true
				} else {
					_this.flag_mc.visible = false
				}
				if ((flagmode)) {
					for (i = 0; i < stageshight; i++) {
						for (w = 0; w < stageslength; w++) {
							box_arr[i][w].addEventListener('click', flagplace);
						}
					}
				} else if (flagmode == false) {
					for (i = 0; i < stageshight; i++) {
						for (w = 0; w < stageslength; w++) {
							box_arr[i][w].removeEventListener('click', flagplace);
						}
					}
				}
			}
		}
		function find(PlaceToLook, array) {
			for (var c = 0; c < array.length; c++) {
				if (array[c] == PlaceToLook) {
					return true;
				}
			}
			return false;
		}
		function flagplace(evt) {
			if ((evt.currentTarget.currentFrame == 1) || (evt.currentTarget.currentFrame == 2) || (evt.currentTarget.currentFrame >= 5)) {
				return;
			} else if ((flagmode) && (evt.currentTarget.currentFrame != 3)) {
				//alert(evt.currentTarget.currentFrame)
				evt.currentTarget.gotoAndStop(3);
				flag_arr.push(evt.currentTarget)
				bombsleft = bombsleft - 1
				_this.flag_mc.flag_txt.text = bombsleft + " / " + newbombs + " flags"
				if (find(evt.currentTarget, bombarr) == false) {
					wrong_arr.push(evt.currentTarget)
				}
			} else if ((flagmode) && (evt.currentTarget.currentFrame == 3)) {
				//alert(evt.currentTarget.currentFrame)
				for (var s = 0; s < flag_arr.length; s++) {
					if (flag_arr[s] == evt.currentTarget) {
						flag_arr.splice(s, 1);
					}
				}
				for (var z = 0; z < wrong_arr.length; z++) {
					if (wrong_arr[z] == evt.currentTarget) {
						wrong_arr.splice(z, 1);
					}
				}
				bombsleft++
				_this.flag_mc.flag_txt.text = bombsleft + " / " + newbombs + " flags"
				evt.currentTarget.gotoAndStop(0)
			}
		}
		function start() {
			if (newbombs > stageshight * stageslength) {
				newbombs = stageshight * stageslength
			}
			bombsleft = newbombs
			_this.ATB_txt.text = newbombs + " bombs"
			_this.flag_mc.flag_txt.text = bombsleft + " / " + newbombs + " flags"
			if (Load == 1) {
				for (var a = 0; a < gameSizes; a++) {
					ajoutebox()
				}
			} else if (Load == 2) {
				boxTimer = setInterval(ajoutebox, 0.1);
			}
		}
		function createVariables() {
			for (var i = 0; i < stageshight; i++) {
				box_arr[i] = [];
			}
		}
		function ajoutebox() {
			var nouvbox = new lib.box();
			sizeChange = (((((Math.sqrt(gameSizes)) / 10) + 0.2) + (Math.sqrt(gameSizes)) / 50))
			if (stageshight >= stageslength * 1.1) {
				sizeChange = (((((stageshight) / 10) + 0.2) + (stageshight) / 50))
			}
			if (stageslength >= stageshight * 1.1) {
				sizeChange = (((((stageslength) / 10) + 0.2) + (stageslength) / 50))
			}
			nouvbox.scaleX = 1 / sizeChange;
			nouvbox.scaleY = 1 / sizeChange;
			if (Xcheck <= stageslength - 1) {
				posX += size / sizeChange;
			} else if (Xcheck > stageslength - 1) {
				posX = size / sizeChange;
				posY += size / sizeChange;
				Xcheck = 0;
				Ycheck++;
			}
			Xcheck++
			nouvbox.x = posX;
			nouvbox.y = posY;
			console.log("X " + Xcheck + " and Y" + Ycheck)
		
			nouvbox.addEventListener('click', testGround);
		
			_this.addChild(nouvbox);
			if (Ycheck <= stageshight - 1) {
				box_arr[Ycheck].splice((Xcheck), 0, (nouvbox));
			}
			console.log(box_arr[Ycheck])
			thing++
			if (thing == gameSizes) {
				if (Load == 2) {
					clearInterval(boxTimer);
				}
				console.log(box_arr)
				bombarr = Random(newbombs, stageshight - 1, stageslength - 1)
			}
		}
		function testGround(evt) {
			if ((thing != gameSizes) && (Load == 2)) {
				alert("You'er the one who chose to not to click inta-load so you'er waiting :D")
				return;
			}
			for (var w = 0; w < wrong_arr.length; w++) {
				if (wrong_arr[w] == evt.currentTarget) {
					wrong_arr.splice(w, 1);
				}
			}
			checkmode = true
			clicks++
			console.log(box_arr)
			console.log(evt.currentTarget)
			for (var i = 0; i < stageshight; i++) {
				for (var z = 0; z < stageslength; z++) {
					if (box_arr[i][z] == evt.currentTarget) {
						//console.log((box_arr[i].indexOf(evt.currentTarget)) + " yo")
						//console.log(i)
						var Xplacment = (box_arr[i].indexOf(evt.currentTarget));
						var Yplacment = i;
					}
				}
			}
		
		
			if (flagmode == false) {
				if ((gameSizes >= 25) && (newbombs < (gameSizes / 4))) {
					zeros = true
				} else {
					zeros = false
				}
				if (zeros) {
					if ((bombs(Xplacment, Yplacment) != 0) && (clicks == 1) && (gameSizes != newbombs)) {
						while ((bombs(Xplacment, Yplacment) != 0)) {
							mocbombarr = [];
							bombarr = Random(newbombs, stageshight - 1, stageslength - 1);
						}
					}
				} else if (zeros == false) {
					if ((bombs(Xplacment, Yplacment) == "X") && (clicks == 1) && (gameSizes != newbombs)) {
						while ((bombs(Xplacment, Yplacment) == "X")) {
							mocbombarr = [];
							bombarr = Random(newbombs, stageshight - 1, stageslength - 1);
						}
					}
				}
				if (evt.currentTarget.currentFrame == 0) {
					if (click >= 1) {
						if (bombs(Xplacment, Yplacment) != "X") {
							click++
							//alert("YY")
						}
					} else if (click == 0) {
						click++
						if (bombs(Xplacment, Yplacment) == 0) {
							cubickIndex = true
						}
						//	alert("Y")
					}
				}
				if (bombs(Xplacment, Yplacment) != 0) {
					evt.currentTarget.gotoAndStop(2);
		
				} else if (bombs(Xplacment, Yplacment) == 0) {
					evt.currentTarget.gotoAndStop(1);
		
				}
				intrestingF(Xplacment, Yplacment)
				checkmode = false
				evt.currentTarget.NumOfBombs.text = bombs(Xplacment, Yplacment)
			}
			//alert(multi_arr.length + remember_arr.length + click + newbombs-1)
			if (newbombs == 0) {
				zob = newbombs
			} else {
				zob = parseFloat(newbombs)
			}
			if (cubickIndex) {
				CI = -1
			} else {
				CI = 0
			}
			if (((multi_arr.length + remember_arr.length + click + zob + CI) == gameSizes) && (gameSizes != newbombs)) {
				resetPrep()
				createjs.Sound.play("Win");
				_this.gotoAndStop(4)
			}
		}
		function intrestingF(X, Y) {
			if ((bombs(X, Y) > 0) && (multiclickmode == false)) {
				return;
			} else if ((find(box_arr[Y][X], bombarr)) && (multiclickmode == false)) {
				return;
			} else if ((stageslength == 1) && (stageshight == 1)) {
				if (bombs(X, Y) != 0) {
					box_arr[Y][X].gotoAndStop(2);
				} else if (bombs(X, Y) == 0) {
					box_arr[Y][X].gotoAndStop(1);
				}
			} else if ((stageslength == 1) && (stageshight != 1) && (Y == 0)) {
				for (var ymovement = 1; ymovement <= 2; ymovement++) {
					if ((find(box_arr[Y + ymovement - 1][X], wrong_arr)) && (box_arr[Y + ymovement - 1][X].currentFrame == 3)) {
						EXPLOD = setInterval(exp, 250);
					}
					if (((bombs(X, Y + ymovement - 1)) >= 0) && ((bombs(X, Y + ymovement - 1) != "X") || (multiclickmode)) && (!(find(box_arr[Y + ymovement - 1][X], remember_arr)))) {
						if (bombs(X, Y + ymovement - 1) != 0) {
							box_arr[Y + ymovement - 1][X].gotoAndStop(2);
						} else if (bombs(X, Y + ymovement - 1) == 0) {
							box_arr[Y + ymovement - 1][X].gotoAndStop(1);
						}
						box_arr[Y + ymovement - 1][X].NumOfBombs.text = bombs(X, Y + ymovement - 1)
						if ((multiclickmode == false) || (bombs(X, Y + ymovement - 1) == 0)) {
							remember_arr.push(box_arr[Y + ymovement - 1][X])
							intrestingF(X, Y + ymovement - 1)
						} else if ((((box_arr[Y + ymovement - 1][X].currentFrame == 2) && (box_arr[Y + ymovement - 1][X].currentFrame != 3)) && (find(box_arr[Y + ymovement - 1][X], flag_arr) == false) && (find(box_arr[Y + ymovement - 1][X], multi_arr) == false)) && (box_arr[Y + ymovement - 1][X] != box_arr[Y][X])) {
							multi_arr.push(box_arr[Y + ymovement - 1][X])
						}
					}
				}
			} else if ((stageslength == 1) && (stageshight != 1) && (Y == stageshight - 1)) {
				console.log("2")
				for (var ymovement = 1; ymovement <= 2; ymovement++) {
					if ((find(box_arr[Y + ymovement - 2][X], wrong_arr)) && (box_arr[Y + ymovement - 2][X].currentFrame == 3)) {
						EXPLOD = setInterval(exp, 250);
					}
					if (((bombs(X, Y + ymovement - 2)) >= 0) && ((bombs(X, Y + ymovement - 2) != "X") || (multiclickmode)) && (!(find(box_arr[Y + ymovement - 2][X], remember_arr)))) {
						if (bombs(X, Y + ymovement - 2) != 0) {
							box_arr[Y + ymovement - 2][X].gotoAndStop(2);
						} else if (bombs(X, Y + ymovement - 2) == 0) {
							box_arr[Y + ymovement - 2][X].gotoAndStop(1);
						}
						box_arr[Y + ymovement - 2][X].NumOfBombs.text = bombs(X, Y + ymovement - 2)
		
		
						if ((multiclickmode == false) || (bombs(X, Y + ymovement - 2) == 0)) {
							remember_arr.push(box_arr[Y + ymovement - 2][X])
							intrestingF(X, Y + ymovement - 2)
						} else if ((((box_arr[Y + ymovement - 2][X].currentFrame == 2) && (box_arr[Y + ymovement - 2][X].currentFrame != 3)) && (find(box_arr[Y + ymovement - 2][X], flag_arr) == false) && (find(box_arr[Y + ymovement - 2][X], multi_arr) == false)) && (box_arr[Y + ymovement - 2][X] != box_arr[Y][X])) {
		
							multi_arr.push(box_arr[Y + ymovement - 2][X])
						}
					}
				}
			} else if ((stageshight == 1) && (stageslength != 1) && (X == 0)) {
				console.log("3")
				for (var xmovement = 1; xmovement <= 2; xmovement++) {
					if ((find(box_arr[Y][X + xmovement - 1], wrong_arr)) && (box_arr[Y][X + xmovement - 1].currentFrame == 3)) {
						EXPLOD = setInterval(exp, 250);
					}
					if (((bombs(X + xmovement - 1, Y)) >= 0) && ((bombs(X + xmovement - 1, Y) != "X") || (multiclickmode)) && (!(find(box_arr[Y][X + xmovement - 1], remember_arr)))) {
						if (bombs(X + xmovement - 1, Y) != 0) {
							box_arr[Y][X + xmovement - 1].gotoAndStop(2);
						} else if (bombs(X + xmovement - 1, Y) == 0) {
							box_arr[Y][X + xmovement - 1].gotoAndStop(1);
						}
						box_arr[Y][X + xmovement - 1].NumOfBombs.text = bombs(X + xmovement - 1, Y)
		
						if ((multiclickmode == false) || (bombs(X + xmovement - 1, Y) == 0)) {
							remember_arr.push(box_arr[Y][X + xmovement - 1])
							intrestingF(X + xmovement - 1, Y)
						} else if ((((box_arr[Y][X + xmovement - 1].currentFrame == 2) && (box_arr[Y][X + xmovement - 1].currentFrame != 3)) && (find(box_arr[Y][X + xmovement - 1], flag_arr) == false) && (find(box_arr[Y][X + xmovement - 1], multi_arr) == false)) && (box_arr[Y][X + xmovement - 1] != box_arr[Y][X])) {
		
							multi_arr.push(box_arr[Y][X + xmovement - 1])
						}
					}
				}
			} else if ((stageshight == 1) && (stageslength != 1) && (X == stageslength - 1)) {
				console.log("4")
				for (var xmovement = 1; xmovement <= 2; xmovement++) {
					if ((find(box_arr[Y][X + xmovement - 2], wrong_arr)) && (box_arr[Y][X + xmovement - 2].currentFrame == 3)) {
						EXPLOD = setInterval(exp, 250);
					}
					if (((bombs(X + xmovement - 2, Y)) >= 0) && ((bombs(X + xmovement - 2, Y) != "X") || (multiclickmode)) && (!(find(box_arr[Y][X + xmovement - 2], remember_arr)))) {
						if (bombs(X + xmovement - 2, Y) != 0) {
							box_arr[Y][X + xmovement - 2].gotoAndStop(2);
						} else if (bombs(X + xmovement - 2, Y) == 0) {
							box_arr[Y][X + xmovement - 2].gotoAndStop(1);
						}
						box_arr[Y][X + xmovement - 2].NumOfBombs.text = bombs(X + xmovement - 2, Y)
		
						if ((multiclickmode == false) || (bombs(X + xmovement - 2, Y) == 0)) {
							remember_arr.push(box_arr[Y][X + xmovement - 2])
							intrestingF(X + xmovement - 2, Y)
						} else if ((((box_arr[Y][X + xmovement - 2].currentFrame == 2) && (box_arr[Y][X + xmovement - 2].currentFrame != 3)) && (find(box_arr[Y][X + xmovement - 2], flag_arr) == false) && (find(box_arr[Y][X + xmovement - 2], multi_arr) == false)) && (box_arr[Y][X + xmovement - 2] != box_arr[Y][X])) {
		
							multi_arr.push(box_arr[Y][X + xmovement - 2])
						}
					}
				}
			} else if ((stageslength == 1) && (stageshight != 1) && (!((Y == 0) || (Y == stageshight - 1)))) {
				console.log("5")
				for (var ymovement = 1; ymovement <= 3; ymovement++) {
					if ((find(box_arr[Y + ymovement - 2][X], wrong_arr)) && (box_arr[Y + ymovement - 2][X].currentFrame == 3)) {
						EXPLOD = setInterval(exp, 250);
					}
					if (((bombs(X, Y + ymovement - 2)) >= 0) && ((bombs(X, Y + ymovement - 2) != "X") || (multiclickmode)) && (!(find(box_arr[Y + ymovement - 2][X], remember_arr)))) {
						if (bombs(X, Y + ymovement - 2) != 0) {
							box_arr[Y + ymovement - 2][X].gotoAndStop(2);
						} else if (bombs(X, Y + ymovement - 2) == 0) {
							box_arr[Y + ymovement - 2][X].gotoAndStop(1);
						}
						box_arr[Y + ymovement - 2][X].NumOfBombs.text = bombs(X, Y + ymovement - 2)
		
						if ((multiclickmode == false) || (bombs(X, Y + ymovement - 2) == 0)) {
							remember_arr.push(box_arr[Y + ymovement - 2][X])
							intrestingF(X, Y + ymovement - 2)
						} else if ((((box_arr[Y + ymovement - 2][X].currentFrame == 2) && (box_arr[Y + ymovement - 2][X].currentFrame != 3)) && (find(box_arr[Y + ymovement - 2][X], flag_arr) == false) && (find(box_arr[Y + ymovement - 2][X], multi_arr) == false)) && (box_arr[Y + ymovement - 2][X] != box_arr[Y][X])) {
		
							multi_arr.push(box_arr[Y + ymovement - 2][X])
						}
					}
				}
			} else if ((stageshight == 1) && (stageslength != 1) && (!((X == 0) || (X == stageslength - 1)))) {
				console.log("6")
				for (var xmovement = 1; xmovement <= 3; xmovement++) {
					if ((find(box_arr[Y][X + xmovement - 2], wrong_arr)) && (box_arr[Y][X + xmovement - 2].currentFrame == 3)) {
						EXPLOD = setInterval(exp, 250);
					}
					if (((bombs(X + xmovement - 2, Y)) >= 0) && ((bombs(X + xmovement - 2, Y) != "X") || (multiclickmode)) && (!(find(box_arr[Y][X + xmovement - 2], remember_arr)))) {
						if (bombs(X + xmovement - 2, Y) != 0) {
							box_arr[Y][X + xmovement - 2].gotoAndStop(2);
						} else if (bombs(X + xmovement - 2, Y) == 0) {
							box_arr[Y][X + xmovement - 2].gotoAndStop(1);
						}
						box_arr[Y][X + xmovement - 2].NumOfBombs.text = bombs(X + xmovement - 2, Y)
		
						if ((multiclickmode == false) || (bombs(X + xmovement - 2, Y) == 0)) {
							remember_arr.push(box_arr[Y][X + xmovement - 2])
							intrestingF(X + xmovement - 2, Y)
						} else if ((((box_arr[Y][X + xmovement - 2].currentFrame == 2) && (box_arr[Y][X + xmovement - 2].currentFrame != 3)) && (find(box_arr[Y][X + xmovement - 2], flag_arr) == false) && (find(box_arr[Y][X + xmovement - 2], multi_arr) == false)) && (box_arr[Y][X + xmovement - 2] != box_arr[Y][X])) {
		
							multi_arr.push(box_arr[Y][X + xmovement - 2])
						}
					}
				}
			} else if ((X == stageslength - 1) && (Y == 0)) {
				console.log("E");
				for (var ymovement = 1; ymovement <= 2; ymovement++) {
					for (var xmovement = 1; xmovement <= 2; xmovement++) {
						if ((find(box_arr[Y + ymovement - 1][X + xmovement - 2], wrong_arr)) && (box_arr[Y + ymovement - 1][X + xmovement - 2].currentFrame == 3)) {
							EXPLOD = setInterval(exp, 250);
						}
						if ((bombs(X + xmovement - 2, Y + ymovement - 1) >= 0) && ((bombs(X + xmovement - 2, Y + ymovement - 1) != "X") || (multiclickmode)) && (!(find(box_arr[Y + ymovement - 1][X + xmovement - 2], remember_arr)))) {
							console.log("e");
							if (bombs(X + xmovement - 2, Y + ymovement - 1) != 0) {
								box_arr[Y + ymovement - 1][X + xmovement - 2].gotoAndStop(2);
							} else if (bombs(X + xmovement - 2, Y + ymovement - 1) == 0) {
								box_arr[Y + ymovement - 1][X + xmovement - 2].gotoAndStop(1);
							}
							box_arr[Y + ymovement - 1][X + xmovement - 2].NumOfBombs.text = bombs(X + xmovement - 2, Y + ymovement - 1)
		
							if ((multiclickmode == false) || (bombs(X + xmovement - 2, Y + ymovement - 1) == 0)) {
								remember_arr.push(box_arr[Y + ymovement - 1][X + xmovement - 2])
								intrestingF(X + xmovement - 2, Y + ymovement - 1)
							} else if ((((box_arr[Y + ymovement - 1][X + xmovement - 2].currentFrame == 2) && (box_arr[Y + ymovement - 1][X + xmovement - 2].currentFrame != 3)) && (find(box_arr[Y + ymovement - 1][X + xmovement - 2], flag_arr) == false) && (find(box_arr[Y + ymovement - 1][X + xmovement - 2], multi_arr) == false)) && (box_arr[Y + ymovement - 1][X + xmovement - 2] != box_arr[Y][X])) {
		
								multi_arr.push(box_arr[Y + ymovement - 1][X + xmovement - 2])
							}
						}
					}
				}
			} else if ((X == 0) && (Y == 0)) {
				console.log("F");
				for (var ymovement = 1; ymovement <= 2; ymovement++) {
					for (var xmovement = 1; xmovement <= 2; xmovement++) {
						if ((find(box_arr[Y + ymovement - 1][X + xmovement - 1], wrong_arr)) && (box_arr[Y + ymovement - 1][X + xmovement - 1].currentFrame == 3)) {
							EXPLOD = setInterval(exp, 250);
						}
						if ((bombs(X + xmovement - 1, Y + ymovement - 1) >= 0) && ((bombs(X + xmovement - 1, Y + ymovement - 1) != "X") || (multiclickmode)) && (!(find(box_arr[Y + ymovement - 1][X + xmovement - 1], remember_arr)))) {
							console.log("f");
							if (bombs(X + xmovement - 1, Y + ymovement - 1) != 0) {
								box_arr[Y + ymovement - 1][X + xmovement - 1].gotoAndStop(2);
							} else if (bombs(X + xmovement - 1, Y + ymovement - 1) == 0) {
								box_arr[Y + ymovement - 1][X + xmovement - 1].gotoAndStop(1);
							}
							box_arr[Y + ymovement - 1][X + xmovement - 1].NumOfBombs.text = bombs(X + xmovement - 1, Y + ymovement - 1)
		
							if ((multiclickmode == false) || (bombs(X + xmovement - 1, Y + ymovement - 1) == 0)) {
								remember_arr.push(box_arr[Y + ymovement - 1][X + xmovement - 1])
								intrestingF(X + xmovement - 1, Y + ymovement - 1)
							} else if ((((box_arr[Y + ymovement - 1][X + xmovement - 1].currentFrame == 2) && (box_arr[Y + ymovement - 1][X + xmovement - 1].currentFrame != 3)) && (find(box_arr[Y + ymovement - 1][X + xmovement - 1], flag_arr) == false) && (find(box_arr[Y + ymovement - 1][X + xmovement - 1], multi_arr) == false)) && (box_arr[Y + ymovement - 1][X + xmovement - 1] != box_arr[Y][X])) {
		
								multi_arr.push(box_arr[Y + ymovement - 1][X + xmovement - 1])
							}
						}
					}
				}
			} else if ((X == 0) && (Y == stageshight - 1)) {
				console.log("G");
				for (var ymovement = 1; ymovement <= 2; ymovement++) {
					for (var xmovement = 1; xmovement <= 2; xmovement++) {
						if ((find(box_arr[Y + ymovement - 2][X + xmovement - 1], wrong_arr)) && (box_arr[Y + ymovement - 2][X + xmovement - 1].currentFrame == 3)) {
							EXPLOD = setInterval(exp, 250);
						}
						if ((bombs(X + xmovement - 1, Y + ymovement - 2) >= 0) && (((bombs(X + xmovement - 1, Y + ymovement - 2) != "X") || (multiclickmode)) || (multiclickmode)) && (!(find(box_arr[Y + ymovement - 2][X + xmovement - 1], remember_arr)))) {
		
							console.log("g");
							if (bombs(X + xmovement - 1, Y + ymovement - 2) != 0) {
								box_arr[Y + ymovement - 2][X + xmovement - 1].gotoAndStop(2);
							} else if (bombs(X + xmovement - 1, Y + ymovement - 2) == 0) {
								box_arr[Y + ymovement - 2][X + xmovement - 1].gotoAndStop(1);
							}
		
							box_arr[Y + ymovement - 2][X + xmovement - 1].NumOfBombs.text = bombs(X + xmovement - 1, Y + ymovement - 2)
		
							if ((multiclickmode == false) || (bombs(X + xmovement - 1, Y + ymovement - 2) == 0)) {
								remember_arr.push(box_arr[Y + ymovement - 2][X + xmovement - 1])
								intrestingF(X + xmovement - 1, Y + ymovement - 2)
							} else if ((((box_arr[Y + ymovement - 2][X + xmovement - 1].currentFrame == 2) && (box_arr[Y + ymovement - 2][X + xmovement - 1].currentFrame != 3)) && (find(box_arr[Y + ymovement - 2][X + xmovement - 1], flag_arr) == false) && (find(box_arr[Y + ymovement - 2][X + xmovement - 1], multi_arr) == false)) && (box_arr[Y + ymovement - 2][X + xmovement - 1] != box_arr[Y][X])) {
		
								multi_arr.push(box_arr[Y + ymovement - 2][X + xmovement - 1])
							}
						}
					}
				}
			} else if ((X == stageslength - 1) && (Y == stageshight - 1)) {
				console.log("H");
				for (var ymovement = 1; ymovement <= 2; ymovement++) {
					for (var xmovement = 1; xmovement <= 2; xmovement++) {
						if ((find(box_arr[Y + ymovement - 2][X + xmovement - 2], wrong_arr)) && (box_arr[Y + ymovement - 2][X + xmovement - 2].currentFrame == 3)) {
							EXPLOD = setInterval(exp, 250);
						}
						if ((bombs(X + xmovement - 2, Y + ymovement - 2) >= 0) && ((bombs(X + xmovement - 2, Y + ymovement - 2) != "X") || (multiclickmode)) && (!(find(box_arr[Y + ymovement - 2][X + xmovement - 2], remember_arr)))) {
							console.log("h");
							if (bombs(X + xmovement - 2, Y + ymovement - 2) != 0) {
								box_arr[Y + ymovement - 2][X + xmovement - 2].gotoAndStop(2);
							} else if (bombs(X + xmovement - 2, Y + ymovement - 2) == 0) {
								box_arr[Y + ymovement - 2][X + xmovement - 2].gotoAndStop(1);
							}
		
							box_arr[Y + ymovement - 2][X + xmovement - 2].NumOfBombs.text = bombs(X + xmovement - 2, Y + ymovement - 2)
		
							if ((multiclickmode == false) || (bombs(X + xmovement - 2, Y + ymovement - 2) == 0)) {
								remember_arr.push(box_arr[Y + ymovement - 2][X + xmovement - 2])
								intrestingF(X + xmovement - 2, Y + ymovement - 2)
							} else if ((((box_arr[Y + ymovement - 2][X + xmovement - 2].currentFrame == 2) && (box_arr[Y + ymovement - 2][X + xmovement - 2].currentFrame != 3)) && (find(box_arr[Y + ymovement - 2][X + xmovement - 2], flag_arr) == false) && (find(box_arr[Y + ymovement - 2][X + xmovement - 2], multi_arr) == false)) && (box_arr[Y + ymovement - 2][X + xmovement - 2] != box_arr[Y][X])) {
		
								multi_arr.push(box_arr[Y + ymovement - 2][X + xmovement - 2])
							}
						}
					}
				}
			} else if ((Y == stageshight - 1) && ((X != 0) && (X != stageslength - 1))) {
				console.log("A");
				for (var ymovement = 0; ymovement <= 1; ymovement++) {
					for (var xmovement = 1; xmovement <= 3; xmovement++) {
						if ((find(box_arr[Y + ymovement - 1][X + xmovement - 2], wrong_arr)) && (box_arr[Y + ymovement - 1][X + xmovement - 2].currentFrame == 3)) {
							EXPLOD = setInterval(exp, 250);
						}
						if ((bombs(X + xmovement - 2, Y + ymovement - 1) >= 0) && ((bombs(X + xmovement - 2, Y + ymovement - 1) != "X") || (multiclickmode)) && (!(find(box_arr[Y + ymovement - 1][X + xmovement - 2], remember_arr)))) {
							console.log("a");
							if (bombs(X + xmovement - 2, Y + ymovement - 1) != 0) {
								box_arr[Y + ymovement - 1][X + xmovement - 2].gotoAndStop(2);
							} else if (bombs(X + xmovement - 2, Y + ymovement - 1) == 0) {
								box_arr[Y + ymovement - 1][X + xmovement - 2].gotoAndStop(1);
							}
							box_arr[Y + ymovement - 1][X + xmovement - 2].NumOfBombs.text = bombs(X + xmovement - 2, Y + ymovement - 1)
		
							if ((multiclickmode == false) || (bombs(X + xmovement - 2, Y + ymovement - 1) == 0)) {
								remember_arr.push(box_arr[Y + ymovement - 1][X + xmovement - 2])
								intrestingF(X + xmovement - 2, Y + ymovement - 1)
							} else if ((((box_arr[Y + ymovement - 1][X + xmovement - 2].currentFrame == 2) && (box_arr[Y + ymovement - 1][X + xmovement - 2].currentFrame != 3)) && (find(box_arr[Y + ymovement - 1][X + xmovement - 2], flag_arr) == false) && (find(box_arr[Y + ymovement - 1][X + xmovement - 2], multi_arr) == false)) && (box_arr[Y + ymovement - 1][X + xmovement - 2] != box_arr[Y][X])) {
		
								multi_arr.push(box_arr[Y + ymovement - 1][X + xmovement - 2])
							}
						}
					}
				}
			} else if ((Y == 0) && ((X != 0) && (X != stageslength - 1))) {
				console.log("B");
				for (var ymovement = -1; ymovement <= 0; ymovement++) {
					for (var xmovement = 1; xmovement <= 3; xmovement++) {
						if ((find(box_arr[Y + ymovement + 1][X + xmovement - 2], wrong_arr)) && (box_arr[Y + ymovement + 1][X + xmovement - 2].currentFrame == 3)) {
							EXPLOD = setInterval(exp, 250);
						}
						if ((bombs(X + xmovement - 2, Y + ymovement + 1) >= 0) && ((bombs(X + xmovement - 2, Y + ymovement + 1) != "X") || (multiclickmode)) && (!(find(box_arr[Y + ymovement + 1][X + xmovement - 2], remember_arr)))) {
							console.log("b");
							if (bombs(X + xmovement - 2, Y + ymovement + 1) != 0) {
								box_arr[Y + ymovement + 1][X + xmovement - 2].gotoAndStop(2);
							} else if (bombs(X + xmovement - 2, Y + ymovement + 1) == 0) {
								box_arr[Y + ymovement + 1][X + xmovement - 2].gotoAndStop(1);
							}
							box_arr[Y + ymovement + 1][X + xmovement - 2].NumOfBombs.text = bombs(X + xmovement - 2, Y + ymovement + 1)
		
							if ((multiclickmode == false) || (bombs(X + xmovement - 2, Y + ymovement + 1) == 0)) {
								remember_arr.push(box_arr[Y + ymovement + 1][X + xmovement - 2])
								intrestingF(X + xmovement - 2, Y + ymovement + 1)
							} else if ((((box_arr[Y + ymovement + 1][X + xmovement - 2].currentFrame == 2) && (box_arr[Y + ymovement + 1][X + xmovement - 2].currentFrame != 3)) && (find(box_arr[Y + ymovement + 1][X + xmovement - 2], flag_arr) == false) && (find(box_arr[Y + ymovement + 1][X + xmovement - 2], multi_arr) == false)) && (box_arr[Y + ymovement + 1][X + xmovement - 2] != box_arr[Y][X])) {
		
								multi_arr.push(box_arr[Y + ymovement + 1][X + xmovement - 2])
							}
						}
					}
				}
			} else if ((X == stageslength - 1) && ((Y != 0) && (Y != stageshight - 1))) {
				console.log("C");
				for (var ymovement = 1; ymovement <= 3; ymovement++) {
					for (var xmovement = 1; xmovement <= 2; xmovement++) {
						if ((find(box_arr[Y + ymovement - 2][X + xmovement - 2], wrong_arr)) && (box_arr[Y + ymovement - 2][X + xmovement - 2].currentFrame == 3)) {
							EXPLOD = setInterval(exp, 250);
						}
						if ((bombs(X + xmovement - 2, Y + ymovement - 2) >= 0) && ((bombs(X + xmovement - 2, Y + ymovement - 2) != "X") || (multiclickmode)) && (!(find(box_arr[Y + ymovement - 2][X + xmovement - 2], remember_arr)))) {
							console.log("c");
							if (bombs(X + xmovement - 2, Y + ymovement - 2) != 0) {
								box_arr[Y + ymovement - 2][X + xmovement - 2].gotoAndStop(2);
							} else if (bombs(X + xmovement - 2, Y + ymovement - 2) == 0) {
								box_arr[Y + ymovement - 2][X + xmovement - 2].gotoAndStop(1);
							}
							box_arr[Y + ymovement - 2][X + xmovement - 2].NumOfBombs.text = bombs(X + xmovement - 2, Y + ymovement - 2)
		
							if ((multiclickmode == false) || (bombs(X + xmovement - 2, Y + ymovement - 2) == 0)) {
								remember_arr.push(box_arr[Y + ymovement - 2][X + xmovement - 2])
								intrestingF(X + xmovement - 2, Y + ymovement - 2)
							} else if ((((box_arr[Y + ymovement - 2][X + xmovement - 2].currentFrame == 2) && (box_arr[Y + ymovement - 2][X + xmovement - 2].currentFrame != 3)) && (find(box_arr[Y + ymovement - 2][X + xmovement - 2], flag_arr) == false) && (find(box_arr[Y + ymovement - 2][X + xmovement - 2], multi_arr) == false)) && (box_arr[Y + ymovement - 2][X + xmovement - 2] != box_arr[Y][X])) {
		
								multi_arr.push(box_arr[Y + ymovement - 2][X + xmovement - 2])
							}
						}
					}
				}
			} else if ((X == 0) && ((Y != 0) && (Y != stageshight - 1))) {
				console.log("D");
				for (var ymovement = 1; ymovement <= 3; ymovement++) {
					for (var xmovement = 1; xmovement <= 2; xmovement++) {
						if ((find(box_arr[Y + ymovement - 2][X + xmovement - 1], wrong_arr)) && (box_arr[Y + ymovement - 2][X + xmovement - 1].currentFrame == 3)) {
							EXPLOD = setInterval(exp, 250);
						}
						if ((bombs(X + xmovement - 1, Y + ymovement - 2) >= 0) && ((bombs(X + xmovement - 1, Y + ymovement - 2) != "X") || (multiclickmode)) && (!(find(box_arr[Y + ymovement - 2][X + xmovement - 1], remember_arr)))) {
							console.log("d");
							if (bombs(X + xmovement - 1, Y + ymovement - 2) != 0) {
								box_arr[Y + ymovement - 2][X + xmovement - 1].gotoAndStop(2);
							} else if (bombs(X + xmovement - 1, Y + ymovement - 2) == 0) {
								box_arr[Y + ymovement - 2][X + xmovement - 1].gotoAndStop(1);
							}
							box_arr[Y + ymovement - 2][X + xmovement - 1].NumOfBombs.text = bombs(X + xmovement - 1, Y + ymovement - 2)
		
							if ((multiclickmode == false) || (bombs(X + xmovement - 1, Y + ymovement - 2) == 0)) {
								remember_arr.push(box_arr[Y + ymovement - 2][X + xmovement - 1])
								intrestingF(X + xmovement - 1, Y + ymovement - 2)
							} else if ((((box_arr[Y + ymovement - 2][X + xmovement - 1].currentFrame == 2) && (box_arr[Y + ymovement - 2][X + xmovement - 1].currentFrame != 3)) && (find(box_arr[Y + ymovement - 2][X + xmovement - 1], flag_arr) == false) && (find(box_arr[Y + ymovement - 2][X + xmovement - 1], multi_arr) == false)) && (box_arr[Y + ymovement - 2][X + xmovement - 1] != box_arr[Y][X])) {
		
								multi_arr.push(box_arr[Y + ymovement - 2][X + xmovement - 1])
							}
						}
					}
				}
			} else {
				console.log("N");
				for (var ymovement = 1; ymovement <= 3; ymovement++) {
					for (var xmovement = 1; xmovement <= 3; xmovement++) {
						if ((find(box_arr[Y + ymovement - 2][X + xmovement - 2], wrong_arr)) && (box_arr[Y + ymovement - 2][X + xmovement - 2].currentFrame == 3)) {
							EXPLOD = setInterval(exp, 250);
						}
						if ((bombs(X + xmovement - 2, Y + ymovement - 2) >= 0) && ((bombs(X + xmovement - 2, Y + ymovement - 2) != "X") || (multiclickmode)) && (!(find(box_arr[Y + ymovement - 2][X + xmovement - 2], remember_arr)))) {
							console.log("n");
							if (bombs(X + xmovement - 2, Y + ymovement - 2) != 0) {
								box_arr[Y + ymovement - 2][X + xmovement - 2].gotoAndStop(2);
							} else if (bombs(X + xmovement - 2, Y + ymovement - 2) == 0) {
								box_arr[Y + ymovement - 2][X + xmovement - 2].gotoAndStop(1);
							}
							box_arr[Y + ymovement - 2][X + xmovement - 2].NumOfBombs.text = bombs(X + xmovement - 2, Y + ymovement - 2)
		
							if ((multiclickmode == false) || (bombs(X + xmovement - 2, Y + ymovement - 2) == 0)) {
								remember_arr.push(box_arr[Y + ymovement - 2][X + xmovement - 2])
								intrestingF(X + xmovement - 2, Y + ymovement - 2)
							} else if ((((box_arr[Y + ymovement - 2][X + xmovement - 2].currentFrame == 2) && (box_arr[Y + ymovement - 2][X + xmovement - 2].currentFrame != 3)) && (find(box_arr[Y + ymovement - 2][X + xmovement - 2], flag_arr) == false) && (find(box_arr[Y + ymovement - 2][X + xmovement - 2], multi_arr) == false)) && (box_arr[Y + ymovement - 2][X + xmovement - 2] != box_arr[Y][X])) {
		
								//alert((Y + ymovement - 2) + "," + (X + xmovement - 2))
								//alert((Y) + "," + (X))
								multi_arr.push(box_arr[Y + ymovement - 2][X + xmovement - 2])
							}
						}
					}
				}
			}
		
		}
		function exp() {
			bombarr[bombsCount].gotoAndPlay(6)
			createjs.Sound.play("explSound");
			bombarr[bombsCount].EventListener = false
			bombsCount++
			_this.ATB_txt.text = (newbombs - bombsCount) + " bombs"
			if (bombarr.length <= bombsCount) {
				clearInterval(EXPLOD);
				resetPrep()
				createjs.Sound.play("Lose");
				_this.gotoAndStop(3);
			}
		}
		function bombs(X, Y) {
			if (cubickIndex) {
				CI = -1
			} else {
				CI = 0
			}
			if (newbombs == 0) {
				zob = newbombs
			} else {
				zob = parseFloat(newbombs)
			}
		
			if (((multi_arr.length + remember_arr.length + click + zob + CI) == gameSizes) && (gameSizes != newbombs)) {
				resetPrep()
				createjs.Sound.play("Win");
				_this.gotoAndStop(4)
			}
			if ((box_arr[Y][X].currentFrame == 3) && (multiclickmode == false)) {
				for (var v = 0; v < flag_arr.length; v++) {
					if (flag_arr[v] == box_arr[Y][X]) {
						flag_arr.splice(v, 1);
						bombsleft++
						_this.flag_mc.flag_txt.text = bombsleft + " / " + newbombs + " flags"
					}
				}
			}
			checkFlag = 0;
			bombamount = 0
			if ((X > stageslength - 1) || (X < 0) || (Y > stageshight - 1) || (Y < 0)) {
				alert("error (Stop looking for something that dosent exist)" + X + " " + Y)
				return false;
			}
			console.log(X + " " + Y);
			if ((find(box_arr[Y][X], bombarr)) && (checkmode == false) && (multiclickmode == false)) {
				box_arr[Y][X].gotoAndStop(4);
				EXPLOD = setInterval(exp, 250);
				return "X"
			} else if ((find(box_arr[Y][X], bombarr)) && (checkmode) && (multiclickmode == false)) {
				return "X"
			} else if ((stageslength == 1) && (stageshight == 1)) {
				console.log("S");
				if ((find(box_arr[Y][X], bombarr)) && (checkmode == false)) {
					console.log("s");
					bombamount++
				}
			} else if ((stageslength == 1) && (stageshight != 1) && (Y == 0)) {
				console.log("S1");
				for (var ymovement = 1; ymovement <= 2; ymovement++) {
					if ((box_arr[Y + ymovement - 1][X].currentFrame == 3) && (find(box_arr[Y + ymovement - 1][X], flag_arr))) {
						checkFlag++
					}
					if (find(box_arr[Y + ymovement - 1][X], bombarr)) {
						console.log("s1");
						bombamount++
		
					}
				}
			} else if ((stageslength == 1) && (stageshight != 1) && (Y == stageshight - 1)) {
				console.log("S2");
				for (var ymovement = 1; ymovement <= 2; ymovement++) {
					if ((box_arr[Y + ymovement - 2][X].currentFrame == 3) && (find(box_arr[Y + ymovement - 2][X], flag_arr))) {
						checkFlag++
					}
					if (find(box_arr[Y + ymovement - 2][X], bombarr)) {
						console.log("s2");
						bombamount++
		
					}
				}
			} else if ((stageshight == 1) && (stageslength != 1) && (X == 0)) {
				console.log("S3");
				for (var xmovement = 1; xmovement <= 2; xmovement++) {
					if ((box_arr[Y][X + xmovement - 1].currentFrame == 3) && (find(box_arr[Y][X + xmovement - 1], flag_arr))) {
						checkFlag++
					}
					if (find(box_arr[Y][X + xmovement - 1], bombarr)) {
						console.log("s3");
						bombamount++
		
					}
				}
			} else if ((stageshight == 1) && (stageslength != 1) && (X == stageslength - 1)) {
				console.log("S4");
				for (var xmovement = 1; xmovement <= 2; xmovement++) {
					if ((box_arr[Y][X + xmovement - 2].currentFrame == 3) && (find(box_arr[Y][X + xmovement - 2], flag_arr))) {
						checkFlag++
					}
					if (find(box_arr[Y][X + xmovement - 2], bombarr)) {
						console.log("s4");
						bombamount++
		
					}
				}
			} else if ((stageslength == 1) && (stageshight != 1) && (!((Y == 0) || (Y == stageshight - 1)))) {
				console.log("S5");
				for (var ymovement = 1; ymovement <= 3; ymovement++) {
					if ((box_arr[Y + ymovement - 2][X].currentFrame == 3) && (find(box_arr[Y + ymovement - 2][X], flag_arr))) {
						checkFlag++
					}
					if (find(box_arr[Y + ymovement - 2][X], bombarr)) {
						console.log("s5");
						bombamount++
		
					}
				}
			} else if ((stageshight == 1) && (stageslength != 1) && (!((X == 0) || (X == stageslength - 1)))) {
				console.log("S6");
				for (var xmovement = 1; xmovement <= 3; xmovement++) {
					if ((box_arr[Y][X + xmovement - 2].currentFrame == 3) && (find(box_arr[Y][X + xmovement - 2], flag_arr))) {
						checkFlag++
					}
					if (find(box_arr[Y][X + xmovement - 2], bombarr)) {
						console.log("s6");
						bombamount++
		
					}
				}
			} else if ((X == stageslength - 1) && (Y == 0)) {
				console.log("E");
				for (var ymovement = 1; ymovement <= 2; ymovement++) {
					for (var xmovement = 1; xmovement <= 2; xmovement++) {
						if ((box_arr[Y + ymovement - 1][X + xmovement - 2].currentFrame == 3) && (find(box_arr[Y + ymovement - 1][X + xmovement - 2], flag_arr))) {
							checkFlag++
						}
						if (find(box_arr[Y + ymovement - 1][X + xmovement - 2], bombarr)) {
							console.log("e");
							bombamount++
		
						}
					}
				}
			} else if ((X == 0) && (Y == 0)) {
				console.log("F");
				for (var ymovement = 1; ymovement <= 2; ymovement++) {
					for (var xmovement = 1; xmovement <= 2; xmovement++) {
						if ((box_arr[Y + ymovement - 1][X + xmovement - 1].currentFrame == 3) && (find(box_arr[Y + ymovement - 1][X + xmovement - 1], flag_arr))) {
							checkFlag++
						}
						if (find(box_arr[Y + ymovement - 1][X + xmovement - 1], bombarr)) {
							console.log("f");
							bombamount++
		
						}
					}
				}
			} else if ((X == 0) && (Y == stageshight - 1)) {
				console.log("G");
				for (var ymovement = 1; ymovement <= 2; ymovement++) {
					for (var xmovement = 1; xmovement <= 2; xmovement++) {
						if ((box_arr[Y + ymovement - 2][X + xmovement - 1].currentFrame == 3) && (find(box_arr[Y + ymovement - 2][X + xmovement - 1], flag_arr))) {
							checkFlag++
		
						}
						if (find(box_arr[Y + ymovement - 2][X + xmovement - 1], bombarr)) {
							console.log("g");
							bombamount++
		
						}
					}
				}
			} else if ((X == stageslength - 1) && (Y == stageshight - 1)) {
				console.log("H");
				for (var ymovement = 1; ymovement <= 2; ymovement++) {
					for (var xmovement = 1; xmovement <= 2; xmovement++) {
						if ((box_arr[Y + ymovement - 2][X + xmovement - 2].currentFrame == 3) && (find(box_arr[Y + ymovement - 2][X + xmovement - 2], flag_arr))) {
							checkFlag++
		
						}
						if (find(box_arr[Y + ymovement - 2][X + xmovement - 2], bombarr)) {
							console.log("h");
							bombamount++
		
						}
					}
				}
			} else if ((Y == stageshight - 1) && ((X != 0) && (X != stageslength - 1))) {
				console.log("A");
				for (var ymovement = 0; ymovement <= 1; ymovement++) {
					for (var xmovement = 1; xmovement <= 3; xmovement++) {
						if ((box_arr[Y + ymovement - 1][X + xmovement - 2].currentFrame == 3) && (find(box_arr[Y + ymovement - 1][X + xmovement - 2], flag_arr))) {
							checkFlag++
		
						}
						if (find(box_arr[Y + ymovement - 1][X + xmovement - 2], bombarr)) {
							console.log("a");
							bombamount++
		
						}
					}
				}
			} else if ((Y == 0) && ((X != 0) && (X != stageslength - 1))) {
				console.log("B");
				for (var ymovement = -1; ymovement <= 0; ymovement++) {
					for (var xmovement = 1; xmovement <= 3; xmovement++) {
						if ((box_arr[Y + ymovement + 1][X + xmovement - 2].currentFrame == 3) && (find(box_arr[Y + ymovement + 1][X + xmovement - 2], flag_arr))) {
							checkFlag++
						}
						if (find(box_arr[Y + ymovement + 1][X + xmovement - 2], bombarr)) {
							console.log("b");
							bombamount++
		
						}
					}
				}
			} else if ((X == stageslength - 1) && ((Y != 0) && (Y != stageshight - 1))) {
				console.log("C");
				for (var ymovement = 1; ymovement <= 3; ymovement++) {
					for (var xmovement = 1; xmovement <= 2; xmovement++) {
						if ((box_arr[Y + ymovement - 2][X + xmovement - 2].currentFrame == 3) && (find(box_arr[Y + ymovement - 2][X + xmovement - 2], flag_arr))) {
							checkFlag++
		
						}
						if (find(box_arr[Y + ymovement - 2][X + xmovement - 2], bombarr)) {
							console.log("c");
							bombamount++
		
						}
					}
				}
			} else if ((X == 0) && ((Y != 0) && (Y != stageshight - 1))) {
				console.log("D");
				for (var ymovement = 1; ymovement <= 3; ymovement++) {
					for (var xmovement = 1; xmovement <= 2; xmovement++) {
						if ((box_arr[Y + ymovement - 2][X + xmovement - 1].currentFrame == 3) && (find(box_arr[Y + ymovement - 2][X + xmovement - 1], flag_arr))) {
							checkFlag++
						}
						if (find(box_arr[Y + ymovement - 2][X + xmovement - 1], bombarr)) {
							console.log("d");
							bombamount++
		
						}
					}
				}
			} else {
				console.log("N");
				for (var ymovement = 1; ymovement <= 3; ymovement++) {
					for (var xmovement = 1; xmovement <= 3; xmovement++) {
						if ((box_arr[Y + ymovement - 2][X + xmovement - 2].currentFrame == 3) && (find(box_arr[Y + ymovement - 2][X + xmovement - 2], flag_arr))) {
							checkFlag++
						}
						if (find(box_arr[Y + ymovement - 2][X + xmovement - 2], bombarr)) {
							console.log("n");
							bombamount++
		
						}
					}
				}
			}
			console.log(checkFlag)
			if ((checkFlag == bombamount) && (bombamount != 0)) {
				flagevent = true
				box_arr[Y][X].addEventListener('click', multiclick)
			}
			if ((checkFlag != bombamount) && (flagevent == true)) {
				flagevent = false
				box_arr[Y][X].removeEventListener('click', multiclick)
			}
			return bombamount;
		}
		function multiclick(evt) {
			if (flagevent) {
				for (var i = 0; i < stageshight; i++) {
					for (var z = 0; z < stageslength; z++) {
						if (box_arr[i][z] == evt.currentTarget) {
							var Xplacment = (box_arr[i].indexOf(evt.currentTarget));
							var Yplacment = i;
						}
					}
				}
				multiclickmode = true
				intrestingF(Xplacment, Yplacment)
				for (var v = 0; v < flag_arr.length; v++) {
					flag_arr[v].gotoAndStop(3)
				}
				multiclickmode = false
			}
		}
		function resetPrep() {
			for (var z = 0; z < stageshight; z++) {
				for (var w = 0; w < stageslength; w++) {
					box_arr[z][w].visible = false
				}
			}
		
			for (i = 0; i < stageshight; i++) {
				for (w = 0; w < stageslength; w++) {
					box_arr[i][w].removeEventListener('click', flagplace);
				}
			}
			gameSizes = stageshight * stageslength
			box_arr.length = 0; //enlève les balles du tableau
			remember_arr = [];
			multi_arr = []
			wrong_arr = []
			mocbombarr = [];
			bombarr = [];
			flag_arr = []
			//document.removeAllChildren()
			var end = boxSpace.removeAllChildren()
			//_this.removeChild(boxSpace);
			posX = 0;
			posY = 0;
			Xcheck = 0;
			bombamount = 0;
			bombsCount = 0;
			Ycheck = 0;
			thing = 0; // boxTimer.length is too unreliable in adobe animiate.
			clicks = 0;
			size = 57;
			checkFlag = 0;
			sizeChange = 1;
			zeros = true
			flagmode = false
			_this.flag_mc.visible = false
			checkmode = false;
			flagevent = false;
			multiclickmode = false;
			newbombs = bomb;
			bombsleft = newbombs
			stageshight = hight;
			stageslength = length;
			createVariables();
		}
	}
	this.frame_3 = function() {
		var _this = this;
		this.reset_btn.addEventListener('click', reset)
		function reset(){
			location.reload()
			//_this.gotoAndStop(1);
		}
	}
	this.frame_4 = function() {
		var _this = this;
		this.reset_btn.addEventListener('click', reset)
		function reset(){
			location.reload() 
		//	_this.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1).call(this.frame_2).wait(1).call(this.frame_3).wait(1).call(this.frame_4).wait(1));

	// InterFace
	this.play_btn = new lib.playbutton();
	this.play_btn.name = "play_btn";
	this.play_btn.setTransform(320,331.85,1,1,0,0,0,166.2,64.5);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2);

	this.instance = new lib.Flag();
	this.instance.setTransform(-67.6,229.25,1,1,-24.1946);

	this.instance_1 = new lib.bomb();
	this.instance_1.setTransform(383.55,137.95,0.2414,0.2414,-2.5216);

	this.instance_2 = new lib.CachedBmp_1();
	this.instance_2.setTransform(10.4,53.95,0.5,0.5);

	this.instance_3 = new lib.Startbg();
	this.instance_3.setTransform(-131,-6,1.851,1.851);

	this.TimedGlow = new lib.loadtypeFlag();
	this.TimedGlow.name = "TimedGlow";
	this.TimedGlow.setTransform(111.7,418.6,1,1,0,0,0,15,15);

	this.instantGlow = new lib.instantGlow();
	this.instantGlow.name = "instantGlow";
	this.instantGlow.setTransform(111.7,376.55,1,1,0,0,0,15,15);

	this.Timed_rb = new lib.an_RadioButton({'id': 'Timed_rb', 'label':'Normal Load', 'value':'2', 'name':'Load', 'disabled':false, 'visible':true, 'class':'ui-radiobutton'});

	this.Timed_rb.name = "Timed_rb";
	this.Timed_rb.setTransform(98.7,425.35,0.9799,1.2894,0,0,0,50,11);

	this.Instant_rb = new lib.an_RadioButton({'id': 'Instant_rb', 'label':'Insta-Load', 'value':'1', 'name':'Load', 'disabled':false, 'visible':true, 'class':'ui-radiobutton'});

	this.Instant_rb.name = "Instant_rb";
	this.Instant_rb.setTransform(98.7,383.4,0.9799,1.2894,0,0,0,50,11.1);

	this.play2_btn = new lib.playbutton2withflags();
	this.play2_btn.name = "play2_btn";
	this.play2_btn.setTransform(137.45,328.55,1,1,0,0,0,76.8,28.2);
	new cjs.ButtonHelper(this.play2_btn, 0, 1, 2);

	this.instance_4 = new lib.CachedBmp_6();
	this.instance_4.setTransform(-4.95,21.25,0.5,0.5);

	this.instance_5 = new lib.CachedBmp_5();
	this.instance_5.setTransform(358.95,198.25,0.5,0.5);

	this.instance_6 = new lib.CachedBmp_4();
	this.instance_6.setTransform(271.9,226.4,0.5,0.5);

	this.gameHight = new lib.an_TextInput({'id': 'gameHight', 'value':'', 'disabled':false, 'visible':true, 'class':'ui-textinput'});

	this.gameHight.name = "gameHight";
	this.gameHight.setTransform(251.95,359.8,1.7684,1.7275,90,0,0,50.1,11);

	this.gameLength = new lib.an_TextInput({'id': 'gameLength', 'value':'', 'disabled':false, 'visible':true, 'class':'ui-textinput'});

	this.gameLength.name = "gameLength";
	this.gameLength.setTransform(136.35,259.4,1.7684,1.7275,0,0,0,50,11.1);

	this.instance_7 = new lib.CachedBmp_3();
	this.instance_7.setTransform(6.65,204.3,0.5,0.5);

	this.bombAmount = new lib.an_TextInput({'id': 'bombAmount', 'value':'', 'disabled':false, 'visible':true, 'class':'ui-textinput'});

	this.bombAmount.name = "bombAmount";
	this.bombAmount.setTransform(491,264.6,1.7684,1.7275,0,0,0,50,11.1);

	this.instance_8 = new lib.CachedBmp_2();
	this.instance_8.setTransform(36.15,201.8,0.5,0.5);

	this.text = new cjs.Text("double click numbers for multiclick", "11px 'Arial'");
	this.text.textAlign = "center";
	this.text.lineHeight = 14;
	this.text.lineWidth = 128;
	this.text.parent = this;
	this.text.setTransform(544,271.45);

	this.ATB_txt = new cjs.Text("", "bold 10px 'Comic Sans MS'");
	this.ATB_txt.name = "ATB_txt";
	this.ATB_txt.textAlign = "center";
	this.ATB_txt.lineHeight = 16;
	this.ATB_txt.lineWidth = 100;
	this.ATB_txt.parent = this;
	this.ATB_txt.setTransform(569,50.1);

	this.text_1 = new cjs.Text("click shift to trun on and off flagMode", "10px 'Arial'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 13;
	this.text_1.lineWidth = 128;
	this.text_1.parent = this;
	this.text_1.setTransform(548,200.5);

	this.flag_mc = new lib.flagandnumberofflags();
	this.flag_mc.name = "flag_mc";
	this.flag_mc.setTransform(507.5,165.5,1,1,0,0,0,25.5,25.5);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#999999").ss(1,1,1).p("Egs6AiiMBSpAAAEAs7Ac6MAAAg/b");
	this.shape.setTransform(342.5,254.025);

	this.reset_btn = new lib.Resetbutton();
	this.reset_btn.name = "reset_btn";
	this.reset_btn.setTransform(318,383.05,1,1,0,0,0,121,43);
	new cjs.ButtonHelper(this.reset_btn, 0, 1, 2);

	this.instance_9 = new lib.Bitmap14();
	this.instance_9.setTransform(610.65,67,0.6589,1.0148,90);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#999999").ss(1,1,1).p("Eg0VgmbMBorAAAMAAABM3MhorAAAg");
	this.shape_1.setTransform(323,241.025);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("Eg0VAmcMAAAhM3MBorAAAMAAABM3g");
	this.shape_2.setTransform(323,241.025);

	this.instance_10 = new lib.Winscreen();
	this.instance_10.setTransform(0,0,0.8334,1.1111);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1,p:{scaleX:0.2414,scaleY:0.2414,rotation:-2.5216,x:383.55,y:137.95}},{t:this.instance},{t:this.play_btn}]}).to({state:[{t:this.instance_8},{t:this.bombAmount},{t:this.instance_1,p:{scaleX:0.1538,scaleY:0.1539,rotation:0,x:415,y:256}},{t:this.instance_7},{t:this.gameLength},{t:this.gameHight},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.play2_btn},{t:this.Instant_rb},{t:this.Timed_rb},{t:this.instantGlow},{t:this.TimedGlow}]},1).to({state:[{t:this.shape},{t:this.flag_mc},{t:this.text_1},{t:this.ATB_txt},{t:this.instance_1,p:{scaleX:0.0398,scaleY:0.0398,rotation:0,x:473,y:29}},{t:this.text,p:{scaleX:1,scaleY:1,x:544,y:271.45,text:"double click numbers for multiclick",font:"11px 'Arial'",lineHeight:14.2,lineWidth:128}}]},1).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.instance_9},{t:this.text,p:{scaleX:7.3721,scaleY:10.1534,x:317.75,y:174.7,text:"You lose",font:"10px 'Impact'",lineHeight:14.15,lineWidth:49}},{t:this.reset_btn,p:{y:383.05}}]},1).to({state:[{t:this.instance_10},{t:this.reset_btn,p:{y:405.05}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(189,234,581.5,256.9);
// library properties:
lib.properties = {
	id: '9FBC80C11A2CCA48BA06CF7763348104',
	width: 640,
	height: 480,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/minesweeper For fun_atlas_1.png?1750436014898", id:"minesweeper For fun_atlas_1"},
		{src:"images/minesweeper For fun_atlas_2.png?1750436014899", id:"minesweeper For fun_atlas_2"},
		{src:"sounds/explSound.mp3?1750436014935", id:"explSound"},
		{src:"sounds/Lose.mp3?1750436014935", id:"Lose"},
		{src:"sounds/Win.mp3?1750436014935", id:"Win"},
		{src:"https://code.jquery.com/jquery-3.4.1.min.js?1750436014935", id:"lib/jquery-3.4.1.min.js"},
		{src:"components/sdk/anwidget.js?1750436014935", id:"sdk/anwidget.js"},
		{src:"components/ui/src/textinput.js?1750436014935", id:"an.TextInput"},
		{src:"components/ui/src/radiobutton.js?1750436014935", id:"an.RadioButton"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['9FBC80C11A2CCA48BA06CF7763348104'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
function _updateVisibility(evt) {
	var parent = this.parent;
	var detach = this.stage == null || this._off || !parent;
	while(parent) {
		if(parent.visible) {
			parent = parent.parent;
		}
		else{
			detach = true;
			break;
		}
	}
	detach = detach && this._element && this._element._attached;
	if(detach) {
		this._element.detach();
		this.dispatchEvent('detached');
		stage.removeEventListener('drawstart', this._updateVisibilityCbk);
		this._updateVisibilityCbk = false;
	}
}
function _handleDrawEnd(evt) {
	if(this._element && this._element._attached) {
		var props = this.getConcatenatedDisplayProps(this._props), mat = props.matrix;
		var tx1 = mat.decompose(); var sx = tx1.scaleX; var sy = tx1.scaleY;
		var dp = window.devicePixelRatio || 1; var w = this.nominalBounds.width * sx; var h = this.nominalBounds.height * sy;
		mat.tx/=dp;mat.ty/=dp; mat.a/=(dp*sx);mat.b/=(dp*sx);mat.c/=(dp*sy);mat.d/=(dp*sy);
		this._element.setProperty('transform-origin', this.regX + 'px ' + this.regY + 'px');
		var x = (mat.tx + this.regX*mat.a + this.regY*mat.c - this.regX);
		var y = (mat.ty + this.regX*mat.b + this.regY*mat.d - this.regY);
		var tx = 'matrix(' + mat.a + ',' + mat.b + ',' + mat.c + ',' + mat.d + ',' + x + ',' + y + ')';
		this._element.setProperty('transform', tx);
		this._element.setProperty('width', w);
		this._element.setProperty('height', h);
		this._element.update();
	}
}

function _tick(evt) {
	var stage = this.stage;
	stage&&stage.on('drawend', this._handleDrawEnd, this, true);
	if(!this._updateVisibilityCbk) {
		this._updateVisibilityCbk = stage.on('drawstart', this._updateVisibility, this, false);
	}
}
function _componentDraw(ctx) {
	if(this._element && !this._element._attached) {
		this._element.attach($('#dom_overlay_container'));
		this.dispatchEvent('attached');
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;