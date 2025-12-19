$(window).on('load', function(){
    initMobileMenu();
    initSubscribePopup();
    initScrollUpButton();
});

$(window).on('scroll', function() {
    toggleScrollUpButton();
});

function toggleScrollUpButton() {
    var TOP_OFFSET = 400;
    if ($('html').scrollTop() > $(window).height() - TOP_OFFSET) {
        $('#scrollUpArrow').addClass('visible');
    }
    else {
        $('#scrollUpArrow').removeClass('visible');
    }
}

function initMobileMenu() {
    $('#menuButton').on('click', function() {
        $('#menuButton').toggleClass('active');
        $('#menuContainer').toggleClass('active');
    });
}

// Прокрутка вверх по кнопке
function initScrollUpButton() {
    $('#scrollUpArrow').on('click', function() {
        $('html, body').animate({
            scrollTop: 0
        }, 800);
    });
}

function initSubscribePopup() {
    // Открытие по кнопке Подписаться
    $('#subscribePopupButton').on('click', function() {
        openPopup();
    });
    
    // На крестик
    $('#closeButton').on('click', function() {
        closePopup();
    });
    
    // Закрытие по клику на темный фон
    $('#overlay').on('click', function() {
        closePopup();
    });
    
    // Предотвращаем закрытие по клику на попап
    $('#popupWindow').on('click', function(e) {
        e.stopPropagation();
    });
}

// Открыть попап
function openPopup() {
    $('#overlay').addClass('visible');
    $('#popupWindow').addClass('visible');
}

// Закрыть попап
function closePopup() {
    $('#overlay').removeClass('visible');
    $('#popupWindow').removeClass('visible');
}