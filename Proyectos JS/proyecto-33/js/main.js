window.addEventListener("load", () => {

    let numberAccount = document.querySelector(".header__number");
    let money = document.querySelector(".header__money");
    let containersIco = document.querySelectorAll(".item__ico");
    let titles = document.querySelectorAll(".item__title");
    let dates = document.querySelectorAll(".item__date");
    let bills = document.querySelectorAll(".item__bill");
    let totals = document.querySelectorAll(".item__total");
    let bgLoads = document.querySelectorAll(".bg-load");
    let bgLoadsText = document.querySelectorAll(".bg-load-text");

    function setInfo() {
        numberAccount.innerText = "0191-567264574529";
        money.innerText = "999999$";

        titles.forEach(title => {
            title.innerText = "SUZUKI";
        });

        dates.forEach(date => {
            date.innerText = "20/03/2025";
        });

        bills.forEach(bill => {
            bill.innerText = "-200$";
        });

        totals.forEach(total => {
            total.innerText = "900$";
        });

        containersIco.forEach(ico => {
            ico.innerHTML = `<i class="fa-regular fa-credit-card"></i>`;
        });

        bgLoads.forEach(bgLoad => {
            bgLoad.classList.remove("bg-load");
        });

        bgLoadsText.forEach(bgLoadText => {
            bgLoadText.classList.remove("bg-load-text");
        });

        
    }
    
    setTimeout(setInfo, 3000);
    

})