// =====================================
// PRIME ESTATE
// Modern Real Estate Website
// JavaScript
// =====================================


// =====================================
// MOBILE MENU
// =====================================

const menuIcon = document.querySelector(".menu-icon");
const navMenu = document.querySelector("nav ul");


if(menuIcon && navMenu){

    menuIcon.addEventListener("click",()=>{

        navMenu.classList.toggle("active");

    });

}



const navLinks = document.querySelectorAll("nav ul li a");


if(navLinks.length > 0){

    navLinks.forEach(link=>{

        link.addEventListener("click",()=>{

            if(navMenu){

                navMenu.classList.remove("active");

            }

        });

    });

}




// =====================================
// NAVBAR SCROLL EFFECT
// =====================================


const header = document.querySelector("header");


if(header){

    window.addEventListener("scroll",()=>{


        if(window.scrollY > 80){


            header.style.background =
            "rgba(255,255,255,.98)";


            header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.1)";


        }

        else{


            header.style.background =
            "rgba(255,255,255,.9)";


            header.style.boxShadow =
            "none";


        }


    });


}







// =====================================
// SCROLL REVEAL ANIMATION
// =====================================


const revealElements =
document.querySelectorAll(
".property-card, .feature-card, .agent-card, .testimonial-card, .about-content"
);



function reveal(){


    revealElements.forEach(element=>{


        const position =
        element.getBoundingClientRect().top;


        const screenHeight =
        window.innerHeight;



        if(position < screenHeight - 100){


            element.style.opacity="1";

            element.style.transform=
            "translateY(0)";


        }



    });


}



if(revealElements.length > 0){


    revealElements.forEach(element=>{


        element.style.opacity="0";

        element.style.transform=
        "translateY(50px)";

        element.style.transition=
        "all .8s ease";


    });



    window.addEventListener(
    "scroll",
    reveal
    );


    reveal();


}








// =====================================
// COUNTER ANIMATION
// =====================================


const counters =
document.querySelectorAll(".stat h3");


let started = false;



function startCounter(){


    if(started)
    return;



    const section =
    document.querySelector(".stats");



    if(!section)
    return;



    const position =
    section.getBoundingClientRect().top;



    if(position < window.innerHeight - 100){


        started=true;



        counters.forEach(counter=>{


            let target =
            parseInt(counter.innerText);



            let count=0;



            let speed =
            target / 100;



            function update(){


                count += speed;



                if(count < target){


                    counter.innerText =
                    Math.floor(count)+"+";


                    requestAnimationFrame(update);


                }

                else{


                    counter.innerText =
                    target+"+";


                }


            }



            update();



        });



    }



}



window.addEventListener(
"scroll",
startCounter
);








// =====================================
// CONTACT FORM VALIDATION
// =====================================


const form =
document.querySelector(".contact-form form");



if(form){


    form.addEventListener(
    "submit",
    (e)=>{


        e.preventDefault();



        const inputs =
        form.querySelectorAll("input");



        let valid=true;



        inputs.forEach(input=>{


            if(input.value.trim()===""){


                valid=false;


            }


        });



        if(valid){


            alert(
            "Thank you! Your message has been sent successfully."
            );


            form.reset();


        }

        else{


            alert(
            "Please fill all required fields."
            );


        }



    });



}








// =====================================
// IMAGE FADE EFFECT
// =====================================

const images = document.querySelectorAll("img");


images.forEach(image=>{

    image.style.transition = "opacity .5s ease";

    if(image.complete){

        image.style.opacity = "1";

    }
    else{

        image.style.opacity = "0";

        image.addEventListener("load",()=>{

            image.style.opacity="1";

        });

    }

});




// =====================================
// SMOOTH SCROLL
// =====================================


const anchors =
document.querySelectorAll(
'a[href^="#"]'
);



if(anchors.length > 0){


    anchors.forEach(anchor=>{


        anchor.addEventListener(
        "click",
        function(e){



            const target =
            document.querySelector(
            this.getAttribute("href")
            );



            if(target){


                e.preventDefault();


                target.scrollIntoView({

                    behavior:"smooth"

                });


            }



        });



    });


}








// =====================================
// BACK TO TOP BUTTON
// =====================================


const topButton =
document.createElement("button");


topButton.innerHTML =
'<i class="fa-solid fa-arrow-up"></i>';


topButton.id =
"topButton";


document.body.appendChild(topButton);



topButton.style.cssText = `

position:fixed;
right:30px;
bottom:30px;
width:50px;
height:50px;
border-radius:50%;
border:none;
background:#2563EB;
color:white;
font-size:20px;
display:none;
cursor:pointer;
z-index:999;

`;





window.addEventListener(
"scroll",
()=>{


    if(window.scrollY > 500){


        topButton.style.display="block";


    }

    else{


        topButton.style.display="none";


    }


});





topButton.addEventListener(
"click",
()=>{


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


});








// =====================================
// WEBSITE LOADED
// =====================================


window.addEventListener(
"load",
()=>{


    console.log(
    "PrimeEstate Website Loaded Successfully 🏠"
    );


});