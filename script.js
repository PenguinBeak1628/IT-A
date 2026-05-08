// script.js


// Rolle variable
let role = "Kunde";


// ARRAY
let jobs = [

    {
        title: "Flyttehjælp",
        location: "Aarhus",
        price: 400
    },

    {
        title: "Havearbejde",
        location: "Viby",
        price: 250
    }

];



// SKIFTER SCREEN
function showScreen(screenId){

    let screens =
    document.querySelectorAll(".screen");


    // LOOP
    for(let i = 0; i < screens.length; i++){

        screens[i].classList.remove("active");
    }

    document
    .getElementById(screenId)
    .classList.add("active");
}



// ÅBNER APP
function openApp(){

    showScreen("appScreen");

    showPage("jobsPage");

    showJobs();
}



// SKIFTER PAGE
function showPage(pageId){

    let pages =
    document.querySelectorAll(".page");


    // LOOP
    for(let i = 0; i < pages.length; i++){

        pages[i].classList.remove("activePage");
    }

    document
    .getElementById(pageId)
    .classList.add("activePage");
}



// VIS JOBS
function showJobs(){

    let jobList =
    document.getElementById("jobList");


    jobList.innerHTML = "";


    // LOOP
    for(let i = 0; i < jobs.length; i++){

        let job = jobs[i];


        jobList.innerHTML += `

            <div class="jobCard">

                <h3>${job.title}</h3>

                <p>${job.location}</p>

                <p>${job.price} kr</p>

                <button onclick="applyJob('${job.title}')">

                    Ansøg

                </button>

            </div>

        `;
    }
}



// OPRET JOB
function createJob(){

    let title =
    document.getElementById("jobTitle").value;

    let location =
    document.getElementById("jobLocation").value;

    let price =
    document.getElementById("jobPrice").value;

    let message =
    document.getElementById("message");


    // CONDITIONS
    if(title == "" || location == "" || price == ""){

        message.innerHTML =
        "Udfyld alle felter";
    }

    else if(price < 100){

        message.innerHTML =
        "Prisen er for lav";
    }

    else{

        let newJob = {

            title:title,

            location:location,

            price:price
        };


        // PUSH
        jobs.push(newJob);


        showJobs();


        message.innerHTML =
        "Job oprettet!";
    }
}



// ANSØG
function applyJob(jobName){

    alert(
        "Du har ansøgt om " + jobName
    );
}



// SKIFT ROLLE
function switchRole(){

    let button =
    document.querySelector(".roleBtn");


    // IF / ELSE
    if(role == "Kunde"){

        role = "Udbyder";

        button.innerHTML = "Udbyder";
    }

    else{

        role = "Kunde";

        button.innerHTML = "Kunde";
    }
}