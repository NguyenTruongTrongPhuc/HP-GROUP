odoo.define('custom_website_builder.solutions_animation', function (require) {
    'use strict';

    var publicWidget = require('web.public.widget');

    publicWidget.registry.SolutionsSnippetAnimation = publicWidget.Widget.extend({
        selector: '.s_solutions',
        start: function () {
            var res = this._super.apply(this, arguments);
            if (window.IntersectionObserver) {
                var observer = new IntersectionObserver(this._onIntersection.bind(this), { threshold: 0.1 });
                this.$('.solution_item').each(function () {
                    observer.observe(this);
                });
            } else {
                // Fallback for older browsers
                this.$('.solution_item').addClass('is-visible');
            }
            return res;
        },

        _onIntersection: function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    $(entry.target).addClass('is-visible');
                    observer.unobserve(entry.target); // Stop observing once it's visible
                }
            });
        },
    });

    return publicWidget.registry.SolutionsSnippetAnimation;
});