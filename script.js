
// ==========================================
// fromsap. — Creative Portfolio
// Samuel Adan Paiz
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // Website Settings

    const heroVideoSource = "videos/showreel.mp4";

    const youtubePlaylistURL =
        "https://www.youtube.com/playlist?list=PLKXk02-OR4Hg";


    // ==========================================
    // SOCIAL MEDIA PROFILES
    // ==========================================

    const socialProfiles = [

        {
            name: "YouTube",
            handle: "Creative Portfolio",
            url: youtubePlaylistURL,
            icon: "youtube",
            description:
                "Explore my complete productions, original films, creative projects, and visual storytelling through my portfolio playlist."
        },

        {
            name: "TikTok",
            handle: "@samboplaysgames",
            url: "https://www.tiktok.com/@samboplaysgames",
            icon: "tiktok",
            description:
                "Short-form entertainment, gaming highlights, creative content, and live gaming streams."
        },

        {
            name: "Twitch",
            handle: "elsamboloco",
            url: "https://www.twitch.tv/elsamboloco",
            icon: "twitch",
            description:
                "Join me live for gaming, entertaining moments, and conversations with the community."
        },

        {
            name: "LinkedIn",
            handle: "Samuel Paiz",
            url: "https://www.linkedin.com/in/samuel-paiz-b86465455/",
            icon: "linkedin",
            description:
                "Follow my professional journey, explore my creative experience, and connect with me for career and collaboration opportunities."
        }

    ];


    // Embedded Social Media Icons

    const socialIcons = {

        youtube: `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.6 4.6 12 4.6 12 4.6s-5.6 0-7.5.5a3 3 0 0 0-2.1 2.1A31 31 0 0 0 2 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.9.5 7.5.5 7.5.5s5.6 0 7.5-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22 12a31 31 0 0 0-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z"/>
            </svg>
        `,

        tiktok: `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16.6 2h-3.5v13.5a3.2 3.2 0 1 1-3.2-3.2c.4 0 .7.1 1 .2V8.9a6.7 6.7 0 1 0 5.7 6.6V8.7a8 8 0 0 0 4.4 1.4V6.6A4.5 4.5 0 0 1 16.6 2Z"/>
            </svg>
        `,

        twitch: `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 2 1 6v15h6v3l4-3h4l8-8V2H5Zm16 10-4 4h-4l-4 4v-4H5V4h16v8Z"/>
                <path d="M11 7h2v5h-2zM16 7h2v5h-2z"/>
            </svg>
        `,

        linkedin: `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3v10ZM6.5 7.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-5c0-1.2-.3-2.2-1.7-2.2s-2 1-2 2.2v5h-3V9h2.9v1.4a3.3 3.3 0 0 1 3-1.7c3.2 0 3.8 2 3.8 4.6V19Z"/>
            </svg>
        `

    };


    // ==========================================
    // PORTFOLIO PROJECTS
    // ==========================================

    const projects = [

        // Slide 01

        {
            title: "Scholar — Official (Fake) Trailer",
            category: "Narrative Film & Trailer Production",
            role: "Actor · Director · Producer · Editor",

            description:
                "A fictional movie trailer starring the exceptionally talented Pam Saiz in his upcoming film, Scholar. Exploring cinematic storytelling and dramatic pacing, this highly anticipated film arrives in theaters on February 31, 2027. In theaters NEVER!",

            equipment: "Sony Cameras",
            software: "Adobe Premiere Pro",

            type: "video",
            source: "videos/previews/Scholar Trailer.mp4",
            poster: "",
            fullVideo: ""
        },

        {
            title: "Heritage Lake",
            category: "Landscape & Nature Photography",
            role: "Photographer",

            description:
                "A scenic photograph featuring Heritage Lake in Rantoul, Illinois, and its surrounding landscape. Captured while exploring the capabilities of my Sony α6700, this photograph represents my growing interest in outdoor photography and natural scenery.",

            equipment: "Sony α6700",
            software: "",

            type: "image",
            source: "images/projects/Heritage Lake.JPG",
            alt: "Scenic photograph of Heritage Lake in Rantoul, Illinois",
            fullVideo: ""
        },

        {
            title: "ABG Social Media Clip 5 — Amit Chopra",
            category: "Commercial & Social Media Production",
            role: "Videographer · Editor · Production Assistant",

            description:
                "Part of an eight-video social media campaign for Accelerated Business Group, a B2B consulting company specializing in employee insurance benefits. Designed to highlight the company's expertise through concise, engaging promotional content.",

            equipment: "iPhone",
            software: "Adobe Premiere Pro",

            type: "video",
            source: "videos/previews/Amit5.mp4",
            poster: "",
            fullVideo: ""
        },


        // Slide 02

        {
            title: "Misidentified — Short Film (2026)",
            category: "Narrative Film & Post-Production",
            role: "Camera Crew · Post-Production Editor",

            description:
                "A collaborative science-fiction mystery with comedic undertones that explores the unpredictable chaos of a cat-and-mouse chase. Using collaboratively captured footage, I developed my own interpretation of the film through creative editing, pacing, and storytelling.",

            equipment: "Sony Cameras",
            software: "Adobe Premiere Pro",

            type: "video",
            source: "videos/previews/Misidentified.mp4",
            poster: "",
            fullVideo: ""
        },

        {
            title: "Aaleia's First Photo",
            category: "Personal Photography & Photo Editing",
            role: "Photo Editor · Equipment Provider",

            description:
                "During a day of exploring my new camera, my daughter Aaleia decided to get behind the lens herself. This photograph marks her very first experience with photography. I provided the equipment and handled the editing, but the creative eye was entirely hers. She's got potential!",

            equipment: "Sony α6700",
            software: "",

            type: "image",
            source: "images/projects/Aaleia's First Photo.JPG",
            alt: "Aaleia's first photograph taken with a Sony camera",
            fullVideo: ""
        },

        {
            title: "CAFF League — Week 1 Highlights",
            category: "Sports Videography",
            role: "Camera Operation · Footage Assembly",

            description:
                "Game highlights featuring the Crimson Knights and Drunk and Disorderly during Week 1 of Champaign Area Flag Football. Capturing the action, competition, and energy of local recreational sports through a straightforward highlight compilation.",

            equipment: "iPhone",
            software: "CapCut",

            type: "video",
            source: "videos/previews/CKvsDD.mp4",
            poster: "",
            fullVideo: ""
        },


        // Slide 03

        {
            title: "The Waterbreak — Series Premiere & Finale",
            category: "Broadcast Production & Sports Commentary",
            role: "Host · Video Editor",

            description:
                "An original sports commentary show combining on-camera presentation, sports discussion, and television studio production. Hosted by Sam Paiz, The Waterbreak celebrates its exciting series premiere and unexpected retirement in the very same episode. A legendary career, however brief.",

            equipment: "Television Studio Equipment",
            software: "Adobe Premiere Pro",

            type: "video",
            source: "videos/previews/The Waterbreak.mp4",
            poster: "",
            fullVideo: ""
        },

        {
            title: "Behind the Camera, In Front of the Lens",
            category: "Portrait Photography",
            role: "Subject · Photography by Ana",

            description:
                "The very first photograph captured on my Sony α6700, taken by my girlfriend, Ana, who shares my interest in photography. For once, the person usually behind the camera became the subject.",

            equipment: "Sony α6700",
            software: "",

            type: "image",
            source: "images/projects/First Picture with Sony 6700a.JPG",
            alt: "Portrait of Sam Paiz photographed by Ana",
            fullVideo: ""
        },

        {
            title: "ABG Social Media Clip 4 — Christina Chopra",
            category: "Commercial & Social Media Production",
            role: "Videographer · Editor · Production Assistant",

            description:
                "A promotional video produced as part of Accelerated Business Group's eight-video social media campaign. Focused on communicating the company's services and building brand awareness through short-form digital content.",

            equipment: "iPhone",
            software: "Adobe Premiere Pro",

            type: "video",
            source: "videos/previews/Christina4.mp4",
            poster: "",
            fullVideo: ""
        },


        // Slide 04

        {
            title: "CAFF League — Sammy Paiz Highlights",
            category: "Sports Media & Highlight Production",
            role: "Video Editor · Featured Athlete",

            description:
                "A collection of my best quarterback highlights from the 2025 Champaign Area Flag Football season. Combining ground-level footage with aerial perspectives, this highlight reel captures the excitement and memorable moments of my first season under center.",

            equipment: "iPhone · DJI Drone",
            software: "Adobe Premiere Pro",

            type: "video",
            source: "videos/previews/SP7 Highlights.mp4",
            poster: "",
            fullVideo: ""
        },

        {
            title: "Heritage Lake — A Closer Look",
            category: "Landscape & Nature Photography",
            role: "Photographer",

            description:
                "An afternoon photography session at Heritage Lake in Rantoul, Illinois. Exploring tighter framing and natural afternoon lighting, this photograph captures the quiet beauty of a familiar local landscape.",

            equipment: "Sony α6700",
            software: "",

            type: "image",
            source: "images/projects/Heritage Lake Pavilion (Zoomed In).JPG",
            alt: "A closer view of the landscape at Heritage Lake",
            fullVideo: ""
        },

        {
            title: "Pool Fail — A First-Person Experience",
            category: "Short-Form Content & POV Videography",
            role: "POV Videographer · Featured Talent",

            description:
                "An experimental short-form video exploring first-person content creation using Meta smart glasses. What began as an attempt to capture a successful pool shot quickly turned into an unexpectedly comedic moment. All aura was lost in the making of this video.",

            equipment: "Meta Smart Glasses",
            software: "CapCut",

            type: "video",
            source: "videos/previews/Pool Fail.MOV",
            poster: "",
            fullVideo: ""
        }

    ];


    // ==========================================
    // GENERAL SETTINGS
    // ==========================================

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // ==========================================
    // FLOATING NAVIGATION
    // ==========================================

    const navLinks = document.querySelectorAll(
        ".floating-nav a"
    );

    const sections = Array.from(
        document.querySelectorAll("main section[id]")
    );

    function updateNavigation() {

        let currentSection = "home";

        sections.forEach(section => {

            const position =
                section.getBoundingClientRect().top;

            if (position <= window.innerHeight * 0.35) {
                currentSection = section.id;
            }

        });

        const atBottom =
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 10;

        if (atBottom) {
            currentSection = "contact";
        }

        navLinks.forEach(link => {

            const active =
                link.getAttribute("href") ===
                `#${currentSection}`;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }

    window.addEventListener(
        "scroll",
        updateNavigation,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        updateNavigation
    );


    // ==========================================
    // OPENING SHOWREEL
    // ==========================================

    const heroVideo =
        document.getElementById("hero-video");

    const heroToggle =
        document.getElementById("hero-video-toggle");

    let userPausedHero = reducedMotion.matches;
    let heroVisible = true;

    function updateHeroButton() {

        if (!heroVideo || !heroToggle) return;

        heroToggle.textContent = heroVideo.paused
            ? "Play Background Video"
            : "Pause Background Video";

    }

    function playHeroVideo() {

        if (
            !heroVideo ||
            !heroVideoSource ||
            userPausedHero ||
            !heroVisible ||
            document.hidden
        ) return;

        const playback = heroVideo.play();

        if (playback !== undefined) {

            playback
                .then(updateHeroButton)
                .catch(updateHeroButton);

        }

    }

    if (heroVideo && heroToggle && heroVideoSource) {

        heroVideo.src = heroVideoSource;
        heroVideo.muted = true;
        heroVideo.defaultMuted = true;
        heroVideo.loop = true;
        heroVideo.playsInline = true;
        heroVideo.preload = "auto";

        heroVideo.hidden = false;
        heroToggle.hidden = false;

        heroVideo.addEventListener(
            "play",
            updateHeroButton
        );

        heroVideo.addEventListener(
            "pause",
            updateHeroButton
        );

        heroVideo.addEventListener("error", () => {

            heroVideo.hidden = true;
            heroToggle.hidden = true;

            console.warn(
                "Unable to load the opening showreel."
            );

        });

        heroToggle.addEventListener("click", () => {

            if (heroVideo.paused) {

                userPausedHero = false;
                playHeroVideo();

            } else {

                userPausedHero = true;
                heroVideo.pause();

            }

            updateHeroButton();

        });

        if ("IntersectionObserver" in window) {

            const heroObserver = new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        heroVisible = entry.isIntersecting;

                        if (heroVisible) {
                            playHeroVideo();
                        } else {
                            heroVideo.pause();
                        }

                    });

                },
                { threshold: 0.1 }
            );

            const heroSection =
                document.getElementById("home");

            if (heroSection) {
                heroObserver.observe(heroSection);
            }

        }

        document.addEventListener(
            "visibilitychange",
            () => {

                if (document.hidden) {
                    heroVideo.pause();
                } else {
                    playHeroVideo();
                }

            }
        );

        if (reducedMotion.addEventListener) {

            reducedMotion.addEventListener(
                "change",
                event => {

                    if (event.matches) {

                        userPausedHero = true;
                        heroVideo.pause();

                    }

                }
            );

        }

        updateHeroButton();
        playHeroVideo();

    }


    // ==========================================
    // PORTFOLIO GENERATION
    // ==========================================

    const portfolio =
        document.getElementById("portfolio-scroll");

    const portfolioCounter =
        document.getElementById("portfolio-counter");

    const progressFill =
        document.getElementById("portfolio-progress-fill");

    const projectsPerPage = 3;

    const totalPages = Math.ceil(
        projects.length / projectsPerPage
    );


    // Helper for Creating Elements

    function createElement(tag, className, content) {

        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (content !== undefined) {
            element.textContent = content;
        }

        return element;

    }


    // Individual Portfolio Projects

    function createProject(project, index) {

        const article = createElement(
            "article",
            "portfolio-project"
        );

        if (index % 2 !== 0) {
            article.classList.add("reverse");
        }

        const media = createElement(
            "div",
            "project-media"
        );

        function showMediaError(message) {

            media.classList.add("media-unavailable");

            media.replaceChildren(
                createElement("p", "media-error", message)
            );

            console.warn(
                `Unable to load media: ${project.source}`
            );

        }


        // Video Projects

        if (project.type === "video" && project.source) {

            const video = document.createElement("video");

            video.controls = true;
            video.preload = "metadata";
            video.playsInline = true;

            video.setAttribute(
                "aria-label",
                project.title
            );

            if (project.poster) {
                video.poster = project.poster;
            }

            video.addEventListener("error", () => {

                showMediaError(
                    "Video preview currently unavailable."
                );

            });

            video.src = project.source;

            media.appendChild(video);

        }


        // Photography Projects

        else if (
            project.type === "image" &&
            project.source
        ) {

            const image = document.createElement("img");

            image.alt = project.alt || project.title;
            image.loading = "lazy";
            image.decoding = "async";

            image.addEventListener("error", () => {

                showMediaError(
                    "Photograph currently unavailable."
                );

            });

            image.src = project.source;

            media.appendChild(image);

        }


        // Future Project Placeholder

        else {

            const placeholder = createElement(
                "div",
                "project-placeholder"
            );

            const number = createElement(
                "span",
                "placeholder-number",
                String(index + 1).padStart(2, "0")
            );

            const label = createElement(
                "span",
                "",
                "Preview Coming Soon"
            );

            placeholder.append(number, label);

            media.appendChild(placeholder);

        }


        // Project Information

        const information = createElement(
            "div",
            "project-information"
        );

        const category = createElement(
            "p",
            "project-category",
            project.category
        );

        information.appendChild(category);

        const title = createElement(
            "h3",
            "",
            project.title
        );

        if (!/[.!?]$/.test(project.title)) {

            title.appendChild(
                createElement("span", "", ".")
            );

        }

        information.appendChild(title);

        if (project.role) {

            information.appendChild(
                createElement(
                    "p",
                    "project-role",
                    project.role
                )
            );

        }

        information.appendChild(
            createElement(
                "p",
                "project-description",
                project.description
            )
        );


        // Equipment & Software

        if (project.equipment || project.software) {

            const technicalDetails = createElement(
                "div",
                "project-technical-details"
            );

            function addTechnicalDetail(label, value) {

                if (!value) return;

                const detail = document.createElement("p");

                detail.appendChild(
                    createElement("span", "", `${label}: `)
                );

                detail.appendChild(
                    document.createTextNode(value)
                );

                technicalDetails.appendChild(detail);

            }

            addTechnicalDetail(
                "Equipment",
                project.equipment
            );

            addTechnicalDetail(
                "Software",
                project.software
            );

            information.appendChild(technicalDetails);

        }


        // Optional Full Video Link

        if (project.fullVideo) {

            const link = createElement(
                "a",
                "project-full-link",
                "Watch Full Video ↗"
            );

            link.href = project.fullVideo;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            information.appendChild(link);

        }

        article.append(media, information);

        return article;

    }


    // Build Portfolio Slides

    if (portfolio) {

        portfolio.replaceChildren();

        for (
            let i = 0;
            i < projects.length;
            i += projectsPerPage
        ) {

            const page = createElement(
                "div",
                "portfolio-page"
            );

            page.setAttribute("role", "group");

            page.setAttribute(
                "aria-label",
                `Portfolio slide ${i / projectsPerPage + 1} of ${totalPages}`
            );

            const pageProjects = projects.slice(
                i,
                i + projectsPerPage
            );

            pageProjects.forEach((project, index) => {

                page.appendChild(
                    createProject(project, i + index)
                );

            });

            portfolio.appendChild(page);

        }

    }


    // ==========================================
    // PORTFOLIO PROGRESS
    // ==========================================

    function updatePortfolioProgress() {

        if (!portfolio || totalPages === 0) return;

        const maxScroll =
            portfolio.scrollWidth - portfolio.clientWidth;

        const scrollPosition = Math.max(
            0,
            portfolio.scrollLeft
        );

        const progress = maxScroll > 0

            ? Math.min(1, scrollPosition / maxScroll)

            : 0;

        const currentPage = Math.min(
            totalPages,
            Math.round(progress * (totalPages - 1)) + 1
        );

        if (portfolioCounter) {

            portfolioCounter.textContent =
                `${String(currentPage).padStart(2, "0")} / ` +
                `${String(totalPages).padStart(2, "0")}`;

        }

        if (progressFill) {

            progressFill.style.width =
                `${100 / totalPages}%`;

            progressFill.style.transform =
                `translateX(${progress * (totalPages - 1) * 100}%)`;

        }

    }

    if (portfolio) {

        portfolio.addEventListener(
            "scroll",
            updatePortfolioProgress,
            { passive: true }
        );

        window.addEventListener(
            "resize",
            updatePortfolioProgress
        );

        updatePortfolioProgress();

    }


    // ==========================================
    // VIDEO PLAYBACK MANAGEMENT
    // ==========================================

    const portfolioVideos = Array.from(
        document.querySelectorAll(
            ".portfolio-project video"
        )
    );

    portfolioVideos.forEach(video => {

        video.addEventListener("play", () => {

            portfolioVideos.forEach(otherVideo => {

                if (otherVideo !== video) {
                    otherVideo.pause();
                }

            });

            if (heroVideo) {
                heroVideo.pause();
            }

        });

    });

    if ("IntersectionObserver" in window) {

        const videoObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        entry.target.pause();
                    }

                });

            },
            { threshold: 0.1 }
        );

        portfolioVideos.forEach(video => {

            videoObserver.observe(video);

        });

    }

    document.addEventListener(
        "visibilitychange",
        () => {

            if (document.hidden) {

                portfolioVideos.forEach(video => {
                    video.pause();
                });

            }

        }
    );


    // ==========================================
    // YOUTUBE PLAYLIST
    // ==========================================

    const youtubeAction =
        document.getElementById("youtube-action");

    if (youtubeAction && youtubePlaylistURL) {

        const youtubeLink = createElement(
            "a",
            "youtube-button",
            "Explore Full Playlist ↗"
        );

        youtubeLink.href = youtubePlaylistURL;
        youtubeLink.target = "_blank";
        youtubeLink.rel = "noopener noreferrer";

        youtubeAction.replaceChildren(youtubeLink);

    }


    // ==========================================
    // SOCIAL MEDIA CARDS
    // ==========================================

    const socialLinks =
        document.getElementById("social-links");

    if (socialLinks) {

        socialLinks.replaceChildren();

        socialProfiles.forEach(profile => {

            const card = createElement(
                "a",
                "social-card"
            );

            card.href = profile.url;
            card.target = "_blank";
            card.rel = "noopener noreferrer";

            card.setAttribute(
                "aria-label",
                `Visit my ${profile.name} profile (opens in a new tab)`
            );

            const header = createElement(
                "div",
                "social-card-header"
            );

            const icon = createElement(
                "div",
                "social-icon"
            );

            // Icons are fixed SVG strings defined above.

            icon.innerHTML =
                socialIcons[profile.icon] || "";

            icon.setAttribute("aria-hidden", "true");

            const heading = createElement(
                "div",
                "social-card-heading"
            );

            const name = createElement(
                "h4",
                "",
                profile.name
            );

            const handle = createElement(
                "p",
                "social-handle",
                profile.handle
            );

            heading.append(name, handle);

            const arrow = createElement(
                "span",
                "social-arrow",
                "↗"
            );

            arrow.setAttribute("aria-hidden", "true");

            header.append(icon, heading, arrow);

            const description = createElement(
                "p",
                "social-description",
                profile.description
            );

            card.append(header, description);

            socialLinks.appendChild(card);

        });

    }


    // ==========================================
    // FORMSPREE CONTACT FORM
    // ==========================================

    const contactForm =
        document.getElementById("contact-form");

    const contactSubmit =
        document.getElementById("contact-submit");

    const formStatus =
        document.getElementById("form-status");

    function updateFormStatus(message, type) {

        if (!formStatus) return;

        formStatus.className = `form-status ${type}`;
        formStatus.textContent = message;

    }

    if (contactForm && contactSubmit && formStatus) {

        contactForm.addEventListener(
            "submit",
            async event => {

                event.preventDefault();

                if (contactSubmit.disabled) return;

                if (!contactForm.reportValidity()) return;

                const formData = new FormData(contactForm);

                contactSubmit.disabled = true;
                contactSubmit.textContent = "Sending...";

                contactForm.setAttribute(
                    "aria-busy",
                    "true"
                );

                updateFormStatus(
                    "Sending your message. Please wait...",
                    "pending"
                );

                try {

                    const response = await fetch(
                        contactForm.action,
                        {
                            method: "POST",
                            body: formData,
                            headers: {
                                "Accept": "application/json"
                            }
                        }
                    );

                    const result = await response
                        .json()
                        .catch(() => ({}));

                    if (response.ok && !result.errors) {

                        updateFormStatus(
                            "Thank you for reaching out! Your message has been submitted successfully. I'll get back to you as soon as I can.",
                            "success"
                        );

                        contactForm.reset();

                    } else {

                        updateFormStatus(
                            "Your message could not be sent. Please try again or contact me directly at sapmediaworks@gmail.com.",
                            "error"
                        );

                        console.warn(
                            "Contact form submission failed:",
                            response.status
                        );

                    }

                } catch (error) {

                    updateFormStatus(
                        "There was a connection issue while sending your message. Please try again or email me directly.",
                        "error"
                    );

                    console.warn(
                        "Contact form connection error."
                    );

                } finally {

                    contactSubmit.disabled = false;

                    contactSubmit.textContent =
                        "Send Message ↗";

                    contactForm.removeAttribute(
                        "aria-busy"
                    );

                }

            }
        );

    }


    // ==========================================
    // OPENING TEXT ANIMATIONS
    // ==========================================

    if (
        !reducedMotion.matches &&
        typeof Element.prototype.animate === "function"
    ) {

        const heroElements = document.querySelectorAll(
            ".hero-content > *"
        );

        heroElements.forEach((element, index) => {

            element.animate(

                [
                    {
                        opacity: 0,
                        transform: "translateY(25px)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }
                ],

                {
                    duration: 850,
                    delay: index * 130,
                    easing: "ease-out",
                    fill: "backwards"
                }

            );

        });

    }


    // ==========================================
    // SCROLL REVEAL ANIMATIONS
    // ==========================================

    if (
        !reducedMotion.matches &&
        "IntersectionObserver" in window &&
        typeof Element.prototype.animate === "function"
    ) {

        const revealElements = document.querySelectorAll(

            ".section-label, " +
            ".section h2, " +
            ".section-description, " +
            ".about-layout, " +
            ".about-vision, " +
            ".skills-group, " +
            ".creative-toolkit, " +
            ".portfolio-toolbar, " +
            ".youtube-collection, " +
            ".equipment-overview, " +
            ".contact-form-column, " +
            ".social-section"

        );

        const revealObserver = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.animate(

                            [
                                {
                                    opacity: 0,
                                    transform: "translateY(30px)"
                                },
                                {
                                    opacity: 1,
                                    transform: "translateY(0)"
                                }
                            ],

                            {
                                duration: 700,
                                easing: "ease-out"
                            }

                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },

            { threshold: 0.08 }

        );

        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    }


    // ==========================================
    // INITIALIZE WEBSITE
    // ==========================================

    updateNavigation();

    console.log(
        "fromsap. successfully initialized."
    );

    console.log(
        `${projects.length} projects across ${totalPages} portfolio slides.`
    );

});
