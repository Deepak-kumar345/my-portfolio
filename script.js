
const loader = document.getElementById("loader");
const topbar = document.querySelector(".topbar");
const cursorGlow = document.getElementById("cursorGlow");
const typingRole = document.getElementById("typingRole");
const contactForm = document.getElementById("contactForm");

const menuButton = document.getElementById("menuButton");
const menuClose = document.getElementById("menuClose");
const sideMenu = document.getElementById("sideMenu");
const menuOverlay = document.getElementById("menuOverlay");
const menuLinks = document.querySelectorAll(".menu-link");

function hideLoader() {

    if (loader) {
        loader.classList.add("hidden");
    }

    document.body.classList.add("page-loaded");
}


window.addEventListener("load", () => {

    setTimeout(() => {

        hideLoader();

    }, 2600);

});

function updateTopbar() {

    if (!topbar) {
        return;
    }

    if (window.scrollY > 40) {
        topbar.classList.add("scrolled");
    } else {
        topbar.classList.remove("scrolled");
    }
}

window.addEventListener(
    "scroll",
    updateTopbar,
    { passive: true }
);

updateTopbar();

document
    .querySelectorAll('a[href^="#"]')
    .forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");

            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }

            let target = null;

            try {
                target =
                    document.querySelector(targetId);
            } catch (error) {
                return;
            }

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

