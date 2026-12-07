export function initSmartNavbar(options = {}){
    const {
        navbarSelector = 'nav',
        linkSelector = 'nav .nav-link ul a',
        sectionSelector = 'section[id]',
        activeClass = 'active',
        rootMargin = '-20% 0px -55% 0px',
        topTreshold = 80,
    } = options

    const navbar = document.querySelector(navbarSelector)
    const navLinks = Array.from(document.querySelectorAll(linkSelector));
    const section = Array.from(document.querySelectorAll(sectionSelector));

    if (!navbar || navLinks.length === 0 || section.length === 0){
        return {destroy: () => {} };
    }

    const linkbyId = new Map();
    for(const link of navLinks){
        const href = link.getAttribute("href");
        if(href && href.startsWith('#') && href.length > 1){
            linkbyId.set(href.slice(1), link);
        }
    }

    const activeLink = (id) => {
        for(const link of navLinks){
            link.classList.remove(activeClass);
        }
        linkbyId.get(id)?.classList.add(activeClass)
    }

    // scroolspy
    const observer = new IntersectionObserver(
        (entries) => {
            for(const entry of entries){
                if(entry.isIntersecting){
                    activeLink(entry.target.id)
                }
            }
        },
        {
            root: null,
            rootMargin,
            threshold: 0,
        }
    );

    for(const sections of section){
        observer.observe(sections)
    }

    // smart navbar
    let lastScroll = window.scrollY;
    let ticking = false;

    navbar.style.transition = "all 0.25s ease"

    const updateNavbarVisibility = () => {
        const currentScroll = window.scrollY

        if(currentScroll <= topTreshold || currentScroll < lastScroll){
            navbar.style.transform = "translateY(0)";
        }else if(currentScroll > lastScroll){
            navbar.style.transform = "translateY(-110%)"
        }

        lastScroll = currentScroll
        ticking = false
    }

    const onScroll = () => {
        if(!ticking){
            window.requestAnimationFrame(updateNavbarVisibility)
            ticking = true
        }
    }

    window.addEventListener('scroll', onScroll, {passive: true});

    return {
    destroy() {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      navbar.style.transform = "";
    },
  };

}