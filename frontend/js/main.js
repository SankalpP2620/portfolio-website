$(function() {
  // Smooth scrolling for nav links & header buttons
  $('a.nav-link, header a').on('click', function(e) {
    var target = $(this).attr('href');
    if (target && target.startsWith('#')) {
      e.preventDefault();
      $('html,body').animate({ scrollTop: $(target).offset().top - 70 }, 600);
    }
  });

  // Form handling: client-side validation + AJAX post
  $('#contactForm').on('submit', function(e) {
    e.preventDefault();
    $('#formStatus').text('').css('color','');

    const name = $('#name').val().trim();
    const email = $('#email').val().trim();
    const message = $('#message').val().trim();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      $('#formStatus').text('All fields are required.').css('color','red');
      return;
    }
    if (!emailRe.test(email)) {
      $('#formStatus').text('Please enter a valid email.').css('color','red');
      return;
    }

    $('#formStatus').text('Sending...');

    $.ajax({
      url: '/api/contact',
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify({ name, email, message }),
      success: function(res) {
        $('#formStatus').text('Thank you! Your message was sent.').css('color','green');
        $('#contactForm')[0].reset();
      },
      error: function() {
        $('#formStatus').text('Error sending message. Try again later.').css('color','red');
      }
    });
  });

  // year in footer
  $('#year').text(new Date().getFullYear());
});
