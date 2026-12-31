
$(function () {

    // =============================================
    // 1. 変数定義
    // =============================================

    const $window = $(window);
    const $trigger = $('#menu-trigger');
    const $nav = $('#main-nav');

    const navOffsetTop = $nav.length ? $nav.offset().top : 0;


    // =============================================
    // 2. スクロール・読み込み時の共通処理
    // =============================================

    $window.on('scroll load', function () {

        const scroll = $window.scrollTop();
        const windowHeight = $window.height();
        const scrollBottom = scroll + windowHeight - 100;

        // A. ナビゲーションのSticky処理（PCのみ）
        if (window.matchMedia('(min-width: 768px)').matches) {

            if (scroll > navOffsetTop - 5) {
                $nav.addClass('sticky');
            } else {
                $nav.removeClass('sticky');
            }

        } else {
            $nav.removeClass('sticky');
        }


        // B. 各種アニメーション要素の表示判定
        $('.fade-in-up, .stagger-slide').each(function () {

            if (scrollBottom > $(this).offset().top) {
                $(this).addClass('is-show');
            }

        });


        // C. 円形アニメーションの開始
        $('.circle-container').each(function () {

            if (scrollBottom > $(this).offset().top) {
                $(this).find('.circle-line').addClass('is-active');
            }

        });

    });


    // =============================================
    // 3. ハンバーガーメニュー
    // =============================================

    $trigger.on('click', function () {

        $(this).toggleClass('active');
        $nav.toggleClass('active');

    });


    // メニューリンクをクリックしたら閉じる
    $nav.find('a').on('click', function () {

        $trigger.removeClass('active');
        $nav.removeClass('active');

    });


    // =============================================
    // 4. About us MOREボタン
    // =============================================

    $('.js-lead-slide').on('click', function () {

        $('.lead-txt-slide').stop().slideToggle();

        $(this).toggleClass('is-open');

        if ($(this).hasClass('is-open')) {

            $('.circle-text').text('CLOSE');

        } else {

            $('.circle-text').text('MORE');

        }

    });


    // =============================================
    // 5. Features アコーディオン
    // =============================================

    const $features = $('.section-features');

    // 画像・タイトルをクリック
    $features.find('.features-trigger').on('click', function () {

        const $item = $(this).closest('.features-item');

        // クリックした項目がすでに開いている場合は閉じる
        if ($item.hasClass('is-open')) {

            $item.removeClass('is-open');
            $(this).attr('aria-expanded', 'false');

            return;

        }

        // ほかの項目を閉じる
        $features.find('.features-item')
            .removeClass('is-open')
            .find('.features-trigger')
            .attr('aria-expanded', 'false');

        // クリックした項目を開く
        $item.addClass('is-open');

        $(this).attr('aria-expanded', 'true');

    });


    // 閉じるボタン
    $features.find('.features-close').on('click', function () {

        const $item = $(this).closest('.features-item');

        $item.removeClass('is-open');

        $item.find('.features-trigger')
            .attr('aria-expanded', 'false');

    });


});
