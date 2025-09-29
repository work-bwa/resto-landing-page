document.addEventListener("DOMContentLoaded", () => {
  const tabContents = [
    {
      chefName: "Budi Santoso",
      category: "Indonesian Cuisine",
      location: "Jakarta, Indonesia",
      experience: "15 Tahun",
      restaurant: "Nusantara Kitchen",
      restaurantImage: "/src/assets/images/thumbnails/resto-chef-1.jpg",
      chefImage: "/src/assets/images/thumbnails/chef-1.jpg",
    },
    {
      chefName: "Sarah Wijaya",
      category: "Pastry & Dessert",
      location: "Bandung, Indonesia",
      experience: "10 Tahun",
      restaurant: "Sweet Dreams Bakery",
      restaurantImage: "/src/assets/images/thumbnails/resto-chef-2.jpg",
      chefImage: "/src/assets/images/thumbnails/chef-2.jpg",
    },
    {
      chefName: "Ahmad Hidayat",
      category: "Seafood Specialist",
      location: "Surabaya, Indonesia",
      experience: "12 Tahun",
      restaurant: "Ocean Pearl Restaurant",
      restaurantImage: "/src/assets/images/thumbnails/resto-chef-3.jpg",
      chefImage: "/src/assets/images/thumbnails/chef-3.jpg",
    },
    {
      chefName: "Made Wirawan",
      category: "Grill & BBQ",
      location: "Bali, Indonesia",
      experience: "18 Tahun",
      restaurant: "Bali Grill House",
      restaurantImage: "/src/assets/images/thumbnails/resto-chef-4.jpg",
      chefImage: "/src/assets/images/thumbnails/chef-4.jpg",
    },
  ];

  const tabs = document.querySelectorAll(".tab-item");

  function updateTabContent(index) {
    const selectedContent = tabContents[index];
    const chefImageElement = document.querySelector(".tab-content img");
    if (chefImageElement) chefImageElement.src = selectedContent.chefImage;

    const chefNameElement = document.querySelector(".tab-content h2");
    if (chefNameElement) chefNameElement.textContent = selectedContent.chefName;

    // const locationElement = document.querySelector(".tab-content .text-muted");
    // if (locationElement) locationElement.textContent = selectedContent.location;

    const experienceElement = document.querySelector(".experience-years");
    if (experienceElement)
      experienceElement.textContent = selectedContent.experience;

    const restaurantNameElement = document.querySelector(".resto-name");
    if (restaurantNameElement)
      restaurantNameElement.textContent = selectedContent.restaurant;

    const restaurantImageElement = document.querySelector(
      ".tab-content .h-[132px] img"
    );
    if (restaurantImageElement)
      restaurantImageElement.src = selectedContent.restaurantImage;
  }

  function setActiveTab(index) {
    tabs.forEach((tab) => {
      tab.classList.remove("bg-white");
      const profileDetailsLink = tab.querySelector("a");
      if (profileDetailsLink) {
        profileDetailsLink.classList.remove("opacity-100");
        profileDetailsLink.classList.add("opacity-0");
      }
      const locationIcon = tab.querySelector(".location-icon");
      if (locationIcon) {
        locationIcon.classList.remove("bg-muted");
        locationIcon.classList.add("bg-foreground");
      }
    });

    const activeTab = tabs[index];
    activeTab.classList.add("bg-white");
    const profileDetailsLink = activeTab.querySelector("a");
    if (profileDetailsLink) {
      profileDetailsLink.classList.remove("opacity-0");
      profileDetailsLink.classList.add("opacity-100");
    }
    const locationIcon = activeTab.querySelector(".location-icon");
    if (locationIcon) {
      locationIcon.classList.remove("bg-foreground");
      locationIcon.classList.add("bg-muted");
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      setActiveTab(index);
      updateTabContent(index);
    });
  });

  setActiveTab(0);
  updateTabContent(0);
});
