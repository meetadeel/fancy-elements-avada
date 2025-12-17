jQuery(document).ready(function ($) {
    var carousels = {}; 
    var currentIndex = 0;

    function initializeCustomCarousel($carousel) {
        var carouselId = $carousel.attr('id') || 'carousel-' + Math.random().toString(36).substring(2);
        $carousel.attr('id', carouselId); 

        if (carousels[carouselId]) {
            clearInterval(carousels[carouselId].interval); 
        }
        var autoplay = $carousel.data('autoplay');
        var speed = $carousel.data('speed') || 3000;
        var items = $carousel.find('.fea-testimonial-item');
        var totalItems = items.length;

        function cleanupCarousel() {
            $carousel.find('.owl-dot').remove();
            items.hide();
        }

        function showCurrentItem(index) {
            items.hide();
            $(items[index]).fadeIn();
            $carousel.find('.owl-dot').removeClass('active');
            $carousel.find('.owl-dot[data-index="' + index + '"]').addClass('active');
        }

        function startAutoplay() {
            if (autoplay) {
                carousels[carouselId] = {
                    interval: setInterval(function () {
                        currentIndex = (currentIndex + 1) % totalItems;
                        showCurrentItem(currentIndex);
                    }, speed)
                };
            }
        }

        function createDots() {
            var dotsContainer = $('<div class="owl-dots"></div>');
            items.each(function (index) {
                var dot = $('<div class="owl-dot"></div>').attr('data-index', index);
                dotsContainer.append(dot);
            });
            $carousel.append(dotsContainer);
        }

        $(document).off('click', '.owl-dot').on('click', '.owl-dot', function () {
            currentIndex = $(this).data('index');
            showCurrentItem(currentIndex);
        });

        cleanupCarousel();
        createDots();
        showCurrentItem(currentIndex);
        startAutoplay();
    }

    $('.fea-testimonialv1').each(function() {
        initializeCustomCarousel($(this));
    });

    $(document).on('fusion-element-render-fea-testimonials', function () {
        $('.fea-testimonialv1').each(function () {
            $(this).find('.owl-dot').remove();
            $(this).find('.fea-testimonial-item').hide(); 
        });
        $('.fea-testimonialv1').each(function() {
            initializeCustomCarousel($(this));
        });
    });
});
