// ===============================
// TEAM MEMBER DATA
// ===============================

const members = [

    {
        name: "KISHORE M",
        role: "Full Stack Web Developer",
        photo: "WhatsApp Image 2026-07-16 at 5.43.18 PM.jpeg",

        about: "Passionate Full Stack Developer with experience in building modern web applications using HTML, CSS, JavaScript, React and Node.js. Loves creating beautiful UI and solving complex problems.",

        skills: "✔ HTML5\n✔ CSS3\n✔ JavaScript\n✔ React\n✔ Node.js\n✔ MongoDB",

        contact: "📧 john@gmail.com\n📱 +91 9876543210"
    },

    {
        name: "GREESHMA P",
        role: "UI / UX Designer",
        photo: "WhatsApp Image 2026-07-16 at 5.49.58 PM.jpeg",

        about: "Creative UI/UX Designer with expertise in Figma, Adobe XD and Photoshop. Designs attractive and user-friendly interfaces.",

        skills: "✔ Figma\n✔ Adobe XD\n✔ Photoshop\n✔ Illustrator\n✔ Canva",

        contact: "📧 emma@gmail.com\n📱 +91 9876543211"
    },

    {
        name: "BHARGAVI R",
        role: "Python Developer",
        photo: "WhatsApp Image 2026-07-16 at 5.50.10 PM.jpeg",

        about: "Python Developer specializing in Django, Flask, AI and Machine Learning applications.",

        skills: "✔ Python\n✔ Django\n✔ Flask\n✔ AI\n✔ Machine Learning",

        contact: "📧 david@gmail.com\n📱 +91 9876543212"
    },

    {
        name: "MANOJ KUMAR",
        role: "Data Analyst",
        photo: "WhatsApp Image 2026-07-16 at 5.43.18 PM.jpeg",

        about: "Data Analyst with experience in Power BI, SQL and Tableau. Loves converting data into business insights.",

        skills: "✔ SQL\n✔ Excel\n✔ Tableau\n✔ Power BI\n✔ Python",

        contact: "📧 sophia@gmail.com\n📱 +91 9876543213"
    },

    {
        name: "HARISH",
        role: "Cloud Engineer",
        photo: "WhatsApp Image 2026-07-16 at 5.45.15 PM.jpeg",

        about: "Cloud Engineer with expertise in AWS, Azure, Docker and Kubernetes.",

        skills: "✔ AWS\n✔ Azure\n✔ Docker\n✔ Kubernetes\n✔ Linux",

        contact: "📧 alex@gmail.com\n📱 +91 9876543214"
    }

];

// ===============================
// PROFILE POPUP
// ===============================

const profileBox = document.getElementById("profileBox");

const photo = document.getElementById("photo");

const name = document.getElementById("name");

const role = document.getElementById("role");

const about = document.getElementById("about");

const skills = document.getElementById("skills");

const contactInfo = document.getElementById("contactInfo");

function showProfile(index) {

    profileBox.style.display = "flex";

    photo.src = members[index].photo;

    name.innerHTML = members[index].name;

    role.innerHTML = members[index].role;

    about.innerHTML = members[index].about;

    skills.innerHTML = members[index].skills.replace(/\n/g, "<br>");

    contactInfo.innerHTML = members[index].contact.replace(/\n/g, "<br>");

}

document.getElementById("close").onclick = function() {

    profileBox.style.display = "none";

}

window.onclick = function(event) {

    if (event.target == profileBox) {

        profileBox.style.display = "none";

    }

}

// ===============================
// DARK MODE
// ===============================

const darkBtn = document.getElementById("darkBtn");

let dark = false;

darkBtn.onclick = function() {

    dark = !dark;

    if (dark) {

        document.body.style.background = "#111";

        document.body.style.color = "white";

        darkBtn.innerHTML = "☀️";

    } else {

        document.body.style.background = "";

        document.body.style.color = "white";

        darkBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

    }

}

// ===============================
// HERO BUTTON
// ===============================

document.querySelector(".left button").onclick = function() {

    document.getElementById("team").scrollIntoView({

        behavior: "smooth"

    });

}

// ===============================
// SCROLL ANIMATION
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0px)";

        }

    });

});

document.querySelectorAll(".card,.project").forEach(el => {

    el.style.opacity = "0";

    el.style.transform = "translateY(70px)";

    el.style.transition = "1s";

    observer.observe(el);

});

// ===============================
// CONTACT FORM
// ===============================

document.querySelector("form").addEventListener("submit", function(e) {

    e.preventDefault();

    alert("🎉 Thank you! Your message has been sent successfully.");

    this.reset();

});

// ===============================
// SCROLL TO TOP BUTTON
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.style.position = "fixed";

topBtn.style.bottom = "30px";

topBtn.style.right = "30px";

topBtn.style.width = "60px";

topBtn.style.height = "60px";

topBtn.style.borderRadius = "50%";

topBtn.style.border = "none";

topBtn.style.background = "#ff0080";

topBtn.style.color = "white";

topBtn.style.fontSize = "25px";

topBtn.style.cursor = "pointer";

topBtn.style.display = "none";

topBtn.style.boxShadow = "0 0 20px hotpink";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = function() {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
    // ===============================
    // CONTACT FORM (AWS API GATEWAY + LAMBDA + DYNAMODB)
    // ===============================

document.querySelector("form").addEventListener("submit", async function(e) {

    e.preventDefault();


    // Get contact form values
    const name = document.querySelector("#name").value;

    const email = document.querySelector("#email").value;

    const message = document.querySelector("#message").value;



    try {

        const response = await fetch(
            "https://6tsrlfyb9g.execute-api.us-east-1.amazonaws.com/contact", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    name: name,

                    email: email,

                    message: message

                })
            }
        );



        const result = await response.json();



        if (response.status === 200) {

            alert("🎉 Thank you! Your message has been saved successfully.");

            this.reset();

        } else {

            alert("❌ Unable to save your message.");

        }



    } catch (error) {

        console.error("Contact Form Error:", error);

        alert("⚠️ Unable to connect with server.");

    }


});

// ===============================
// NAVBAR SHADOW
// ===============================

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 60) {

        nav.style.boxShadow = "0 10px 35px cyan";

    } else {

        nav.style.boxShadow = "0 10px 30px rgba(0,0,0,.25)";

    }

});

// ===============================
// WELCOME MESSAGE
// ===============================

window.onload = function() {

    setTimeout(() => {

        alert("🌈 Welcome to Our Premium Team Portfolio!");

    }, 800);

};