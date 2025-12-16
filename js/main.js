/* ========= show menu ========== */
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close') 

/* menu show */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/* Menu hiden */ 
if(navClose){
    
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/* ======== remove menu mobile ========== */

const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')

    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))


/* ========= add blur to header ========== */
const blurHeader = () =>{
    const header = document.getElementById('header')

    this.scrollY >=50 ? header.classList.add('blur-header')
                      :header.classList.remove('blur-header')
}
window.addEventListener('scroll', blurHeader)


/* ========= Email js =========== */
const contactForm = document.getElementById('contact-form'),
        contactMessage = document.getElementById('contact-message')

const sendEmail = (e) => {
    e.preventDefault()

    //SERVICEID - TEMPLATEID - #FORM - PUBLICKEY
    emailjs.sendForm('service_nkquw5x', 'template_aiuom91', '#contact-form', 'JUBSRGO13LS_aPiCk')
        .then(() => {
            //show send message
            contactMessage.textContent='message sent successfully'
            //remove send 
            setTimeout(() =>{
                contactMessage.textContent=''
            }, 5000)

            // CLEAR INPUT FIELDS
            contactForm.reset()

        }, () => {
            //SHOW ERROR ME SSAGES 
            contactMessage.textContent='message not sent (services error)'
        })

} 

contactForm.addEventListener('submit', sendEmail)


/* =========== show scroll up ========== */
const scrollUp = () =>{
    const scrollUp = document.getElementById('scroll-up')
    // when the scroll is higher than 350 viewport height, add the
    this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
                        : scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)


/* ============= scroll section active link ===========*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () =>{
    const scrollDown = window.scrollY

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
              sectiontop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              sectionClass = document.querySelector('.nav__menu  a[href*=' + sectionId +']')
        if(scrollDown > sectiontop && scrollDown <= sectiontop + sectionHeight){
            sectionClass.classList.add('active-link')
        }else{
            sectionClass.classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)
scrollActive()

/* scroll reveal animation ===========*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 400,
    //reset: true /* animation repeat */
})
sr.reveal('.home__data, .experience, .skills, .contact__container')
sr.reveal('.home__img', {delay: 600})
sr.reveal('.home__scroll', {delay: 800})
sr.reveal('.work__card, services__card', {interval: 100})
sr.reveal('.about__content', {origin: 'right'})
sr.reveal('.about__img', {origin: 'left'})


