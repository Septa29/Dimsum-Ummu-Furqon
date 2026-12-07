export function initMobileNav(option = {}){
    const {
        toggleBtn= '.hamburger',
        sideEl= 'aside',
        clsbtn= '.closeBtn',
        sideLink = '.side-bar-container a'
    } = option;

    const openbtn = document.querySelector(toggleBtn);
    const sideMenu = document.querySelector(sideEl);
    const clsBtn = document.querySelector(clsbtn);
    const link = Array.from(document.querySelectorAll(sideLink));

    if(!openbtn || !sideMenu || !clsBtn){
        return {destroy: {}}
    }

    sideMenu.style.transition = 'All 0.25s ease'

    openbtn.addEventListener('click', () =>{
        sideMenu.classList.add('open')
    })

    clsBtn.addEventListener('click', () => {
        if(sideMenu.classList.contain = 'open'){
            sideMenu.classList.remove('open')
        }
    })

    link.forEach((btn) => {
        btn.addEventListener('click', ()=>{
            if(sideMenu.classList.contain = 'open'){
                sideMenu.classList.remove('open')
            }
        })
    })




}