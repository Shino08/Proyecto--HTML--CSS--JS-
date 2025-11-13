window.addEventListener("load", () => {
    let btn = document.querySelector('.nav__btn');
    let pagesBox = document.querySelector('.container__main');
    let lisNav = document.querySelector('.container__ul-show');
    let lisItem = document.querySelectorAll('.list__item');
    let pages = document.querySelectorAll('.pages__page');

    btn.addEventListener("click", () => {
        btn.classList.toggle("nav__btn--active");
        pagesBox.classList.toggle("container__pages--show");
        lisNav.classList.toggle("container__pages--show");
    })

     let activatePage = (i) => {

        pages.forEach(page => {
            page.classList.remove("page--active");
        })

        pages[i].classList.add("page--active");
     }

     lisItem.forEach((item, index) => {
        item.addEventListener("click", () => {
            activatePage(index);
        })
     })

})