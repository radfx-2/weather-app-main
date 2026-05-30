// - Search Mrnu
document.querySelector(".search-menu input").addEventListener("focus", async eve => {
    const SearchDropdown = document.querySelector(".search-menu .search-dropdown");
    SearchDropdown.innerHTML = " ";
    SearchDropdown.classList.remove("active");
    // Create elemnt
    let searchResultElement = document.createElement("div");
    searchResultElement.classList.add("search-city-seleted");
    searchResultElement.appendChild(document.createTextNode("Current location"))
    searchResultElement.dataset.city = "currect-location";
    SearchDropdown.appendChild(searchResultElement)
    SearchDropdown.classList.add("active");
})
document.querySelector(".search-menu input").addEventListener("input" ,async eve => {
    const SearchDropdown = document.querySelector(".search-menu .search-dropdown");
    const searchValue = eve.target.value;
    if (searchValue.length < 2) return;
    
    SearchDropdown.innerHTML = " ";
    SearchDropdown.classList.remove("active");

    const response = await CallApi("search", searchValue);
    if ( !response ||response.error) {
        showApiErrorMenu();
        return ;
    }
    const firstElement = response.slice(0,4);
    firstElement.forEach((ele) => {
           let searchResultElement = document.createElement("div");
            searchResultElement.classList.add("search-city-seleted");
            searchResultElement.appendChild(document.createTextNode(`${ele.region}, ${ele.country}`))
            searchResultElement.dataset.city = ele.region;
            SearchDropdown.appendChild(searchResultElement)
    })
    SearchDropdown.classList.add("active");

})

document.querySelector(".search-menu .search-dropdown").addEventListener("click", async eve => {
    if(eve.target.className != "search-city-seleted") return;
    document.querySelector(".search-menu .search-dropdown").classList.remove("active");
    loddingStatus(true);
    setTimeout(async _ => {
        let response;
        if (eve.target.dataset.city == "currect-location") {
            try {
                response = await getCurrentWather();

            }catch (e) {
                console.log(e)
                showApiErrorMenu();
                return ;
            }
        }else {
            response = await CallApi("forecast", `${eve.target.dataset.city}&days=7`);
            if ( !response ||response.error) {
                showApiErrorMenu();
                return ;
        }
            localStorage.setItem("lastSearchQ",`${eve.target.dataset.city}&days=7`);
        }
        
        if ( !response ||response.error) {
            showApiErrorMenu();
            return ;
        }
        loddingStatus(false);
        ShowWatherData(response);
    }, 2000)
    return ;
})




document.querySelector(".switch-btn").addEventListener("click",eve => {
    const nextSystemDesing = watherSystem == "metric" ? "imperial" : "metric" ;
    watherSystem = nextSystemDesing;
    const RevnextSystemDesing = watherSystem == "metric" ? "imperial" : "metric";
    
    localStorage.setItem("wathersystem", nextSystemDesing);
    document.querySelector(".header .dropdown-menu .switch-btn").innerHTML = `Switch to ${RevnextSystemDesing}`

    SystemDesingElemnts[nextSystemDesing].elemnt.forEach(ele => {
        if (!ele.querySelector(".check")) {

            const checkEle = document.createElement("span");
            checkEle.appendChild(document.createTextNode("✓"));
            checkEle.classList.add("check");
            ele.appendChild(checkEle);

            ele.classList.add("active");

            localStorage.setItem(ele.parentElement.dataset.storgkey, ele.dataset.value)
            switch (ele.parentElement.dataset.storgkey) {
            case "temperature":
                Selectedtemperature =  ele.dataset.value;
                break;

            case "windSpeed":
                SelectedwindSpeed =  ele.dataset.value;
                break;

            case "precipitation":
                Selectedprecipitation = ele.dataset.value;
                break;}
        }

    })

    SystemDesingElemnts[RevnextSystemDesing].elemnt.forEach(ele => {
        if (ele.querySelector(".check")) {
            ele.querySelector(".check").remove();
            ele.classList.remove("active");
        }
    })

    if (watherSystem == "metric") {eve.currentTarget.classList.add("active");} else {eve.currentTarget.classList.remove("active")};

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


})



const dropBoxSetions = document.querySelectorAll(".section:not(.switchs)");
dropBoxSetions.forEach(sectionEle => {
    sectionEle.querySelectorAll(".option").forEach(btnOptin => {
        btnOptin.addEventListener("click", (eve) => {
            if(eve.currentTarget.classList.contains('active')) return;

            eve.currentTarget.parentElement.querySelector(".option.active .check").remove()
            eve.currentTarget.parentElement.querySelector(".option.active").classList.remove("active")

            const checkEle = document.createElement("span");
            checkEle.appendChild(document.createTextNode("✓"));
            checkEle.classList.add("check")
            eve.currentTarget.classList.add("active");
            eve.currentTarget.appendChild(checkEle);
            localStorage.setItem(eve.currentTarget.parentElement.dataset.storgkey, eve.currentTarget.dataset.value);
            switch (eve.currentTarget.parentElement.dataset.storgkey) {
                case "temperature":
                    Selectedtemperature =  eve.currentTarget.dataset.value;
                    break;

                case "windSpeed":
                    SelectedwindSpeed =  eve.currentTarget.dataset.value;
                    break;

                case "precipitation":
                    Selectedprecipitation =  eve.currentTarget.dataset.value;
                    break;
        
            }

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
        })
    })
})


// - unite dropdown
const optionsBtn = document.querySelectorAll(".section .option");
document.querySelector(".units-selected").addEventListener("click" , ele => {
    document.querySelector(".dropdown-menu").classList.toggle("active");
    ele.currentTarget.classList.toggle("active");
})



// - hourly dropdown
document.querySelector(".hourly-dropdown .days-dropdown").addEventListener("click", e => {
    e.currentTarget.parentElement.classList.toggle("active");
})
