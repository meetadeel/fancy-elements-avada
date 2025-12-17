var FusionPageBuilder = FusionPageBuilder || {};

(function ($) {

    $(document).ready(function () {
        //To change the Autoplay Duration option on DOM
        function handleAutoplaySpeed() {
            var autoplay = $('#autoplay').val();
            var $speedOption = $('li[data-option-id="speed"]');

            if (autoplay === 'yes') {
                $speedOption.show();
            } else if (autoplay === 'no') {
                $speedOption.hide();
            }
        }

        if (typeof FusionPageBuilder.ParentElementView !== 'undefined') {
            FusionPageBuilder.fea_fancy_testimonial = FusionPageBuilder.ParentElementView.extend({

                /**
                * Runs after view DOM is patched.
                *
                * @since 2.0
                * @return {void}
                */
                afterPatch: function () {
                    // Trigger event if '#fb-preview' exists to render testimonials in the iframe.
                    var $fbPreview = $('#fb-preview');
                    if ($fbPreview.length) {
                        // Trigger the 'fusion-element-render-fea-testimonials' event within the iframe content.
                        $fbPreview[0].contentWindow.jQuery('body').trigger('fusion-element-render-fea-testimonials');
                    }
                    this._refreshJs();
                    handleAutoplaySpeed();
                },
            });
        }

        handleAutoplaySpeed();

        $(document).on('change', '#autoplay', handleAutoplaySpeed);

    });

}(jQuery));
