/* Prototype: fixed sample GPS position so the screen always shows the same state. */
(function(){var pos={coords:{latitude:40.74852,longitude:-73.98555,accuracy:8,altitude:null,altitudeAccuracy:null,heading:null,speed:null},timestamp:Date.now()};
var g={getCurrentPosition:function(ok){setTimeout(function(){ok(pos);},30);},watchPosition:function(ok){setTimeout(function(){ok(pos);},30);return 1;},clearWatch:function(){}};
try{Object.defineProperty(navigator,"geolocation",{value:g,configurable:true});}catch(e){}})();
