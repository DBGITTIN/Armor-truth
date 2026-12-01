/**
 * Layered contender portrait. Images are drawn with <canvas> from <img>
 * elements so the page still works from file:// (no fetch).
 *
 * Hair-hide masks are white where the helmet covers the hair and
 * transparent everywhere else. destination-out punches those pixels out
 * of the body before the helmet is drawn. Braids outside the mask stay.
 */
(function (root) {
  var AOT = root.AOT = root.AOT || {};
  var images = {};

  function load(src) {
    var rec = images[src];
    if (rec) return rec;
    var img = new Image();
    rec = { img: img, ready: false, failed: false, waiters: [] };
    img.onload = function () {
      rec.ready = true;
      rec.waiters.splice(0).forEach(function (fn) { fn(); });
    };
    img.onerror = function () {
      rec.failed = true;
      rec.waiters.splice(0).forEach(function (fn) { fn(); });
    };
    img.src = src;
    images[src] = rec;
    return rec;
  }

  function whenReady(srcs, done) {
    var left = srcs.length;
    if (!left) { done(); return; }
    srcs.forEach(function (src) {
      var rec = load(src);
      function one() {
        left -= 1;
        if (left === 0) done();
      }
      if (rec.ready || rec.failed) one();
      else rec.waiters.push(one);
    });
  }

  function paint(canvas, plan) {
    var ctx = canvas.getContext("2d");
    var w = canvas.width;
    var h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    var byRole = {};
    plan.layers.forEach(function (layer) { byRole[layer.role] = layer; });

    function readyImage(role) {
      var layer = byRole[role];
      if (!layer) return null;
      var rec = load(layer.src);
      return rec.ready ? rec.img : null;
    }

    function draw(role) {
      var img = readyImage(role);
      if (img) ctx.drawImage(img, 0, 0, w, h);
    }

    draw("cloak-back");
    var body = readyImage("body");
    var mask = readyImage("hair-hide");
    if (body && mask) {
      var off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      var octx = off.getContext("2d");
      octx.drawImage(body, 0, 0, w, h);
      octx.globalCompositeOperation = "destination-out";
      octx.drawImage(mask, 0, 0, w, h);
      ctx.drawImage(off, 0, 0);
    } else if (body) {
      ctx.drawImage(body, 0, 0, w, h);
    }
    draw("cloak-front");
    draw("sabatons");
    draw("helmet");
  }

  function mount(plan, opts) {
    opts = opts || {};
    var size = opts.size || "hero";
    var scale = size === "thumb" ? 0.25 : (size === "avatar" ? 0.34 : 1);
    var frame = AOT.dom.el("div", { class: "portrait-frame portrait-" + size });
    var canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(plan.width * scale));
    canvas.height = Math.max(1, Math.round(plan.height * scale));
    canvas.className = "portrait-canvas";
    if (opts.decorative) {
      canvas.setAttribute("aria-hidden", "true");
    } else {
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", opts.alt || "Contender");
    }
    frame.append(canvas);
    var srcs = plan.layers.map(function (layer) { return layer.src; });
    var waiting = srcs.some(function (src) {
      var rec = load(src);
      return !rec.ready && !rec.failed;
    });
    if (!waiting) paint(canvas, plan);
    else whenReady(srcs, function () { if (canvas.isConnected) paint(canvas, plan); });
    return frame;
  }

  AOT.portrait = { mount: mount };
})(typeof globalThis !== "undefined" ? globalThis : this);
