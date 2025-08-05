var gamePattern= [];
var userClickedPattern= [];
var buttonColors = ["red","blue","yellow" , "green"];
var level = 0;
var started = false;
function playSound(key){
     switch(key){
        case "red" : 
            var redS = new Audio("./sounds/red.mp3");
            redS.play();
            break;
        case "yellow" : 
            var yellowS = new Audio("./sounds/yellow.mp3");
            yellowS.play();
            break;
        case "blue" : 
            var blueS = new Audio("./sounds/blue.mp3");
            blueS.play();
            break;
        case "green" : 
            var greenS = new Audio("./sounds/green.mp3");
            greenS.play();
            break;
        default:
            console.log("error");
            break;
    }
}

function nextSequence(){   
    level++; 
    userClickedPattern = [];
    $("h1").text("Level "+level);
    var randomNumber =Math.floor(Math.random() * 4);
    var randomChosenColor = buttonColors[randomNumber];

    gamePattern.push(randomChosenColor);

    $("."+randomChosenColor).fadeOut(100).fadeIn(100);
    
    playSound(randomChosenColor);
    

}    

$(document).on("keydown", function () {
    if(!started){
        $("h1").text("Level 0 ");
        nextSequence();
        started=true;
    }
   
});



function animatePress(currentColor){
    $("#"+currentColor).addClass("pressed");
    setTimeout(function () {
        $("#" + currentColor).removeClass("pressed");
    }, 100);

}

function checkButton(){
    $("button").on("click",function(){
     var userChosenColor= this.id;  
    userClickedPattern.push(userChosenColor); 
    playSound(userChosenColor);
    animatePress(userChosenColor);
   checkAnswer(userClickedPattern.length - 1);
    });
}

function checkAnswer(currentLevel){
   
        if (userClickedPattern[currentLevel] !== gamePattern[currentLevel]){
            $("h1").text("Game Over,Press Any Key to Restart");
            gamePattern = [];
            userClickedPattern = [];
            level = 0;
            var wrong = new Audio("./sounds/wrong.mp3");
            wrong.play();
            $("body").addClass("game-over");
            setTimeout(function(){
                $("body").removeClass("game-over");
            },100);
            $(document).on("keydown",function(){
                  restart();
            });
         
        }
        else if (userClickedPattern.length === gamePattern.length) {
            setTimeout(function() {
                nextSequence(); 
            }, 1000);
            }   
            
}
function restart(){
                gamePattern= [];
                level = 0;
                started = false;
                nextSequence();
            
}
checkButton();

