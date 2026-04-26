$(function () {

  var times = [
    { time: '8:00',  period: 'AM' }, { time: '8:30',  period: 'AM' },
    { time: '9:00',  period: 'AM' }, { time: '9:30',  period: 'AM' },
    { time: '10:00', period: 'AM' }, { time: '10:30', period: 'AM' },
    { time: '11:00', period: 'AM' }, { time: '11:30', period: 'AM' },
    { time: '12:00', period: 'PM' }, { time: '12:30', period: 'PM' },
    { time: '1:00',  period: 'PM' }, { time: '1:30',  period: 'PM' },
    { time: '2:00',  period: 'PM' }, { time: '2:30',  period: 'PM' },
    { time: '3:00',  period: 'PM' }, { time: '3:30',  period: 'PM' },
  ];

  var selected = null;
  var booked   = [];
  var filter   = 'all';

  function renderSlots() {
    var $g = $('#slots-grid');
    $g.empty();

    $.each(times, function (i, t) {
      var isB  = booked.indexOf(i) !== -1;
      var isS  = selected === i;
      var state = isB ? 'booked' : isS ? 'selected' : 'available';

      if (filter !== 'all' && filter !== state && !(filter === 'available' && isS)) return;

      var status = isB ? 'Booked' : isS ? 'Selected' : 'Open';

      $g.append(
        '<div class="slot' + (isB ? ' booked' : '') + (isS ? ' selected' : '') + '" data-idx="' + i + '">' +
          '<div class="slot-time">'   + t.time   + '</div>' +
          '<div class="slot-period">' + t.period + '</div>' +
          '<div class="slot-status">' + status   + '</div>' +
        '</div>'
      );
    });
  }

  function renderBookings() {
    var $c = $('#bookings-container');
    $c.empty();

    if (!booked.length) {
      $c.html('<div class="empty-state">No bookings yet</div>');
      return;
    }

    var sorted = booked.slice().sort(function (a, b) { return a - b; });

    $.each(sorted, function (_, idx) {
      var t = times[idx];
      $c.append(
        '<div class="booked-item">' +
          '<div>' +
            '<span class="booked-item-time">'   + t.time   + '</span>' +
            '<span class="booked-item-period">' + t.period + '</span>' +
          '</div>' +
          '<button class="cancel-btn" data-idx="' + idx + '">Cancel</button>' +
        '</div>'
      );
    });
  }

  function updateStats() {
    $('#stat-available').text(times.length - booked.length);
    $('#stat-booked').text(booked.length);
  }

  $('#slots-grid').on('click', '.slot', function () {
    var idx = parseInt($(this).data('idx'));
    if (booked.indexOf(idx) !== -1) return;

    selected = selected === idx ? null : idx;
    $('#book-btn').prop('disabled', selected === null);
    renderSlots();
  });

  $('#book-btn').on('click', function () {
    if (selected === null || booked.indexOf(selected) !== -1) return;

    booked.push(selected);
    selected = null;
    $('#book-btn').prop('disabled', true);

    renderSlots();
    renderBookings();
    updateStats();
  });

  $('#clear-btn').on('click', function () {
    selected = null;
    $('#book-btn').prop('disabled', true);
    renderSlots();
  });

  $('#bookings-container').on('click', '.cancel-btn', function () {
    var idx = parseInt($(this).data('idx'));
    booked = $.grep(booked, function (v) { return v !== idx; });

    renderSlots();
    renderBookings();
    updateStats();
  });

  $('.filter-btn').on('click', function () {
    filter = $(this).data('filter');
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');

    if (filter === 'booked' && selected !== null) {
      selected = null;
      $('#book-btn').prop('disabled', true);
    }

    renderSlots();
  });

  renderSlots();
  updateStats();

});
