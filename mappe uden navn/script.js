// script.js


// ======================
// VARIABLER
// ======================

// Rolle
let rolle = "udbyder";

// Indtjening
let totalIndtjening = 0;

// Antal jobs
let fuldførteJobs = 0;

// Arrays
let budteJobsArray = [];
let lavedeJobsArray = [];


// ======================
// JOBS ARRAY
// ======================

let jobs = [

  {
    titel: "Male lejlighed",
    kategori: "Håndværk",
    pris: 3500,
    beskrivelse: "Male vægge"
  },

  {
    titel: "Flytte sofa",
    kategori: "Flytning",
    pris: 1200,
    beskrivelse: "Hjælp til flytning"
  },

  {
    titel: "Klippe hæk",
    kategori: "Have",
    pris: 800,
    beskrivelse: "Klippe hæk"
  }

];


// ======================
// LOGIN
// ======================

function logInd(){

  // Henter inputs

  let navn =
    document.getElementById("navnInput").value;

  let email =
    document.getElementById("emailInput").value;

  let password =
    document.getElementById("passwordInput").value;

  let valgtRolle =
    document.getElementById("rolleInput").value;


  // WHAT IF
  // Hvad hvis felter mangler?

  if(
    navn === "" ||
    email === "" ||
    password === ""
  ){

    alert("Udfyld alle felter");

  }

  else{

    // Gem rolle
    rolle = valgtRolle;

    // Skjul login
    document.getElementById("loginSide")
      .style.display = "none";

    // Vis app
    document.querySelector(".app")
      .classList.remove("hidden");

    // Skift rolle
    skiftRolle(rolle);

    // Skift navn i profil
    document.querySelector(".profilTop h2")
      .innerHTML = navn;

    alert("Du er logget ind!");

  }

}


// ======================
// OPRET BRUGER
// ======================

function opretBruger(){

  let navn =
    document.getElementById("navnInput").value;


  // FORGRENING

  if(navn === ""){

    alert("Skriv navn");

  }

  else{

    alert("Bruger oprettet!");

  }

}


// ======================
// VIS JOBS
// ======================

function visJobs(jobArray){

  let jobListe =
    document.getElementById("jobListe");

  // Tøm liste
  jobListe.innerHTML = "";


  // LØKKE

  for(let i = 0; i < jobArray.length; i++){

    let job = jobArray[i];

    let status = "";


    // FORGRENING

    if(job.pris > 2000){

      status = "Højt betalt job";

    }

    else{

      status = "Normalt job";

    }


    // WHAT IF

    if(job.pris < 1000){

      status += " - GODT TILBUD!";

    }


    let knapTekst = "";


    // FORGRENING

    if(rolle === "udbyder"){

      knapTekst = "Tag job";

    }

    else{

      knapTekst = "Ansæt";

    }


    // Viser jobkort

    jobListe.innerHTML += `

      <div class="jobKort">

        <div class="jobTop">

          <h2>${job.titel}</h2>

          <p class="pris">
            ${job.pris} kr
          </p>

        </div>

        <div class="kategori">
          ${job.kategori}
        </div>

        <p>${job.beskrivelse}</p>

        <p>${status}</p>

        <button
          onclick="tagJob(${job.pris}, '${job.titel}')">

          ${knapTekst}

        </button>

      </div>

    `;

  }

}


// ======================
// TAG JOB
// ======================

function tagJob(pris, titel){

  // FORGRENING

  if(rolle === "udbyder"){

    // Lægger penge til
    totalIndtjening += pris;

    // Tilføjer job
    fuldførteJobs++;

    // Opdaterer HTML
    document.getElementById("totalPenge")
      .innerHTML =
      totalIndtjening + " kr";

    document.getElementById("antalJobs")
      .innerHTML =
      fuldførteJobs;

    // Gemmer job
    lavedeJobsArray.push(titel);

    // Opdaterer liste
    opdaterLavedeJobs();

    // Opdaterer graf
    opdaterGraf();

    alert("Job taget!");

  }

  else{

    // Gemmer budte jobs
    budteJobsArray.push(titel);

    // Opdaterer HTML
    document.getElementById("budteJobs")
      .innerHTML =
      budteJobsArray.length;

    // Opdaterer liste
    opdaterBudteJobs();

    alert("Udbyder ansat!");

  }

}


// ======================
// FULDFØRTE JOBS
// ======================

