/* ----------------------------------------------------------------

[ Custom settings ]

1. ScrollIt
2. ScrollIt Menu click for onepage
3. Preloader
4. Navbar scrolling background
5. Close navbar-collapse when a clicked
6. Rolling text
7. Background Image
8. Slider & Slider-Fade owlCarousel
9. Team owlCarousel
10. Services owlCarousel
11. Services 2 owlCarousel
12. Gallery owlCarousel for Portfolio
13. Testimonials owlCarousel
14. MagnificPopup
15. YouTubePopUp
16. Parallaxie
17. Progress Skills
18. Tooltip
19. Woe Animated
20. Splitting Text
21. Accordion Box
22. Reveal Effect
23. Magnet Cursor
24. Mouse Cursor
25. Contact Form
26. Scroll back to top
27. Portfolio - Observers
28. Process 2
29. Gallery 2
30. Isotope Active Masonry Gallery
31. Skills Bar

------------------------------------------------------------------- */
(function () {
    'use strict';
    var wind = $(window);
    var svgPrev = '<svg class="icon-svg icon-angle-left" aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="1em" height="1em"><path fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/></svg>', svgNext = '<svg class="icon-svg icon-angle-right" aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="1em" height="1em"><path fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>';
    
    /*----------------------------------------------------
      1. ScrollIt
    ----------------------------------------------------*/
    $.scrollIt({
        upKey: 38, // key code to navigate to the next section
        downKey: 40, // key code to navigate to the previous section
        easing: 'swing', // the easing function for animation
        scrollTime: 600, // animation duration
        activeClass: 'active', // class for active nav item
        onPageChange: null,
        topOffset: -100 // offset for fixed header
    });
    
    /*----------------------------------------------------
      2. ScrollIt Menu click for onepage
    ----------------------------------------------------*/
    $('a[data-scroll-nav]').on('click', function (e) {
        var href = $(this).attr('href');
        if (href && href !== "#" && href !== "javascript:void(0)") {
            return;
        }
        e.preventDefault();
        var target = parseInt($(this).attr('data-scroll-nav'), 10);
        var targetSection = $('[data-scroll-index="' + target + '"]');
        if (targetSection.length) {
            $('html, body').animate({
                scrollTop: targetSection.offset().top - 100
            }, 600);
        }
        // Close mobile menu for onepage
        if ($('.navbar-collapse').hasClass('show')) {
            $('.navbar-collapse').collapse('hide');
        }
    });
    

    /*----------------------------------------------------
      3. Preloader
    ----------------------------------------------------*/
    var CustomApp = {
        init: function () {
            this.handlePreloader();
        }
        , handlePreloader: function () {
            // Kapanma koşulları: DOM hazır olunca, max 2 sn fallback
            $(document).ready(function () {
                $("#preloader").fadeOut(300);
                $(".preloader-bg").delay(150).fadeOut(300);
            });
            // Ek güvenlik için max 2 saniye fallback
            setTimeout(function () {
                $("#preloader").fadeOut(300);
                $(".preloader-bg").delay(150).fadeOut(300);
            }, 1200);
        }
    };
    $(document).ready(function () {
        CustomApp.init();
    });
     
        
    /*----------------------------------------------------
      4. Navbar scrolling background
    ----------------------------------------------------*/
    // aggiornata al massimo una volta per frame e solo quando lo stato cambia davvero;
    // la navbar arriva via .load(), quindi si riallinea anche a ogni ajaxComplete
    var navTicking = false;
    function updateNavbar() {
        navTicking = false;
        var navbar = $(".navbar"),
            scrolled = wind.scrollTop() > 100;
        if (navbar.length && navbar.hasClass("nav-scroll") !== scrolled) {
            navbar.toggleClass("nav-scroll", scrolled);
        }
    }
    window.addEventListener("scroll", function () {
        if (!navTicking) {
            navTicking = true;
            window.requestAnimationFrame(updateNavbar);
        }
    }, { passive: true });
    $(document).ajaxComplete(updateNavbar);
    
    /*----------------------------------------------------
      5. Close navbar-collapse when a  clicked 
    ----------------------------------------------------*/
    $(document).on('click', '.navbar-nav .dropdown-item a, .navbar-nav .nav-link', function () {
        $(".navbar-collapse").removeClass("show");
    });

    
    /*----------------------------------------------------
      6. Rolling text
    ----------------------------------------------------*/
    // idempotente: la navbar arriva dopo via .load(), quindi si richiama anche a ogni ajaxComplete
    function initRollingText() {
        $('.rolling-text').each(function () {
            const $el = $(this);
            if ($el.children('.block').length) return; // gia' inizializzato
            const innerText = $el.text();
            $el.empty();
            const $textContainer = $('<div>').addClass('block');
            for (const letter of innerText) {
                const $span = $('<span>').addClass('letter').text(letter.trim() === '' ? '\xa0' : letter);
                $textContainer.append($span);
            }
            $el.append($textContainer).append($textContainer.clone());
        });
    }
    initRollingText();
    $(document).ajaxComplete(initRollingText);

    // Voce di menu della pagina corrente: classe .active (stile già nel CSS) + aria-current.
    // La navbar arriva via .load(), quindi si riallinea anche a ogni ajaxComplete.
    function markActiveNav() {
        var pagina = (window.location.pathname.split('/').pop() || 'index.html')
            .replace(/\.html$/i, '').toLowerCase();
        $('.navbar-nav .nav-link').each(function () {
            var href = ($(this).attr('href') || '').split(/[?#]/)[0].split('/').pop()
                .replace(/\.html$/i, '').toLowerCase();
            var attiva = href === pagina;
            $(this).toggleClass('active', attiva);
            if (attiva) $(this).attr('aria-current', 'page');
            else $(this).removeAttr('aria-current');
        });
    }
    markActiveNav();
    $(document).ajaxComplete(markActiveNav);
    $(document).on('mouseenter', '.rolling-text', function () {
        $(this).removeClass('play');
    });
    
    
    /*----------------------------------------------------
      7. Background Image 
    ----------------------------------------------------*/
    var pageSection = $(".bg-img, section");
    pageSection.each(function (indx) {
        if ($(this).attr("data-background")) {
            $(this).css("background-image", "url(" + $(this).data("background") + ")");
        }
    });
    
    /*----------------------------------------------------
      8. Slider & Slider-Fade owlCarousel
    ----------------------------------------------------*/
    $(document).ready(function () {
        var owl = $('.header .owl-carousel');
        // Slider owlCarousel - (Inner Page Slider)
        if ($.fn.owlCarousel) $('.slider .owl-carousel').owlCarousel({
            items: 1
            , loop: true
            , dots: true
            , margin: 0
            , autoplay: false
            , autoplayTimeout: 5000
            , nav: false
            , navText: [svgPrev, svgNext]
            , responsiveClass: true
            , responsive: {
                0: {
                    dots: false
                , }
                , 600: {
                    dots: false
                , }
                , 1000: {
                    dots: false
                , }
            }
        });
        if ($.fn.owlCarousel) $('.slider-fade .owl-carousel').owlCarousel({
            items: 1
            , loop: true
            , dots: true
            , margin: 0
            , autoplay: true
            , autoplayTimeout: 5000
            , animateOut: 'fadeOut'
            , nav: false
            , navText: [svgPrev, svgNext]
        });
        owl.on('changed.owl.carousel', function (event) {
            var item = event.item.index - 2; // Position of the current item
            $('h6').removeClass('animated fadeInUp');
            $('h1').removeClass('animated fadeInUp');
            $('.btn-wrap').removeClass('animated fadeInUp');
            $('.owl-item').not('.cloned').eq(item).find('h6').addClass('animated fadeInUp');
            $('.owl-item').not('.cloned').eq(item).find('h1').addClass('animated fadeInUp');
            $('.owl-item').not('.cloned').eq(item).find('.btn-wrap').addClass('animated fadeInUp');
        });
    });
    
    /*----------------------------------------------------
      9. Team owlCarousel
    ----------------------------------------------------*/
    if ($.fn.owlCarousel) $('.team .owl-carousel').owlCarousel({
        loop: true
        , margin: 30
        , dots: false
        , mouseDrag: true
        , autoplay: false
        , nav: false
        , navText: [svgPrev, svgNext]
        , responsiveClass: true
        , responsive: {
            0: {
                items: 1
                , dots: true
            }
            , 600: {
                items: 2
            }
            , 1000: {
                items: 4
            }
        }
    });
    
    /*----------------------------------------------------
      10. Services owlCarousel
    ----------------------------------------------------*/
    if ($.fn.owlCarousel) $('.services .owl-carousel').owlCarousel({
        loop: true
        , margin: 20
        , mouseDrag: true
        , autoplay: false
        , dots: false
        , autoplayHoverPause: true
        , nav: false
        , navText: [svgPrev, svgNext]
        , responsiveClass: true
        , responsive: {
            0: {
                items: 1,
                dots: true
            }
            , 600: {
                items: 2
            }
            , 1000: {
                items: 4
            }
        }
    });
    
    /*----------------------------------------------------
      11. Services 2 owlCarousel
    ----------------------------------------------------*/
    if ($.fn.owlCarousel) $('.services2 .owl-carousel').owlCarousel({
        loop: true
        , margin: 15
        , mouseDrag: true
        , autoplay: false
        , dots: false
        , nav: false
        , navText: [svgPrev, svgNext]
        , autoplayHoverPause: true
        , responsiveClass: true
        , responsive: {
            0: {
                items: 1,
                dots: true
            , }
            , 600: {
                items: 2
            }
            , 1000: {
                items: 3
            }
        }
    });
    

    /*----------------------------------------------------
      13. Gallery owlCarousel for Portfolio
    ----------------------------------------------------*/
    if ($.fn.owlCarousel) $('.gallery-item .owl-carousel').owlCarousel({
        loop: true
        , margin: 15
        , mouseDrag: true
        , autoplay: false
        , dots: false
        , nav: false
        , navText: ['<i class="ti-arrow-left" aria-hidden="true"></i>', '<i class="ti-arrow-right" aria-hidden="true"></i>']
        , responsiveClass: true
        , responsive: {
            0: {
                items: 1
            , }
            , 600: {
                items: 1
            }
            , 1000: {
                items: 1
            }
        }
    });
    
    /*----------------------------------------------------
      14. Testimonials owlCarousel
    ----------------------------------------------------*/
    if ($.fn.owlCarousel) $('.testimonials .owl-carousel').owlCarousel({
        loop: true
        , margin: 30
        , mouseDrag: true
        , autoplay: false
        , dots: false
        , nav: false
        , navText: [svgPrev, svgNext]
        , responsiveClass: true
        , responsive: {
            0: {
                items: 1
            , }
            , 600: {
                items: 1
            }
            , 1000: {
                items: 1
            }
        }
    });
    
    /*----------------------------------------------------
      15. MagnificPopup
    ----------------------------------------------------*/
    if ($.fn.magnificPopup) $('.img-zoom').magnificPopup({
        type: "image"
        , closeOnContentClick: !0
        , mainClass: "mfp-fade"
        , gallery: {
            enabled: !0
            , navigateByImgClick: !0
            , preload: [0, 1]
        }
    })
    if ($.fn.magnificPopup) $('.magnific-youtube, .magnific-vimeo, .magnific-custom').magnificPopup({
        disableOn: 700
        , type: 'iframe'
        , mainClass: 'mfp-fade'
        , removalDelay: 300
        , preloader: false
        , fixedContentPos: false
    });
    
    /*----------------------------------------------------
      16. YouTubePopUp
    ----------------------------------------------------*/
    if ($.fn.YouTubePopUp) $("a.vid").YouTubePopUp();
    
    /*----------------------------------------------------
      17. Parallaxie
    ----------------------------------------------------*/
    if ($.fn.parallaxie) $('.parallaxie').parallaxie({
        speed: 0.2
        , size: "cover"
    });
    
    /*----------------------------------------------------
      18. Progress Skills
    ----------------------------------------------------*/
    var c4 = $('.circle');
    var myVal = $(this).attr('data-value');
    $(".sk-progress .circle").each(function () {
        c4.circleProgress({
            startAngle: -Math.PI / 2 * 1
            , value: myVal
            , thickness: 4
            , fill: {
                gradient: ["#222222", "#777"]
            }
        });
    });
      
    /*----------------------------------------------------
      19. Tooltip
    ----------------------------------------------------*/
    $('[data-tooltip-tit]').hover(function () {
        $('<div class="div-tooltip-tit"></div>').text($(this).attr('data-tooltip-tit')).appendTo('body').fadeIn('slow');
    }, function () {
        $('.div-tooltip-tit').remove();
    }).mousemove(function (e) {
        $('.div-tooltip-tit').css({
            top: e.pageY + 10
            , left: e.pageX + 20
        })
    });
    $('[data-tooltip-sub]').hover(function () {
        $('<div class="div-tooltip-sub"></div>').text($(this).attr('data-tooltip-sub')).appendTo('body').fadeIn('slow');
    }, function () {
        $('.div-tooltip-sub').remove();
    }).mousemove(function (e) {
        $('.div-tooltip-sub').css({
            top: e.pageY + 60
            , left: e.pageX + 20
        })
    });
    
    /*----------------------------------------------------
      20. Woe Animated
    ----------------------------------------------------*/
    var wow = new WOW({
        animateClass: 'animated'
        , offset: 100
    });
    wow.init();
    
    /*----------------------------------------------------
      21. Splitting Text
    ----------------------------------------------------*/
    $(window).on("load", function () {
        Splitting();
    });
    
    /*----------------------------------------------------
      22. Accordion Box
    ----------------------------------------------------*/
    if ($(".accordion-box").length) {
        $(".accordion-box").on("click", ".acc-btn", function () {
            var outerBox = $(this).parents(".accordion-box");
            var target = $(this).parents(".accordion");
            if ($(this).next(".acc-content").is(":visible")) {
                //return false;
                $(this).removeClass("active");
                $(this).next(".acc-content").slideUp(300);
                $(outerBox).children(".accordion").removeClass("active-block");
            }
            else {
                $(outerBox).find(".accordion .acc-btn").removeClass("active");
                $(this).addClass("active");
                $(outerBox).children(".accordion").removeClass("active-block");
                $(outerBox).find(".accordion").children(".acc-content").slideUp(300);
                target.addClass("active-block");
                $(this).next(".acc-content").slideDown(300);
            }
        });
    }
    
    /*----------------------------------------------------
      23. Reveal Effect
    ----------------------------------------------------*/
    var scroll = window.requestAnimationFrame ||
    // IE Fallback
    function (callback) {
            window.setTimeout(callback, 3000)
        };
    var elementsToShow = document.querySelectorAll('.reveal-effect');
    function loop() {
        Array.prototype.forEach.call(elementsToShow, function (element) {
            if (isElementInViewport(element)) {
                element.classList.add('animated');
            }
        });
        scroll(loop);
    }
    // Call the loop for the first time
    loop();
    function isElementInViewport(el) {
        // special bonus for those using jQuery
        if (typeof jQuery === "function" && el instanceof jQuery) {
            el = el[0];
        }
        var rect = el.getBoundingClientRect();
        return (
            (rect.top <= 0 && rect.bottom >= 0) || (rect.bottom >= (window.innerHeight || document.documentElement.clientHeight) && rect.top <= (window.innerHeight || document.documentElement.clientHeight)) || (rect.top >= 0 && rect.bottom <= (window.innerHeight || document.documentElement.clientHeight)));
    }
    
    /*----------------------------------------------------
      24. Magnet Cursor
    ----------------------------------------------------*/
    function magnetize(el, e) {
        var mX = e.pageX
            , mY = e.pageY;
        const item = $(el);
        const customDist = item.data('dist') * 20 || 80;
        const centerX = item.offset().left + (item.width() / 2);
        const centerY = item.offset().top + (item.height() / 2);
        var deltaX = Math.floor((centerX - mX)) * -0.35;
        var deltaY = Math.floor((centerY - mY)) * -0.35;
        var distance = calculateDistance(item, mX, mY);
        if (distance < customDist) {
            TweenMax.to(item, 0.5, {
                y: deltaY
                , x: deltaX
                , scale: 1
            });
            item.addClass('magnet');
        }
        else {
            TweenMax.to(item, 0.6, {
                y: 0
                , x: 0
                , scale: 1
            });
            item.removeClass('magnet');
        }
    }
    function calculateDistance(elem, mouseX, mouseY) {
        return Math.floor(Math.sqrt(Math.pow(mouseX - (elem.offset().left + (elem.width() / 2)), 2) + Math.pow(mouseY - (elem.offset().top + (elem.height() / 2)), 2)));
    }
    function lerp(a, b, n) {
        return (1 - n) * a + n * b
    }
    
    /*----------------------------------------------------
      25. Mouse Cursor
    ----------------------------------------------------*/
    class Cursor {
        constructor() {
            this.bind()
                //seleziono la classe del cursore
            this.cursor = document.querySelector('.js-cursor')
            this.mouseCurrent = {
                x: 0
                , y: 0
            }
            this.mouseLast = {
                x: this.mouseCurrent.x
                , y: this.mouseCurrent.y
            }
            this.rAF = undefined
        }
        bind() {
      ['getMousePosition', 'run'].forEach((fn) => this[fn] = this[fn].bind(this))
        }
        getMousePosition(e) {
            this.mouseCurrent = {
                x: e.clientX
                , y: e.clientY
            }
        }
        run() {
            this.mouseLast.x = lerp(this.mouseLast.x, this.mouseCurrent.x, 0.2)
            this.mouseLast.y = lerp(this.mouseLast.y, this.mouseCurrent.y, 0.2)
            this.mouseLast.x = Math.floor(this.mouseLast.x * 100) / 100
            this.mouseLast.y = Math.floor(this.mouseLast.y * 100) / 100
            this.cursor.style.transform = `translate3d(${this.mouseLast.x}px, ${this.mouseLast.y}px, 0)`
            this.rAF = requestAnimationFrame(this.run)
        }
        requestAnimationFrame() {
            this.rAF = requestAnimationFrame(this.run)
        }
        addEvents() {
            window.addEventListener('mousemove', this.getMousePosition, false)
        }
        on() {
            this.addEvents()
            this.requestAnimationFrame()
        }
        init() {
            this.on()
        }
    }
    if ($('.js-cursor').length > 0) {
        const cursor = new Cursor()
        cursor.init();
        // Cursor Conditions
        $('.team .owl-theme .item, .services .owl-theme .item, .services2 .owl-theme .item, .portfolio .owl-theme .item, .testimonials .owl-theme .item, .gallery-item .item').hover(function () {
            $('.cursor').toggleClass('drag');
        });
        // Cursor Class Settings
        // $('a, ').hover(function () {
        // $('.cursor').toggleClass('light');
        // });
    }
    
    /*----------------------------------------------------
      26. Contact Form
    ----------------------------------------------------*/
    var form = $('.contact__form')
        , message = $('.contact__msg')
        , form_data;
    // success function
    function done_func(response) {
        message.fadeIn().removeClass('alert-danger').addClass('alert-success');
        message.text(response);
        setTimeout(function () {
            message.fadeOut();
        }, 1200);
        form.find('input:not([type="submit"]), textarea').val('');
    }
    // fail function
    function fail_func(data) {
        message.fadeIn().removeClass('alert-success').addClass('alert-success');
        message.text(data.responseText);
        setTimeout(function () {
            message.fadeOut();
        }, 1200);
    }
    form.submit(function (e) {
        e.preventDefault();
        form_data = $(this).serialize();
        $.ajax({
            type: 'POST'
            , url: form.attr('action')
            , data: form_data
        }).done(done_func).fail(fail_func);
    });
    
    /*----------------------------------------------------
      27. Scroll back to top
    ----------------------------------------------------*/
    var progressPath = document.querySelector('.progress-wrap path');
    var pathLength = progressPath.getTotalLength();
    progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
    progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
    progressPath.style.strokeDashoffset = pathLength;
    progressPath.getBoundingClientRect();
    progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';
    var updateProgress = function () {
        var scroll = $(window).scrollTop();
        var height = $(document).height() - $(window).height();
        var progress = pathLength - (scroll * pathLength / height);
        progressPath.style.strokeDashoffset = progress;
    }
    updateProgress();
    $(window).scroll(updateProgress);
    var offset = 150;
    var duration = 550;
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > offset) {
            $('.progress-wrap').addClass('active-progress');
        }
        else {
            $('.progress-wrap').removeClass('active-progress');
        }
    });
    $('.progress-wrap').on('click', function (event) {
        event.preventDefault();
        $('html, body').animate({
            scrollTop: 0
        }, duration);
        return false;
    });
    
    /*----------------------------------------------------
      28. Portfolio - Observers
    ----------------------------------------------------*/
    const faders = document.querySelectorAll(".fade-in");
    const sliders = document.querySelectorAll(".slide-in");
    const imageAnimation = document.querySelectorAll(".image-in");
    const appearOptions = {
        threshold: 0
        , rootMargin: "0px 0px -100px 0px"
    };
    const appearOnScroll = new IntersectionObserver(function (entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            else {
                entry.target.classList.add("appear");
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);
    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
    sliders.forEach(slider => {
        appearOnScroll.observe(slider);
    });
    imageAnimation.forEach(imageAnimation => {
        appearOnScroll.observe(imageAnimation);
    });
    
    /*----------------------------------------------------
      29. Process 2
    ----------------------------------------------------*/
    var element = $('.interactive');
    if (element.hasClass('process2')) {
        var items = element.find('.inner');
        if (items.length) {
            items.on({
                mouseenter: function () {
                    var index = $(this).data('index')
                        , targetImg = element.find(`.process2-image.img-${index}`);
                    if ($(this).hasClass('activate')) return;
                    items.removeClass('activate');
                    $(this).addClass('activate');
                    element.find('.process2-image').removeClass('show');
                    targetImg.addClass('show');
                }
                , mouseleave: function () {}
            });
        }
    }
    
    /*----------------------------------------------------
      30. Gallery 2
    ----------------------------------------------------*/
    function initScrollAnimations() {
        const faders = document.querySelectorAll(".fade-in");
        const sliders = document.querySelectorAll(".slide-in");
        const imageAnimation = document.querySelectorAll(".image-in");
        const appearOptions = {
            threshold: 0
            , rootMargin: "0px 0px -100px 0px"
        };
        const appearOnScroll = new IntersectionObserver(function (entries, appearOnScroll) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("appear");
                    appearOnScroll.unobserve(entry.target);
                }
            });
        }, appearOptions);
        faders.forEach(fader => {
            appearOnScroll.observe(fader);
        });
        sliders.forEach(slider => {
            appearOnScroll.observe(slider);
        });
        imageAnimation.forEach(image => {
            appearOnScroll.observe(image);
        });
    }
    initScrollAnimations();
    
    /*----------------------------------------------------
      31. Isotope Active Masonry Gallery
    ----------------------------------------------------*/
    if ($.fn.imagesLoaded && $.fn.isotope) $('.gallery-items').imagesLoaded(function () {
        // Add isotope on click filter function
        $('.gallery-filter li').on('click', function () {
            $(".gallery-filter li").removeClass("active");
            $(this).addClass("active");
            var selector = $(this).attr('data-filter');
            $(".gallery-items").isotope({
                filter: selector
                , animationOptions: {
                    duration: 750
                    , easing: 'linear'
                    , queue: false
                , }
            });
            return false;
        });
        $(".gallery-items").isotope({
            itemSelector: '.single-item'
            , layoutMode: 'masonry'
        , });
    });
    
    /*----------------------------------------------------
      32. Skills Bar
    ----------------------------------------------------*/
    window.addEventListener('DOMContentLoaded', () => {
        // Tüm bar elemanlarını seç
        const bars = document.querySelectorAll('#skills .bar');
        bars.forEach(bar => {
            // Bar'ın üstündeki p.bar-title içindeki .percent span'ını bul
            const barTitle = bar.previousElementSibling;
            if (!barTitle) return;
            const percentSpan = barTitle.querySelector('.percent');
            if (!percentSpan) return;
            // Yüzde metnini al, örn "90%"
            const percentText = percentSpan.textContent.trim();
            // Yüzdelik değeri sayıya çevir
            const percentValue = parseInt(percentText);
            if (!isNaN(percentValue)) {
                // Bar içindeki dolgu elemanını seç
                const fill = bar.querySelector('.bar-fill');
                // Genişliği ayarla, transition animasyonlu olacak
                setTimeout(() => {
                    fill.style.width = percentValue + '%';
                }, 100); // küçük gecikme animasyonun başlaması için
            }
        });
    });
    
    // Buttons
    $(document).on('click', '.btn-link', function () {
        $(this).toggleClass('active');
    });

    // Team (team.html): sui dispositivi senza hover (smartphone/tablet) nome e ruolo
    // compaiono, con la stessa animazione dell'hover, quando la card arriva al centro
    // dello schermo durante lo scroll, e scompaiono quando esce. Su pc resta l'hover.
    // Senza JS o senza IntersectionObserver il CSS li mostra sempre (vedi .team-scroll-reveal).
    (function teamScrollReveal() {
        var grid = document.querySelector('.team-grid');
        if (!grid || !('IntersectionObserver' in window) ||
            !window.matchMedia('(hover: none)').matches) return;
        grid.classList.add('team-scroll-reveal');
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                e.target.classList.toggle('is-inview', e.isIntersecting);
            });
        }, { rootMargin: '-35% 0px -35% 0px' });   // fascia centrale dello schermo (30%)
        grid.querySelectorAll('.item').forEach(function (item) { io.observe(item); });
    }());
    
    
    
    
}());