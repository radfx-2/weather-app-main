
// funtions 
function showApiErrorMenu() {
    loddingStatus(false);
    document.querySelector(".main-section").classList.add("dactive");
    document.querySelector(".api_error").classList.remove("dactive");
}

async function CallApi(meathod , query){
    try {
        const response = await fetch(
        `https://api.weatherapi.com/v1/${meathod}.json?key=${WATHER_API_KEY}&q=${query}`
        );
        const data = await response.json();
        return data;
    } catch (e) {
        return false
    }

}

async function getCurrentWather() {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          const response = await CallApi(
            "forecast",
            `${lat},${lon}&days=7`
          );
          if (!response) {
            throw new Error("callAppi error")
          }
          localStorage.setItem("lastSearchQ",`${lat},${lon}&days=7`)
          resolve(response);
        } catch (error) {
          reject(error);
        }
      },
      (error) => {
        reject(error);
      });}
    );}


function getWaDate(locationtime) {
    const date = new Date(locationtime);
    return date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}

function WordOneCharUp(word ){
    return word.slice(0, 1).toUpperCase() + word.slice(1);
}


function hourlyDropdownAddClickEve() {
    document.querySelectorAll(".hourly-dropdown-menu button").forEach(async ele => {
        ele.addEventListener("click", async e => {
            localStorage.setItem(e.currentTarget.parentElement.dataset.storgkey, e.currentTarget.dataset.value);
            SelectedDateDay = e.currentTarget.dataset.value;
            document.querySelector(".hourly-dropdown .days-dropdown span").innerHTML = WordOneCharUp(e.currentTarget.dataset.value);
            e.currentTarget.parentElement.parentElement.classList.remove("active");

            if (localStorage.getItem("lastSearchQ")) {
                loddingStatus(true);
                setTimeout(async _ => {
                    const response = await CallApi("forecast", localStorage.getItem("lastSearchQ"))
                    if ( !response ||response.error) {
                        showApiErrorMenu();
                        return ;
                    }
                    loddingStatus(false);
                    ShowWatherData(response);
                }, 500)
            }

        })
    })
}



function loddingStatus(status) {
    if (status) {
        document.querySelector(".watdata-box.feels-like span:last-child").innerHTML = "-";
        document.querySelector(".watdata-box.humidity span:last-child").innerHTML = "-";
        document.querySelector(".watdata-box.wind span:last-child").innerHTML = "-";
        document.querySelector(".watdata-box.preciptation span:last-child").innerHTML = "-";
        document.querySelectorAll(".week-wather .wdl-box").forEach(element => {
            element.querySelector(".wdl-day").innerHTML = " ";
            element.querySelector(".wdl-w-logo").src = " ";
            element.querySelector(".wdl-w-logo").style.visibility = "hidden";
            element.querySelector(".wdl-degree-detiles .wdl-d1").innerHTML = " ";
            element.querySelector(".wdl-degree-detiles .wdl-d2").innerHTML = " ";
        });

        document.querySelectorAll(".wather-status-list .box").forEach(element => {
            element.querySelector(".wather-satatus-logo").src = "";
            element.querySelector(".wather-satatus-logo").style.visibility = "hidden";
            element.querySelector(".time").innerHTML = "";
            element.querySelector(".degree").innerHTML = "";
        })
        document.querySelector(".weathe-data .today-image-data").classList.add("dactive");
        document.querySelector(".weathe-data .loding-overly").classList.remove("dactive");
    }else {
        document.querySelector(".weathe-data .today-image-data").classList.remove("dactive");
        document.querySelector(".weathe-data .loding-overly").classList.add("dactive");
    }



}


