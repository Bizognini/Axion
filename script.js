import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
 gsap.registerPlugin(ScrollTrigger,ScrollSmoother,SplitText)

window.addEventListener("load", ()=>{
   
    const videoHero = document.querySelector(".videoHero");
    const videoFooter = document.querySelector(".videoFooter");


    videoHero.src = "video/hero.mp4";
    videoHero.autoplay = true;
    videoHero.muted = true;
    videoHero.loop = true

    videoFooter.src = "video/footer.mp4";
    videoFooter.autoplay = true;
    videoFooter.muted = true;
    videoFooter.loop = true


    ScrollSmoother.create({
	smooth: 3,
	effects: true
});

    //SPLIT TEXT HERO

    const split3 = SplitText.create(".hero h2", {
        type: "lines, words, chars",

    });

    gsap.from(split3.chars,{
        opacity: 0,
        filter: "blur(20px)",

        stagger: {
            each: .03,
            from: "random"
        }
    })

    //siplt trabalhos recentes 

        const tl4 = gsap.timeline({
        scrollTrigger: {
            trigger: "body",
            end: "95% 70%",
            start: "88% 25%",
            scrub: 2,

        }
    })

    const textosProjetos = document.querySelectorAll(".projetosRecentes h2");

    textosProjetos.forEach(texto4 => {
        const split4 = SplitText.create(texto4, {
            type: "chars",
            
        })

        tl4.from(split4.chars, {
            opacity: 0,
            filter: "blur(20px)",
            stagger: {
                each: .2,
                from: "random"
            }
        })

    })


    //IMAGENS PROJETOS

gsap.utils.toArray(".projetos a").forEach(wrapper => {
    const img = wrapper.querySelector("img");

    gsap.from(img, {
        scrollTrigger: {
            trigger: wrapper,
            start: "-35% 40%",
            end: "0% 45%",
            scrub: 1.5,
        },
        clipPath: "inset(0 25% round 40px)",
        filter: "grayscale(100%)",
        ease: "none"
    })
})


    //quando rolo a página

    const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".transicao",
          start: "0% 0%",
          end: "+=3000",
          scrub: 2, 
          pin: true, 
        }
    })

    tl.to(".retangulos div", {
        y: 0,
        stagger: 0.5,
        duration: 4
        
    })

    tl.to(".solucoes", {
        opacity: 1,
        duration: 0.1,
    })
    
    const split = SplitText.create(".solucoes h2", {
        type: "lines, words, chars",
        mask: "lines"
    })
    tl.from(split.chars, {
        y: "100%",
        stagger: 0.1,
        duration: 1
    })

    //diferencial
    const tl2 = gsap.timeline({
        scrollTrigger: {
            trigger: ".transisao3D",
            end: "+=3000 100%",
            start: "0% 32%",
            scrub: 2,

        }
    })

    const textosDiferencial = document.querySelectorAll(".diferencial h2");

    textosDiferencial.forEach(texto => {
        const split2 = SplitText.create(texto, {
            type: "chars",
            
        })

        tl2.from(split2.chars, {
            opacity: 0,
            filter: "blur(20px)",
            stagger: {
                each: .2,
                from: "random"
            }
        })
        tl2.to(split2.chars, {
            opacity: 0,
            stagger: {
                each: .2,
                from: "random"
            }
        }, "+=2")
    })

    // COMEÇANDO CÓDIGO THREE.JS

    // CENA
    const cena = new THREE.Scene();

    //CAMERA
    const camera = new THREE.PerspectiveCamera(
        40,
        window.innerWidth/window.innerHeight,
        0.1,
        1000
    )

    camera.position.z = 4;

    //RENDERIZADOR
    const renderizador = new THREE.WebGLRenderer({alpha: true, antialias: true});
    renderizador.setSize(window.innerWidth, window.innerHeight);
    

    const divDiamante = document.querySelector(".divDiamante");

    divDiamante.appendChild(renderizador.domElement);
    
    //INSERINDO MODELO 3D
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');

    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader); 

    let diamante = null
    gltfLoader.load("3d/diamond.compressed.glb", (objeto)=>{
        diamante = objeto.scene;
        diamante.position.z = -11;
        diamante.position.y = 2;

        const tl3 = gsap.timeline({
            scrollTrigger: {
            trigger: ".transisao3D",
            end: "+=5500 100%",
            start: "0% 0%",
            scrub: 2,
            pin: true,

            }
        })

        tl3.to(diamante.position, {
            y: 0,
        })
        tl3.to(diamante.rotation, {
            x: 4.72,
        }, "<")
        tl3.to(diamante.position, {
            z: 3.2,
        }, "+=0.05")
        tl3.to("footer", {
            opacity:1
        })

        cena.add(diamante)
    });

    //INSERINDO TEXTURA
    const txtLoader = new THREE.TextureLoader();
    txtLoader.load("img/hdri.webp", (texturaCarregada)=>{
        texturaCarregada.mapping = THREE.EquirectangularReflectionMapping;
        const pmrem = new THREE.PMREMGenerator(renderizador);
        const ambiente = pmrem.fromEquirectangular(texturaCarregada).texture;
        cena.environment = ambiente
    })

    //HZ
    function animar(){

        if(diamante !== null){
            diamante.rotation.y = diamante.rotation.y + 0.007
        }

        renderizador.render(cena, camera);
        requestAnimationFrame(animar);
    }
    animar()

    

});


