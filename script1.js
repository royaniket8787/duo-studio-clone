function locomotiveScrolltrigger() {
    gsap.registerPlugin(ScrollTrigger);

    // Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

    const locoScroll = new LocomotiveScroll({
        el: document.querySelector("#main"),
        smooth: true
    });
    // each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
    locoScroll.on("scroll", ScrollTrigger.update);

    // tell ScrollTrigger to use these proxy methods for the "#main" element since Locomotive Scroll is hijacking things
    ScrollTrigger.scrollerProxy("#main", {
        scrollTop(value) {
            return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
        }, // we don't have to define a scrollLeft because we're only scrolling vertically.
        getBoundingClientRect() {
            return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
        },
        // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
        pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
    });


    // each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

    // after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
    ScrollTrigger.refresh();

};

locomotiveScrolltrigger();

let crsr = document.querySelector("#cursor");
let main = document.querySelector("#main");

document.addEventListener("mousemove", function(dets){
    crsr.style.left = dets.x + 0.4 +  "px";
    crsr.style.top = dets.y + 0.4 + "px";
});


let tl1 = gsap.timeline({
    scrollTrigger: {
        trigger: "#page1 h1",
        scroller: "#main",
        scrub: 5,
        markers:false,
        start:"top 13%",
        end:"top 0",
    }
});

tl1.to("#page1 h1", {
    x: -100,
    filter:"blur(4px)",
}, "anim");

tl1.to("#page1>h2", {
    x: 110,
    filter:"blur(4px)",
}, "anim");

tl1.to("#page1>video", {
    width:"80%",
}, "anim");

let tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: "#page1 h1",
        scroller: "#main",
        scrub: 5,
        markers:false,
        start:"top -106%",
        end:"top -115%",
    }
});

tl2.to("#main", {
    backgroundColor: "white",
})

let tl3 = gsap.timeline({
    scrollTrigger: {
        trigger: "#page1 h1",
        scroller: "#main",
        scrub: 5,
        markers:false,
        start:"top -242%",
        end:"top -245%",
    }
});

tl3.to("#page3_content #left2 img", {
    x:55,

}, "anime");
tl3.to("#page3_content #right2 img", {
    x:-55,
}, "anime");

let tl4 = gsap.timeline({
    scrollTrigger: {
        trigger: "#page1 h1",
        scroller: "#main",
        scrub: 5,
        markers:false,
        start:"top -278%",
        end:"top -282%",
    }
});

tl4.to("#main", {
    backgroundColor: "#0F0D0D",
})

let slots = document.querySelectorAll(".slots");

slots.forEach(function(e){
    e.addEventListener("mouseenter", function(){
        let att = e.getAttribute("data-image");
        crsr.style.width = "25vw";
        crsr.style.height = "20vw";
        crsr.style.borderRadius= "1vw";
        crsr.style.backgroundImage = `url(${att})`;
        crsr.style.zIndex="1000";
        crsr.style.mixBlendMode = "normal";

    });
    e.addEventListener("mouseleave", function(){
        crsr.style.width = "1.2vw";
        crsr.style.height = "1.2vw";
        crsr.style.borderRadius= "50%";
        crsr.style.backgroundImage = `none`;
        crsr.style.zIndex="9";
        crsr.style.mixBlendMode = "difference";
    });

});


let navElements = document.querySelectorAll('#nav_part2 li');
let navhover = document.querySelector('#purple');
let navhoverH1 = document.querySelectorAll('#purple h1');

navElements.forEach((element, idx) => {
    if(idx == 0) return;

    element.addEventListener('mouseenter', function(){
        navhoverH1.forEach((h1) => {
            h1.innerHTML = "&nbsp;"+element.innerHTML+"  "+element.innerHTML+"  "+element.innerHTML+"  "+element.innerHTML+"  "+element.innerHTML;
        })
        navhover.style.display = "block";
        crsr.style.transform = "translate(-50%, -50%) scale(2)";
    })
});

document.querySelector('nav').addEventListener('mouseleave', function(){
    navhover.style.display = "none";
    crsr.style.transform = "translate(-50%, -50%) scale(1)";
})


document.querySelector("h1").addEventListener("mouseenter", function(){
    crsr.style.transform = "translate(-50%, -50%) scale(2)";
})

document.querySelector("h1").addEventListener("mouseleave", function(){
    crsr.style.transform = "translate(-50%, -50%) scale(1)";
});