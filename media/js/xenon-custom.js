/**
 * Xenon sidebar — Theme by www.laborator.co
 */
(function ($) {
  'use strict';

  const $sidebar = $('.sidebar-menu');
  const $menu = $sidebar.find('.main-menu');
  const $navbar = $('.user-info-navbar');
  const duration = 0.2;
  const itemDelay = 150;

  $(function () {
    lozad().observe();
    $navbar.find('.user-info-menu > li').css('minHeight', $navbar.outerHeight() - 1);

    const desktop = $(window).width() >= 991 && !$sidebar.hasClass('collapsed');
    let resizeTimer;
    $(window).on('resize', function () {
      const width = $(window).width();
      if (desktop && width >= 768) $sidebar.toggleClass('collapsed', width < 991);
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (width >= 768 && width < 991) $sidebar.addClass('collapsed');
      }, 200);
    });

    $('[data-toggle="sidebar"]').on('click', function (event) {
      event.preventDefault();
      $sidebar.toggleClass('collapsed');
      const menus = $menu.find('.has-sub.expanded > ul');
      if ($sidebar.hasClass('collapsed')) menus.attr('style', '');
      else menus.show();
    });

    $('[data-toggle="mobile-menu"]').on('click', function (event) {
      event.preventDefault();
      $menu.toggleClass('mobile-is-visible');
    });

    $menu.find('.has-sub > a').on('click', function (event) {
      event.preventDefault();
      const item = $(this).parent();
      const sub = item.children('ul');
      if ($sidebar.hasClass('toggle-others')) {
        item.siblings('.expanded, .opened').each(function () {
          collapse($(this), $(this).children('ul'));
        });
      }
      if (item.is('.expanded, .opened')) collapse(item, sub);
      else expand(item, sub);
    });

    $menu.on('click', '.has-sub', function () {
      const current = $(this).find('ul');
      const menus = $(this).hasClass('expanded') ? $menu.find('.has-sub ul').not(current[0]) : current;
      setTimeout(() => menus.attr('style', ''), 300);
    });

    $menu.find('a.smooth').on('click', function (event) {
      event.preventDefault();
      $menu.find('li').removeClass('active');
      $(this).parent().addClass('active');
      $menu.toggleClass('mobile-is-visible');
      const target = document.getElementById(this.getAttribute('href').slice(1));
      if (target) $('html, body').animate({ scrollTop: $(target).offset().top - 30 }, 500, 'swing');
    });
  });

  function expand(item, sub) {
    if (item.data('busy') || $sidebar.hasClass('collapsed')) return;
    item.addClass('expanded').data('busy', true);
    const height = sub.show().outerHeight();
    const children = sub.children().addClass('is-hidden');
    TweenMax.to(sub.height(0), duration, {
      css: { height },
      onComplete: () => sub.height('')
    });

    clearTimeout(item.data('cleanup'));
    setTimeout(function () {
      children.addClass('is-shown');
      const transition = parseFloat(children.first().css('transition-duration'));
      const delay = parseFloat(children.last().css('transition-delay'));
      const wait = transition && delay ? (transition + delay) * 1000 : itemDelay * children.length;
      item.data('cleanup', setTimeout(() => children.removeClass('is-hidden is-shown'), wait));
      item.data('busy', false);
    }, 0);
  }

  function collapse(item, sub) {
    if (item.data('busy')) return;
    item.removeClass('expanded').data('busy', true);
    const children = sub.children().addClass('hidden-item');
    TweenMax.to(sub, duration, {
      css: { height: 0 },
      onComplete: function () {
        item.data('busy', false).removeClass('opened');
        sub.attr('style', '').hide();
        children.removeClass('hidden-item');
      }
    });
  }
})(jQuery);
