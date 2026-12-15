$(function () {
  function show(el, msg) {
    var $e = $(el);
    $e.filter('input,select,textarea').toggleClass('bad', !!msg);
    $e.closest('.row').find('.err').first().text(msg || '');
    return !msg;
  }
  $('#reg').on('submit', function (ev) {
    var ok = true, v;
    v = $.trim($('#name').val());
    ok = show('#name', !v ? 'Enter your full name.' : !/^[A-Za-z .]{3,}$/.test(v) ? 'Use letters only, at least 3 characters.' : '') && ok;
    v = $.trim($('#email').val());
    ok = show('#email', !v ? 'Enter your email.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Enter a valid email address.' : '') && ok;
    v = $('#phone').val();
    ok = show('#phone', !/^[6-9]\d{9}$/.test(v) ? 'Enter a 10-digit mobile number.' : '') && ok;
    ok = show('#dob', !$('#dob').val() ? 'Select your date of birth.' : '') && ok;
    ok = show('#course', !$('#course').val() ? 'Select your course.' : '') && ok;
    ok = show('#year', !$('#year').val() ? 'Select your year.' : '') && ok;
    ok = show($('input[name=gender]').first(), !$('input[name=gender]:checked').length ? 'Select your gender.' : '') && ok;
    ok = show($('input[name="events[]"]').first(), !$('input[name="events[]"]:checked').length ? 'Choose at least one event.' : '') && ok;
    ok = show('#address', $.trim($('#address').val()).length < 5 ? 'Enter your address.' : '') && ok;
    if (!ok) { ev.preventDefault(); $('.bad').first().focus(); }
  });
});
