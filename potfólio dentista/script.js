 gsap.registerPlugin(ScrollTrigger,ScrollSmoother,SplitText);

 ScrollSmoother.create({
	smooth: 1.5, 
	effects: true, 

});

//hero
const tl1 = gsap.timeline()
    tl1.from(".hero .direita img", {
        opacity: 0,
        y: 40,
        duration: 1.5,
        
    }) .from(".hero h3", {
        opacity: 0,
        y: 40,
        duration: 1.3,
        filter: "blur(20px)"
    }) .from(".hero button", {
        x:40,
        opacity:0,
        filter: "blur(20px)"
    })