const roles = [
    "ASPIRING SOFTWARE ENGINEER",
    "JAVA BACKEND DEVELOPER",
    "SPRING BOOT DEVELOPER",
    "AI EXPLORER",
    "PROBLEM SOLVER"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;


function typeRole() {

    if (!typingRole) {
        return;
    }

    const currentRole =
        roles[roleIndex];

    if (!deleting) {

        typingRole.textContent =
            currentRole.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;

        if (
            characterIndex >=
            currentRole.length
        ) {

            characterIndex =
                currentRole.length;

            deleting = true;

            setTimeout(
                typeRole,
                1600
            );

            return;
        }

    } else {

        characterIndex--;

        typingRole.textContent =
            currentRole.substring(
                0,
                characterIndex
            );

        if (characterIndex <= 0) {

            characterIndex = 0;

            deleting = false;

            roleIndex =
                (roleIndex + 1) %
                roles.length;
        }
    }

    const speed =
        deleting ? 45 : 80;

    setTimeout(
        typeRole,
        speed
    );
}


if (typingRole) {

    typingRole.textContent =
        roles[0];

    setTimeout(
        typeRole,
        1200
    );
}

if (
    cursorGlow &&
    window.matchMedia("(pointer:fine)").matches
) {

    window.addEventListener(
        "mousemove",
        event => {

            cursorGlow.style.left =
                `${event.clientX}px`;

            cursorGlow.style.top =
                `${event.clientY}px`;

        },
        { passive: true }
    );

}

const revealElements =
    document.querySelectorAll(
        [
            ".section-heading",
            ".about-main",
            ".about-system",
            ".project-showcase",
            ".journey-item",
            ".stat-card",
            ".learning-card",
            ".contact-left",
            ".contact-panel",
            ".education-card"
        ].join(", ")
    );


revealElements.forEach(element => {

    element.classList.add("reveal");

});


if ("IntersectionObserver" in window) {

    const revealObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add(
                        "visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}

const portfolioSections =
    document.querySelectorAll(
        "main section[id]"
    );


function updateActiveMenu() {

    if (!menuLinks.length) {
        return;
    }

    let currentSection = "home";

    portfolioSections.forEach(section => {

        const sectionTop =
            section.offsetTop - 250;

        if (
            window.scrollY >=
            sectionTop
        ) {
            currentSection =
                section.id;
        }

    });


    menuLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveMenu,
    { passive: true }
);

updateActiveMenu();

const counters =
    document.querySelectorAll(
        "[data-count]"
    );

let countersStarted = false;


function animateCounter(element) {

    const target =
        Number(
            element.dataset.count
        );

    if (Number.isNaN(target)) {
        return;
    }

    const duration = 1200;

    const start =
        performance.now();


    function updateCounter(now) {

        const progress =
            Math.min(
                (now - start) /
                duration,
                1
            );

        const eased =
            1 -
            Math.pow(
                1 - progress,
                3
            );

        element.textContent =
            Math.floor(
                eased * target
            );


        if (progress < 1) {

            requestAnimationFrame(
                updateCounter
            );

        } else {

            element.textContent =
                target;

        }

    }


    requestAnimationFrame(
        updateCounter
    );
}


const statsSection =
    document.querySelector(
        ".achievements-section"
    );


if (
    statsSection &&
    "IntersectionObserver" in window
) {

    const statsObserver =
        new IntersectionObserver(
            entries => {

                if (
                    entries[0].isIntersecting &&
                    !countersStarted
                ) {

                    countersStarted = true;

                    counters.forEach(
                        counter => {

                            animateCounter(
                                counter
                            );

                        }
                    );

                }

            },
            {
                threshold: 0.3
            }
        );


    statsObserver.observe(
        statsSection
    );

}

const skillNodes =
    document.querySelectorAll(
        ".skill-node"
    );


skillNodes.forEach(node => {

    node.addEventListener(
        "mouseenter",
        () => {

            skillNodes.forEach(other => {

                if (other !== node) {

                    other.style.opacity =
                        "0.35";

                }

            });

        }
    );


    node.addEventListener(
        "mouseleave",
        () => {

            skillNodes.forEach(other => {

                other.style.opacity =
                    "1";

            });

        }
    );

});

const projectCards =
    document.querySelectorAll(
        ".project-showcase"
    );


if (
    projectCards.length &&
    window.matchMedia("(pointer:fine)").matches
) {

    projectCards.forEach(card => {

        card.addEventListener(
            "mousemove",
            event => {

                const rect =
                    card.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;

                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;

                if (
                    centerX === 0 ||
                    centerY === 0
                ) {
                    return;
                }

                const rotateX =
                    ((y - centerY) /
                    centerY) * -1.5;

                const rotateY =
                    ((x - centerX) /
                    centerX) * 1.5;

                card.style.transform =
                    `perspective(1200px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-7px)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform = "";

            }
        );

    });

}

const commandElements =
    document.querySelectorAll(
        ".terminal .command"
    );

let terminalCommandIndex = 0;


function updateTerminalCommand() {

    if (!commandElements.length) {
        return;
    }

    commandElements.forEach(element => {

        element.style.opacity = "0";

    });


    const current =
        commandElements[
            terminalCommandIndex %
            commandElements.length
        ];


    if (current) {

        current.style.opacity = "1";

    }


    terminalCommandIndex++;

}


if (commandElements.length) {

    updateTerminalCommand();

    setInterval(
        updateTerminalCommand,
        3500
    );

}


if (contactForm) {

    contactForm.addEventListener("submit", async event => {

        event.preventDefault();
        console.log("CONTACT FORM SUBMITTED");

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        if (!name || !email || !message) {
            return;
        }

        if (
            name.value.trim() === "" ||
            email.value.trim() === "" ||
            message.value.trim() === ""
        ) {
            alert("Please complete all fields.");
            return;
        }

        const button = contactForm.querySelector(".send-button");
        const buttonText = button?.querySelector("span");

        if (!button || !buttonText) {
            return;
        }

        const originalText = buttonText.textContent;

        button.disabled = true;
        buttonText.textContent = "SENDING...";

        try {

            if (!window.emailjs) {
                throw new Error("EmailJS SDK not loaded.");
            }

            await emailjs.send(
                "service_f3uozl9",
                "template_sinomg9",
                {
                    from_name: name.value.trim(),
                    from_email: email.value.trim(),
                    message: message.value.trim()
                },
                "d__zZdhN0MZRWfSP1"
            );

            buttonText.textContent = "MESSAGE SENT ✓";
            button.style.background = "#4ade80";
            button.style.color = "#061008";

            contactForm.reset();

        } catch (error) {

            console.error("EmailJS Error:", error);

            buttonText.textContent = "SEND FAILED — TRY AGAIN";
            alert("Email could not be sent. Please try again.");

        } finally {

            button.disabled = false;

            setTimeout(() => {
                buttonText.textContent = originalText;
                button.style.background = "";
                button.style.color = "";
            }, 3000);

        }

    });

}


const magneticButtons =
    document.querySelectorAll(
        ".btn-primary, " +
        ".btn-secondary, " +
        ".nav-cta, " +
        ".send-button"
    );


if (
    magneticButtons.length &&
    window.matchMedia("(pointer:fine)").matches
) {

    magneticButtons.forEach(button => {

        button.addEventListener(
            "mousemove",
            event => {

                const rect =
                    button.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left -
                    rect.width / 2;

                const y =
                    event.clientY -
                    rect.top -
                    rect.height / 2;

                button.style.transform =
                    `translate(
                        ${x * 0.08}px,
                        ${y * 0.08}px
                    )`;

            }
        );


        button.addEventListener(
            "mouseleave",
            () => {

                button.style.transform = "";

            }
        );

    });

}

document.addEventListener(
    "keydown",
    event => {

        const activeElement =
            document.activeElement;


        if (
            event.key === "/" &&
            activeElement &&
            activeElement.tagName !== "INPUT" &&
            activeElement.tagName !== "TEXTAREA"
        ) {

            const contact =
                document.querySelector(
                    "#contact"
                );


            if (contact) {

                contact.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }

    }
);

function openMenu() {

    if (sideMenu) {

        sideMenu.classList.add(
            "active"
        );

    }


    if (menuOverlay) {

        menuOverlay.classList.add(
            "active"
        );

    }


    document.body.style.overflow =
        "hidden";
}


function closeMenu() {

    if (sideMenu) {

        sideMenu.classList.remove(
            "active"
        );

    }


    if (menuOverlay) {

        menuOverlay.classList.remove(
            "active"
        );

    }


    document.body.style.overflow = "";
}


/* MENU OPEN */

if (menuButton) {

    menuButton.addEventListener(
        "click",
        openMenu
    );

}


/* MENU CLOSE */

if (menuClose) {

    menuClose.addEventListener(
        "click",
        closeMenu
    );

}


/* OVERLAY CLOSE */

if (menuOverlay) {

    menuOverlay.addEventListener(
        "click",
        closeMenu
    );

}

menuLinks.forEach(link => {

    link.addEventListener(
        "click",
        event => {

            event.preventDefault();


            const targetId =
                link.getAttribute("href");


            if (
                !targetId ||
                targetId === "#"
            ) {

                closeMenu();

                return;

            }


            let targetSection = null;


            try {

                targetSection =
                    document.querySelector(
                        targetId
                    );

            } catch (error) {

                closeMenu();

                return;

            }


            menuLinks.forEach(item => {

                item.classList.remove(
                    "active"
                );

            });


            link.classList.add(
                "active"
            );


            closeMenu();


            if (targetSection) {

                setTimeout(
                    () => {

                        targetSection.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    },
                    250
                );

            }

        }
    );

});

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            closeMenu();

        }

    }
);

updateActiveMenu();

document.documentElement.classList.add(
    "js-enabled"
);


console.log(
    "%cDEEPAK.K",
    "font-size:24px;font-weight:bold;color:#8b5cf6;"
);


console.log(
    "%cPortfolio system initialized.",
    "font-size:12px;color:#22d3ee;"
);

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(() => {
                console.log("PWA Service Worker Registered!");
            })
            .catch((error) => {
                console.error("PWA Error:", error);
            });
    });
}
