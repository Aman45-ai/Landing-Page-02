let tl = gsap.timeline()

tl.from(".navbar",{
    opacity:0,
    delay:1,
    duration:2,
    y:-20
})

tl.from(".hero",{
    opacity:0,
    delay:1,
    duration:2,
    stagger:1,
    scale:1.05
})

gsap.from(".card-elem",{
    y:-100,
    opacity:0,
    delay:0.5,
    duration:3,
    stagger:0.5,
    scrollTrigger: {
        trigger: ".tours .cards",
        start:"top 70%",
        end:" top 20%",
        toggleActions:"play reverse play reverse"
    }
})


