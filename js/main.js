(function ($) {
    "use strict";

    // ------- Prealoder ------
    $(window).on('load', function () {
        $("#preloader").delay(300).fadeOut("slow");
    });

    // back-to-top
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 600) {
            $('.back-to-top').addClass("topbtn_hide");
        } else {
            $('.back-to-top').removeClass("topbtn_hide");
        }
    });
    $('.back-to-top').on('click', function (event) {
        event.preventDefault();
        $('html, body').animate({
            scrollTop: 0,
        }, 1500);
    });


    $(document).ready(function () {

        // hamburger_btn
        $('.hamburger_btn svg').on('click', function () {
            $('body').toggleClass('menu_toggled overflow-hidden');
        });

        // Toggle search input visibility on button click
        $('.header_search_btn').click(function (e) {
            e.stopPropagation(); // Prevent the click event from bubbling up to the document
            $(this).closest(".search_area").find('.search_input_wrap').toggle();
        });

        // Hide search area when clicking outside
        $(document).click(function (e) {
            if (!$(e.target).closest('.search_area').length) {
                $('.search_input_wrap').hide();
            }
        });

        //  dropdown_wrap
        $(document).ready(function () {
            $('.dropdown_btn').click(function (e) {

                // Close other dropdowns by removing the "active" class from other .dropdown_wrap elements
                $('.dropdown_wrap').not($(this).closest(".dropdown_wrap")).removeClass("active");

                // Toggle the "active" class on the current dropdown_wrap
                $(this).closest(".dropdown_wrap").toggleClass("active");
            });


        });

        // dropdown_links
        $('.dropdown_links').click(function (e) {
            $('.dropdown_links').not(this).removeClass("active");
            $(this).toggleClass("active");
        });

        // checkbox 
        $(".checkbox").click(function () {
            $(this).toggleClass("active");
        });

        // radio_box
        $(".radio_box").click(function () {
            $(this).closest(".accordion").find('.radio_box').not(this).removeClass("active");
            $(this).addClass("active");
        });


        $('.btn-minuse').on('click', function () {
            let inputField = $(this).parent().siblings('input');
            let currentValue = parseInt(inputField.val());

            if (currentValue > 1) {
                inputField.val(currentValue - 1);
            }
        });

        $('.btn-pluss').on('click', function () {
            let inputField = $(this).parent().siblings('input');
            inputField.val(parseInt(inputField.val()) + 1);
        });

        // ================== Sliders ================= //
        // slider1
        $(".slider1").owlCarousel({
            loop: true,
            nav: true,
            dots: false,
            autoplay: false,
            autoWidth: true,
            navText: [
                '<img src="./img/arrow_left.svg" class="slider_arrow arrow arrow_left" alt="arrow_left">',
                '<img src="./img/arrow_right.svg" class="slider_arrow arrow_right" alt="arrow_right">',
            ],
        });
        $(".review_slider").owlCarousel({
            loop: true,
            nav: false,
            dots: true,
            items: 3,
            center: true,
            responsive: {
                0: {
                    items: 1
                },
                768: {
                    items: 3,
                    margin: 15,
                },
                1000: {
                    items: 3,
                }
            }
        });
        $(document).ready(function(){
            $('.product-slider').owlCarousel({
               loop: true,
                    items: 1,
                    slideSpeed: 2000,
                    autoplay: false,
                    thumbs: true,
                    thumbImage: true,
                    thumbContainerClass: 'owl-thumbs',
                    thumbItemClass: 'owl-thumb-item',
                    dots: false,
               });
            });

        // single page image gallery
        // function syncSlider() {
        //     var sync1 = $("#sync1");
        //     var sync2 = $("#sync2");
        //     var slidesPerPage = 4; //globaly define number of elements per page
        //     var syncedSecondary = true;

        //     sync1.owlCarousel({
        //         items: 1,
        //         slideSpeed: 2000,
        //         autoplay: false,
        //         nav: true,
        //         loop: true,
        //         dots: false,
        //         responsiveRefreshRate: 200,
        //         navText: [
        //             '<img src="./img/Slider_arrow_left.svg" alt="product_slider_arrow">',
        //             '<img src="./img/Slider_arrow_right.svg" alt="product_slider_arrow">',
        //         ],
        //     }).on('changed.owl.carousel', syncPosition);

        //     sync2.on('initialized.owl.carousel', function () {
        //         sync2.find(".owl-item").eq(0).addClass("current");
        //     })
        //         .owlCarousel({
        //             items: slidesPerPage,
        //             smartSpeed: 200,
        //             margin: 15,
        //             slideSpeed: 500,
        //             dots: false,
        //             slideBy: 1,
        //             items: 4,
        //             responsiveRefreshRate: 100,
        //             responsive: {
        //                 0: {
        //                     items: 3,
        //                 },
        //                 768: {
        //                     items: 4,
        //                 },
        //                 992: {
        //                     items: 4,
        //                 }
        //             }

        //         }).on('changed.owl.carousel', syncPosition2);

        //     function syncPosition(el) {
        //         var count = el.item.count - 1;
        //         var current = Math.round(el.item.index - (el.item.count / 2) - .5);

        //         if (current < 0) {
        //             current = count;
        //         }
        //         if (current > count) {
        //             current = 0;
        //         }

        //         sync2.find(".owl-item").removeClass("current").eq(current).addClass("current");
        //         var onscreen = sync2.find('.owl-item.active').length - 1;
        //         var start = sync2.find('.owl-item.active').first().index();
        //         var end = sync2.find('.owl-item.active').last().index();

        //         if (current > end) {
        //             sync2.data('owl.carousel').to(current, 100, true);
        //         }
        //         if (current < start) {
        //             sync2.data('owl.carousel').to(current - onscreen, 100, true);
        //         }
        //     }
        //     function syncPosition2(el) {
        //         if (syncedSecondary) {
        //             var number = el.item.index;
        //             sync1.data('owl.carousel').to(number, 100, true);
        //         }
        //     }
        //     sync2.on("click", ".owl-item", function (e) {
        //         e.preventDefault();
        //         var number = $(this).index();
        //         sync1.data('owl.carousel').to(number, 300, true);
        //     });
        // }
        // syncSlider();
        // ================== Sliders ================= //

        

        $('.nice-select').niceSelect();


    });

})(jQuery);