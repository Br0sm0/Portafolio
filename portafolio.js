let boton_tema = document.getElementById("btnTema");
let logo = document.getElementById("logo");
let img_idio = document.getElementById("idioma_img");
let img_tem = document.getElementById("tema_img");

// Función que actualiza las imágenes según el tema
function actualizarTema() {

    const oscuro = document.body.classList.contains("dark-mode");

    logo.src = oscuro
        ? "logo_blanco_sin_fondo.png"
        : "logo_negro_sin_fondo.png";

    img_idio.src = oscuro
        ? "idioma-tema oscuro.png"
        : "idioma-tema claro.png";

    img_tem.src = oscuro
        ? "tema claro.png"
        : "tema oscuro.png";
}

// Recuperar el tema guardado
if (localStorage.getItem("tema") === "oscuro") {
    document.body.classList.add("dark-mode");
}

// Actualizar imágenes al cargar la página
actualizarTema();

// Evento del botón
boton_tema.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    // Guardar el tema
    localStorage.setItem(
        "tema",
        document.body.classList.contains("dark-mode")
            ? "oscuro"
            : "claro"
    );

    actualizarTema();

});


const traducciones = {

    es: {

        hero_title: "Soy Brosmo Ingeniero y Desarrollador Web.",
        hero_text: "Hola, soy Braian (Brosmo). Desarrollador web y estudiante de Ingeniería Electrónica. Me especializo en crear páginas web interactivas y elegantes, adaptadas a cualquier tipo de e-commerce o nicho de mercado. Actualmente, estoy incursionando en herramientas de Machine Learning para llevar mis proyectos de desarrollo web al siguiente nivel.",

        projects_title: "Mis Proyectos",
        project1_title: "Quetzal Andino",
        project1_text: "Desarrollo de sitio web corporativo con diseño responsivo, menú interactivo y optimización de rendimiento para marca gastronómica.",

        skills_title: "Lenguajes que domino",

        python_title: "Python Development",
        python_text: "Desarrollo soluciones backend y herramientas de automatización utilizando Python. Me enfoco en construir sistemas funcionales que conecten la lógica de datos con experiencias web dinámicas.",

        html_title: "Estructura Web (HTML5)",
        html_text: "Considero el HTML como la base fundamental de cualquier proyecto digital. Me especializo en crear estructuras semánticas, accesibles y optimizadas, asegurando que el código sea fácil de leer tanto para los navegadores como para los motores de búsqueda (SEO).",

        css_title: "Estilos y Diseño Web (CSS3)",
        css_text: "El diseño es donde la funcionalidad cobra vida. Utilizo CSS3 para dar forma a interfaces atractivas, cuidando cada detalle del diseño responsivo y la interactividad. Mi enfoque busca crear experiencias visuales elegantes que se adapten perfectamente a cualquier pantalla.",

        js_title: "Interactividad y Lógica (JavaScript)",
        js_text: "JavaScript es el cerebro de mis proyectos. Me enfoco en escribir código funcional y eficiente que añade interactividad y dinamismo a la web. Desde la gestión de eventos hasta la integración de APIs, desarrollo soluciones que responden de manera inteligente a las acciones del usuario.",

        java_title: "Lógica de Programación (Java)",
        java_text: "Utilizo Java para fortalecer mi pensamiento lógico y estructurado. Tengo una base sólida en el paradigma de la Programación Orientada a Objetos, lo que me permite diseñar soluciones modulares, organizadas y fáciles de mantener.",

        contact_title: "Puedes contactar mis servicios a continuación",
        contact_subtitle: "Escríbeme aquí.",
        contact_text: "Si necesitas una web funcional, elegante y bien estructurada, estoy disponible para escucharte. Me gusta trabajar en proyectos donde la ingeniería y el diseño web se encuentran. Déjame un mensaje y te responderé lo antes posible para ver cómo puedo ayudarte.",

        label_name: "Ingresa tu nombre:",
        label_email: "Ingresa tu correo:",
        label_message: "Por favor escribe la razón por la cual deseas contactarte conmigo",

        placeholder_name: "Pon tu nombre aquí...",
        placeholder_email: "Pon tu correo aquí...",
        placeholder_message: "Describe aquí tu proyecto",

        send_button: "Enviar",

        copyright: "© 2026 Brosmo. Todos los derechos reservados."

    },

    en: {

        hero_title: "I'm Brosmo, Electronics Engineer & Web Developer.",
        hero_text: "Hi, I'm Braian (Brosmo), a Web Developer and Electronics Engineering student. I specialize in building elegant, responsive and interactive websites tailored to businesses of any niche. I'm currently expanding my skills in Machine Learning to create even more powerful web solutions.",

        projects_title: "My Projects",
        project1_title: "Quetzal Andino",
        project1_text: "Corporate website featuring responsive design, interactive navigation and performance optimization for a gastronomic brand.",

        skills_title: "Technologies I Work With",

        python_title: "Python Development",
        python_text: "I build backend solutions and automation tools using Python, focusing on clean and efficient architectures that connect data logic with dynamic web experiences.",

        html_title: "HTML5 Structure",
        html_text: "I build semantic, accessible and SEO-friendly website structures following modern HTML5 standards.",

        css_title: "CSS3 Design",
        css_text: "I create responsive and visually appealing interfaces with CSS3, focusing on user experience, animations and clean design.",

        js_title: "JavaScript Programming",
        js_text: "JavaScript is the brain of my projects. I develop dynamic and interactive web experiences, from event handling to API integration.",

        java_title: "Java Programming",
        java_text: "I use Java to strengthen my object-oriented programming skills and create organized, maintainable software solutions.",

        contact_title: "Let's Work Together",
        contact_subtitle: "Send me a message.",
        contact_text: "If you need a functional, elegant and well-structured website, I'd be happy to hear about your project. Leave me a message and I'll get back to you as soon as possible.",

        label_name: "Your name:",
        label_email: "Your email:",
        label_message: "Please tell me about your project or the reason for contacting me.",

        placeholder_name: "Enter your name...",
        placeholder_email: "Enter your email...",
        placeholder_message: "Describe your project...",

        send_button: "Send",

        copyright: "© 2026 Brosmo. All rights reserved."

    }

};

