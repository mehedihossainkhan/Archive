(function ($) {
    "use strict";

    /*=================================================================
        pre loader
    ==================================================================*/
    $('.js-preloader').preloadinator({
        animation: 'fadeOut',
        animationDuration: 400
    });


    /* Text Animation on Hero Area */
    $('#tech-tools').textition({
        animation: 'ease-out',
        map: {x: 200, y: 100, z: 0},
        autoplay: true,
        interval: 3,
        speed: 1
    });


    /*=================================================================
        Isotope initialization
    ==================================================================*/
    var $grid = $('.grid').isotope({
        // options
    });
// layout Isotope after each image loads
    $grid.imagesLoaded().progress(function () {
        $grid.isotope('layout');
    });

// filter items on button click
    $('.filter-button-group').on('click', 'button', function () {
        var filterValue = $(this).attr('data-filter');
        $grid.isotope({filter: filterValue});
    });

    /* checking active filter */
// change is-checked class on buttons
    var buttonGroups = document.querySelectorAll('.button-group');
    for (var i = 0, len = buttonGroups.length; i < len; i++) {
        var buttonGroup = buttonGroups[i];
        radioButtonGroup(buttonGroup);
    }

    function radioButtonGroup(buttonGroup) {
        buttonGroup.addEventListener('click', function (event) {
// only work with buttons
            if (!matchesSelector(event.target, 'button')) {
                return;
            }
            buttonGroup.querySelector('.active').classList.remove('active');
            event.target.classList.add('active');
        });
    }


    /*=================================================================
        Navbar fixed top
    ==================================================================*/
    $(document).ready(function () {

        var menu = $('.site-header nav');
        var origOffsetY = $('.hero-area').height();

        function scroll() {
            if ($(window).scrollTop() >= origOffsetY) {
                $('.site-header nav').addClass('fixed-top');

            } else {
                $('.site-header nav').removeClass('fixed-top');

            }
        }

        document.onscroll = scroll;

    });

    /*=================================================================
        Animate on scroll initialization
    ==================================================================*/
    AOS.init({
        once: true,
    });

})(jQuery);

