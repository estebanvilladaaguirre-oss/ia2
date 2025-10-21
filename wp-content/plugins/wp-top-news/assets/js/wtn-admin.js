(function($) {

    // USE STRICT
    "use strict";

    function initColorPicker(widget) {
        widget.find('.wtn-color-picker').not('[id*="__i__"]').wpColorPicker({
            change: _.throttle(function() {
                $(this).trigger('change');
            }, 3000)
        });
    }

    function wtnRssWidgetFormUpdate(event, widget) {
        initColorPicker(widget);
    }

    $(document).on('widget-added widget-updated', wtnRssWidgetFormUpdate);

    $(document).ready(function() {
        $('.widget-inside:has(.wtn-color-picker)').each(function() {
            initColorPicker($(this));
        });
    });

    var wbgColorPicker = [
        '#wtn_ticker_label_bg_color',
        '#wtn_ticker_label_font_color',
        '#wtn_ticker_content_bg_color',
        '#wtn_ticker_content_font_color',
        '#wtn_ticker_content_border_color'
    ];

    $.each(wbgColorPicker, function(index, value) {
        $(value).wpColorPicker();
    });

    $('.icp').iconpicker();

    $('.wtn-closebtn').on('click', function() {
        this.parentElement.style.display = 'none';
    });

})(jQuery);