const boton_idioma = document.getElementById("btn_idiom");
let idiomaActual = "es";
const idiomaGuardado = localStorage.getItem("idioma");


function traducirPagina(){
    // Traduce textos
    const elementos = document.querySelectorAll("[data-i18n]");
    elementos.forEach(elemento => {
        const clave = elemento.dataset.i18n;
        elemento.textContent = traducciones[idiomaActual][clave];
    });
    // Traduce placeholders
    const placeholders = document.querySelectorAll("[data-i18n-placeholder]");
    placeholders.forEach(elemento => {
        const clave = elemento.dataset.i18nPlaceholder;
        elemento.placeholder = traducciones[idiomaActual][clave];
    });

}

boton_idioma.addEventListener("click", ()=>{

    document.body.classList.add("cambiando-idioma");

    setTimeout(() => {
        idiomaActual= idiomaActual === "es"
            ? "en"
            :"es";

        localStorage.setItem("idioma", idiomaActual);
    
        traducirPagina();
        document.body.classList.remove("cambiando-idioma");

    },300)


});

traducirPagina();
if(idiomaGuardado){
    idiomaActual = idiomaGuardado;
}


const canvas = document.getElementById("Background");
const ctx = canvas.getContext("2d");

const mouse = {
    x: undefined,
    y: undefined
};


function ajustarCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

ajustarCanvas();

window.addEventListener("resize", ajustarCanvas);
window.addEventListener("mousemove", (event) =>{
    mouse.x = event.x;
    mouse.y = event.y;
});

window.addEventListener("mouseleave", () => {
    mouse.x = undefined;
    mouse.y = undefined;
});

class Particle{
    constructor(){
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.baseX = this.x;
        this.baseY = this.y;

        this.radius = Math.random() * 3 + 1;

        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
    }

    draw(){
        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI*2
        );

        ctx.fillStyle = document.body.classList.contains("dark-mode")
            ? "rgba(255,255,255,0.9)"
            : "rgba(90,90,90,0.7)";
        ctx.fill();
    }

    update() {

        // Movimiento
        this.x += this.speedX;
        this.y += this.speedY;

        // Rebote horizontal
        if (this.x <= this.radius || this.x >= canvas.width - this.radius) {
            this.speedX *= -1;
        }

        // Rebote vertical
        if (this.y <= this.radius || this.y >= canvas.height - this.radius) {
            this.speedY *= -1;
        }

        // Interacción con el mouse
        if (mouse.x !== undefined && mouse.y !== undefined) {

            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 120 && distance > 0) {

                const force = (120 - distance) / 120;

                this.x += (dx / distance) * force * 2;
                this.y += (dy / distance) * force * 2;
            }
        }
    }
}

const particles = [];

for(let i=0; i < 150; i++){
    particles.push(new Particle());
}

function connectParticles(){

    for(let a = 0; a < particles.length; a++){

        for(let b = a + 1; b < particles.length; b++){

            const dx = particles[a].x - particles[b].x;
            const dy = particles[a].y - particles[b].y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if(distance < 120){

                ctx.beginPath();
                const alpha = 1 - distance / 120;

                ctx.strokeStyle = document.body.classList.contains("dark-mode")
                    ? `rgba(255,255,255,${alpha})`
                    : `rgba(120,120,120,${alpha})`;
                ctx.lineWidth = 1;
                ctx.moveTo(
                    particles[a].x,
                    particles[a].y
                );

                ctx.lineTo(
                    particles[b].x,
                    particles[b].y
                );
                ctx.stroke();
            }
        }
    }
}

function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(particle=>{
        particle.update();
        particle.draw();
    });
    connectParticles();
    requestAnimationFrame(animate);

}



animate();
