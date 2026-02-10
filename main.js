let inp = document.getElementById("Search")
let wrapper = document.getElementById("wrapper")
let tanlov = document.getElementById("tanlov")
let name = document.getElementById("name")

let hozirgiOyinchi;

let tanlanganJamoaID = localStorage.getItem("selectedTeam") || "real";

function card(footballer) {
    let div = document.createElement("div")
    div.classList.add("card")

    div.innerHTML = `
    <img class="img"src="${footballer.image}">
    <p class="paragraph_color">${footballer.name}</p>
    <p class="paragraph_color">${footballer.country}</p>
    <p class="paragraph_color">Playing Position: ${footballer.role}</p>`

    div.onclick = () => {
        localStorage.setItem("player", JSON.stringify(footballer))
        window.location.href = "player.html"
    }

    wrapper.appendChild(div)
}

function make(params) {
    wrapper.innerHTML = ""
    params.forEach((item) => {
        card(item)
    })
}


function updateTeam(teamId) {
    if (teamId === "real") {
        hozirgiOyinchi = players
        name.innerHTML = "REAL MADRID"
    } else if (teamId === "barca") {
        hozirgiOyinchi = barcelona
        name.innerHTML = "FC BARCELONA"
    } else if (teamId === "man utd") {
        hozirgiOyinchi = manUnited
        name.innerHTML = "MANCHESTER UNITED"
    } else{
        hozirgiOyinchi = manCity
        name.innerHTML = "MANCHESTER CITY"
    }

        localStorage.setItem("selectedTeam", teamId);

    tanlov.value = teamId;

    make(hozirgiOyinchi);
}



tanlov.addEventListener("change", () => {
    inp.value = ""
    updateTeam(tanlov.value);
});

inp.addEventListener("input", () => {
    let filterdata = hozirgiOyinchi.filter((e) => e.name.toLocaleLowerCase().includes(inp.value.toLocaleLowerCase()))
    console.log(filterdata)
    make(filterdata)
})

updateTeam(tanlanganJamoaID)