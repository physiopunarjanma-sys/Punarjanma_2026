/* Replaces homepage copy and links only; all original layout, styling and animations remain. */
(function () {
    'use strict';
    var S = window.PunarjanmaSite; if (!S) return;
    var services = [
        { title: 'Home Visit Physiotherapy', short: 'Get professional care at the comfort of your home. Safe, effective and convenient treatment for elderly patients, post-surgery recovery and long-term care.', href: 'pages/home-physio/' },
        { title: 'Clinic Visit Physiotherapy', short: 'Advanced physiotherapy sessions at our fully equipped Nandini Layout clinic, with guided treatments, modern techniques and personalized care.', href: 'pages/clinics/clinic/' },
        { title: 'Ortho Rehab Physiotherapy', short: 'Supports recovery after fractures, joint problems or surgeries. Aims to restore strength, mobility and flexibility.', href: 'pages/services/ortho-rehab/' },
        { title: 'Neuro Rehab Physiotherapy', short: 'Restores movement and strength in patients with neurological conditions. Helps improve balance and daily functioning.', href: 'pages/services/neuro-rehab/' },
        { title: 'Sports Rehab Physiotherapy', short: 'Focused care for sports-related injuries to speed recovery, enhance performance and prevent future injuries.', href: 'pages/services/sports-rehab/' },
        { title: 'Rehabilitation & Recovery Support', short: 'Specialized rehabilitation programs for sports injuries and neurological conditions to regain mobility, independence and confidence.', href: 'pages/services/rehabilitation/' }
    ];
    var reviews = [{
        name: 'Roopa Prakash',
        text: "My mother received treatment at Physio Punarjanma, and we had a very good experience throughout the process. Dr Paavana is very caring, professional, and patient in understanding the problem and providing the right treatment. We noticed a good improvement in my mother's pain and mobility after the sessions. The clinic atmosphere is clean and comfortable, and the staff is supportive and friendly. Thank you to Dr Paavana and the team at Physio Punarjanma for the excellent care and support. Highly recommended for physiotherapy treatment.",
        at: 'Google patient review · Physio Punarjanma'
    }];
    var source = 'assets/images/hero-physiotherapy.webp';
    var GOOGLE = 'https://www.google.com/search?q=Physio+Punarjanma+Nandini+Layout+Google+reviews';
    document.title = 'Physio Punarjanma | Home & Clinic Physiotherapy in Nandini Layout';
    var desc = document.querySelector('meta[name="description"]'); if (desc) desc.content = 'Physio Punarjanma provides expert home visit and clinic physiotherapy in Nandini Layout, Bengaluru. Ortho, neuro, sports rehab, dry needling, bone setting and taping.';
    document.getElementById('siteHeader').outerHTML = S.headerHTML(); document.querySelector('footer').outerHTML = S.footerHTML(); document.querySelector('.float-cta').outerHTML = S.floatingHTML();
    var h = document.querySelector('.hero h1'); h.innerHTML = 'Where Pain Ends and <span class="blue">Healing Begins</span>';
    document.querySelector('.hero .lead').textContent = 'At Physio Punarjanma, every recovery is a new beginning — a true rebirth of health, mobility and confidence. Get personalized care at home or in our Nandini Layout clinic.';
    document.querySelector('.hero .js-book').setAttribute('href', 'pages/book-appointment/');
    var rr = document.querySelector('.hero .rating-row'); rr.innerHTML = '<span>Google Rating <b>5.0</b></span>' + rr.querySelector('.stars').outerHTML + '<a href="' + GOOGLE + '" target="_blank" rel="noopener" class="blue">Read Google Reviews</a>';
    document.querySelector('.hero-right picture').innerHTML = '<img class="hero-img hero-doctor" src="' + source + '" alt="Physiotherapist in a white coat ready to support your recovery" width="853" height="1280" fetchpriority="high">';
    document.querySelector('.rate-card h2').textContent = '5.0'; document.querySelector('.rate-card p').textContent = 'Google Rating';
    var infos = document.querySelectorAll('.info-item'); infos[0].querySelector('h4').textContent = 'Call Now To Start Your Journey'; infos[0].querySelector('p').innerHTML = 'IN : +91 83104 65352<br>contact@physiopunarjanma.in'; infos[1].querySelector('p').innerHTML = 'Monday to Sunday<br>07:00 AM to 09:00 PM'; document.querySelector('.info-cta a').href = 'pages/book-appointment/';
    var about = document.querySelector('#about'); about.querySelector('.sec-label').textContent = 'About Physio Punarjanma'; about.querySelector('.sec-title').innerHTML = 'Our Story of <span class="blue">Healing and Rebirth</span>'; about.querySelector('.about-grid>div:last-child>p').textContent = 'The word “Punarjanma” means rebirth — a rebirth of health, mobility and confidence. Based in Nandini Layout, Bangalore, we provide Home Visit and Clinic Visit Physiotherapy with a dedicated in-house team and a systematic approach.';
    var checks = ['Dedicated In-House Team', 'Home Visit Physiotherapy', 'Clinic Visit Physiotherapy', 'ISO 9001:2015 Certified']; about.querySelectorAll('.check-grid li').forEach(function (li, i) { li.lastChild.textContent = checks[i]; }); about.querySelector('.btn-main').href = 'pages/about/'; about.querySelector('.btn-main').firstChild.textContent = 'Read More About Us ';
    var a1 = about.querySelector('.a1'), a2 = about.querySelector('.a2'); a1.setAttribute('data-pp', 'treatment'); a1.src = 'assets/images/person-therapy1.webp'; a1.alt = 'Physiotherapist helping a patient with a mobility exercise'; a2.setAttribute('data-pp', 'clinic'); a2.src = 'assets/images/person-clinic.webp'; a2.alt = 'Physiotherapist supporting a patient during rehabilitation';
    var svc = document.querySelector('#services'); svc.querySelector('.sec-label').textContent = 'Our Services'; svc.querySelector('.sec-title').innerHTML = 'Physio Punarjanma – <span class="blue">Where Tech Meets Therapy</span>'; svc.querySelector('.sec-sub').textContent = 'We help you move beyond pain with advanced physiotherapy treatments. Our personalized care rebuilds strength, supports recovery and enhances daily living.';
    services.slice(2, 6).forEach(function (s, i) { var card = svc.querySelectorAll('.svc-card')[i]; card.querySelector('h3').textContent = s.title; card.querySelector('p').textContent = s.short; var a = card.querySelector('a'); a.href = s.href; a.classList.remove('js-book'); }); svc.querySelector('.note-line').textContent = 'Because at Punarjanma, every patient deserves a fresh start in health.'; svc.querySelector('.btn-main').href = 'pages/services/'; svc.querySelector('.btn-main').firstChild.textContent = 'View All Services ';
    var xt = document.querySelector('.xtenian'); xt.querySelector('.sec-label').textContent = 'Rated 5 Star On Google'; xt.querySelector('.sec-title').textContent = 'Call Now To Start Your Journey Towards Punarjanma'; xt.querySelector('.sec-sub').textContent = 'At Physio Punarjanma, we are committed to restoring movement, relieving pain and improving overall quality of life through advanced physiotherapy care.';
    var modeCopy = [['At Clinic', 'Advanced guided treatment at our fully equipped Nandini Layout clinic.'], ['At Home', 'Professional physiotherapy at your doorstep with comfort, care and consistency.'], ['On Video', 'Request a video appointment and discuss your recovery needs with our team.']]; xt.querySelectorAll('.mode-card').forEach(function (c, i) { c.querySelector('h3').textContent = modeCopy[i][0]; c.querySelector('p').textContent = modeCopy[i][1]; c.querySelector('a').href = 'pages/book-appointment/?mode=' + ['clinic', 'home', 'video'][i]; c.querySelector('a').classList.remove('js-book'); });
    var stats = [['2', 'Care Options', 'Home Visit and Clinic Visit Physiotherapy to suit every patient’s needs.', ''], ['7', 'Days Open', 'Professional support available Monday to Sunday.', ''], ['14', 'Hours Daily', 'Open every day from 07:00 AM to 09:00 PM.', ''], ['5', 'Google Rating', 'Rated 5 Star on Google by patients.', '']]; document.querySelectorAll('#stats .stat').forEach(function (st, i) { var c = st.querySelector('.counter'); c.setAttribute('data-to', stats[i][0]); c.textContent = '0'; st.querySelector('em').textContent = stats[i][3]; st.querySelector('h3').textContent = stats[i][1]; st.querySelector('p').textContent = stats[i][2]; });
    var proc = document.querySelector('#procedure'); proc.querySelector('.sec-label').textContent = 'Our Treatments'; proc.querySelector('.sec-title').innerHTML = 'Modern Technology Meets <span class="blue">Expert Therapy</span>'; proc.querySelector('.sec-sub').textContent = 'From pain relief to posture correction, our treatments are designed to restore health, mobility and confidence in everyday life.'; var treatments = [['Dry Needling', 'Thin needles are inserted into tight muscles to reduce pain, release tension and improve movement.'], ['Bone Setting', 'Corrects joint misalignments, supports fracture recovery and restores natural movement.'], ['Taping', 'Therapeutic tapes are applied to support muscles and enhance recovery during daily activity.'], ['Personalized Care', 'Modern technology and expert physiotherapy combine for structured, effective recovery.']]; proc.querySelectorAll('.proc-card').forEach(function (c, i) { c.querySelector('h3').textContent = treatments[i][0]; c.querySelector('p').textContent = treatments[i][1]; });
    var br = document.querySelector('#branches'); br.remove();
    var how = document.querySelector('#howworks'), hi = how.querySelector('.how-img'); hi.setAttribute('data-pp', 'treatment'); hi.src = 'assets/images/person-therapy1.webp'; hi.alt = 'Physiotherapist guiding a patient through a rehabilitation exercise'; hi.onerror = null; how.querySelector('.sec-label').textContent = 'How It Works'; how.querySelector('.sec-title').innerHTML = '<span class="blue">Personalized Care</span> for Your Recovery'; how.querySelector('.how-grid>div:last-child>p').textContent = 'With a dedicated in-house team and a systematic approach, we focus on long-term mobility, strength and confidence.'; var acc = [['Book An Appointment', 'Schedule home, clinic or video appointment request at a convenient date and time.'], ['Assessment & Personalized Care', 'Your therapist understands your condition and provides personalized treatment using modern techniques.'], ['Treatment & Recovery', 'Systematic care and continuous monitoring support mobility, strength and long-term recovery.']]; how.querySelectorAll('.acc-item').forEach(function (a, i) { a.querySelector('.acc-head').firstChild.textContent = (i + 1) + '. ' + acc[i][0] + ' '; a.querySelector('.acc-body p').textContent = acc[i][1]; });
    var ts = document.querySelector('#testimonials');
    ts.querySelector('.google-rating-score').textContent = '5.0';
    ts.querySelectorAll('.google-wordmark,.google-all-reviews').forEach(function (link) { link.href = GOOGLE; });
    var reviewList = document.getElementById('tSlider');
    reviewList.innerHTML = reviews.map(function (r) {
        return '<article class="google-review-card"><div class="google-review-head"><div class="google-review-avatar" aria-hidden="true">' + r.name.charAt(0) + '</div><div class="google-review-author"><h3>' + r.name + '</h3><span>' + r.at + '</span></div><span class="google-review-g" aria-label="Google">G</span></div><div class="google-review-stars" aria-label="5 out of 5 stars">★★★★★</div><p class="google-review-text">' + r.text + '</p><a href="' + GOOGLE + '" target="_blank" rel="noopener">Read more on Google</a></article>';
    }).join('');
    reviewList.classList.toggle('has-multiple', reviews.length > 1);
    var reviewControls = document.getElementById('googleReviewControls');
    if (reviews.length > 3) {
        reviewControls.hidden = false;
        var reviewStep = function () { return reviewList.querySelector('.google-review-card').getBoundingClientRect().width + 18; };
        document.getElementById('googleReviewPrev').addEventListener('click', function () { reviewList.scrollBy({ left: -reviewStep(), behavior: 'smooth' }); });
        document.getElementById('googleReviewNext').addEventListener('click', function () { reviewList.scrollBy({ left: reviewStep(), behavior: 'smooth' }); });
    }
    var posts = [
        ['Home Visit Physiotherapy: Recovery at Your Doorstep', 'Safe, effective and convenient care for elderly patients, post-surgery recovery and long-term needs.', 'pages/home-physio/', 'Home Visit', 'home-visit-physiotherapy.webp'],
        ['Ortho Rehab: Recovery After Fractures and Joint Problems', 'Personalized orthopedic rehabilitation focused on strength, mobility and flexibility.', 'pages/services/ortho-rehab/', 'Ortho Rehab', 'ortho-rehab-physiotherapy.webp'],
        ['Neuro Rehab: Movement, Balance and Daily Function', 'Specialized support to help patients regain mobility, independence and confidence.', 'pages/services/neuro-rehab/', 'Neuro Rehab', 'neuro-rehab-physiotherapy.webp']
    ];
    var blogs = document.querySelector('#blogs');
    blogs.querySelector('.blog-head .sec-label').textContent = 'News & Blog';
    blogs.querySelector('.blog-head .sec-title').innerHTML = 'Physiotherapy <span class="blue">Recovery Guide</span>';
    blogs.querySelector('.blog-head .sec-sub').textContent = 'Understand our approach to home care, clinic treatment and specialized rehabilitation.';
    blogs.querySelector('.blog-head .btn-main').href = 'pages/blogs/';
    blogs.querySelectorAll('.blog-card').forEach(function (c, i) {
        var p = posts[i], im = c.querySelector('img');
        im.removeAttribute('data-pp');
        im.src = 'assets/images/' + p[4];
        im.onerror = null;
        im.alt = p[0];
        c.querySelector('.blog-date').textContent = p[3];
        c.querySelector('h3').textContent = p[0];
        c.querySelector('.blog-body p').textContent = p[1];
        c.querySelector('a').href = p[2];
    });
    document.querySelectorAll('#book .service-sel').forEach(function (sel) { sel.innerHTML = '<option value="" selected>Select Service</option>' + ['Home Visit Physiotherapy', 'Clinic Visit Physiotherapy', 'Ortho Rehab Physiotherapy', 'Neuro Rehab Physiotherapy', 'Sports Rehab Physiotherapy', 'Rehabilitation & Recovery Support', 'Dry Needling', 'Bone Setting', 'Taping', 'Other'].map(function (x) { return '<option>' + x + '</option>'; }).join(''); }); document.querySelector('#book .book-sub').textContent = 'Start your journey towards Punarjanma with personalized physiotherapy care at home, at one of our clinic branches or through a video appointment request.';
    var success = document.querySelector('#book .bk-success'); if (success) { success.querySelector('h3').textContent = 'Appointment Request Prepared!'; success.querySelector('p').textContent = 'Send your request to Physio Punarjanma on WhatsApp so our team can confirm your session.'; document.getElementById('bkAgain').insertAdjacentHTML('beforebegin', '<a class="btn-main" id="homeBkWhatsApp" href="https://wa.me/918310465352" target="_blank" rel="noopener" style="margin-right:14px">Confirm on WhatsApp <span class="circ"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M7 17 17 7M9 7h8v8"/></svg></span></a>'); }
    S.applyMedia();
})();
