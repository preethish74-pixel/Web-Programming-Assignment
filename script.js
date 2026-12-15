$(function () {
  // mobile menu
  $('#menuBtn').on('click', function () { $('nav ul').toggleClass('open'); });
  // typing effect
  var roles = ['CSE student', 'Java and Python developer', 'Problem solver', 'Sports enthusiast'], r = 0, c = 0, del = false;
  function type() {
    var t = roles[r];
    $('#typed').text(t.substring(0, c));
    if (!del && c < t.length) { c++; setTimeout(type, 90); }
    else if (!del) { del = true; setTimeout(type, 1200); }
    else if (c > 0) { c--; setTimeout(type, 45); }
    else { del = false; r = (r + 1) % roles.length; setTimeout(type, 300); }
  }
  if ($('#typed').length) type();
  // skill bars
  setTimeout(function () { $('.fill').each(function () { $(this).css('width', $(this).data('w') + '%'); }); }, 200);
  // contact validation
  $('#cform').on('submit', function (ev) {
    ev.preventDefault();
    var ok = true;
    $(this).find('input,textarea').each(function () {
      var v = $.trim($(this).val()), msg = '';
      if (!v) msg = 'This field is required.';
      else if (this.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = 'Enter a valid email address.';
      $(this).toggleClass('bad', !!msg).siblings('.err').text(msg);
      if (msg) ok = false;
    });
    if (ok) { $('#ok').text('Thanks, ' + $.trim($('#n').val()) + '. Your message is ready to send.').show(); this.reset(); }
  });
});
