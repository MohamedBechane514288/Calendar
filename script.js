let calendarDays = document.getElementById("calendar-days");
let title = document.getElementById("title");
let date = new Date();
let month = date.getMonth();
let year = date.getFullYear();
let next = document.getElementById("next");
let prev = document.getElementById("prev");

let currentMonth = month;
let currentYear = year;

title.textContent = currentYear + " / " + (currentMonth + 1) + " / " + date.getDate();

function updateCalendar() {

    calendarDays.innerHTML = "";
    
    let firstDay = new Date(currentYear, currentMonth, 1);
    let lastDay = new Date(currentYear, currentMonth + 1, 0);
    

    for(let i = 1; i - firstDay.getDay() <= lastDay.getDate(); i++) {
        let dayBox = document.createElement("div");
        dayBox.className = "day-box";
        
        if(i < firstDay.getDay() + 1) {
            dayBox.textContent = "";
        } else {
            dayBox.textContent = i - firstDay.getDay();
        }
        
        dayBox.addEventListener("click", function() {
            dayBox.style.backgroundColor = "rgb(34 101 179)";
        });

        calendarDays.appendChild(dayBox);
    }
}

next.addEventListener("click", () => {
    currentMonth++;
    if(currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    title.textContent = currentYear + " / " + (currentMonth + 1) + " / " + date.getDate();
    updateCalendar();
});

prev.addEventListener("click", () => {
    currentMonth--;
    if(currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    title.textContent = currentYear + " / " + (currentMonth + 1) + " / " + date.getDate();
    updateCalendar();
});

updateCalendar();