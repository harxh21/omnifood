$(function () {
  var $window = $(window);
  var $topbar = $(".topbar");
  var $animated = $("[data-animate]");
  var stickyOffset = 80;
  var scrollOffset = 60;

  $("html").addClass("js");

  $animated.each(function () {
    var delay = $(this).data("delay");
    if (delay) {
      $(this).css("transition-delay", delay + "ms");
    }
  });

  function toggleSticky() {
    $topbar.toggleClass("topbar--sticky", $window.scrollTop() > stickyOffset);
  }

  function revealOnScroll() {
    var triggerLine = $window.scrollTop() + $window.height() * 0.88;
    $animated.not(".is-visible").each(function () {
      if ($(this).offset().top < triggerLine) {
        $(this).addClass("is-visible");
      }
    });
  }

  function onScroll() {
    toggleSticky();
    revealOnScroll();
  }

  $window.on("scroll resize", onScroll);
  onScroll();

  $('a[href^="#"]').on("click", function (event) {
    var target = this.getAttribute("href");
    if (target.length < 2 || !$(target).length) {
      return;
    }
    event.preventDefault();
    var top = target === "#top" ? 0 : $(target).offset().top - scrollOffset;
    $("html, body").stop().animate({ scrollTop: top }, 700);
    $("#nav-toggle").prop("checked", false);
  });

  $("#contact-form").on("submit", function (event) {
    event.preventDefault();
    var $form = $(this);
    var $feedback = $("#form-feedback");
    var valid = true;

    $form.find("[required]").each(function () {
      var $field = $(this);
      var value = $.trim($field.val());
      var isEmail = $field.attr("type") === "email";
      var ok = value !== "" && (!isEmail || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
      $field.toggleClass("is-invalid", !ok);
      if (!ok) {
        valid = false;
      }
    });

    if (!valid) {
      $feedback.addClass("form__feedback--error").text("Please fill in your name, a valid email and a message.").hide().fadeIn(300);
      return;
    }

    $feedback.removeClass("form__feedback--error").text("Thank you! We will get back to you soon.").hide().fadeIn(400);
    $form[0].reset();
  });

  $("#contact-form").on("input", ".is-invalid", function () {
    $(this).removeClass("is-invalid");
  });
});
