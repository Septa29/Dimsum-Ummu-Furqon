export function initMobileNav(option = {}){
    const {
        toggleBtn= '.hamburger',
        sideEl= 'aside',
        sideLink = '.side-bar-container a'
    } = option;

    const openbtn = document.querySelector(toggleBtn);
    const sideMenu = document.querySelector(sideEl);
    const link = Array.from(document.querySelectorAll(sideLink));

    if(!openbtn || !sideMenu){
        return {destroy: {}}
    }

    sideMenu.style.transition = 'All 0.7s ease'

    openbtn.addEventListener('click', () =>{
        sideMenu.classList.toggle('open');
    })


    link.forEach((btn) => {
        btn.addEventListener('click', ()=>{
            if(sideMenu.classList.contain = 'open'){
                sideMenu.classList.remove('open')
            }
        })
    })

    let lastScroll = window.scrollY;
    let thicking = false;

    const updateSidebarVisibility = () => {
        let currentScroll = window.scrollY
        if(currentScroll > lastScroll || currentScroll < lastScroll){
            if(sideMenu.classList.contain = 'open'){
                sideMenu.classList.remove('open')
            }
        }

        lastScroll = currentScroll
        thicking = false
    }

    const onScroll = () => {
        if(!thicking){
            window.requestAnimationFrame(updateSidebarVisibility);
            thicking = true
        }
    }

    document.addEventListener('click', (event) => {
        const isClickInside = sideMenu.contains(event.target);
        const isClickOntoggle = openbtn.contains(event.target)

        if(!isClickInside && !isClickOntoggle){
            sideMenu.classList.remove('open')
        }
    })

    window.addEventListener('scroll', onScroll, {passive:true})




}