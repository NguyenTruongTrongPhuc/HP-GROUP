/** @odoo-module **/
import options from "@web_editor/js/editor/snippets.options";

//Advance config snippets
options.registry.AdvanceConfig = options.Class.extend({
    start() {
        this._super(...arguments);
        //Lấy Width của taget hiện tại
        const $input = this.$el.find('[data-name="customWidth"] input');
        const currentStyle = this.$target.attr("style") || "";
        const matched = currentStyle.match(/width\s*:\s*([^;]+);?/i);
        if (matched && matched[1]) {
            $input.val(matched[1].trim());
        }
    },
    applyOverlay(previewMode, widgetValue, params) {
        const $input = this.$el.find('[data-name="customOverlay"] input');
        let value = $input.val();

        // Lấy style hiện tại
        let style = this.$target.attr("style") || "";
        style = style.replace(/Margin\s*:[^;]+;?/gi, "").trim();

        // Nếu input rỗng → remove Margin
        if (!value) {
            this.$target.attr("style", style);
            return;
        }

        value = value.trim();
        if (/^\d+$/.test(value)) {
            value += '%';
        }

        if (style && !style.endsWith(";")) {
            style += ";";
        }
        style += ` filter:brightness(${value});`;

        this.$target.attr("style", style);
    },
    applyMargin(previewMode, widgetValue, params) {
        const $input = this.$el.find('[data-name="customMargin"] input');
        let value = $input.val();

        // Lấy style hiện tại
        let style = this.$target.attr("style") || "";
        style = style.replace(/Margin\s*:[^;]+;?/gi, "").trim();

        // Nếu input rỗng → remove Margin
        if (!value) {
            this.$target.attr("style", style);
            return;
        }

        value = value.trim();
        if (/^\d+$/.test(value)) {
            value += '%';
        }

        if (style && !style.endsWith(";")) {
            style += ";";
        }
        style += ` Margin:${value};`;

        this.$target.attr("style", style);
    },
    applyPadding(previewMode, widgetValue, params) {
        const $input = this.$el.find('[data-name="customPadding"] input');
        let value = $input.val();

        // Lấy style hiện tại
        let style = this.$target.attr("style") || "";
        style = style.replace(/Padding\s*:[^;]+;?/gi, "").trim();

        // Nếu input rỗng → remove Padding
        if (!value) {
            this.$target.attr("style", style);
            return;
        }

        value = value.trim();
        if (/^\d+$/.test(value)) {
            value += '%';
        }

        if (style && !style.endsWith(";")) {
            style += ";";
        }
        style += ` Padding:${value};`;

        this.$target.attr("style", style);
    },
    applyHeight(previewMode, widgetValue, params) {
        const $input = this.$el.find('[data-name="customHeight"] input');
        let value = $input.val();

        // Lấy style hiện tại
        let style = this.$target.attr("style") || "";
        style = style.replace(/height\s*:[^;]+;?/gi, "").trim();

        // Nếu input rỗng → remove height
        if (!value) {
            this.$target.attr("style", style);
            return;
        }

        value = value.trim();
        if (/^\d+$/.test(value)) {
            value += '%';
        }

        if (style && !style.endsWith(";")) {
            style += ";";
        }
        style += ` height:${value};`;

        this.$target.attr("style", style);
    },
    applyWidth(previewMode, widgetValue, params) {
        const $input = this.$el.find('[data-name="customWidth"] input');
        let value = $input.val();

        // Lấy style hiện tại
        let style = this.$target.attr("style") || "";
        style = style.replace(/width\s*:[^;]+;?/gi, "").trim();

        // Nếu input rỗng → remove width
        if (!value) {
            this.$target.attr("style", style);
            return;
        }

        value = value.trim();
        if (/^\d+$/.test(value)) {
            value += '%';
        }

        if (style && !style.endsWith(";")) {
            style += ";";
        }
        style += ` width:${value};`;

        this.$target.attr("style", style);
    },

})

// Column Snippets
options.registry.ColumnSnippet = options.Class.extend({
    addItem(previewMode, widgetValue, params) {
        const $lastItem = this.$target.find('.custom-snippet-item:last');
        if (!$lastItem.length) return;

        const $cloneItem = $lastItem.clone();
        this.$target.find('.row').append($cloneItem);
    },
});

options.registry.AdvanceCarousel = options.Class.extend({
    start() {
        this._super(...arguments);
        if (odoo.isWebsiteEditorActive && odoo.isWebsiteEditorActive()) {
            // Vô hiệu hóa nút indicators và arrows trong carousel
            const $indicators = this.$target.find('.carousel-indicators button, .carousel-indicators li');
            const $arrows = this.$target.find('.carousel-control-prev, .carousel-control-next');
            
            // Cách 1: Gán thuộc tính disabled
            $indicators.prop('disabled', true);
            $arrows.addClass('disabled').css('pointer-events', 'none');
            
            // Nếu cần hiệu ứng trực quan khi bị disable
            $indicators.css({
                'pointer-events': 'none',
            });
            
            return Promise.resolve();
        }
    },
});


options.registry.AdvanceBlock = options.Class.extend({
    start() {
        this._super(...arguments);

    },
});


options.registry.LinkSetter = options.Class.extend({
    // Gán sự kiện cho input
    events: {
        'input we-input[data-name="custom_link"] input': 'onChangeCustomLink',
    },

    // Hàm khởi tạo khi chọn block trong editor
    onBuilt: function () {
        this._super(...arguments);

        // Lấy href từ thẻ <a> bọc bên ngoài nếu có
        const $a = this.$target.parent("a");
        const href = $a.length ? $a.attr("href") : this.$target.data("custom-href");

        if (href) {
            // Gán lại giá trị vào input trong sidebar
            this.$el.find('we-input[data-name="custom_link"] input').val(href);
        }
    },

    // Khi user thay đổi giá trị trong input
    onChangeCustomLink: function (ev) {
        const href = ev.target.value.trim();

        // Lưu lại vào data attribute
        this.$target.data("custom-href", href);

        const $parentA = this.$target.parent("a");

        if (href) {
            if ($parentA.length === 0) {
                // Nếu chưa có <a>, bọc lại
                const $wrapper = $("<a>", {
                    href: href,
                    target: "_self",
                    "data-custom-href": href,
                });
                this.$target.wrap($wrapper);
            } else {
                // Nếu đã có <a>, cập nhật href
                $parentA.attr("href", href).attr("data-custom-href", href);
            }
        } else {
            // Nếu input trống => bỏ bọc <a> nếu có
            if ($parentA.length) {
                $parentA.replaceWith(this.$target);
            }
        }
    },
});
export default {
    ColumnSnippet: options.registry.ColumnSnippet,
    AdvanceConfig: options.registry.AdvanceConfig,
    AdvanceCarousel: options.registry.AdvanceCarousel,
    AdvanceBlock: options.registry.AdvanceBlock,
    LinkSetter: options.registry.LinkSetter,
};