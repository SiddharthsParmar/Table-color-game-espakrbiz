const tableContainer = document.getElementById("table-container");


// alert("start the game")
let count = 2;
let score = 0;
function createTable(){
let randomCol = Math.floor(Math.random()*(count-1)+1);
let randomRow = Math.floor(Math.random()*(count-1)+1)
const randonColorIndex = Math.floor(Math.random()*count+1)
const DarkColor = ["#3d1111","#1f3146","#17471f","#ff7b7b","#0f253d","#117021","#6d2d2d","#103055","#136621"]
const lightColor = ["#ff9e9e","#7bb9ff","#71ff89","#ffc3c3","#7bb9ff","#71ff89","#ffb8b8","#7bb9ff","#71ff89"]
const table = document.createElement("table");
// create rows
    for(let i=0;i<count;i++){
        const tr = document.createElement("tr");
        for(let j=0;j<count;j++){
        const td = document.createElement("td")
        td.setAttribute("id","td")
        const tableData = document.createTextNode("");
        table.setAttribute("id","table")
        td.style.background = DarkColor[randonColorIndex]
        td.style.color = DarkColor[randonColorIndex]
        td.style.padding = "30px"
        if(randomCol===j && randomRow===i){

            tableData.textContent = "true";
        
            
        }else{
            tableData.textContent = "false"
        }
        if(tableData.textContent=="true"){
            td.style.background = lightColor[randonColorIndex]
            td.style.color = lightColor[randonColorIndex]
            td.style.padding = "30px"
            // add event listener here to call new table 
            td.addEventListener("click",nextTable)

        }else if(tableData.textContent == "false"){
            td.addEventListener("click",resetTable)
        }
        tableData.style = "color:red;"
        td.appendChild(tableData);
        tr.appendChild(td)
        table.appendChild(tr)

        }

    }
    tableContainer.appendChild(table)

    
}
let scoreCont =  document.getElementById("game-state-score");
scoreCont.textContent = score
function nextTable(){
    tableContainer.innerHTML = ""
    count++;
    score++;
    
    if(count>7){
        count=7;
    }
    score++;
const gameStateScore = document.getElementById("game-state-score")
gameStateScore.textContent = score;
    createTable();
    if(randonColorIndex>9){
        randomColorIndex--;
    }else{

        randomColorIndex++;
    }
    

}
let countingNumber = 50;
function resetTable(){
    tableContainer.innerHTML  = ''
    count=2;
    alert("Game Over")
    countingNumber = 50;
    createTable()
    

}
createTable();
const timerDisplay =document.getElementById("timer")

function StartCountDown(){
    const timer = setInterval(()=>{

        if(countingNumber>0){
            countingNumber--;
            timerDisplay.textContent = countingNumber+1;
            // const gameStatetimer = document.getElementById("game-state-timer")

        }
        
        else{
            timerDisplay.textContent = "timeup"
            
            
            alert("game over")
            resetTable();
            clearInterval(timer);
            // alert("times up")
        }
        
        
    },1000)
}
StartCountDown();

gameStatetimer.textContent = countingNumber;
if(countingNumber==0){
    tableContainer.ariaDisabled = true;
}

// const pause = document.getElementById("game-state-pause")
function pauseGame(){
    alert("game paused")
}