function ShowWatherData(response){
    const houryDropDown = document.querySelector(".hourly-dropdown-menu");
    houryDropDown.innerHTML = " ";
    response.forecast.forecastday.forEach((valye, key) => {
        const date = new Date(valye.date);

        const dayName = date.toLocaleDateString("en-US", {
            weekday: "long"
        }).toLowerCase();
        

        if (key == 0) {
            SelectedDateDay = dayName;
            console.log(dayName)
            document.querySelector(".hourly-dropdown .days-dropdown span").innerHTML = WordOneCharUp(dayName);
        };

        const weekDayBox = document.createElement("button");
        weekDayBox.dataset.value = dayName;
        weekDayBox.appendChild(document.createTextNode(WordOneCharUp(dayName)));
        houryDropDown.appendChild(weekDayBox)
    })

    hourlyDropdownAddClickEve();

    document.querySelector(".weathe-data .today-image-data .country-name").innerHTML = `${response.location.region}, ${response.location.country}`;
    document.querySelector(".weathe-data .today-image-data .date").innerHTML = 
            getWaDate(response.location.localtime);

    document.querySelector(".weathe-data .today-image-data .degree img").src = response.current.condition.icon;

    document.querySelector(".weathe-data .today-image-data .degree p").innerHTML = Selectedtemperature == "celsius" ? 
        String(response.current.temp_c).split(".")[0] :
        String(response.current.temp_f).split(".")[0] + "°";

    document.querySelector(".watdata-box.feels-like span:last-child").innerHTML = Selectedtemperature == "celsius" ? 
        String(response.current.feelslike_c).split(".")[0] :
        String(response.current.feelslike_f).split(".")[0] + "°";

    document.querySelector(".watdata-box.humidity span:last-child").innerHTML = `${response.current.humidity}%`;

    document.querySelector(".watdata-box.wind span:last-child").innerHTML = SelectedwindSpeed == "mph" 
        ? `${String(response.current.wind_mph).split(".")[0]} mph` 
        : `${String(response.current.wind_kph).split(".")[0]} km/h`;

    document.querySelector(".watdata-box.preciptation span:last-child").innerHTML = Selectedprecipitation == "Millimetres_mm" ? 
        `${String(response.current.precip_mm)} mm`: 
        `${String(response.current.precip_in)} in`;


    const weekWather = document.querySelector(".week-wather .week-day-list");
    weekWather.innerHTML = " ";
    response.forecast.forecastday.forEach((valye) => {
        const date = new Date(valye.date);

        const dayName = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        
        let mindeeg = Selectedtemperature == "celsius" ? 
            String(valye.day.mintemp_c).split(".")[0] :
            String(valye.day.mintemp_f).split(".")[0] + "°";
            
        let maxdeeg = Selectedtemperature == "celsius" ? 
            String(valye.day.maxtemp_c).split(".")[0] :
            String(valye.day.maxtemp_f).split(".")[0] + "°";

        const wdlBox = document.createElement("div");
        wdlBox.className = "wdl-box";
        wdlBox.innerHTML = `
                          <p class="wdl-day">${WordOneCharUp(dayName)}</p>
                          <img src="${valye.day.condition.icon}" alt="w-logo" class="wdl-w-logo">
                          <div class="wdl-degree-detiles">
                            <span class="wdl-d1">${maxdeeg}</span>
                            <span class="wdl-d2">${mindeeg}</span>
                          </div>
        `;
        weekWather.appendChild(wdlBox);
            
    })
    

    const WatherStatuslist = document.querySelector(".wather-status-list");
    WatherStatuslist.innerHTML = " ";
    response.forecast.forecastday[days[SelectedDateDay]].hour.forEach((value) => {
        const date = new Date(value.time);
        const formatted = date.toLocaleTimeString("en-US", {
        hour: "numeric",
        hour12: true,
        });
        // Create Houre data elemnet
        const hourDataElemnt = `<div>
                        <img src="${value.condition.icon}" alt="snow" class="wather-satatus-logo">
                        <p class="time">${formatted}</p>
                      </div>
                      <div class="degree">${Selectedtemperature == "celsius" ? String(value.temp_c).split(".")[0] : String(value.temp_f).split(".")[0]}</div>
                    `;
        const HourBox = document.createElement("div");
        HourBox.className = "box";
        HourBox.innerHTML = hourDataElemnt;
        WatherStatuslist.appendChild(HourBox);
    })


}
