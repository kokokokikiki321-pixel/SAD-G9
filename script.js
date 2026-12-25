document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const checklist = document.getElementById("readinessChecklist");
  const checklistStatus = document.getElementById("checklistStatus");

  if (checklist && checklistStatus) {
    const checkboxes = checklist.querySelectorAll('input[type="checkbox"]');
    const updateChecklist = () => {
      const checkedCount = Array.from(checkboxes).filter((cb) => cb.checked).length;
      checklistStatus.textContent = `${checkedCount} of ${checkboxes.length} readiness items confirmed!`;
    };
    checkboxes.forEach((cb) => cb.addEventListener("change", updateChecklist));
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const galleryModal = document.getElementById("galleryModal");
  const modalVisual = document.getElementById("modalVisual");
  const modalCaption = document.getElementById("modalCaption");
  const closeGalleryModal = document.getElementById("closeGalleryModal");

  if (filterButtons.length && galleryItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.dataset.filter;

        galleryItems.forEach((item) => {
          const matches = filter === "all" || item.dataset.category === filter;
          item.classList.toggle("hidden", !matches);
        });
      });
    });
  }

  if (galleryModal && galleryItems.length) {
    galleryItems.forEach((item) => {
      item.addEventListener("click", () => {
        const mediaEl = item.querySelector("img") || item.querySelector("svg");
        modalVisual.innerHTML = "";
        if (mediaEl) {
          const clone = mediaEl.cloneNode(true);
          clone.style.width = "100%";
          clone.style.height = "auto";
          clone.style.maxHeight = "70vh";
          clone.style.objectFit = "contain";
          clone.style.borderRadius = "10px";
          modalVisual.appendChild(clone);
        }
        modalCaption.textContent = item.dataset.caption || "";
        galleryModal.classList.add("open");
        galleryModal.setAttribute("aria-hidden", "false");
      });
    });

    const hideGalleryModal = () => {
      galleryModal.classList.remove("open");
      galleryModal.setAttribute("aria-hidden", "true");
    };

    if (closeGalleryModal) closeGalleryModal.addEventListener("click", hideGalleryModal);
    galleryModal.addEventListener("click", (e) => {
      if (e.target === galleryModal) hideGalleryModal();
    });
  }

  const blogSearchInput = document.getElementById("blogSearchInput");
  const blogCards = document.querySelectorAll(".blog-card");
  const noBlogResults = document.getElementById("noBlogResults");

  if (blogSearchInput && blogCards.length) {
    blogSearchInput.addEventListener("input", () => {
      const query = blogSearchInput.value.trim().toLowerCase();
      let visibleCount = 0;

      blogCards.forEach((card) => {
        const text = (card.textContent + " " + (card.dataset.keywords || "")).toLowerCase();
        const isMatch = text.includes(query);
        card.classList.toggle("hidden", !isMatch);
        if (isMatch) visibleCount++;
      });

      if (noBlogResults) {
        noBlogResults.classList.toggle("hidden", visibleCount > 0);
      }
    });
  }

  const readButtons = document.querySelectorAll(".read-article-btn");
  const articleModal = document.getElementById("articleModal");
  const closeArticleModal = document.getElementById("closeArticleModal");

  if (readButtons.length && articleModal) {
    readButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("articleModalCategory").textContent = btn.dataset.category || "";
        document.getElementById("articleModalTitle").textContent = btn.dataset.title || "";
        document.getElementById("articleModalBody").textContent = btn.dataset.body || "";
        articleModal.classList.add("open");
        articleModal.setAttribute("aria-hidden", "false");
      });
    });

    const hideArticleModal = () => {
      articleModal.classList.remove("open");
      articleModal.setAttribute("aria-hidden", "true");
    };

    if (closeArticleModal) closeArticleModal.addEventListener("click", hideArticleModal);
    articleModal.addEventListener("click", (e) => {
      if (e.target === articleModal) hideArticleModal();
    });
  }

  const bookingForm = document.getElementById("bookingForm");
  const bookingFeedback = document.getElementById("bookingFeedback");

  if (bookingForm && bookingFeedback) {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    const petParam = params.get("pet");

    if (serviceParam) {
      const serviceSelect = document.getElementById("serviceSelection");
      if (serviceSelect) serviceSelect.value = serviceParam;
    }
    if (petParam) {
      const petSelect = document.getElementById("petType");
      if (petSelect) petSelect.value = petParam;
    }

    const dateInput = document.getElementById("preferredDate");
    if (dateInput) {
      const today = new Date().toISOString().split("T")[0];
      dateInput.setAttribute("min", today);
    }

    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("emailAddress").value.trim();
      const phone = document.getElementById("phoneNumber").value.trim();
      const service = document.getElementById("serviceSelection").value;
      const petType = document.getElementById("petType").value;
      const date = document.getElementById("preferredDate").value;

      if (!fullName || !email || !phone || !date) {
        bookingFeedback.className = "feedback-box error";
        bookingFeedback.textContent = "Please fill in your name, email, phone number, and preferred date.";
        return;
      }

      const mailSubject = encodeURIComponent(`Booking Enquiry: ${service} (${petType})`);
      const mailBody = encodeURIComponent(
        `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\nPet Type: ${petType}\nPreferred Date: ${date}`
      );
      bookingFeedback.className = "feedback-box";
      bookingFeedback.innerHTML = `
        <strong>Enquiry Received!</strong><br />
        Thank you, ${fullName}. We have logged your <strong>${service}</strong> enquiry for your
        <strong>${petType}</strong> on <strong>${date}</strong>. Our team will contact you at
        ${phone} or ${email} shortly to confirm availability.<br /><br />
        <a href="mailto:contact@AyohCatPetHotel%26Spa.com?subject=${mailSubject}&body=${mailBody}" class="btn btn-outline btn-sm">Send Copy via Email ✉</a>
      `;
      bookingForm.reset();
    });
  }
});

