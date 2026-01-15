const url = "https://nbwqtuymbktwrhmopjti.supabase.co/rest/v1/pokemon_images";
const apikey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5id3F0dXltYmt0d3JobW9wanRpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MTA3MDcsImV4cCI6MjA4MDM4NjcwN30.V6AO7DgIWRYIn8sHdWDjGVLQ0PSHAsl_6vyGKk0z2Qs";






async function addPokemon(){

    event.preventDefault();

    
    const name = document.getElementById("pokemonName").value;
    

    const response = await fetch(url , 
        {
        method: "GET", //reading-method
        headers: {

            "Content-Type" : "application/json",
            "apikey" : apikey
        }, 
        
    }

    );

    const data = await response.json();

let pokemonData = document.getElementById("pokemonData");

   data.innerHTML="";
   

    data.forEach( (item) =>{

        pokemonData.innerHTML += ` <tr>
                                <td>${item.name}</td>
                                <td><img src="${item.img}" alt="${item.name}"></td>
                            </tr> `

    } );

} 


