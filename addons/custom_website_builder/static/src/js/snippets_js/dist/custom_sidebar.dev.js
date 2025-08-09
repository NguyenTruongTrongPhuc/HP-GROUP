"use strict";

odoo.define('custom_website_builder.navigation_snippet', function (require) {
  'use strict';

  var publicWidget = require('web.public.widget');

  publicWidget.registry.LeandixNavigationSnippet = publicWidget.Widget.extend({
    selector: '.s_leandix_navigation',
    // Selector cho snippet của chúng ta
    events: {
      'click .sidebar-toggler-btn': '_onToggleSidebar',
      'click .sidebar-close-btn': '_onCloseSidebar',
      'click .leandix_sidebar_overlay': '_onCloseSidebar'
    },

    /**
     * @override
     */
    start: function start() {
      // Tìm các element bên trong chính snippet này, không ảnh hưởng đến snippet khác
      this.$sidebar = this.$el.find('.leandix_sidebar');
      this.$overlay = this.$el.find('.leandix_sidebar_overlay');
      return this._super.apply(this, arguments);
    },
    //--------------------------------------------------------------------------
    // Handlers
    //--------------------------------------------------------------------------

    /**
     * Mở sidebar
     * @private
     */
    _openSidebar: function _openSidebar() {
      this.$sidebar.addClass('open');
      this.$overlay.addClass('active');
    },

    /**
     * Đóng sidebar
     * @private
     */
    _closeSidebar: function _closeSidebar() {
      this.$sidebar.removeClass('open');
      this.$overlay.removeClass('active');
    },

    /**
     * Xử lý sự kiện click nút bật/tắt
     * @private
     */
    _onToggleSidebar: function _onToggleSidebar() {
      if (this.$sidebar.hasClass('open')) {
        this._closeSidebar();
      } else {
        this._openSidebar();
      }
    },

    /**
     * Xử lý sự kiện đóng
     * @private
     */
    _onCloseSidebar: function _onCloseSidebar() {
      this._closeSidebar();
    }
  });
  return publicWidget.registry.LeandixNavigationSnippet;
});
//# sourceMappingURL=custom_sidebar.dev.js.map
