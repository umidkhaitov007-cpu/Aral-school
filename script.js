
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuClose = document.getElementById('menuClose');
    const menuOverlay = document.getElementById('menuOverlay');

    function openMenu() {
      mobileMenu.classList.add('open');
      menuOverlay.classList.add('show');
    }

    function closeMenu() {
      mobileMenu.classList.remove('open');
      menuOverlay.classList.remove('show');
    }

    menuBtn.addEventListener('click', openMenu);
    menuClose.addEventListener('click', closeMenu);
    menuOverlay.addEventListener('click', closeMenu);

    document.querySelectorAll('.mobile-menu a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.querySelectorAll('.faq-item').forEach(item => {
      const btn = item.querySelector('.faq-question');
      btn.addEventListener('click', () => {
        item.classList.toggle('active');
      });
    });

    const dots = document.querySelectorAll('.dot');
    const sections = [...document.querySelectorAll('main section')];

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const target = document.querySelector(dot.dataset.target);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          dots.forEach(dot => dot.classList.remove('active'));
          const activeDot = document.querySelector(`.dot[data-target="#${entry.target.id}"]`);
          if (activeDot) activeDot.classList.add('active');
        }
      });
    }, { threshold: 0.35 });
    function setLang(lang) {
      const translations = {
        en: { title: "Aral School", desc: "The Aral Sea is a place..." },
        uz: { title: "Aral Maktabi", desc: "Orol dengizi bugungi muammolar..." },
        kk: { title: "Арал мектебі", desc: "Арал теңізі бүгінгі мәселелер..." },
        ru: { title: "Аральская школа", desc: "Аральское море — место..." }
      };
    
      document.getElementById("title").textContent = translations[lang].title;
      document.getElementById("desc").textContent = translations[lang].desc;
    }
    

    sections.forEach(section => observer.observe(section));
   
    