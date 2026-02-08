    /* ---- DARK MODE DETECTION ---- */
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
    }
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(event) {
      if (event.matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    });

    /* ---- MOBILE NAV ---- */
    var menuBtn = document.getElementById('menuBtn');
    var closeMenu = document.getElementById('closeMenu');
    var mobileNav = document.getElementById('mobileNav');
    var mobileLinks = document.querySelectorAll('.mobile-link');

    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', function() { mobileNav.classList.add('open'); });
    }
    if (closeMenu && mobileNav) {
      closeMenu.addEventListener('click', function() { mobileNav.classList.remove('open'); });
    }
    if (mobileLinks && mobileNav) {
      mobileLinks.forEach(function(link) {
        link.addEventListener('click', function() { mobileNav.classList.remove('open'); });
      });
    }

    /* ---- SKILLS DATA ---- */
    var skills = [
      { name: 'HTML5', icon: 'fa-brands fa-html5', level: 90 },
      { name: 'CSS3', icon: 'fa-brands fa-css3-alt', level: 85 },
      { name: 'JavaScript', icon: 'fa-brands fa-js', level: 75 },
      { name: 'Responsive Design', icon: 'fa-solid fa-mobile-screen', level: 85 },
      { name: 'PHP', icon: 'fa-brands fa-php', level: 55 },
      { name: 'MySQL', icon: 'fa-solid fa-database', level: 60 },
      { name: 'Git & GitHub', icon: 'fa-brands fa-git-alt', level: 70 }
    ];

    var skillsGrid = document.getElementById('skillsGrid');
    if (skillsGrid) {
      skills.forEach(function(skill, i) {
        var card = document.createElement('div');
        card.className = 'skill-card reveal';
        card.style.transitionDelay = (i * 0.07) + 's';
        card.innerHTML =
          '<div class="skill-icon"><i class="' + skill.icon + '"></i></div>' +
          '<h4>' + skill.name + '</h4>' +
          '<div class="skill-level"><div class="skill-level-bar" data-width="' + skill.level + '"></div></div>';
        skillsGrid.appendChild(card);
      });
    }

    /* ---- SERVICES DATA ---- */
    var services = [
      {
        title: 'Web Design',
        desc: 'Creating visually appealing, intuitive interfaces with a focus on usability and modern aesthetics that engage users effectively.'
      },
      {
        title: 'Website Development',
        desc: 'Building fully functional websites using HTML, CSS, JavaScript, and PHP — from concept and structure to deployment.'
      },
      {
        title: 'Responsive Layouts',
        desc: 'Ensuring websites look and perform flawlessly on every device — from desktops and tablets to mobile phones.'
      },
      {
        title: 'Performance Optimization',
        desc: 'Improving load times and overall performance through clean code practices, optimized assets, and efficient structures.'
      }
    ];

    var servicesGrid = document.getElementById('servicesGrid');
    if (servicesGrid) {
      services.forEach(function(s, i) {
        var card = document.createElement('div');
        card.className = 'service-card reveal';
        card.style.transitionDelay = (i * 0.08) + 's';
        var num = String(i + 1).padStart(2, '0');
        card.innerHTML =
          '<div class="service-num">// ' + num + '</div>' +
          '<h3>' + s.title + '</h3>' +
          '<p>' + s.desc + '</p>';
        servicesGrid.appendChild(card);
      });
    }

    /* ---- PROJECTS DATA ---- */
    var projects = [
      {
        title: 'Personal Portfolio Website',
        desc: 'A modern, responsive portfolio to showcase my skills, projects, and professional journey as a web developer.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        colors: ['#E85D3A', '#F0A040', '#FFD166']
      },
      {
        title: 'Student Management System',
        desc: 'A web-based application for managing student records including registration, grades tracking, and class schedules.',
        tags: ['PHP', 'MySQL', 'HTML', 'CSS'],
        colors: ['#3A6EE8', '#40B0F0', '#66D1FF']
      },
      {
        title: 'Business Landing Page',
        desc: 'A clean, conversion-optimized landing page designed for a local business with responsive layout and modern design.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        colors: ['#3AE89D', '#40F0C0', '#66FFD9']
      }
    ];

    var projectsGrid = document.getElementById('projectsGrid');
    if (projectsGrid) {
      projects.forEach(function(p, i) {
        var card = document.createElement('div');
        card.className = 'project-card reveal';
        card.style.transitionDelay = (i * 0.1) + 's';

        var tagsHTML = p.tags.map(function(t) {
          return '<span class="project-tag">' + t + '</span>';
        }).join('');

        card.innerHTML =
          '<div class="project-preview"><canvas id="pCanvas' + i + '"></canvas></div>' +
          '<div class="project-body">' +
            '<h3>' + p.title + '</h3>' +
            '<p>' + p.desc + '</p>' +
            '<div class="project-tags">' + tagsHTML + '</div>' +
          '</div>';
        projectsGrid.appendChild(card);
      });
    }

    /* ---- PROJECT CANVAS PATTERNS ---- */
    function drawProjectPattern(canvasId, colors, patternType) {
      var canvas = document.getElementById(canvasId);
      if (!canvas) return;
      var ctx = canvas.getContext('2d');
      var w = canvas.width = canvas.parentElement.offsetWidth;
      var h = canvas.height = canvas.parentElement.offsetHeight;

      var isDark = document.documentElement.classList.contains('dark');
      var bgBase = isDark ? '#1C1C28' : '#F0EFEB';
      ctx.fillStyle = bgBase;
      ctx.fillRect(0, 0, w, h);

      if (patternType === 0) {
        for (var row = 0; row < 8; row++) {
          for (var col = 0; col < 12; col++) {
            var x = col * (w / 12) + (w / 24);
            var y = row * (h / 8) + (h / 16);
            var r = 4 + Math.random() * 8;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)] + '40';
            ctx.fill();
          }
        }
        ctx.strokeStyle = colors[0] + '30';
        ctx.lineWidth = 1;
        for (var ln = 0; ln < 5; ln++) {
          ctx.beginPath();
          ctx.moveTo(0, 30 + ln * 35);
          for (var px = 0; px < w; px += 5) {
            ctx.lineTo(px, 30 + ln * 35 + Math.sin(px * 0.03 + ln) * 18);
          }
          ctx.stroke();
        }
      } else if (patternType === 1) {
        for (var gi = 0; gi < 6; gi++) {
          for (var gj = 0; gj < 6; gj++) {
            var gx = gi * (w / 5);
            var gy = gj * (h / 5);
            var gs = 20 + Math.random() * 25;
            ctx.save();
            ctx.translate(gx, gy);
            ctx.rotate(Math.random() * 0.5);
            ctx.strokeStyle = colors[Math.floor(Math.random() * colors.length)] + '35';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(0, 0, gs, gs);
            ctx.restore();
          }
        }
        ctx.fillStyle = colors[1] + '20';
        ctx.beginPath();
        ctx.arc(w * 0.7, h * 0.4, 60, 0, Math.PI * 2);
        ctx.fill();
      } else {
        for (var ti = 0; ti < 15; ti++) {
          var tx = Math.random() * w;
          var ty = Math.random() * h;
          var ts = 10 + Math.random() * 30;
          ctx.save();
          ctx.translate(tx, ty);
          ctx.rotate(Math.random() * Math.PI);
          ctx.beginPath();
          ctx.moveTo(0, -ts);
          ctx.lineTo(ts * 0.866, ts * 0.5);
          ctx.lineTo(-ts * 0.866, ts * 0.5);
          ctx.closePath();
          ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)] + '25';
          ctx.fill();
          ctx.restore();
        }
        ctx.strokeStyle = colors[2] + '30';
        ctx.lineWidth = 1.2;
        for (var cl = 0; cl < 4; cl++) {
          ctx.beginPath();
          ctx.arc(w * 0.3, h * 0.5, 20 + cl * 22, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }

    projects.forEach(function(p, i) {
      drawProjectPattern('pCanvas' + i, p.colors, i);
    });

    /* ---- CONTACT FORM ---- */
    var contactForm = document.getElementById('contactForm');
    var formSuccess = document.getElementById('formSuccess');

    if (contactForm && formSuccess) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        contactForm.style.display = 'none';
        formSuccess.style.display = 'block';
        setTimeout(function() {
          contactForm.style.display = 'flex';
          formSuccess.style.display = 'none';
          contactForm.reset();
        }, 4000);
      });
    }

    /* ---- SCROLL REVEAL ---- */
    function revealOnScroll() {
      var reveals = document.querySelectorAll('.reveal');
      reveals.forEach(function(el) {
        var top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 60) {
          el.classList.add('visible');
          /* Animate skill bars */
          var bars = el.querySelectorAll('.skill-level-bar');
          bars.forEach(function(bar) {
            bar.style.width = bar.getAttribute('data-width') + '%';
          });
        }
      });
    }

    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('load', revealOnScroll);

    /* ---- REDRAW CANVASES ON THEME CHANGE (for correct bg) ---- */
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function() {
      projects.forEach(function(p, i) {
        drawProjectPattern('pCanvas' + i, p.colors, i);
      });
    });
