odoo.define('custom_website_builder.active_menu', function (require) {
    'use strict';

    var publicWidget = require('web.public.widget');

    publicWidget.registry.ActiveMenuHighlighter = publicWidget.Widget.extend({
        selector: 'header.s_caren_style #top_menu', // Nhắm chính xác vào menu của chúng ta

        /**
         * @override
         */
        start: function () {
            var self = this;
            var currentPath = window.location.pathname;

            // Chuẩn hóa URL hiện tại: xóa dấu / ở cuối nếu có (trừ khi nó là trang chủ "/")
            if (currentPath.length > 1 && currentPath.endsWith('/')) {
                currentPath = currentPath.slice(0, -1);
            }

            var $menuItems = this.$('.nav-item');
            // Luôn xóa class 'active' khỏi tất cả các mục trước khi xử lý
            $menuItems.removeClass('active');

            var found = false;
            // Lặp qua từng mục menu để tìm mục khớp chính xác
            $menuItems.find('a.nav-link').each(function () {
                var $link = $(this);
                var linkPath = $link.attr('href');

                // Bỏ qua các link không hợp lệ hoặc link anchor #
                if (!linkPath || linkPath === '#') {
                    return;
                }

                // Chuẩn hóa URL của link
                if (linkPath.length > 1 && linkPath.endsWith('/')) {
                    linkPath = linkPath.slice(0, -1);
                }

                // So sánh chính xác
                if (linkPath === currentPath) {
                    $link.closest('.nav-item').addClass('active');
                    found = true;
                    return false; // Dừng vòng lặp khi đã tìm thấy
                }
            });

            // Nếu không tìm thấy mục nào khớp và đang ở trang chủ, hãy active cho Home
            if (!found && currentPath === '/') {
                this.$('a.nav-link[href="/"]').closest('.nav-item').addClass('active');
            }

            return this._super.apply(this, arguments);
        },
    });

    return publicWidget.registry.ActiveMenuHighlighter;
});