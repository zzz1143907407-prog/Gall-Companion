(function(){
  var order = ['buttons', 'cards', 'navigation', 'inputs', 'tags', 'icons', 'progress', 'overlays', 'avatars', 'misc'];
  var app = document.getElementById('app');
  var toc = document.getElementById('cl-toc');

  order.forEach(function(key){
    var s = window.CL_SECTIONS && window.CL_SECTIONS[key];
    if(!s) return;
    var sec = document.createElement('section');
    sec.className = 'cl-section';
    sec.id = 'sec-' + key;
    sec.innerHTML = '<div class="cl-section-head"><h2>' + s.title + '</h2><p>' + s.description + '</p></div>' +
      '<div class="cl-grid">' + s.html + '</div>';
    app.appendChild(sec);
    var a = document.createElement('a');
    a.href = '#sec-' + key;
    a.textContent = s.title;
    toc.appendChild(a);
  });

  window.clSelectSeg = function(btn){
    var seg = btn.parentNode;
    Array.prototype.forEach.call(seg.querySelectorAll('button'), function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
  };

  window.clSelectChip = function(btn){
    var row = btn.parentNode;
    Array.prototype.forEach.call(row.querySelectorAll('.chip'), function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
  };

  window.clToggleChip = function(btn){
    btn.classList.toggle('active');
  };

  window.clSelectNav = function(btn){
    var nav = document.getElementById('bottomnav');
    if(!nav) return;
    Array.prototype.forEach.call(nav.querySelectorAll('.nav-item'), function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
  };

  window.clOpenModal = function(html){
    var root = document.getElementById('modal-root');
    root.innerHTML = html;
    root.className = 'open';
  };

  window.clCloseModal = function(){
    var root = document.getElementById('modal-root');
    root.className = '';
    root.innerHTML = '';
  };

  window.clToast = function(msg, kind){
    var root = document.getElementById('toast-root');
    var el = document.createElement('div');
    el.className = 'toast ' + (kind || '');
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 2600);
  };
})();
