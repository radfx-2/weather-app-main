// value
let SelectedDateDay = "monday";
let Selectedtemperature = "celsius";
let SelectedwindSpeed = "km_h";
let Selectedprecipitation = "Millimetres_mm";
let watherSystem = "imperial";
const WATHER_API_KEY = "b99e8b4cf0064518b14151126261805"

const days = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
};


// looding data stor
if (localStorage.getItem("date_day")) SelectedDateDay = localStorage.getItem("date_day");
if (localStorage.getItem("temperature")) Selectedtemperature = localStorage.getItem("temperature");
if (localStorage.getItem("windSpeed")) SelectedwindSpeed = localStorage.getItem("windSpeed");
if (localStorage.getItem("precipitation")) Selectedprecipitation = localStorage.getItem("precipitation");
if (localStorage.getItem("wathersystem")) watherSystem = localStorage.getItem("wathersystem");




// update stog element
document.querySelector(".hourly-dropdown .days-dropdown span").innerHTML = WordOneCharUp(SelectedDateDay);
document.querySelector(".header .dropdown-menu .switch-btn").innerHTML = `Switch to ${watherSystem == "metric" ? "Imperial" : "Metric"}`
if (watherSystem == "metric") {
    document.querySelector(".header .dropdown-menu .switch-btn").classList.add("active")
    document.querySelector(".header .dropdown-menu .switch-btn").innerHTML = "Switch To Imperial"
}else {
    document.querySelector(".header .dropdown-menu .switch-btn").classList.remove("active")
    document.querySelector(".header .dropdown-menu .switch-btn").innerHTML = "Switch To Metric"

}


document.querySelectorAll(".units .option").forEach(element => {
        element.classList.remove("active");
        if (element.querySelector(".check")) {
            element.querySelector(".check").remove()
        }
});

for (let i of [Selectedtemperature, SelectedwindSpeed , Selectedprecipitation]) {
    document.querySelector(`.units .option[data-value='${i}']`).classList.add("active");
    const chakeEle = document.createElement("span");
    chakeEle.className = "check"
    chakeEle.innerHTML = "✓"
    document.querySelector(`.units .option[data-value='${i}']`).appendChild(chakeEle)
}


// if (Selectedtemperature == "celsius") {
//     document.querySelector("")
// }else {

// }






const SystemDesingElemnts = {
    metric: {

        "elemnt":[
            document.querySelector(".header .dropdown-menu .temperature button[data-value='celsius']"),
            document.querySelector(".header .dropdown-menu .windSpeed button[data-value='km_h']"),
            document.querySelector(".header .dropdown-menu .precipitation button[data-value='Millimetres_mm']")
        ],
        
    },
    imperial: {
        "elemnt":[
            document.querySelector(".header .dropdown-menu .temperature button[data-value='fahrenheit']"),
            document.querySelector(".header .dropdown-menu .windSpeed button[data-value='mph']"),
            document.querySelector(".header .dropdown-menu .precipitation button[data-value='Inches_in']")
        ]
    }
};





window.addEventListener("load",async _ => {
    loddingStatus(true);
    setTimeout(async _ => {
        const response = await getCurrentWather();
        if ( !response ||response.error) {
            showApiErrorMenu();
            return ;
        }
        loddingStatus(false);
        ShowWatherData(response);
    }, 2000)
})
