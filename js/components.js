/********** Template Header & Footer **********/
const navLinks = [
  ["Home","index.html"],["About","about.html"],["Our Causes","causes.html"],
  ["Stories","stories.html"],["Donate","donate.html"],["Contact","contact.html"]
];
const currentPage = location.pathname.split("/").pop() || "index.html";
const header = `
<nav class="navbar navbar-expand-lg fixed-top" aria-label="Main navigation">
 <div class="container">
  <a class="navbar-brand" href="index.html"><span class="brand-mark"><i class="fa-solid fa-seedling"></i></span>Harvia</a>
  <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><i class="fa-solid fa-bars-staggered"></i></button>
  <div class="collapse navbar-collapse" id="mainNav">
   <ul class="navbar-nav ms-auto align-items-lg-center">
    ${navLinks.map(([label,url])=>`<li class="nav-item"><a class="nav-link ${currentPage===url?'active':''}" href="${url}">${label}</a></li>`).join("")}
    <li class="nav-item ms-lg-2"><a class="btn-vintage py-2 px-3" href="donate.html">Give with love <i class="fa-solid fa-heart"></i></a></li>
   </ul>
  </div>
 </div>
</nav>`;
const footer = `
<footer class="site-footer">
 <div class="container">
  <div class="row g-5">
   <div class="col-lg-4"><a class="navbar-brand text-light" href="index.html"><span class="brand-mark"><i class="fa-solid fa-seedling"></i></span>Harvia</a><p class="mt-3 pe-lg-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo nec urna posuere consequat. Donec at lectus sed sapien feugiat luctus.</p>
    <div class="mt-4"><a class="social-link" href="https://facebook.com/" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a><a class="social-link" href="https://instagram.com/" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a><a class="social-link" href="https://youtube.com/" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a><a class="social-link" href="https://linkedin.com/" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a></div>
   </div>
   <div class="col-6 col-lg-2"><h3 class="footer-title">Explore</h3><ul class="list-unstyled d-grid gap-2">${navLinks.map(([l,u])=>`<li><a href="${u}">${l}</a></li>`).join("")}</ul></div>
   <div class="col-6 col-lg-2"><h3 class="footer-title">Get involved</h3><ul class="list-unstyled d-grid gap-2"><li><a href="donate.html">Make a donation</a></li><li><a href="causes.html">Volunteer</a></li><li><a href="stories.html">Our impact</a></li><li><a href="contact.html">Partner with us</a></li></ul></div>
   <div class="col-lg-4"><h3 class="footer-title">A little good in your inbox</h3><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p><form class="newsletter-form"><div class="input-group"><input class="form-control" type="email" placeholder="Your email address" aria-label="Your email address" required><button class="btn btn-dark border-white" type="submit" aria-label="Subscribe"><i class="fa-solid fa-arrow-right"></i></button></div><small class="form-note d-block mt-2" aria-live="polite"></small></form><p class="mt-4 mb-1"><i class="fa-solid fa-location-dot me-2"></i> 123 Street, New York, USA</p><p><i class="fa-solid fa-envelope me-2"></i> info@example.com</p><p><i class="fa-solid fa-phone me-2"></i> +012 345 67890</p></div>
  </div>
  <!--/*** The author’s attribution link below must remain intact on your website. ***/-->
  <!--/*** If you wish to remove this credit link, please purchase a Credit Removal License from "https://htmlcodex.com/credit-removal". ***/-->
  <div class="footer-bottom d-flex flex-column flex-md-row justify-content-between gap-2"><span>© <span id="year"></span> Harvia. All rights reserved.</span><span>Designed By <a href="https://htmlcodex.com">HTML Codex</a></span></div>
 </div>
</footer>`;
document.querySelector("#site-header")?.insertAdjacentHTML("afterbegin",header);
document.querySelector("#site-footer")?.insertAdjacentHTML("afterbegin",footer);
