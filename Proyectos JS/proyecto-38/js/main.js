window.addEventListener("load", () => {

    let audios = document.querySelectorAll(".audio__item");
    let btns = document.querySelectorAll(".sounds__btn");
    
    let start = () => {
        
        btns.forEach(btn => {
            
            btn.addEventListener("click", () => {
                
                let id = btn.getAttribute("data-audio");
                
                let audi = document.querySelector('#'+id);
                stop();
                
                audi.play();
                
                
            });
            
        });
        
        console.log(id)
    }

    let stop = () => {
    
        audios.forEach(audio => {
            audio.pause();
            audio.currentTime = 0;
        })

    }
})