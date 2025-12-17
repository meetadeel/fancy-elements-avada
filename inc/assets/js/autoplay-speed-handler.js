jQuery(document).ready(function($) {
    function handleAutoplaySpeed() {
        var autoplay = $('#autoplay').val();
        console.log('Autoplay value:', autoplay); 

        if (autoplay === 'yes') {
            $('li[data-option-id="speed"]').show();
        } else if (autoplay === 'no') {
            $('li[data-option-id="speed"]').hide();
        }
    }

    function applyStateOnReopen() {
        const modalViewElement = $('[data-modal_view="element_settings"]');
        if (modalViewElement.length) {
            handleAutoplaySpeed(); 
        }
    }

    function observeDOMChanges() {
        const targetNode = document.body; 
        const config = { childList: true, subtree: true };

        const callback = function(mutationsList) {
            for (const mutation of mutationsList) {
                if (mutation.type === 'childList') {
                    applyStateOnReopen(); 
                }
            }
        };

        const observer = new MutationObserver(callback);
        observer.observe(targetNode, config);
    }

    $(document).on('change', '#autoplay', function() {
        handleAutoplaySpeed();
    });
    observeDOMChanges();
    applyStateOnReopen();
});