function opdaterLavedeJobs(){

  let liste =
    document.getElementById("lavedeJobsListe");

  liste.innerHTML = "";


  // LØKKE

  for(let i = 0; i < lavedeJobsArray.length; i++){

    liste.innerHTML += `
      <p>✅ ${lavedeJobsArray[i]}</p>
    `;

  }

}


// ======================
// BUDTE JOBS
// ======================

function opdaterBudteJobs(){

  let liste =
    document.getElementById("budteJobsListe");

  liste.innerHTML = "";


  // LØKKE

  for(let i = 0; i < budteJobsArray.length; i++){

    liste.innerHTML += `
      <p>📌 ${budteJobsArray[i]}</p>
    `;

  }

}


// ======================
// FILTER
// ======================

function filterKategori(kategori){

  // FORGRENING

  if(kategori === "Alle"){

    visJobs(jobs);

  }

  else{

    let filtreret = [];


    // LØKKE

    for(let i = 0; i < jobs.length; i++){

      if(jobs[i].kategori === kategori){

        filtreret.push(jobs[i]);

      }

    }

    visJobs(filtreret);

  }

}


// ======================
// VIS POPUP
// ======================

function visOpretJob(){

  // WHAT IF
  // Hvad hvis kunden prøver?

  if(rolle === "kunde"){

    alert("Kun udbydere kan oprette jobs");

  }

  else{

    document.getElementById("popupBaggrund")
      .classList.remove("hidden");

  }

}


// ======================
// LUK POPUP
// ======================

function lukOpretJob(){

  document.getElementById("popupBaggrund")
    .classList.add("hidden");

}


// ======================
// OPRET JOB
// ======================

function opretJob(){

  let titel =
    document.getElementById("nytJobTitel").value;

  let kategori =
    document.getElementById("nytJobKategori").value;

  let pris =
    document.getElementById("nytJobPris").value;

  let beskrivelse =
    document.getElementById("nytJobBeskrivelse").value;


  // WHAT IF

  if(
    titel === "" ||
    pris === "" ||
    beskrivelse === ""
  ){

    alert("Udfyld alle felter");

  }

  else{

    let nytJob = {

      titel: titel,

      kategori: kategori,

      pris: Number(pris),

      beskrivelse: beskrivelse

    };


    // Tilføjer job

    jobs.push(nytJob);


    // Opdaterer jobs

    visJobs(jobs);


    // Luk popup

    lukOpretJob();


    // Tømmer inputs

    document.getElementById("nytJobTitel").value = "";

    document.getElementById("nytJobPris").value = "";

    document.getElementById("nytJobBeskrivelse").value = "";

    alert("Job oprettet!");

  }

}


// ======================
// GRAF
// ======================

function opdaterGraf(){

  let højde =
    totalIndtjening / 50;


  // WHAT IF

  if(højde > 180){

    højde = 180;

  }


  document.getElementById("graf1")
    .style.height =
    højde + "px";

  document.getElementById("graf2")
    .style.height =
    (højde * 0.7) + "px";

  document.getElementById("graf3")
    .style.height =
    (højde * 0.5) + "px";

  document.getElementById("graf4")
    .style.height =
    (højde * 0.9) + "px";

  document.getElementById("graf5")
    .style.height =
    (højde * 1.1) + "px";

}


// ======================
// VIS SIDE
// ======================

function visSide(side){

  // Skjuler sider

  document.getElementById("jobsSide")
    .classList.add("hidden");

  document.getElementById("indtjeningSide")
    .classList.add("hidden");

  document.getElementById("profilSide")
    .classList.add("hidden");


  // FORGRENING

  if(side === "jobs"){

    document.getElementById("jobsSide")
      .classList.remove("hidden");

  }

  else if(side === "indtjening"){

    document.getElementById("indtjeningSide")
      .classList.remove("hidden");

  }

  else{

    document.getElementById("profilSide")
      .classList.remove("hidden");

  }

}


// ======================
// SKIFT ROLLE
// ======================

function skiftRolle(nyRolle){

  rolle = nyRolle;

  let udbyderBtn =
    document.getElementById("udbyderBtn");

  let kundeBtn =
    document.getElementById("kundeBtn");


  // FORGRENING

  if(rolle === "udbyder"){

    udbyderBtn.classList.add("active");

    kundeBtn.classList.remove("active");

  }

  else{

    kundeBtn.classList.add("active");

    udbyderBtn.classList.remove("active");

  }


  // Opdater jobs

  visJobs(jobs);

}


// ======================
// START
// ======================

visJobs(jobs);