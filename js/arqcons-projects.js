(function () {
    "use strict";

    const socialLinks = `
        <a class="facebook" href="https://www.facebook.com/ARQCONSAC/" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
        <a class="instagram" href="https://www.instagram.com/arqcons_ac/" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
        <a class="linkedin" href="https://www.linkedin.com/company/arqcons-arquitectura-y-construcci%C3%B3n/" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>`;

    const header = `
        <header><nav class="navbar navbar-expand-lg header-transparent bg-transparent disable-fixed"><div class="container-fluid">
            <div class="col-auto col-lg-2 me-lg-0 me-auto d-none d-lg-flex"><div class="header-icon"><div class="header-social-icon icon social-text-style-01">${socialLinks}</div></div></div>
            <div class="col-auto"><a class="navbar-brand" href="index.html"><img src="images/Logo/logo.png" data-at2x="images/Logo/logo.png" alt="ArqCons" class="default-logo"><img src="images/Logo/logo.png" data-at2x="images/Logo/logo.png" alt="ArqCons" class="alt-logo"><img src="images/Logo/logo.png" data-at2x="images/Logo/logo.png" alt="ArqCons" class="mobile-logo"></a></div>
            <div class="col-auto col-lg-2 text-end"><div class="header-icon header-push-button hamburger-push-button icon"><div class="push-button"><span></span><span></span><span></span><span></span></div></div></div>
        </div></nav><div class="push-menu hamburger-nav hamburger-menu-simple header-dark bg-dark-gray background-position-center-top" style="background-image:url('images/vertical-line-bg-small.svg')"><span class="close-menu text-dark-gray text-dark-gray-hover bg-white"><i class="fa-solid fa-xmark"></i></span><div class="container h-100"><div class="row align-items-center justify-content-center h-100">
            <div class="col-lg-8 col-md-6 order-2 order-md-1 d-none d-md-inline-block"><a class="hamburger-logo d-inline-block" href="index.html"><img src="images/Logo/logo.png" class="w-auto" alt="ArqCons"></a><div class="row mt-22 md-mt-30px sm-mt-25px align-items-start"><div class="col-lg-5 last-paragraph-no-margin md-mb-30px sm-mb-20px menu-address menu-contact-data"><span class="text-base-color fs-14 fw-600 ls-2px text-uppercase mb-5px d-block">Ubicación</span><p class="w-90 md-w-80">Av. Caamaño 1370, Vohe Studios, Estudio 209, Pilar, Buenos Aires</p></div><div class="col-lg-4 last-paragraph-no-margin md-mb-30px sm-mb-20px menu-address"><span class="text-base-color fs-14 fw-600 ls-2px text-uppercase mb-5px d-block">Contacto</span><a href="tel:+5491149975060" class="text-white-hover">+54 9 11 4997-5060</a><br><a href="mailto:arqcons.arquitectura@gmail.com" class="text-decoration-line-bottom text-white">arqcons.arquitectura@gmail.com</a></div><div class="col-lg-3 last-paragraph-no-margin elements-social menu-social-links"><span class="text-base-color fs-14 fw-600 ls-2px text-uppercase mb-5px d-block">Seguinos</span><div class="social-icon-style-02 mt-15px"><div class="medium-icon light">${socialLinks}</div></div></div></div></div>
            <div class="col-lg-3 col-md-5 offset-md-1 order-1 order-md-2 text-center text-md-start"><div class="hamburger-menu menu-list-wrapper" data-scroll-options='{ "theme": "light" }'><ul class="menu-item-list alt-font ls-minus-05px p-0"><li class="menu-item"><a href="index.html" class="nav-link">Inicio</a></li><li class="menu-item"><a href="about.html" class="nav-link">Nosotros</a></li><li class="menu-item"><a href="servicios.html" class="nav-link">Servicios</a></li><li class="menu-item"><a href="proyectos.html" class="nav-link">Residencias</a></li><li class="menu-item"><a href="emprendimientos.html" class="nav-link">Emprendimientos</a></li><li class="menu-item"><a href="contacto.html" class="nav-link">Contacto</a></li></ul></div></div>
            <div class="col-12 menu-text border-top border-color-transparent-white-light d-none d-md-inline-block text-center pt-3 pb-3 order-3"><h6 class="fw-400 d-inline-block align-middle mb-0">Construyamos algo <span class="text-white">increíble juntos</span></h6><div class="separator-line-1px d-inline-block align-middle ms-20px me-20px mt-5px w-70px bg-base-color"></div><a href="mailto:arqcons.arquitectura@gmail.com" class="text-base-color fs-26 fw-500 d-inline-block align-middle">arqcons.arquitectura@gmail.com</a></div>
        </div></div></div></header>`;

const footer = `<footer class="home-footer-white bg-nero-grey pb-0 pt-4 md-pt-6 sm-pt-9 xs-pt-11 background-position-center-top" style="background-image:url('images/demo-architecture-dotted-pattern.svg')"><div class="container"><div class="row align-items-center mb-3 md-mb-5 xs-mb-8"><div class="col-sm-10 text-center text-sm-start order-2 order-sm-1"><h6 class="text-white fw-400 d-inline-block align-middle mb-0">Construyamos algo <span class="text-white">increíble juntos</span></h6><div class="separator-line-1px d-none d-sm-inline-block align-middle ms-20px me-20px lg-ms-10px lg-me-10px mt-5px w-70px lg-w-50px bg-base-color"></div><a href="mailto:arqcons.arquitectura@gmail.com" class="text-base-color fs-26 fw-500 d-inline-block align-middle">arqcons.arquitectura@gmail.com</a></div><div class="col-sm-2 text-center text-sm-end order-1 order-sm-2 xs-mb-15px"><a href="index.html" class="footer-logo d-inline-block"><img src="images/Logo/logo.png" data-at2x="images/Logo/logo.png" alt="ArqCons"></a></div></div><div class="row align-items-start mb-6 xs-mb-9"><div class="col-md-4 last-paragraph-no-margin text-center text-sm-start md-mb-30px"><span class="section-label text-base-color d-block fw-600 text-uppercase">Ubicación</span><p class="w-80 lg-w-95 md-w-70 sm-w-85 xs-mx-auto text-white fs-15 lh-28">Av. Caamaño 1370, Vohe Studios, Estudio 209, Pilar, Buenos Aires, Argentina</p></div><div class="col-md-4 last-paragraph-no-margin text-center text-sm-start md-mb-30px"><span class="section-label text-base-color d-block fw-600 text-uppercase">Teléfono</span><p class="w-80 lg-w-95 md-w-70 sm-w-85 xs-mx-auto text-white fs-15 lh-28"><a href="tel:+5491149975060" class="text-white">+54 9 11 4997-5060</a></p></div><div class="col-md-4 last-paragraph-no-margin ms-auto text-center text-sm-start text-lg-end fs-19"><span class="section-label text-base-color d-block fw-600 text-uppercase mb-10px">Hablemos de tu proyecto</span><a href="contacto.html" class="text-white fw-500 text-decoration-line-bottom">Contactanos</a></div></div></div><div class="footer-bottom p-20px border-top border-color-transparent-white-light"><div class="container"><div class="row align-items-center"><div class="col-lg-7 text-center text-lg-start md-mb-10px"><ul class="footer-navbar fs-15 lh-normal"><li class="nav-item"><a href="index.html" class="nav-link">Inicio</a></li><li class="nav-item"><a href="about.html" class="nav-link">Nosotros</a></li><li class="nav-item"><a href="servicios.html" class="nav-link">Servicios</a></li><li class="nav-item"><a href="proyectos.html" class="nav-link">Residencias</a></li><li class="nav-item"><a href="emprendimientos.html" class="nav-link">Emprendimientos</a></li><li class="nav-item"><a href="contacto.html" class="nav-link">Contacto</a></li></ul></div><div class="col-lg-5 text-center text-lg-end"><span class="footer-copyright fs-15">&copy; 2026 ArqCons. Todos los derechos reservados.</span><span class="footer-credit fs-15">Desarrollado por <a href="https://estudiohs.com.ar/" target="_blank" rel="noopener noreferrer" class="section-label text-base-color fw-600 text-uppercase">HEMISFERIO SUR</a></span></div></div></div></div></footer><div class="scroll-progress d-none d-xxl-block"><a href="#" class="scroll-top" aria-label="Volver al inicio"><span class="scroll-text">Subir</span><span class="scroll-line"><span class="scroll-point"></span></span></a></div>`;

    const projects = {
        "proyecto-reserva-i.html": { title: "La Reserva Cardales", folder: "Casa Reserva I", image: "images/proyectos/Casa Reserva I/Sbarbati 003.webp" },
        "proyecto-reserva-iv.html": { title: "La Reserva Cardales", folder: "Casa Reserva IV" },
        "proyecto-puertos-del-lago.html": { title: "Puertos del Lago", folder: "Casa en Puertos del Lago" },
        "proyecto-san-eliseo.html": { title: "San Eliseo", folder: "Casa San Eliseo" },
        "proyecto-san-isidro-labrador.html": { title: "San Isidro Labrador", folder: "Casa San Isidro Labrador" },
        "proyecto-estancias-del-pilar.html": { title: "Estancias del Pilar", folder: "Casa Estancias del Pilar" },
        "proyecto-reserva-iii.html": { title: "La Reserva Cardales", folder: "Casa Reserva III" },
        "proyecto-reserva-ii.html": { title: "La Reserva Cardales", folder: "Casa Reserva II", image: "images/proyectos/Casa Reserva II/Sbarbatti Cardales 009.webp" },
        "proyecto-abril-club-de-campo.html": { title: "Abril Club de Campo", folder: "Casa Abril Club De Campo", image: "images/proyectos/Casa Abril Club De Campo/abp2.jpg" },
        "proyecto-ayres-plaza-moderna.html": { title: "Ayres Plaza", folder: "Casa Ayres Plaza Moderna 315" },
        "proyecto-ayres-del-pilar.html": { title: "Ayres del Pilar", folder: "Casa Ayres del Pilar" },
        "proyecto-chateau-pilar-moderna.html": { title: "Chateau Pilar", folder: "Casa Chateau Pilar Moderna", image: "images/proyectos/Casa Chateau Pilar Moderna/RENDER1.jpeg" },
        "proyecto-greenville-moderna-330.html": { title: "Greenville Hudson", folder: "Casa Greenville Moderna 330" },
        "proyecto-greenville-moderna-350.html": { title: "Greenville Hudson", folder: "Casa Greenville Moderna 350" },
        "proyecto-greenville-francesa.html": { title: "Greenville Hudson", folder: "Casa Greenville Francesa" },
        "proyecto-reserva-moderna-900.html": { title: "La Reserva Cardales", folder: "Casa Reserva Moderna 900" },
        "proyecto-reserva-cardales-400.html": { title: "La Reserva Cardales", folder: "Casa Reserva Cardales 400" },
        "proyecto-los-quinchos.html": { title: "Los Quinchos", folder: "Casa Los Quinchos" },
        "proyecto-nordelta-castores.html": { title: "Nordelta Castores", folder: "Casa Nordelta Castores" },
        "emprendimiento-boulevard-del-sol.html": { title: "Boulevard del Sol", image: "images/Emprendimientos/Boulevard del Sol/b1.webp" },
        "emprendimiento-chateau-pilar.html": { title: "Chateau Pilar", image: "images/Emprendimientos/Chateau Pilar/ch1.webp" },
        "emprendimiento-habitat-residencias.html": { title: "Hábitat Residencias", image: "images/Emprendimientos/Habitat Residencias/h1.webp" },
        "emprendimiento-palmas-del-sol.html": { title: "Palmas del Sol", image: "images/Emprendimientos/Palmas Del Sol/p1.webp" },
        "emprendimiento-liquidambar.html": { title: "Liquidámbar Dúplex", image: "images/Emprendimientos/Liquidambar Duplex/l11.webp" }
    };
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const headerTarget = document.querySelector("[data-arqcons-header]");
    const footerTarget = document.querySelector("[data-arqcons-footer]");
    if (headerTarget) headerTarget.outerHTML = header;
    if (footerTarget) footerTarget.outerHTML = footer;

    const projectFacts = {
        "proyecto-abril-club-de-campo.html": ["485 m²", "Neoclásico francés", "2004", "Obra finalizada"],
        "proyecto-ayres-del-pilar.html": ["XXXXXX", "XXXXXX", "XXXXXX", "XXXXXX"],
        "proyecto-ayres-plaza-moderna.html": ["315 m²", "Moderna", "XXXXXX", "XXXXXX"],
        "proyecto-chateau-pilar-moderna.html": ["500 m²", "Moderna", "XXXXXX", "XXXXXX"],
        "proyecto-estancias-del-pilar.html": ["415 m²", "Clásica italiana", "XXXXXX", "XXXXXX"],
        "proyecto-greenville-francesa.html": ["300 m²", "Francés clásico", "XXXXXX", "XXXXXX"],
        "proyecto-greenville-moderna-330.html": ["330 m²", "Moderna", "XXXXXX", "XXXXXX"],
        "proyecto-greenville-moderna-350.html": ["350 m²", "Moderna", "XXXXXX", "XXXXXX"],
        "proyecto-los-quinchos.html": ["300 m²", "Residencial", "XXXXXX", "XXXXXX"],
        "proyecto-nordelta-castores.html": ["1.200 m²", "Palacio francés", "XXXXXX", "XXXXXX"],
        "proyecto-puertos-del-lago.html": ["700 m²", "Clásica francesa", "2024", "Obra finalizada"],
        "proyecto-reserva-cardales-400.html": ["XXXXXX", "XXXXXX", "XXXXXX", "XXXXXX"],
        "proyecto-reserva-i.html": ["500 m²", "Moderna", "2017", "Obra finalizada"],
        "proyecto-reserva-ii.html": ["384 m²", "Clásica", "2018", "Obra finalizada"],
        "proyecto-reserva-iii.html": ["395 m²", "Clásica italiana", "2016", "Obra finalizada"],
        "proyecto-reserva-iv.html": ["367 m²", "Moderna", "2018", "Obra finalizada"],
        "proyecto-reserva-moderna-900.html": ["900 m²", "Moderna", "XXXXXX", "XXXXXX"],
        "proyecto-san-eliseo.html": ["563 m²", "Clásica francesa", "XXXXXX", "XXXXXX"],
        "proyecto-san-isidro-labrador.html": ["385 m²", "Clásica francesa", "XXXXXX", "XXXXXX"]
    };
    const currentProject = window.location.pathname.split("/").pop() || "";
    const factsPanel = document.querySelector(".project-facts-panel .project-facts");
    if (factsPanel && projectFacts[currentProject]) {
        const labels = ["Superficie", "Estilo", "Año", "Estado"];
        factsPanel.innerHTML = projectFacts[currentProject].map(function (value, index) {
            return `<div class="project-fact"><span class="text-white fw-600 d-block">${labels[index]}</span><span>${value}</span></div>`;
        }).join("");
    }
    if (currentProject === "proyecto-abril-club-de-campo.html") {
        document.querySelector(".project-detail-hero h1")?.classList.add("abril-hero-title");
    }

    document.querySelectorAll(".portfolio-listing .portfolio-box").forEach(function (card) {
        const destination = card.querySelector("a[href]");
        const title = card.querySelector(".pt-30px > a");
        if (!destination) return;

        card.classList.add("is-clickable");
        card.setAttribute("role", "link");
        card.setAttribute("tabindex", "0");
        card.setAttribute("aria-label", `Ver ${title ? title.textContent.trim() : "proyecto"}`);

        card.addEventListener("click", function (event) {
            if (event.target.closest("a")) return;
            window.location.href = destination.href;
        });

        card.addEventListener("keydown", function (event) {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            window.location.href = destination.href;
        });
    });

    const longProjectStory = document.querySelector(".project-detail-pilot .project-story-body");
    if (longProjectStory && longProjectStory.querySelectorAll(":scope > p").length > 2) {
        longProjectStory.id = longProjectStory.id || "project-story-content";
        longProjectStory.classList.add("is-collapsible");

        const storyToggle = document.createElement("button");
        storyToggle.type = "button";
        storyToggle.className = "project-story-toggle";
        storyToggle.setAttribute("aria-expanded", "false");
        storyToggle.setAttribute("aria-controls", longProjectStory.id);
        storyToggle.innerHTML = '<span>Leer desarrollo completo</span><i class="fa-solid fa-plus" aria-hidden="true"></i>';
        longProjectStory.appendChild(storyToggle);

        storyToggle.addEventListener("click", function () {
            const expanded = longProjectStory.classList.toggle("is-expanded");
            storyToggle.setAttribute("aria-expanded", String(expanded));
            storyToggle.querySelector("span").textContent = expanded ? "Mostrar menos" : "Leer desarrollo completo";
            storyToggle.querySelector("i").className = expanded ? "fa-solid fa-minus" : "fa-solid fa-plus";
        });
    }

    const hero = document.querySelector(".project-detail-hero");
    let heroImage = "";
    if (hero) {
        const imageMatch = hero.style.backgroundImage.match(/^url\((["']?)(.*?)\1\)$/);
        const media = document.createElement("div");
        media.className = "project-hero-media";
        const resolvedHeroImage = new URL(imageMatch ? imageMatch[2] : "", document.baseURI).href;
        heroImage = resolvedHeroImage;
        media.style.setProperty("--project-hero-image", `url("${resolvedHeroImage}")`);
        hero.prepend(media);
        if (!document.body.classList.contains("project-detail-pilot")) {
            const cue = document.createElement("a");
            cue.className = "project-scroll-cue";
            cue.href = "#project-story";
            cue.textContent = "Explorar proyecto";
            hero.append(cue);
        }
        const story = hero.nextElementSibling;
        if (story) story.id = "project-story";
        if (!reducedMotion) {
            window.addEventListener("scroll", function () { media.style.setProperty("--hero-shift", `${Math.min(window.scrollY * .18, 110)}px`); }, { passive: true });
        }
    }

    /* Video preview and in-page player. The original YouTube link remains as a fallback when JavaScript is unavailable. */
    const videoLink = document.querySelector('a[href*="youtube.com/watch"], a[href*="youtu.be/"]');
    if (videoLink) {
        const videoUrl = new URL(videoLink.href);
        const videoId = videoUrl.hostname.includes("youtu.be")
            ? videoUrl.pathname.split("/").filter(Boolean)[0]
            : videoUrl.searchParams.get("v");
        if (videoId) {
            videoLink.id = "project-video";
            videoLink.className = "project-video-card";
            videoLink.setAttribute("aria-label", "Reproducir video del proyecto");
            videoLink.style.setProperty("--project-video-poster", `url("${heroImage}")`);
            videoLink.innerHTML = `<span class="project-video-shade"></span><span class="project-video-copy"><span class="section-label">Experiencia audiovisual</span><strong>Conocé el emprendimiento en video</strong><span class="project-video-action"><i class="fa-solid fa-play" aria-hidden="true"></i><span>Reproducir video</span></span></span>`;

            const videoModal = document.createElement("div");
            videoModal.className = "project-video-modal";
            videoModal.setAttribute("role", "dialog");
            videoModal.setAttribute("aria-modal", "true");
            videoModal.setAttribute("aria-label", "Video del emprendimiento");
            videoModal.innerHTML = `<button class="project-video-close" type="button" aria-label="Cerrar video">&times;</button><div class="project-video-frame"><iframe title="Video del emprendimiento" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
            document.body.append(videoModal);
            const frame = videoModal.querySelector("iframe");
            const closeButton = videoModal.querySelector(".project-video-close");
            function openVideo(event) {
                event.preventDefault();
                frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&rel=0`;
                videoModal.classList.add("is-open");
                document.body.classList.add("project-video-open");
                closeButton.focus();
            }
            function closeVideo() {
                videoModal.classList.remove("is-open");
                document.body.classList.remove("project-video-open");
                frame.src = "";
                videoLink.focus();
            }
            videoLink.addEventListener("click", openVideo);
            closeButton.addEventListener("click", closeVideo);
            videoModal.addEventListener("click", function (event) { if (event.target === videoModal) closeVideo(); });
            document.addEventListener("keydown", function (event) { if (event.key === "Escape" && videoModal.classList.contains("is-open")) closeVideo(); });
        }
    }

    let images = [];
    document.querySelectorAll("[data-project-gallery]").forEach(function (gallery) {
        const folder = gallery.dataset.folder;
        const root = gallery.dataset.galleryRoot || "images/proyectos";
        const count = Number(gallery.dataset.count || 0);
        const title = gallery.dataset.title || "Proyecto ArqCons";
        if (folder === "Casa Reserva Moderna 900") {
            const cardalesVideo = document.querySelector("[data-cardales-video]");
            const cardalesPlaylist = [
                "images/proyectos/Casa Reserva Moderna 900/reserva1.mp4",
                "images/proyectos/Casa Reserva Moderna 900/reserva2.mp4"
            ];
            let cardalesVideoIndex = 0;
            if (cardalesVideo) cardalesVideo.addEventListener("ended", function () {
                cardalesVideoIndex = (cardalesVideoIndex + 1) % cardalesPlaylist.length;
                cardalesVideo.src = cardalesPlaylist[cardalesVideoIndex];
                cardalesVideo.load();
                cardalesVideo.play().catch(function () { /* The browser can require a user gesture. */ });
            });
        }
        const files = (gallery.dataset.files || "").split("|").filter(Boolean);
        if (folder === "Casa Nordelta Castores") {
            files.push(
                "WhatsApp Image 2026-10-28 at 9.03.16 PM (1).jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.16 PM (2).jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.16 PM.jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.17 PM (1).jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.17 PM (2).jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.17 PM (3).jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.17 PM (4).jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.17 PM.jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.18 PM (1).jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.18 PM (2).jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.18 PM (3).jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.18 PM (4).jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.18 PM.jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.19 PM (1).jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.19 PM (2).jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.19 PM (3).jpeg",
                "WhatsApp Image 2026-10-28 at 9.03.19 PM.jpeg"
            );
        }
        images = files.length
            ? files.map(function (file) {
                if (folder === "Casa Reserva Moderna 900" && file === "7.webp") file = "7-sin-dedo.png";
                return `${root}/${folder}/${file}`;
            })
            : Array.from({ length: count }, function (_, index) { return `${root}/${folder}/${index + 1}.webp`; });
        const imageCount = images.length;
        gallery.innerHTML = images.map(function (source, index) {
            return `<a href="${source}" class="project-gallery-item" data-project-image="${index}" aria-label="Abrir imagen ${index + 1} de ${count}"><img src="${source}" alt="${title} — imagen ${index + 1}" loading="${index > 2 ? "lazy" : "eager"}" decoding="async" draggable="false"><span class="project-image-number">${String(index + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}</span></a>`;
        }).join("");
        gallery.querySelectorAll(".project-gallery-item").forEach(function (item, index) {
            item.setAttribute("aria-label", `Abrir imagen ${index + 1} de ${imageCount}`);
            const number = item.querySelector(".project-image-number");
            if (number) number.textContent = `${String(index + 1).padStart(2, "0")} / ${String(imageCount).padStart(2, "0")}`;
        });

        if (gallery.dataset.galleryMode === "slider") {
            const section = gallery.closest(".project-gallery-section");
            const items = Array.from(gallery.querySelectorAll(".project-gallery-item"));
            const previous = section?.querySelector("[data-gallery-prev]");
            const next = section?.querySelector("[data-gallery-next]");
            const current = section?.querySelector("[data-gallery-current]");
            const total = section?.querySelector("[data-gallery-total]");
            const progress = section?.querySelector("[data-gallery-progress]");
            let activeSlide = 0;
            let ticking = false;
            let pointerDown = false;
            let dragged = false;
            let startX = 0;
            let startScroll = 0;

            if (total) total.textContent = String(items.length).padStart(2, "0");
            function updateSlider(index) {
                activeSlide = Math.max(0, Math.min(index, items.length - 1));
                if (current) current.textContent = String(activeSlide + 1).padStart(2, "0");
                if (progress) progress.style.transform = `scaleX(${(activeSlide + 1) / items.length})`;
                if (previous) previous.disabled = activeSlide === 0;
                if (next) next.disabled = activeSlide === items.length - 1;
            }
            function goTo(index) {
                const item = items[Math.max(0, Math.min(index, items.length - 1))];
                if (item) gallery.scrollTo({ left: item.offsetLeft, behavior: reducedMotion ? "auto" : "smooth" });
            }
            function syncSlider() {
                const index = items.reduce(function (closest, item, index) {
                    return Math.abs(item.offsetLeft - gallery.scrollLeft) < Math.abs(items[closest].offsetLeft - gallery.scrollLeft) ? index : closest;
                }, 0);
                updateSlider(index);
                ticking = false;
            }
            gallery.addEventListener("scroll", function () {
                if (!ticking) { ticking = true; window.requestAnimationFrame(syncSlider); }
            }, { passive: true });
            previous?.addEventListener("click", function () { goTo(activeSlide - 1); });
            next?.addEventListener("click", function () { goTo(activeSlide + 1); });
            gallery.addEventListener("pointerdown", function (event) {
                if (event.pointerType === "mouse" && event.button !== 0) return;
                pointerDown = true;
                dragged = false;
                startX = event.clientX;
                startScroll = gallery.scrollLeft;
                gallery.classList.add("is-dragging");
                gallery.setPointerCapture?.(event.pointerId);
            });
            gallery.addEventListener("pointermove", function (event) {
                if (!pointerDown) return;
                const distance = event.clientX - startX;
                if (Math.abs(distance) > 6) dragged = true;
                gallery.scrollLeft = startScroll - distance;
            });
            function finishDrag(event) {
                if (!pointerDown) return;
                pointerDown = false;
                gallery.classList.remove("is-dragging");
                gallery.releasePointerCapture?.(event.pointerId);
            }
            gallery.addEventListener("pointerup", finishDrag);
            gallery.addEventListener("pointercancel", finishDrag);
            gallery.addEventListener("click", function (event) {
                if (dragged) { event.preventDefault(); event.stopImmediatePropagation(); dragged = false; }
            }, true);
            updateSlider(0);
        }
    });

    const revealItems = document.querySelectorAll(".project-fact, .project-gallery-item");
    if (reducedMotion || !("IntersectionObserver" in window)) revealItems.forEach(function (item) { item.classList.add("is-visible"); });
    else {
        const observer = new IntersectionObserver(function (entries) { entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }); }, { threshold: .12 });
        revealItems.forEach(function (item, index) { item.style.transitionDelay = `${(index % 4) * 70}ms`; observer.observe(item); });
    }

    const galleryItems = document.querySelectorAll(".project-gallery-item");
    if (galleryItems.length && !document.body.classList.contains("project-detail-pilot")) {
        const cursor = document.createElement("div");
        cursor.className = "project-view-cursor";
        cursor.textContent = "Ver";
        document.body.append(cursor);
        document.addEventListener("pointermove", function (event) { cursor.style.left = `${event.clientX}px`; cursor.style.top = `${event.clientY}px`; });
        galleryItems.forEach(function (item) { item.addEventListener("pointerenter", function () { cursor.classList.add("is-active"); }); item.addEventListener("pointerleave", function () { cursor.classList.remove("is-active"); }); });
    }

    if (images.length) {
        const lightbox = document.createElement("div");
        lightbox.className = "project-lightbox";
        lightbox.setAttribute("role", "dialog");
        lightbox.setAttribute("aria-modal", "true");
        lightbox.setAttribute("aria-label", "Galería del proyecto");
        lightbox.innerHTML = `<button class="project-lightbox-zoom" type="button">Ampliar</button><button class="project-lightbox-close" type="button" aria-label="Cerrar">&times;</button><button class="project-lightbox-arrow project-lightbox-prev" type="button" aria-label="Imagen anterior"><i class="fa-solid fa-arrow-left"></i></button><img class="project-lightbox-image" alt="" decoding="async"><button class="project-lightbox-arrow project-lightbox-next" type="button" aria-label="Imagen siguiente"><i class="fa-solid fa-arrow-right"></i></button><div class="project-lightbox-thumbs">${images.map(function (source, index) { return `<button class="project-lightbox-thumb" data-lightbox-thumb="${index}" aria-label="Ver imagen ${index + 1}"><img src="${source}" alt="" loading="lazy" decoding="async"></button>`; }).join("")}</div><div class="project-lightbox-meta"></div>`;
        document.body.append(lightbox);
        const lightboxImage = lightbox.querySelector(".project-lightbox-image");
        const lightboxMeta = lightbox.querySelector(".project-lightbox-meta");
        let activeIndex = 0;
        let touchStart = 0;
        let lastTrigger = null;
        function show(index) { activeIndex = (index + images.length) % images.length; lightboxImage.classList.remove("is-zoomed"); lightbox.querySelector(".project-lightbox-zoom").textContent = "Ampliar"; lightboxImage.src = images[activeIndex]; lightboxImage.alt = `Imagen ${activeIndex + 1} del proyecto`; lightboxMeta.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`; lightbox.querySelectorAll(".project-lightbox-thumb").forEach(function (thumb, thumbIndex) { thumb.classList.toggle("is-active", thumbIndex === activeIndex); }); }
        function open(index, trigger) { lastTrigger = trigger || null; show(index); lightbox.classList.add("is-open"); document.body.classList.add("project-lightbox-open"); lightbox.querySelector(".project-lightbox-close").focus(); }
        function close() { lightbox.classList.remove("is-open"); document.body.classList.remove("project-lightbox-open"); if (lastTrigger) lastTrigger.focus(); }
        document.querySelectorAll("[data-project-image]").forEach(function (item) { item.addEventListener("click", function (event) { event.preventDefault(); open(Number(item.dataset.projectImage), item); }); });
        const openGallery = document.querySelector("[data-gallery-open]");
        if (openGallery) openGallery.addEventListener("click", function () { open(0, openGallery); });
        lightbox.querySelector(".project-lightbox-close").addEventListener("click", close);
        lightbox.querySelector(".project-lightbox-prev").addEventListener("click", function () { show(activeIndex - 1); });
        lightbox.querySelector(".project-lightbox-next").addEventListener("click", function () { show(activeIndex + 1); });
        function toggleZoom() { const zoomed = lightboxImage.classList.toggle("is-zoomed"); lightbox.querySelector(".project-lightbox-zoom").textContent = zoomed ? "Reducir" : "Ampliar"; }
        lightbox.querySelector(".project-lightbox-zoom").addEventListener("click", toggleZoom);
        lightboxImage.addEventListener("click", toggleZoom);
        lightbox.querySelector(".project-lightbox-thumbs").addEventListener("click", function (event) { const thumb = event.target.closest("[data-lightbox-thumb]"); if (thumb) show(Number(thumb.dataset.lightboxThumb)); });
        lightbox.addEventListener("click", function (event) { if (event.target === lightbox) close(); });
        lightbox.addEventListener("touchstart", function (event) { touchStart = event.changedTouches[0].clientX; }, { passive: true });
        lightbox.addEventListener("touchend", function (event) { const distance = event.changedTouches[0].clientX - touchStart; if (Math.abs(distance) > 55) show(activeIndex + (distance < 0 ? 1 : -1)); }, { passive: true });
        document.addEventListener("keydown", function (event) { if (!lightbox.classList.contains("is-open")) return; if (event.key === "Escape") close(); if (event.key === "ArrowLeft") show(activeIndex - 1); if (event.key === "ArrowRight") show(activeIndex + 1); });
    }

    const oldNav = document.querySelector("main > section:last-child");
    // Only convert the legacy previous/next bar. The contact CTA also has two
    // links, so checking the link count alone would replace it with an empty nav.
    const isLegacyProjectNav = oldNav &&
        oldNav.querySelectorAll("a").length === 2 &&
        /Proyecto anterior|Proyecto siguiente/.test(oldNav.textContent);
    if (isLegacyProjectNav) {
        const links = Array.from(oldNav.querySelectorAll("a"));
        const nav = document.createElement("nav");
        nav.className = "project-nav";
        nav.setAttribute("aria-label", "Navegación entre proyectos");
        nav.innerHTML = links.map(function (link, index) {
            const file = link.getAttribute("href");
            const project = projects[file];
            if (!project) return "";
            const image = project.image || `images/proyectos/${project.folder}/1.webp`;
            return `<a href="${file}" class="project-nav-card"><img src="${image}" alt="" loading="lazy" decoding="async"><span class="project-nav-content"><span class="project-nav-label">${index === 0 ? "Proyecto anterior" : "Proyecto siguiente"}</span><span class="project-nav-title">${project.title}</span></span></a>`;
        }).join("");
        oldNav.replaceWith(nav);
    }

    const gallerySection = document.querySelector("[data-project-gallery]")?.closest("section");
    const contactSection = document.querySelector(".project-contact-cta");
    const visualNav = document.querySelector(".project-nav");
    if (hero && gallerySection && visualNav) {
        hero.id = "project-top";
        gallerySection.id = "project-gallery";
        if (contactSection) contactSection.id = "project-contact";
        visualNav.id = "project-next";
        if (document.body.classList.contains("project-detail-pilot")) return;
        const sectionNav = document.createElement("nav");
        sectionNav.className = "project-section-nav";
        sectionNav.setAttribute("aria-label", "Secciones del proyecto");
        sectionNav.innerHTML = `<a class="project-section-link is-active" href="#project-top"><span>Inicio</span></a><a class="project-section-link" href="#project-story"><span>Historia</span></a><a class="project-section-link" href="#project-gallery"><span>Galería</span></a>${contactSection ? '<a class="project-section-link" href="#project-contact"><span>Contacto</span></a>' : ''}<a class="project-section-link" href="#project-next"><span>Más proyectos</span></a>`;
        document.body.append(sectionNav);
        const observedSections = [hero, document.querySelector("#project-story"), gallerySection, contactSection, visualNav];
        const sectionLinks = sectionNav.querySelectorAll(".project-section-link");
        const sectionObserver = new IntersectionObserver(function (entries) { entries.forEach(function (entry) { if (entry.isIntersecting) sectionLinks.forEach(function (link) { link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`); }); }); }, { rootMargin: "-38% 0px -52%", threshold: 0 });
        observedSections.forEach(function (section) { if (section) sectionObserver.observe(section); });
    }
}());
