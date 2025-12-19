

const quizData = [
            {
                question: "What is the capital of France?",
                options: ["Berlin", "Madrid", "Paris", "Lisbon"],
                answer: "Paris"
            },
            {
                question: "Which language is used for web development?",
                options: ["Python", "HTML", "Java", "C++"],
                answer: "HTML"
            },
            {
                question: "Who wrote 'Hamlet'?",
                options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
                answer: "William Shakespeare"
            },
            {
                question: "What is the largest planet in our solar system?",
                options: ["Earth", "Mars", "Jupiter", "Saturn"],
                answer: "Jupiter"
            },
            {
                question: "Which country is known as the Land of the Rising Sun?",
                options: ["China", "Japan", "South Korea", "India"],
                answer: "Japan"
            }
        ];



currentquestion = 0;
timeleft = 30;
score = 0;
let  edittimer;
let timer = document.getElementById('time')
let question = document.getElementById('questions')
let alloptions = document.getElementById('options')
let result = document.getElementById("result")
let restart = document.getElementById('restart')
let totalresult =document.getElementById("totalscore")
function questonload(){
    if(currentquestion>quizData.length){
        endquiz()
        return;
    }
    starttimer()
    let getquestions = quizData[currentquestion];
    question.innerText = getquestions.question
    alloptions.innerHTML= " "//clear all previous questions
    getquestions.options.forEach(option =>{
         const button = document.createElement("button")
         button.classList.add('option')
         button.textContent = option
         button.onclick = ()=> checkanswer(option)
         alloptions.appendChild(button)

    })
   

    function checkanswer(selectedoption){
        if (selectedoption == getquestions.answer){
            score ++;
        }
        currentquestion++;
        questonload()

    }


    function starttimer(){
        edittimer = setInterval( ()=>{
            if(timeleft>0){
                timeleft--;
                timer.innerText =timeleft;

            }

            if(timeleft<=0){
                clearInterval(edittimer)
                endquiz()

            }
            
        },1000)
    }

 function endquiz(){
    clearInterval(edittimer)
    totalresult.textContent="your score "
    result.textContent = score;
    question.style.display = 'none';
    alloptions.style.display = 'none';
    restart.style.display = 'block';

 }

 

 restart.addEventListener("click",()=>{
    //clear interval
    clearInterval(edittimer)
    //reset all verables
    currentquestion = 0;
    timeleft = 30;
    score = 0;
    timer.textContent =timeleft
    //reset the display
    question.style.display = 'block';
    alloptions.style.display = 'flex';
    restart.style.display = 'block';
    //caling functions
    questonload()

 })


}
questonload()

// let start = document.getElementById('start')
// start.innerText =questonload()
// start.addEventListener("click",()=>{
//      questonload()
// })