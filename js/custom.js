// Four - Section - Slider ----------------
var owl = $('.four-section .owl-carousel');
owl.owlCarousel({
    items: 1,
    loop: true,
    margin: 10,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true
});
$('.play').on('click', function () {
    owl.trigger('play.owl.autoplay', [1000])
})
$('.stop').on('click', function () {
    owl.trigger('stop.owl.autoplay')
})



// Mobile - Menu ----------------
document.addEventListener(
    "DOMContentLoaded", () => {
        new Mmenu("#menu", {
            "offCanvas": {
                "position": "right-front"
            },
            "theme": "light",
            "iconbar": {
                "use": true,
                "top": [
                    "<a href='#/'><i class='fa fa-home'></i></a>",
                    "<a href='#/'><i class='fa fa-user'></i></a>"
                ],
                "bottom": [
                    "<a href='#/'><i class='fa-brands fa-twitter'></i></a>",
                    "<a href='#/'><i class='fa-brands fa-facebook-f'></i></a>",
                    "<a href='#/'><i class='fa-brands fa-linkedin-in'></i></a>"
                ]
            },
            "navbars": [
                {
                    "position": "top",
                    "content": [
                        "searchfield"
                    ]
                }
            ]
        });
    }
);


// Search - Input - Fild -----------------
$(document).ready(function () {
    $('.search-btn a .fa-magnifying-glass').click(function () {
        $('.search-fild').fadeIn();
        $('.search-btn a').addClass('active');
    })

    $('.search-btn a .fa-xmark').click(function () {
        $('.search-fild').fadeOut();
        $('.search-btn a').removeClass('active');
    })
})