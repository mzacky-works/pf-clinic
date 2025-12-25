document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.getElementById('hamburger');
    const nav = document.querySelector('.sp-nav');
    const menuItems = document.querySelectorAll('.sp-nav li a');
    const closeButton = document.querySelector('.close'); // 「閉じる」ボタンの要素を選択

    // ハンバーガーメニューのトグル
    hamburger.addEventListener('click', function () {
        nav.classList.toggle('toggle');  // メニューの表示・非表示を切り替え
    });

    // 「閉じる」ボタンをクリックしたときにメニューを閉じる
    if (closeButton) {
        closeButton.addEventListener('click', function () {
            nav.classList.remove('toggle');  // メニューを閉じる
        });
    }

    // 各メニューアイテムをクリックしたときにメニューを閉じる
    menuItems.forEach(function (item) {
        item.addEventListener('click', function () {
            nav.classList.remove('toggle');  // メニューを閉じる
        });
    });
});


// jQuery部分
$(function() {
    const hum = $('#hamburger, .close')
    const nav = $('.sp-nav')
    hum.on('click', function(){
        nav.toggleClass('toggle');
    });
});
