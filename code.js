setProperty("bam", "font-size", 30);
var Money = 0;
var Power = 0;
var Score = 0;
setProperty("Bam2", "text", "Money:"+Money);
setText("bam", Score);
Power = 1;
onEvent("button1", "click", function( ) {
  Score = Score + Power;
  setProperty("bam", "text", Score);
  Money = Money + getNumber("text_input2");
  setProperty("Bam2", "text", "Money: "+Money);
});
onEvent("button2", "click", function( ) {
  setScreen("screen1");
});
onEvent("button3", "click", function( ) {
  setScreen("screenshop");
});
onEvent("buttonback", "click", function( ) {
  setScreen("screen1");
});
onEvent("buttonx2", "click", function( ) {
  if (Money >= 100) {
    Power = Power + 1;
    Money = Money - 100;
  }
});
onEvent("buttonx5", "click", function( ) {
  if (Money >= 10000) {
    Power = Power + 5;
    Money = Money - 10000;
  }
});
onEvent("button10x", "click", function( ) {
  if (Money >= 100000) {
    Power = Power + 10;
    Money = Money - 100000;
  }
});
onEvent("button100x", "click", function( ) {
  if (Money >= 500000) {
    Power = Power + 100;
    Money = Money - 500000;
  }
});
onEvent("buttonrandom", "click", function( ) {
  if (Money >= 1050000) {
    Power = Power + randomNumber(10000, 100000);
    Money = Money - 10000000000;
  }
});
onEvent("button100000", "click", function( ) {
  if (Money >= 50000000) {
    Power = Power + 300000;
    Money = Money - 50000000;
  }
});
onEvent("button4", "click", function( ) {
  open("https://youtube.com");
});
