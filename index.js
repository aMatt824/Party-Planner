const BASE = `https://fsa-crud-2aa9294fe819.herokuapp.com/api`;
const COHORT = "/2109-CPU-RM-WEB-PT"; 
const API = BASE + COHORT;

const state = {
  parties: [],
  chosenParty: null,
}

const main = document.querySelector(`#app`);

async function fetchParties() {
  try{
    const response = await fetch(`https://fsa-crud-2aa9294fe819.herokuapp.com/api/events`);
    const result = await response.json();
    state.parties = result.data;
    renderParties();
  }catch(error){
    console.error(`Couldn't fetch parties:`, error);
  }
}

async function individualParty(id){
  try{
    const response = await fetch(`https://fsa-crud-2aa9294fe819.herokuapp.com/api/events/${id}`);
    
    const result = await response.json();
    
    state.chosenParty = result.data;
    
   renderPartyDetails();
  }catch(error){
    console.error(`Couldn't fetch party:`, error);
    
  }
}

const renderParties = () => {
    main.innerHTML = ``;
    const ul = document.createElement(`ul`);
    
    state.parties.forEach((party) => {
     const li = document.createElement(`li`);
     li.textContent = party.name;
     
     li.addEventListener(`click`, () => {
     individualParty(party.id);
     
     });
      ul.append(li);
    
    });
    
    main.append(ul);
    partyDetails();
  };

  function partyDetails(){
    const section = document.createElement(`section`);
    if(!state.chosenParty){
      section.textContent = `Select a party !`;
    } else {
      const party = state.chosenParty;
      
      section.innerHTML =`
      <h2> ${party.name}</h2>
      <p>ID: ${party.id}</p>
      <p>Date: ${party.date}</p>
      <p>Description: ${party.description}</p>
      <p>Location: ${party.location}</p>
      `;
    }
    main.append(section);
  }
  console.log(`All parties:`, state.parties);
  console.log(`Chosen party:`, state.chosenParty);
  async function init() {
    await fetchParties();
    renderParties();
  }

  init();

