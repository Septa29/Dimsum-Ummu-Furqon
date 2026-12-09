export function addAnimation(option = {}){
    const {
        revealEl = '.reveal',
        showClass = 'show',
        treshold = 20
    } = option

    const Elreveal = document.querySelectorAll(revealEl);
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add(showClass);

                observer.unobserve(entry.target)
            }
        });
        treshold
    });

    Elreveal.forEach(el => {
        observer.observe(el)
    })
};