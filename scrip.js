// ===== SAAT HALAMAN TERBUKA =====
window.onload = function(){

    // ==== PLAY MUSIK ====
    let music = document.getElementById("bgMusic");
    if(music){
        music.volume = 0.7;

        // autoplay kadang diblok browser → paksa
        setTimeout(()=>{
            music.play().catch(()=>{
                document.body.addEventListener("click",()=>{
                    music.play();
                });
            });
        },500);
    }

    // ==== MULAI BUNGA ====
    startFlowers();
};

// ===== BUNGA JATUH =====
function startFlowers(){
    setInterval(()=>{
        let f = document.createElement("div");
        f.className = "flower";
        f.innerHTML = "🌸";

        f.style.left = Math.random()*100 + "vw";
        f.style.animationDuration = (Math.random()*3 + 4) + "s";

        document.body.appendChild(f);

        setTimeout(()=>{
            f.remove();
        },7000);

    },180);
}
