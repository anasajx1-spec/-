const listings = [
  {
    id: 1,
    title: "تويوتا كامري 2020 بحالة ممتازة",
    category: "سيارات",
    price: "89,000 ريال",
    location: "الرياض",
    description: "سيارة نظيفة، ماشي 75,000 كم، صيانة الوكالة.",
    img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    title: "آيفون 14 برو 256GB",
    category: "إلكترونيات",
    price: "3,200 ريال",
    location: "جدة",
    description: "جهاز بحالة ممتازة، مع الضمان، بدون خدوش.",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    title: "شقة للإيجار في حي العليا",
    category: "عقارات",
    price: "4,500 ريال/شهريًا",
    location: "الدمام",
    description: "شقة 3 غرف نوم وصالة، قريبة من الخدمات.",
    img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    title: "طاولة سفرة خشبية + 6 كراسي",
    category: "أثاث",
    price: "950 ريال",
    location: "الخبر",
    description: "طاولة وكراسي بحالة جيدة، مثالية للمنزل.",
    img: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    title: "مطور ويب عن بعد",
    category: "وظائف",
    price: "راتب تنافسي",
    location: "عن بُعد",
    description: "باحث عن مطور واجهات HTML/CSS/JS بخبرة 3 سنوات.",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    title: "دراجة نارية هوندا 2022",
    category: "سيارات",
    price: "18,500 ريال",
    location: "المدينة",
    description: "دراجة بدون حوادث، المحرك نظيف.",
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80"
  }
];

const listingsGrid = document.getElementById("listings-grid");
const categoryButtons = document.querySelectorAll(".category-btn");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const newAdBtn = document.getElementById("new-ad-btn");

function renderCards(items) {
  listingsGrid.innerHTML = items.map(item => `
    <article class="card">
      <img src="${item.img}" alt="${item.title}" />
      <div class="card-content">
        <div class="card-meta">
          <span>${item.category}</span>
          <span>${item.location}</span>
        </div>
        <h3 class="card-title">${item.title}</h3>
        <p class="card-description">${item.description}</p>
        <p class="card-price">${item.price}</p>
      </div>
    </article>
  `).join("");
}

function filterListings(category, query) {
  return listings.filter(item => {
    const matchesCategory = category === "all" || item.category === category;
    const matchesQuery = query.length === 0 || [item.title, item.description, item.location]
      .some(field => field.toLowerCase().includes(query.toLowerCase()));
    return matchesCategory && matchesQuery;
  });
}

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    categoryButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.category;
    const query = searchInput.value.trim();
    renderCards(filterListings(category, query));
  });
});

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  const activeButton = document.querySelector(".category-btn.active");
  const category = activeButton ? activeButton.dataset.category : "all";
  const query = searchInput.value.trim();
  renderCards(filterListings(category, query));
});

newAdBtn.addEventListener("click", () => {
  alert("هذا نموذج أولي، يمكن إضافة صفحة إنشاء إعلان لاحقًا.");
});

renderCards(listings);