(() => {
  const KEYS = {
    bookings: "pawhaven_bookings_v1",
    pets: "pawhaven_pets_v1",
    gallery: "pawhaven_gallery_v1",
    pricing: "pawhaven_pricing_v1",
    settings: "pawhaven_settings_v1",
    users: "pawhaven_users_v1",
    session: "pawhaven_session_v1"
  };

  const DEFAULT_BOOKINGS = [
    { id: 1, owner: "Fauzi", email: "fauzi@email.com", phone: "012-3456789", petType: "Cat", service: "Pet Hotel", date: "2026-12-25", time: "10:00", status: "Pending", message: "Indoor condo requested." },
    { id: 2, owner: "Sarah", email: "sarah@email.com", phone: "013-9876543", petType: "Dog", service: "Full Grooming", date: "2026-12-26", time: "11:00", status: "Confirmed", message: "Full trim and nail clip." },
    { id: 3, owner: "Melissa", email: "melissa@email.com", phone: "016-2233445", petType: "Cat", service: "Bath & Dry", date: "2026-12-27", time: "14:00", status: "Pending", message: "Sensitive skin shampoo." },
    { id: 4, owner: "Aminah", email: "aminah@email.com", phone: "019-5566778", petType: "Dog", service: "Day Stay", date: "2026-12-28", time: "09:30", status: "Pending", message: "Friendly with other dogs." }
  ];

  const DEFAULT_PETS = [
    { id: 1, name: "Bella", age: "2 Years", species: "Cat", breed: "Domestic Short Hair", vaccination: "Fully Vaccinated", status: "Available", image: "images/pet-bella.jpg" },
    { id: 2, name: "Rocky", age: "1 Year", species: "Dog", breed: "Mixed Breed", vaccination: "Fully Vaccinated", status: "Available", image: "images/pet-rocky.jpg" },
    { id: 3, name: "Luna", age: "8 Months", species: "Cat", breed: "Domestic Medium Hair", vaccination: "Fully Vaccinated", status: "Adopted", image: "images/pet-luna.jpg" }
  ];

  const DEFAULT_GALLERY = [
    { id: 1, title: "Before Grooming", category: "grooming", caption: "Before Grooming — Fluffy coat ready for detangling and a soothing bath.", image: "images/gallery-before.jpg" },
    { id: 2, title: "After Grooming", category: "grooming", caption: "After Grooming — Freshly trimmed, brushed, and styled with a neat finish.", image: "images/gallery-after.jpg" },
    { id: 3, title: "Bathing / Grooming", category: "grooming", caption: "Bathing / Grooming — Gentle lukewarm hydro-bath with hypoallergenic shampoo.", image: "images/gallery-bath.jpg" },
    { id: 4, title: "Pet Hotel Room", category: "hotel", caption: "Pet Hotel Room — Spacious, ventilated Comfort Stay suite with plush bedding.", image: "images/gallery-hotel.jpg" },
    { id: 5, title: "Play & Activities", category: "activities", caption: "Play & Activities — Supervised indoor enrichment and interactive toy sessions.", image: "images/gallery-play.jpg" },
    { id: 6, title: "Happy Pet Moment", category: "activities", caption: "Happy Pet Moment — Content and relaxed guests enjoying affection from our caregivers.", image: "images/gallery-happy.jpg" }
  ];

  const compressImageFile = (file, maxWidth = 640, quality = 0.78) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(reader.result);
        img.onload = () => {
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

  const DEFAULT_PRICING = {
    grooming: [
      { name: "Bath & Dry", desc: "Basic wash, blow dry and brush", small: 30, medium: 40, large: 50 },
      { name: "Basic Groom", desc: "Bath, dry, nail clip, ear clean and tidy", small: 50, medium: 65, large: 80 },
      { name: "Full Groom", desc: "Complete haircut, styling & full grooming", small: 80, medium: 100, large: 120 },
      { name: "Nail Trim", desc: "Quick nail clipping and filing", small: 15, medium: 15, large: 15 }
    ],
    hotel: [
      { name: "Standard Stay", cat: 40, dog: 55, notes: "Indoor kennel/condo, daily feeding & play" },
      { name: "Comfort Stay", cat: 60, dog: 80, notes: "Extra spacious, premium bedding" },
      { name: "Day Stay", cat: 25, dog: 35, notes: "Up to 10 hours, group play, rest time" }
    ]
  };

  const DEFAULT_SETTINGS = {
    announcement: "",
    groomingOpen: true,
    hotelLimited: true,
    adoptionOpen: true
  };

  const DEFAULT_USERS = [
    { name: "Admin", email: "admin@petcare.com", password: "admin123", role: "admin" },
    { name: "Admin Staff", email: "admin@pawhaven.com", password: "admin123", role: "admin" },
    { name: "Customer Demo", email: "customer@petcare.com", password: "customer123", role: "customer" },
    { name: "Customer", email: "customer@pawhaven.com", password: "customer123", role: "customer" }
  ];

  const readStore = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : structuredClone(fallback);
    } catch {
      return structuredClone(fallback);
    }
  };

  const writeStore = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      showToast("Storage full! Try uploading a smaller image.");
      return false;
    }
  };

  const initStore = () => {
    if (!localStorage.getItem(KEYS.bookings)) writeStore(KEYS.bookings, DEFAULT_BOOKINGS);
    if (!localStorage.getItem(KEYS.pets)) writeStore(KEYS.pets, DEFAULT_PETS);
    if (!localStorage.getItem(KEYS.gallery)) writeStore(KEYS.gallery, DEFAULT_GALLERY);
    if (!localStorage.getItem(KEYS.pricing)) writeStore(KEYS.pricing, DEFAULT_PRICING);
    if (!localStorage.getItem(KEYS.settings)) writeStore(KEYS.settings, DEFAULT_SETTINGS);

    const existingUsers = readStore(KEYS.users, []);
    let changed = !localStorage.getItem(KEYS.users);
    DEFAULT_USERS.forEach((defUser) => {
      const exists = existingUsers.some(
        (u) => u.email.toLowerCase() === defUser.email.toLowerCase() && u.role === defUser.role
      );
      if (!exists) {
        existingUsers.push(defUser);
        changed = true;
      }
    });
    if (changed) writeStore(KEYS.users, existingUsers);
  };

  const showToast = (msg) => {
    let el = document.getElementById("pawhavenToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "pawhavenToast";
      el.className = "toast-banner";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__phToastTimer);
    window.__phToastTimer = setTimeout(() => el.classList.remove("show"), 3000);
  };

  const petSvg = (pet) => {
    const nameKey = (pet.name || "").toLowerCase();
    let imgSrc = pet.image;
    if (!imgSrc) {
      if (nameKey === "bella") imgSrc = "images/pet-bella.jpg";
      else if (nameKey === "rocky") imgSrc = "images/pet-rocky.jpg";
      else if (nameKey === "luna") imgSrc = "images/pet-luna.jpg";
      else imgSrc = "images/pet-default.jpg";
    }
    return `<img src="${imgSrc}" alt="${pet.name}" />`;
  };

  const formatDate = (iso) => {
    if (!iso) return "-";
    const d = new Date(iso + "T00:00:00");
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  };

  const syncSharedUI = () => {
    const settings = readStore(KEYS.settings, DEFAULT_SETTINGS);
    const bar = document.getElementById("announcementBar");
    if (bar) {
      if (settings.announcement && settings.announcement.trim()) {
        bar.textContent = settings.announcement;
        bar.classList.remove("hidden");
      } else {
        bar.classList.add("hidden");
      }
    }

    const session = readStore(KEYS.session, null);
    const siteNav = document.getElementById("siteNav");
    const authLink = document.getElementById("navAuthLink");
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    if (siteNav && authLink) {
      const oldLogout = document.getElementById("navLogoutBtn");
      if (oldLogout) oldLogout.remove();

      if (session) {
        if (session.role === "admin") {
          authLink.href = "admin.html";
          authLink.textContent = "Admin";
          authLink.classList.toggle("active", currentPage === "admin.html");
        } else {
          authLink.href = "contact.html";
          authLink.textContent = session.name;
        }
        const logoutBtn = document.createElement("button");
        logoutBtn.id = "navLogoutBtn";
        logoutBtn.type = "button";
        logoutBtn.className = "nav-logout-btn";
        logoutBtn.textContent = "Logout";
        logoutBtn.addEventListener("click", () => {
          localStorage.removeItem(KEYS.session);
          showToast("Logged out successfully.");
          setTimeout(() => (window.location.href = "login.html"), 450);
        });
        siteNav.appendChild(logoutBtn);
      } else {
        authLink.href = "login.html";
        authLink.textContent = "Login";
        authLink.classList.toggle("active", currentPage === "login.html");
      }
    }
  };

  const syncServicesPage = () => {
    const gBody = document.getElementById("groomingTableBody");
    const hBody = document.getElementById("hotelTableBody");
    if (!gBody || !hBody) return;

    const pricing = readStore(KEYS.pricing, DEFAULT_PRICING);
    const settings = readStore(KEYS.settings, DEFAULT_SETTINGS);

    gBody.innerHTML = pricing.grooming
      .map(
        (g) => `<tr>
          <td><strong>${g.name}</strong></td>
          <td>${g.desc}</td>
          <td>RM ${g.small}</td>
          <td>RM ${g.medium}</td>
          <td>RM ${g.large}</td>
        </tr>`
      )
      .join("");

    hBody.innerHTML = pricing.hotel
      .map(
        (h) => `<tr>
          <td><strong>${h.name}</strong></td>
          <td>RM ${h.cat}</td>
          <td>RM ${h.dog}</td>
          <td>${h.notes}</td>
        </tr>`
      )
      .join("");

    const strip = document.getElementById("serviceStatusStrip");
    if (strip) {
      strip.innerHTML = `
        <span class="status-pill ${settings.groomingOpen ? "pill-open" : "pill-closed"}">Pet Grooming: ${settings.groomingOpen ? "Open" : "Closed"}</span>
        <span class="status-pill ${settings.hotelLimited ? "pill-warn" : "pill-open"}">Pet Hotel: ${settings.hotelLimited ? "Full / 3 spots left" : "Available"}</span>
        <span class="status-pill ${settings.adoptionOpen ? "pill-open" : "pill-closed"}">Adoption: ${settings.adoptionOpen ? "Accepting Applications" : "Paused"}</span>
      `;
    }
  };

  const syncAdoptPage = () => {
    const grid = document.getElementById("adoptPetsGrid");
    if (!grid) return;

    const pets = readStore(KEYS.pets, DEFAULT_PETS);
    const settings = readStore(KEYS.settings, DEFAULT_SETTINGS);

    const strip = document.getElementById("adoptionStatusStrip");
    if (strip) {
      strip.innerHTML = `<span class="status-pill ${settings.adoptionOpen ? "pill-open" : "pill-closed"}">${settings.adoptionOpen ? "Adoption: Accepting Applications" : "Adoption: Currently Paused"}</span>`;
    }

    grid.innerHTML = pets
      .map((pet) => {
        const isAvailable = pet.status === "Available";
        return `<article class="card pet-card">
          <div class="pet-photo-box">${petSvg(pet)}</div>
          <div class="pet-details">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <h3 style="margin:0;">${pet.name}</h3>
              <span class="status-pill ${isAvailable ? "pill-open" : "pill-warn"}">${pet.status}</span>
            </div>
            <ul class="pet-specs">
              <li><strong>Age:</strong> ${pet.age}</li>
              <li><strong>Breed:</strong> ${pet.breed}</li>
              <li><strong>Vaccination:</strong> ${pet.vaccination}</li>
            </ul>
            ${
              isAvailable
                ? `<a href="contact.html?service=Adoption&pet=${encodeURIComponent(pet.species)}&petName=${encodeURIComponent(pet.name)}" class="btn btn-primary btn-block">Enquire About ${pet.name}</a>`
                : `<button type="button" class="btn btn-outline btn-block" disabled>Adopted</button>`
            }
          </div>
        </article>`;
      })
      .join("");
  };

  const syncGalleryPage = () => {
    const grid = document.getElementById("galleryGrid");
    if (!grid) return;

    const items = readStore(KEYS.gallery, DEFAULT_GALLERY);
    grid.innerHTML = items
      .map(
        (item) => `<figure class="card gallery-item" data-category="${item.category}" data-caption="${item.caption.replace(/"/g, "&quot;")}">
          <img src="${item.image}" alt="${item.title}" class="gallery-photo" />
          <figcaption>${item.title}</figcaption>
        </figure>`
      )
      .join("");

    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = grid.querySelectorAll(".gallery-item");
    const galleryModal = document.getElementById("galleryModal");
    const modalVisual = document.getElementById("modalVisual");
    const modalCaption = document.getElementById("modalCaption");

    filterButtons.forEach((btn) => {
      btn.onclick = () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.dataset.filter;
        galleryItems.forEach((item) => {
          const matches = filter === "all" || item.dataset.category === filter;
          item.classList.toggle("hidden", !matches);
        });
      };
    });

    if (galleryModal) {
      galleryItems.forEach((item) => {
        item.addEventListener("click", () => {
          const mediaEl = item.querySelector("img");
          modalVisual.innerHTML = "";
          if (mediaEl) {
            const clone = mediaEl.cloneNode(true);
            clone.style.width = "100%";
            clone.style.height = "auto";
            clone.style.maxHeight = "70vh";
            clone.style.objectFit = "contain";
            clone.style.borderRadius = "10px";
            modalVisual.appendChild(clone);
          }
          modalCaption.textContent = item.dataset.caption || "";
          galleryModal.classList.add("open");
          galleryModal.setAttribute("aria-hidden", "false");
        });
      });
    }
  };

  const syncContactPage = () => {
    const form = document.getElementById("bookingForm");
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const petNameParam = params.get("petName");
    if (petNameParam) {
      const msgEl = document.getElementById("additionalMessage");
      if (msgEl && !msgEl.value) msgEl.value = `I would like to enquire about adopting ${petNameParam}.`;
    }

    const session = readStore(KEYS.session, null);
    if (session) {
      const nameEl = document.getElementById("fullName");
      const emailEl = document.getElementById("emailAddress");
      if (nameEl && !nameEl.value) nameEl.value = session.name;
      if (emailEl && !emailEl.value) emailEl.value = session.email;
    }

    form.addEventListener(
      "submit",
      () => {
        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("emailAddress").value.trim();
        const phone = document.getElementById("phoneNumber").value.trim();
        const service = document.getElementById("serviceSelection").value;
        const petType = document.getElementById("petType").value;
        const date = document.getElementById("preferredDate").value;
        const time = (document.getElementById("preferredTime") && document.getElementById("preferredTime").value) || "10:00";
        const message = document.getElementById("additionalMessage").value.trim();

        if (!fullName || !email || !phone || !date) return;

        const bookings = readStore(KEYS.bookings, DEFAULT_BOOKINGS);
        const nextId = bookings.length ? Math.max(...bookings.map((b) => b.id)) + 1 : 1;
        bookings.unshift({
          id: nextId,
          owner: fullName,
          email,
          phone,
          petType,
          service,
          date,
          time,
          status: "Pending",
          message
        });
        writeStore(KEYS.bookings, bookings);
        showToast("Booking saved and synced to Admin Dashboard.");
      },
      true
    );
  };

  const initLoginPage = () => {
    const form = document.getElementById("loginForm");
    if (!form) return;

    let activeRole = "customer";
    const tabCustomer = document.getElementById("tabCustomer");
    const tabAdmin = document.getElementById("tabAdmin");
    const demoHint = document.getElementById("demoHint");
    const registerRow = document.getElementById("registerRow");
    const feedback = document.getElementById("loginFeedback");

    const setRole = (role) => {
      activeRole = role;
      tabCustomer.classList.toggle("active", role === "customer");
      tabAdmin.classList.toggle("active", role === "admin");
      tabCustomer.setAttribute("aria-selected", String(role === "customer"));
      tabAdmin.setAttribute("aria-selected", String(role === "admin"));
      if (role === "admin") {
        demoHint.innerHTML = "<strong>Demo Admin:</strong> admin@petcare.com / admin123";
        registerRow.classList.add("hidden");
      } else {
        demoHint.innerHTML = "<strong>Demo Customer:</strong> customer@petcare.com / customer123";
        registerRow.classList.remove("hidden");
      }
      feedback.classList.add("hidden");
    };

    tabCustomer.addEventListener("click", () => setRole("customer"));
    tabAdmin.addEventListener("click", () => setRole("admin"));
    const loginParams = new URLSearchParams(window.location.search);
    setRole(loginParams.get("tab") === "admin" ? "admin" : "customer");

    const btnLoginDashboard = document.getElementById("btnLoginDashboard");
    if (btnLoginDashboard) {
      btnLoginDashboard.addEventListener("click", () => {
        if (!document.getElementById("loginEmail").value.trim() && !document.getElementById("loginPassword").value) {
          if (activeRole === "admin") {
            document.getElementById("loginEmail").value = "admin@petcare.com";
            document.getElementById("loginPassword").value = "admin123";
          } else {
            document.getElementById("loginEmail").value = "customer@petcare.com";
            document.getElementById("loginPassword").value = "customer123";
          }
        }
        form.requestSubmit();
      });
    }

    document.getElementById("forgotPasswordLink").addEventListener("click", (e) => {
      e.preventDefault();
      showToast("Password reset instructions sent to your registered email.");
    });

    const regModal = document.getElementById("registerModal");
    document.getElementById("openRegisterLink").addEventListener("click", (e) => {
      e.preventDefault();
      regModal.classList.add("open");
      regModal.setAttribute("aria-hidden", "false");
    });
    document.getElementById("closeRegisterModal").addEventListener("click", () => {
      regModal.classList.remove("open");
      regModal.setAttribute("aria-hidden", "true");
    });
    regModal.addEventListener("click", (e) => {
      if (e.target === regModal) {
        regModal.classList.remove("open");
        regModal.setAttribute("aria-hidden", "true");
      }
    });

    document.getElementById("registerForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim().toLowerCase();
      const password = document.getElementById("regPassword").value;
      const users = readStore(KEYS.users, DEFAULT_USERS);

      if (users.some((u) => u.email.toLowerCase() === email)) {
        showToast("That email is already registered.");
        return;
      }
      users.push({ name, email, password, role: "customer" });
      writeStore(KEYS.users, users);
      regModal.classList.remove("open");
      e.target.reset();
      showToast("Customer account created! Please log in.");
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("loginEmail").value.trim().toLowerCase();
      const pw = document.getElementById("loginPassword").value;
      const useOtp = document.getElementById("require2fa").checked;
      const users = readStore(KEYS.users, DEFAULT_USERS);

      const user = users.find(
        (u) => (u.email.toLowerCase() === id || u.name.toLowerCase() === id) && u.password === pw && u.role === activeRole
      );

      if (!user) {
        feedback.className = "feedback-box error";
        feedback.textContent = "Invalid username/email or password for the selected login portal.";
        return;
      }

      if (useOtp) {
        const otp = prompt("Enter 6-digit OTP verification code (Demo OTP: 123456):");
        if (otp !== "123456") {
          feedback.className = "feedback-box error";
          feedback.textContent = "Invalid OTP code. Please try again.";
          return;
        }
      }

      writeStore(KEYS.session, { name: user.name, email: user.email, role: user.role });
      feedback.className = "feedback-box";
      feedback.textContent = `Welcome back, ${user.name}! Redirecting...`;
      setTimeout(() => {
        window.location.href = user.role === "admin" ? "admin.html" : "index.html";
      }, 600);
    });
  };

  const initAdminPage = () => {
    const tbody = document.getElementById("adminBookingsBody");
    if (!tbody) return;

    const session = readStore(KEYS.session, null);
    if (!session || session.role !== "admin") {
      window.location.href = "login.html?tab=admin";
      return;
    }

    const openM = (id) => {
      const m = document.getElementById(id);
      if (m) {
        m.classList.add("open");
        m.setAttribute("aria-hidden", "false");
      }
    };
    const closeM = (id) => {
      const m = document.getElementById(id);
      if (m) {
        m.classList.remove("open");
        m.setAttribute("aria-hidden", "true");
      }
    };

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeM(btn.dataset.closeModal));
    });
    document.querySelectorAll(".modal").forEach((m) => {
      m.addEventListener("click", (e) => {
        if (e.target === m) closeM(m.id);
      });
    });

    const renderDashboard = () => {
      const bookings = readStore(KEYS.bookings, DEFAULT_BOOKINGS);
      const pets = readStore(KEYS.pets, DEFAULT_PETS);
      const settings = readStore(KEYS.settings, DEFAULT_SETTINGS);

      document.getElementById("statBookings").textContent = `Total Bookings: ${bookings.length}`;
      document.getElementById("statPets").textContent = `Adoptable Pets: ${pets.filter((p) => p.status === "Available").length}`;
      document.getElementById("statEnquiries").textContent = `Enquiries: ${bookings.filter((b) => b.status === "Pending").length}`;

      tbody.innerHTML = bookings
        .map((b) => {
          const pill = b.status === "Confirmed" ? "pill-open" : b.status === "Rejected" ? "pill-closed" : "pill-warn";
          return `<tr>
            <td><strong>${b.owner}</strong></td>
            <td>${b.petType}</td>
            <td>${b.service}</td>
            <td>${formatDate(b.date)} ${b.time || ""}</td>
            <td><span class="status-pill ${pill}">${b.status}</span></td>
            <td>
              <div class="admin-actions">
                ${b.status !== "Confirmed" ? `<button type="button" class="btn btn-approve btn-sm" data-action="approve" data-id="${b.id}">Approve</button>` : ""}
                ${b.status !== "Rejected" ? `<button type="button" class="btn btn-reject btn-sm" data-action="reject" data-id="${b.id}">Reject</button>` : ""}
                <button type="button" class="btn btn-outline btn-sm" data-action="view" data-id="${b.id}">View</button>
                <button type="button" class="btn btn-outline btn-sm" data-action="edit" data-id="${b.id}">Edit</button>
              </div>
            </td>
          </tr>`;
        })
        .join("");

      const petsGrid = document.getElementById("adminPetsGrid");
      petsGrid.innerHTML =
        `<button type="button" class="add-pet-tile" id="tileAddPet"><span>+</span>Add New Pet Profile</button>` +
        pets
          .map(
            (p) => `<article class="card admin-pet-card">
              <div class="pet-photo-box">${petSvg(p)}</div>
              <div class="pet-details">
                <p><strong>Name:</strong> ${p.name}</p>
                <p><strong>Age:</strong> ${p.age}</p>
                <p><strong>Status:</strong> <span class="status-pill ${p.status === "Available" ? "pill-open" : "pill-warn"}">${p.status}</span></p>
                <div class="admin-actions" style="margin-top:12px;">
                  <button type="button" class="btn btn-outline btn-sm" data-pet-action="edit" data-id="${p.id}">Edit Profile</button>
                  <button type="button" class="btn btn-reject btn-sm" data-pet-action="remove" data-id="${p.id}">Remove</button>
                </div>
              </div>
            </article>`
          )
          .join("");

      document.getElementById("tileAddPet").addEventListener("click", () => openAddPetModal());

      const galleryItems = readStore(KEYS.gallery, DEFAULT_GALLERY);
      const adminGalleryGrid = document.getElementById("adminGalleryGrid");
      if (adminGalleryGrid) {
        adminGalleryGrid.innerHTML =
          `<button type="button" class="add-pet-tile" id="tileAddGallery"><span>+</span>Add Gallery Photo</button>` +
          galleryItems
            .map(
              (g) => `<article class="card admin-pet-card">
                <div class="pet-photo-box"><img src="${g.image}" alt="${g.title}" /></div>
                <div class="pet-details">
                  <p><strong>${g.title}</strong></p>
                  <p class="small-muted" style="text-transform:capitalize;">${g.category}</p>
                  <div class="admin-actions" style="margin-top:12px;">
                    <button type="button" class="btn btn-outline btn-sm" data-gallery-action="edit" data-id="${g.id}">Update Photo</button>
                    <button type="button" class="btn btn-reject btn-sm" data-gallery-action="remove" data-id="${g.id}">Remove</button>
                  </div>
                </div>
              </article>`
            )
            .join("");

        document.getElementById("tileAddGallery").addEventListener("click", () => openAddGalleryModal());
      }

      document.getElementById("announcementInput").value = settings.announcement || "";
      document.getElementById("toggleGrooming").checked = !!settings.groomingOpen;
      document.getElementById("toggleHotel").checked = !!settings.hotelLimited;
      document.getElementById("toggleAdoption").checked = !!settings.adoptionOpen;
    };

    tbody.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-action]");
      if (!btn) return;
      const id = Number(btn.dataset.id);
      const action = btn.dataset.action;
      const bookings = readStore(KEYS.bookings, DEFAULT_BOOKINGS);
      const target = bookings.find((b) => b.id === id);
      if (!target) return;

      if (action === "approve" || action === "reject") {
        target.status = action === "approve" ? "Confirmed" : "Rejected";
        writeStore(KEYS.bookings, bookings);
        renderDashboard();
        showToast(`Booking for ${target.owner} marked as ${target.status}.`);
      } else if (action === "view") {
        document.getElementById("viewBookingBody").innerHTML = `
          <p><strong>Pet Owner:</strong> ${target.owner}</p>
          <p><strong>Email:</strong> ${target.email || "-"}</p>
          <p><strong>Phone:</strong> ${target.phone || "-"}</p>
          <p><strong>Pet Type:</strong> ${target.petType}</p>
          <p><strong>Service:</strong> ${target.service}</p>
          <p><strong>Date &amp; Time:</strong> ${formatDate(target.date)} ${target.time || ""}</p>
          <p><strong>Status:</strong> ${target.status}</p>
          <p><strong>Notes:</strong> ${target.message || "None"}</p>
        `;
        openM("viewBookingModal");
      } else if (action === "edit") {
        document.getElementById("bookingModalTitle").textContent = "Edit Booking";
        document.getElementById("abEditId").value = target.id;
        document.getElementById("abOwner").value = target.owner;
        document.getElementById("abEmail").value = target.email || "";
        document.getElementById("abPhone").value = target.phone || "";
        document.getElementById("abPet").value = target.petType;
        document.getElementById("abService").value = target.service;
        document.getElementById("abDate").value = target.date;
        document.getElementById("abTime").value = target.time || "10:00";
        document.getElementById("abStatus").value = target.status;
        document.getElementById("abMessage").value = target.message || "";
        openM("bookingModal");
      }
    });

    document.getElementById("adminPetsGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-pet-action]");
      if (!btn) return;
      const id = Number(btn.dataset.id);
      const action = btn.dataset.petAction;
      let pets = readStore(KEYS.pets, DEFAULT_PETS);

      if (action === "remove") {
        pets = pets.filter((p) => p.id !== id);
        writeStore(KEYS.pets, pets);
        renderDashboard();
        showToast("Pet profile removed and synced to Adopt page.");
      } else if (action === "edit") {
        const p = pets.find((item) => item.id === id);
        if (!p) return;
        document.getElementById("petModalTitle").textContent = "Edit Pet Profile";
        document.getElementById("apEditId").value = p.id;
        document.getElementById("apName").value = p.name;
        document.getElementById("apAge").value = p.age;
        document.getElementById("apSpecies").value = p.species;
        document.getElementById("apStatus").value = p.status;
        document.getElementById("apBreed").value = p.breed;
        document.getElementById("apVaccine").value = p.vaccination;
        document.getElementById("apImageFile").value = "";
        document.getElementById("apImageUrl").value = p.image && !p.image.startsWith("data:") ? p.image : "";
        pendingPetImage = p.image || "";
        showPreview("apImagePreviewWrap", "apImagePreview", pendingPetImage);
        openM("petModal");
      }
    });

    document.getElementById("btnCreateBooking").addEventListener("click", () => {
      document.getElementById("bookingModalTitle").textContent = "Create New Booking";
      document.getElementById("abEditId").value = "";
      document.getElementById("adminBookingForm").reset();
      openM("bookingModal");
    });

    let pendingPetImage = "";
    let pendingGalleryImage = "";

    const showPreview = (wrapId, imgId, src) => {
      const wrap = document.getElementById(wrapId);
      const img = document.getElementById(imgId);
      if (!wrap || !img) return;
      if (src) {
        img.src = src;
        wrap.classList.remove("hidden");
      } else {
        img.src = "";
        wrap.classList.add("hidden");
      }
    };

    const openAddPetModal = () => {
      document.getElementById("petModalTitle").textContent = "Add New Pet Profile";
      document.getElementById("apEditId").value = "";
      document.getElementById("adminPetForm").reset();
      pendingPetImage = "";
      showPreview("apImagePreviewWrap", "apImagePreview", "");
      openM("petModal");
    };

    const openAddGalleryModal = () => {
      document.getElementById("galleryModalTitle").textContent = "Add Gallery Photo";
      document.getElementById("agEditId").value = "";
      document.getElementById("adminGalleryForm").reset();
      pendingGalleryImage = "";
      showPreview("agImagePreviewWrap", "agImagePreview", "");
      openM("galleryEditModal");
    };

    document.getElementById("btnQuickAddPet").addEventListener("click", openAddPetModal);
    const btnAddPetTop = document.getElementById("btnAddPetTop");
    if (btnAddPetTop) btnAddPetTop.addEventListener("click", openAddPetModal);
    const btnAddGalleryTop = document.getElementById("btnAddGalleryTop");
    if (btnAddGalleryTop) btnAddGalleryTop.addEventListener("click", openAddGalleryModal);

    document.getElementById("apImageFile").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      pendingPetImage = await compressImageFile(file);
      showPreview("apImagePreviewWrap", "apImagePreview", pendingPetImage);
    });

    document.getElementById("apImageUrl").addEventListener("input", (e) => {
      const val = e.target.value.trim();
      if (val) {
        pendingPetImage = val;
        showPreview("apImagePreviewWrap", "apImagePreview", val);
      }
    });

    document.getElementById("agImageFile").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      pendingGalleryImage = await compressImageFile(file);
      showPreview("agImagePreviewWrap", "agImagePreview", pendingGalleryImage);
    });

    document.getElementById("agImageUrl").addEventListener("input", (e) => {
      const val = e.target.value.trim();
      if (val) {
        pendingGalleryImage = val;
        showPreview("agImagePreviewWrap", "agImagePreview", val);
      }
    });

    const adminGalleryGridEl = document.getElementById("adminGalleryGrid");
    if (adminGalleryGridEl) {
      adminGalleryGridEl.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-gallery-action]");
        if (!btn) return;
        const id = Number(btn.dataset.id);
        const action = btn.dataset.galleryAction;
        let items = readStore(KEYS.gallery, DEFAULT_GALLERY);

        if (action === "remove") {
          items = items.filter((g) => g.id !== id);
          writeStore(KEYS.gallery, items);
          renderDashboard();
          showToast("Gallery photo removed and synced to Gallery page.");
        } else if (action === "edit") {
          const g = items.find((item) => item.id === id);
          if (!g) return;
          document.getElementById("galleryModalTitle").textContent = "Update Gallery Photo";
          document.getElementById("agEditId").value = g.id;
          document.getElementById("agTitle").value = g.title;
          document.getElementById("agCategory").value = g.category;
          document.getElementById("agCaption").value = g.caption;
          document.getElementById("agImageFile").value = "";
          document.getElementById("agImageUrl").value = g.image && !g.image.startsWith("data:") ? g.image : "";
          pendingGalleryImage = g.image || "";
          showPreview("agImagePreviewWrap", "agImagePreview", pendingGalleryImage);
          openM("galleryEditModal");
        }
      });
    }

    document.getElementById("adminGalleryForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const items = readStore(KEYS.gallery, DEFAULT_GALLERY);
      const editId = document.getElementById("agEditId").value;
      const urlInput = document.getElementById("agImageUrl").value.trim();
      const finalImg = pendingGalleryImage || urlInput || "images/gallery-happy.jpg";

      const entry = {
        title: document.getElementById("agTitle").value.trim(),
        category: document.getElementById("agCategory").value,
        caption: document.getElementById("agCaption").value.trim(),
        image: finalImg
      };

      if (editId) {
        const idx = items.findIndex((g) => g.id === Number(editId));
        if (idx !== -1) items[idx] = { id: Number(editId), ...entry };
      } else {
        const nextId = items.length ? Math.max(...items.map((g) => g.id)) + 1 : 1;
        items.push({ id: nextId, ...entry });
      }
      if (writeStore(KEYS.gallery, items)) {
        closeM("galleryEditModal");
        renderDashboard();
        showToast("Gallery photo saved and synced to Gallery page.");
      }
    });

    document.getElementById("btnUpdatePricing").addEventListener("click", () => {
      const p = readStore(KEYS.pricing, DEFAULT_PRICING);
      document.getElementById("prBathSmall").value = p.grooming[0].small;
      document.getElementById("prBasicSmall").value = p.grooming[1].small;
      document.getElementById("prFullSmall").value = p.grooming[2].small;
      document.getElementById("prNail").value = p.grooming[3].small;
      document.getElementById("prStandardCat").value = p.hotel[0].cat;
      document.getElementById("prComfortCat").value = p.hotel[1].cat;
      openM("pricingModal");
    });

    document.getElementById("adminBookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const bookings = readStore(KEYS.bookings, DEFAULT_BOOKINGS);
      const editId = document.getElementById("abEditId").value;
      const entry = {
        owner: document.getElementById("abOwner").value.trim(),
        email: document.getElementById("abEmail").value.trim(),
        phone: document.getElementById("abPhone").value.trim(),
        petType: document.getElementById("abPet").value.trim(),
        service: document.getElementById("abService").value,
        date: document.getElementById("abDate").value,
        time: document.getElementById("abTime").value,
        status: document.getElementById("abStatus").value,
        message: document.getElementById("abMessage").value.trim()
      };

      if (editId) {
        const idx = bookings.findIndex((b) => b.id === Number(editId));
        if (idx !== -1) bookings[idx] = { id: Number(editId), ...entry };
      } else {
        const nextId = bookings.length ? Math.max(...bookings.map((b) => b.id)) + 1 : 1;
        bookings.unshift({ id: nextId, ...entry });
      }
      writeStore(KEYS.bookings, bookings);
      closeM("bookingModal");
      renderDashboard();
      showToast("Booking saved.");
    });

    document.getElementById("adminPetForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const pets = readStore(KEYS.pets, DEFAULT_PETS);
      const editId = document.getElementById("apEditId").value;
      const species = document.getElementById("apSpecies").value;
      const urlInput = document.getElementById("apImageUrl").value.trim();
      const existing = editId ? pets.find((p) => p.id === Number(editId)) : null;
      const finalImg = pendingPetImage || urlInput || (existing && existing.image) || "images/pet-default.jpg";

      const entry = {
        name: document.getElementById("apName").value.trim(),
        age: document.getElementById("apAge").value.trim(),
        species,
        status: document.getElementById("apStatus").value,
        breed: document.getElementById("apBreed").value.trim(),
        vaccination: document.getElementById("apVaccine").value.trim(),
        image: finalImg
      };

      if (editId) {
        const idx = pets.findIndex((p) => p.id === Number(editId));
        if (idx !== -1) pets[idx] = { id: Number(editId), ...entry };
      } else {
        const nextId = pets.length ? Math.max(...pets.map((p) => p.id)) + 1 : 1;
        pets.push({ id: nextId, ...entry });
      }
      if (writeStore(KEYS.pets, pets)) {
        closeM("petModal");
        renderDashboard();
        showToast("Pet profile & photo saved and synced to Adopt page.");
      }
    });

    document.getElementById("adminPricingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const p = readStore(KEYS.pricing, DEFAULT_PRICING);
      p.grooming[0].small = Number(document.getElementById("prBathSmall").value);
      p.grooming[1].small = Number(document.getElementById("prBasicSmall").value);
      p.grooming[2].small = Number(document.getElementById("prFullSmall").value);
      const nail = Number(document.getElementById("prNail").value);
      p.grooming[3].small = nail;
      p.grooming[3].medium = nail;
      p.grooming[3].large = nail;
      p.hotel[0].cat = Number(document.getElementById("prStandardCat").value);
      p.hotel[1].cat = Number(document.getElementById("prComfortCat").value);
      writeStore(KEYS.pricing, p);
      closeM("pricingModal");
      showToast("Pricing updated and synced to Services page.");
    });

    document.getElementById("btnPublishAnnouncement").addEventListener("click", () => {
      const settings = readStore(KEYS.settings, DEFAULT_SETTINGS);
      settings.announcement = document.getElementById("announcementInput").value.trim();
      writeStore(KEYS.settings, settings);
      syncSharedUI();
      showToast("Announcement banner updated across website.");
    });

    ["toggleGrooming", "toggleHotel", "toggleAdoption"].forEach((id) => {
      document.getElementById(id).addEventListener("change", () => {
        const settings = readStore(KEYS.settings, DEFAULT_SETTINGS);
        settings.groomingOpen = document.getElementById("toggleGrooming").checked;
        settings.hotelLimited = document.getElementById("toggleHotel").checked;
        settings.adoptionOpen = document.getElementById("toggleAdoption").checked;
        writeStore(KEYS.settings, settings);
        showToast("Service status updated.");
      });
    });

    renderDashboard();
  };

  document.addEventListener("DOMContentLoaded", () => {
    initStore();
    syncSharedUI();
    syncServicesPage();
    syncAdoptPage();
    syncGalleryPage();
    syncContactPage();
    initLoginPage();
    initAdminPage();
  });
})();