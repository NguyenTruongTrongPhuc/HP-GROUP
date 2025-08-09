# -*- coding: utf-8 -*-
{
    'name': 'Custom Website Builder',
    'version': '1.0',
    'summary': 'Advance Website Builder',
    'description': """
        Advance Website Builder
    """,
    'depends': ['website','web_editor','web'],
    'data': [
        # content
        'views/content/content_block_snippets.xml',
        'views/content/content_custom_snippet.xml',
        'views/content/snippets_options.xml',
        'views/content/navigation_snippet.xml',
        'views/content/hero_snippet.xml',
        'views/content/features_snippet.xml',
        'views/content/about_us_snippet.xml',
        'views/content/advanced_features_snippet.xml',
        'views/content/services_grid_snippet.xml',
        'views/content/parallax_stats_snippet.xml',
        'views/content/projects_grid_snippet.xml',
        'views/content/solutions_snippet.xml',
        'views/content/cta_banner_snippet.xml',
        'views/content/testimonials_snippet.xml',
        'views/content/contact_form_snippet.xml',
        'views/content/blog_carousel_snippet.xml',
        'views/content/footer_snippet.xml',
        'views/content/about_banner_snippet.xml',
        'views/content/specialized_services_snippet.xml',
        'views/content/about_features_snippet.xml',
        'views/content/logo_scroller_snippet.xml',
        'views/content/team_carousel_snippet.xml',
        'views/content/services_full_grid_snippet.xml',
        'views/content/service_detail_page_snippet.xml',
        'views/content/product_grid_snippet.xml',
        'views/content/single_product_page_snippet.xml',
        # 'views/content/homepage_main_snippet.xml',
        
        # template
        'views/template/templates_snippets_options.xml',
        'views/template/website_templates.xml',
        'views/template/theme_overrides.xml',
    ],
    'assets': {
        'web.assets_frontend': [
            'custom_website_builder/static/src/css/custom_navbar.css',
            '/custom_website_builder/static/src/css/snippets_css/custom_snippet.css',
            '/custom_website_builder/static/src/css/snippets_css/inline_option.css',
            'custom_website_builder/static/src/css/custom_sidebar.css',
            'custom_website_builder/static/src/js/snippets_js/custom_sidebar.js',
            'custom_website_builder/static/src/css/custom_sections.css',
            'custom_website_builder/static/src/css/additional_sections.css',
            'custom_website_builder/static/src/js/snippets_js/active_menu.js',
        ],
        'website.assets_wysiwyg': [
            'custom_website_builder/static/src/js/snippets_js/options_function.js',
        ],
    },
    
    'application': True,
    'installable': True,
}