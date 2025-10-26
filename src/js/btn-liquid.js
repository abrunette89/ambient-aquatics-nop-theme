// Vanilla JS port of the CodePen liquid button (waaark)
(function () {
  try {
    if (typeof window === "undefined") return;
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    // Config
    var points = 8,
      viscosity = 20,
      mouseDist = 70,
      damping = 0.05,
      showIndicators = false,
      mouseX = 0,
      mouseY = 0,
      mouseLastX = 0,
      mouseLastY = 0,
      mouseDirectionX = 0,
      mouseDirectionY = 0,
      mouseSpeedX = 0,
      mouseSpeedY = 0,
      rafID = null;

    // hold per-button state
    var instances = [];

    function mouseDirection(e) {
      if (mouseX < e.pageX) mouseDirectionX = 1;
      else if (mouseX > e.pageX) mouseDirectionX = -1;
      else mouseDirectionX = 0;

      if (mouseY < e.pageY) mouseDirectionY = 1;
      else if (mouseY > e.pageY) mouseDirectionY = -1;
      else mouseDirectionY = 0;

      mouseX = e.pageX;
      mouseY = e.pageY;
    }

    function mouseSpeed() {
      mouseSpeedX = mouseX - mouseLastX;
      mouseSpeedY = mouseY - mouseLastY;

      mouseLastX = mouseX;
      mouseLastY = mouseY;

      setTimeout(mouseSpeed, 50);
    }

    function Point(x, y, level) {
      this.x = this.ix = 50 + x;
      this.y = this.iy = 50 + y;
      this.vx = 0;
      this.vy = 0;
      this.cx1 = 0;
      this.cy1 = 0;
      this.cx2 = 0;
      this.cy2 = 0;
      this.level = level;
    }

    Point.prototype.move = function (instance) {
      this.vx += (this.ix - this.x) / (viscosity * this.level);
      this.vy += (this.iy - this.y) / (viscosity * this.level);

      // compute mouse relative to this instance's canvas/container
      var rect = instance.container.getBoundingClientRect();
      var relMouseX = mouseX - rect.left;
      var relMouseY = mouseY - rect.top;

      var dx = this.ix - relMouseX,
        dy = this.iy - relMouseY;
      var relDist = 1 - Math.sqrt(dx * dx + dy * dy) / mouseDist;

      if (
        (mouseDirectionX > 0 && relMouseX > this.x) ||
        (mouseDirectionX < 0 && relMouseX < this.x)
      ) {
        if (relDist > 0 && relDist < 1) {
          this.vx = (mouseSpeedX / 4) * relDist;
        }
      }
      this.vx *= 1 - damping;
      this.x += this.vx;

      if (
        (mouseDirectionY > 0 && relMouseY > this.y) ||
        (mouseDirectionY < 0 && relMouseY < this.y)
      ) {
        if (relDist > 0 && relDist < 1) {
          this.vy = (mouseSpeedY / 4) * relDist;
        }
      }
      this.vy *= 1 - damping;
      this.y += this.vy;
    };

    function addPoints(x, y) {
      pointsA.push(new Point(x, y, 1));
      pointsB.push(new Point(x, y, 2));
    }

    function renderCanvas(instance) {
      // per-instance render (called via RAF per instance)
      instance.rafID = requestAnimationFrame(function () {
        renderCanvas(instance);
      });

      var ctx = instance.ctx;
      var canvas = instance.canvas;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (var i = 0; i <= instance.pointsA.length - 1; i++) {
        instance.pointsA[i].move(instance);
        instance.pointsB[i].move(instance);
      }

      var rect = instance.container.getBoundingClientRect();
      var gradientX = Math.min(Math.max(mouseX - rect.left, 0), canvas.width);
      var gradientY = Math.min(Math.max(mouseY - rect.top, 0), canvas.height);
      var distance =
        Math.sqrt(
          Math.pow(gradientX - canvas.width / 2, 2) +
            Math.pow(gradientY - canvas.height / 2, 2)
        ) /
        Math.sqrt(
          Math.pow(canvas.width / 2, 2) + Math.pow(canvas.height / 2, 2)
        );

      var gradient = ctx.createRadialGradient(
        gradientX,
        gradientY,
        300 + 300 * distance,
        gradientX,
        gradientY,
        0
      );
      gradient.addColorStop(0, "#102ce5");
      gradient.addColorStop(1, "#E406D6");

      var groups = [instance.pointsA, instance.pointsB];

      for (var j = 0; j <= 1; j++) {
        var pts = groups[j];

        if (j == 0) {
          ctx.fillStyle = "#1CE2D8";
        } else {
          ctx.fillStyle = gradient;
        }

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);

        for (var i = 0; i < pts.length; i++) {
          var p = pts[i];
          var nextP = pts[i + 1];
          var val = 30 * 0.552284749831;

          if (nextP != undefined) {
            p.cx1 = (p.x + nextP.x) / 2;
            p.cy1 = (p.y + nextP.y) / 2;
            p.cx2 = (p.x + nextP.x) / 2;
            p.cy2 = (p.y + nextP.y) / 2;

            ctx.bezierCurveTo(p.x, p.y, p.cx1, p.cy1, p.cx1, p.cy1);
          } else {
            nextP = pts[0];
            p.cx1 = (p.x + nextP.x) / 2;
            p.cy1 = (p.y + nextP.y) / 2;

            ctx.bezierCurveTo(p.x, p.y, p.cx1, p.cy1, p.cx1, p.cy1);
          }
        }

        ctx.fill();
      }

      if (showIndicators) {
        ctx.fillStyle = "#000";
        ctx.beginPath();
        for (var i = 0; i < instance.pointsA.length; i++) {
          var p = instance.pointsA[i];
          ctx.rect(p.x - 1, p.y - 1, 2, 2);
        }
        ctx.fill();

        ctx.fillStyle = "#f00";
        ctx.beginPath();
        for (var i = 0; i < instance.pointsA.length; i++) {
          var p = instance.pointsA[i];
          ctx.rect(p.cx1 - 1, p.cy1 - 1, 2, 2);
          ctx.rect(p.cx2 - 1, p.cy2 - 1, 2, 2);
        }
        ctx.fill();
      }
    }

    function initButton(button) {
      var instance = {
        container: button,
        pointsA: [],
        pointsB: [],
        canvas: null,
        ctx: null,
        rafID: null,
        width: 0,
        height: 0,
      };

      var buttonWidth = button.offsetWidth;
      var buttonHeight = button.offsetHeight;

      var canvas = document.createElement("canvas");
      button.appendChild(canvas);

      instance.canvas = canvas;
      instance.container = button;
      instance.width = canvas.width = buttonWidth + 100;
      instance.height = canvas.height = buttonHeight + 100;
      instance.ctx = canvas.getContext("2d");

      var x = buttonHeight / 2;
      for (var j = 1; j < points; j++) {
        instance.pointsA.push(
          new Point(x + ((buttonWidth - buttonHeight) / points) * j, 0, 1)
        );
        instance.pointsB.push(
          new Point(x + ((buttonWidth - buttonHeight) / points) * j, 0, 2)
        );
      }
      instance.pointsA.push(new Point(buttonWidth - buttonHeight / 5, 0, 1));
      instance.pointsB.push(new Point(buttonWidth - buttonHeight / 5, 0, 2));

      instance.pointsA.push(
        new Point(buttonWidth + buttonHeight / 10, buttonHeight / 2, 1)
      );
      instance.pointsB.push(
        new Point(buttonWidth + buttonHeight / 10, buttonHeight / 2, 2)
      );

      instance.pointsA.push(
        new Point(buttonWidth - buttonHeight / 5, buttonHeight, 1)
      );
      instance.pointsB.push(
        new Point(buttonWidth - buttonHeight / 5, buttonHeight, 2)
      );

      for (var j = points - 1; j > 0; j--) {
        instance.pointsA.push(
          new Point(
            x + ((buttonWidth - buttonHeight) / points) * j,
            buttonHeight,
            1
          )
        );
        instance.pointsB.push(
          new Point(
            x + ((buttonWidth - buttonHeight) / points) * j,
            buttonHeight,
            2
          )
        );
      }

      instance.pointsA.push(new Point(buttonHeight / 5, buttonHeight, 1));
      instance.pointsB.push(new Point(buttonHeight / 5, buttonHeight, 2));

      instance.pointsA.push(new Point(-buttonHeight / 10, buttonHeight / 2, 1));
      instance.pointsB.push(new Point(-buttonHeight / 10, buttonHeight / 2, 2));

      instance.pointsA.push(new Point(buttonHeight / 5, 0, 1));
      instance.pointsB.push(new Point(buttonHeight / 5, 0, 2));

      instances.push(instance);

      // start render for this instance
      renderCanvas(instance);
    }

    // Global mouse handlers
    document.addEventListener("mousemove", mouseDirection);
    mouseSpeed();

    // Init all buttons
    var buttons = document.querySelectorAll(".btn-liquid");
    buttons.forEach(function (b) {
      initButton(b);
    });
  } catch (e) {
    console.error("btn-liquid init error", e);
  }
})();
