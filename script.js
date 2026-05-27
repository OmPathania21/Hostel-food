const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const mealTypes = ["Breakfast", "Lunch", "Tiffin", "Dinner"];

const menuData = {
  H4: {
    Monday: {
      Breakfast: {
        "Main Dish": "Kande Pohe",
        Chutney: "Lemon, Sev",
        "Egg/Omelette/Bhurji": "Egg Bhurji / Paneer Bhurji",
        Cereals: "Chocos/Bournvita/Cornflakes",
        Sprouts: "Moong Sprouts",
        BBJ: "Bread, Butter, Mix Jam",
        "Tea/Coffee": "Tea/Coffee",
        "Fruit/Egg": "Banana / Boiled Egg",
        Milk: "Milk"
      },
      Lunch: {
        Dry: "Aloo Jeera",
        Gravy: "Rajma Masala",
        Dal: "Dal Tadka",
        "SP Rice": "Masala Rice",
        Roti: "Roti",
        Pickle: "Mix Pickle",
        "Curd/Chaas/Lassi": "Curd",
        "Rasam/Sambhar": "Sambhar",
        "Papad/Fryums": "Fryums",
        Salad: "Salad",
        "Plain Rice": "Steam Rice"
      },
      Tiffin: {
        Snack: "Misal Pav",
        BBJ: "Bread Butter Mix Jam",
        "Tea/Coffee": "Tea/Coffee",
        Fruits: "Fruits"
      },
      Dinner: {
        Dry: "Black Channa Dry",
        Gravy: "Dum Aloo",
        Dal: "Dal Palak",
        Salad: "Salad + Onion",
        Roti: "Roti",
        "SP Rice": "Jeera Rice",
        "Plain Rice": "Steam Rice",
        Chutney: "Dry Peanut Chutney",
        "Rasam/Sambhar": "Rasam",
        "Sweet/Dessert": "Fruit Custard"
      }
    },
    Tuesday: {
      Breakfast: {
        "Main Dish": "Idli / Vada",
        Chutney: "Coconut Chutney, Sambhar",
        "Egg/Omelette/Bhurji": "Egg Bhurji / Paneer Bhurji",
        Cereals: "Chocos/Bournvita/Cornflakes",
        Sprouts: "Boiled Peanut",
        BBJ: "Bread, Butter, Mix Jam",
        "Tea/Coffee": "Tea/Coffee",
        "Fruit/Egg": "Banana / Boiled Egg",
        Milk: "Milk"
      },
      Lunch: {
        Dry: "Karela Chatpata",
        Gravy: "Paneer Tikka Masala",
        Dal: "Dal Tadka",
        "SP Rice": "Coriander Rice",
        Roti: "Roti",
        Pickle: "Mix Pickle",
        "Curd/Chaas/Lassi": "Chaas",
        "Rasam/Sambhar": "Sambhar",
        "Papad/Fryums": "Rice Papad",
        Salad: "Salad",
        "Plain Rice": "Steam Rice"
      },
      Tiffin: {
        Snack: "Masala Maggie",
        BBJ: "Bread Butter Mix Jam",
        "Tea/Coffee": "Tea/Coffee",
        Fruits: "Fruits"
      },
      Dinner: {
        Dry: "Aloo Shimla",
        Gravy: "Mix Sprouts Masala",
        Dal: "Chana Dal",
        Salad: "Corn Salad",
        Roti: "Roti",
        "SP Rice": "Schezwan Fried Rice",
        "Plain Rice": "Steam Rice",
        Chutney: "Hot and Sour",
        "Rasam/Sambhar": "Rasam",
        "Sweet/Dessert": "Sewai Kheer"
      }
    },
    Wednesday: {
      Breakfast: {
        "Main Dish": "Besan Chilla",
        Chutney: "Green Chutney",
        "Egg/Omelette/Bhurji": "Egg Bhurji / Paneer Bhurji",
        Cereals: "Chocos/Bournvita/Cornflakes",
        Sprouts: "Boiled Corn",
        BBJ: "Bread, Butter, Mix Jam",
        "Tea/Coffee": "Tea/Coffee",
        "Fruit/Egg": "Banana / Boiled Egg",
        Milk: "Milk"
      },
      Lunch: {
        Dry: "Arabi Amritsari",
        Gravy: "Punjabi Chole Masala",
        Dal: "Dal Makhani",
        "SP Rice": "Onion Rice",
        Roti: "Methi Puri",
        Pickle: "Mix Pickle",
        "Curd/Chaas/Lassi": "Curd",
        "Rasam/Sambhar": "Sambhar",
        "Papad/Fryums": "Fryums",
        Salad: "Salad",
        "Plain Rice": "Steam Rice"
      },
      Tiffin: {
        Snack: "Masala Idli",
        BBJ: "Bread Butter Mix Jam",
        "Tea/Coffee": "Tea/Coffee",
        Fruits: "Fruits"
      },
      Dinner: {
        Dry: "Aloo Bhindi Dry",
        Gravy: "Gatte Ki Sabji",
        Dal: "Dal Tadka",
        Salad: "Salad",
        Roti: "Roti",
        "SP Rice": "Coconut Rice",
        "Plain Rice": "Steam Rice",
        Chutney: "Tomato Chutney",
        "Rasam/Sambhar": "Sambhar",
        "Sweet/Dessert": "Pineapple Sheera"
      }
    },
    Thursday: {
      Breakfast: {
        "Main Dish": "Onion Uttapam",
        Chutney: "Coconut Chutney, Sambhar",
        "Egg/Omelette/Bhurji": "Egg Bhurji / Paneer Bhurji",
        Cereals: "Chocos/Bournvita/Cornflakes",
        Sprouts: "Mix Sprouts",
        BBJ: "Bread, Butter, Mix Jam",
        "Tea/Coffee": "Tea/Coffee",
        "Fruit/Egg": "Banana / Boiled Egg",
        Milk: "Milk"
      },
      Lunch: {
        Dry: "Baingani Gajar Dry",
        Gravy: "Babycorn Mushroom",
        Dal: "Dal",
        "SP Rice": "Dal Khichdi",
        Roti: "Roti",
        Pickle: "Mix Pickle",
        "Curd/Chaas/Lassi": "Shrikhand + Rasna",
        "Rasam/Sambhar": "Sambhar",
        "Papad/Fryums": "Sabudana Papad",
        Salad: "Salad",
        "Plain Rice": "Steam Rice"
      },
      Tiffin: {
        Snack: "Dahi Vada",
        BBJ: "Bread Butter Mix Jam",
        "Tea/Coffee": "Tea/Coffee",
        Fruits: "Fruits"
      },
      Dinner: {
        Dry: "Onion Capsicum Masala",
        Gravy: "Aloo Matar",
        Dal: "Dal Palak",
        Salad: "Salad + Onion",
        Roti: "Roti",
        "SP Rice": "Masala Khichdi",
        "Plain Rice": "Steam Rice",
        Chutney: "Dry Peanut Chutney",
        "Rasam/Sambhar": "Sambhar",
        "Sweet/Dessert": "Gulab Jamun"
      }
    },
    Friday: {
      Breakfast: {
        "Main Dish": "Aloo Paratha",
        Chutney: "Coconut Chutney / Green Chutney",
        "Egg/Omelette/Bhurji": "Egg Bhurji / Paneer Bhurji",
        Cereals: "Chocos/Bournvita/Cornflakes",
        Sprouts: "Moong Sprouts",
        BBJ: "Bread, Butter, Mix Jam",
        "Tea/Coffee": "Tea/Coffee",
        "Fruit/Egg": "Banana / Boiled Egg",
        Milk: "Milk"
      },
      Lunch: {
        Dry: "Bhindi Masala Dry",
        Gravy: "Aloo Palak",
        Dal: "Dal Makhani",
        "SP Rice": "Curd Rice",
        Roti: "Roti",
        Pickle: "Mix Pickle",
        "Curd/Chaas/Lassi": "Chaas",
        "Rasam/Sambhar": "Sambhar",
        "Papad/Fryums": "Rice Papad",
        Salad: "Salad",
        "Plain Rice": "Steam Rice"
      },
      Tiffin: {
        Snack: "Pani Puri",
        BBJ: "Bread Butter Mix Jam",
        "Tea/Coffee": "Tea/Coffee",
        Fruits: "Fruits"
      },
      Dinner: {
        Dry: "Papaya Poriyal",
        Gravy: "Paneer Butter Masala",
        Dal: "Dal Adraki",
        Salad: "Salad",
        Roti: "Roti",
        "SP Rice": "Jeera Rice",
        "Plain Rice": "Steam Rice",
        Chutney: "Mirchi Thecha",
        "Rasam/Sambhar": "Rasam",
        "Sweet/Dessert": "Aam Ras"
      }
    },
    Saturday: {
      Breakfast: {
        "Main Dish": "Puri",
        Chutney: "Aloo Bhaji",
        "Egg/Omelette/Bhurji": "Egg Bhurji / Paneer Bhurji",
        Cereals: "Chocos/Bournvita/Cornflakes",
        Sprouts: "Boiled Peanut",
        BBJ: "Bread, Butter, Mix Jam",
        "Tea/Coffee": "Tea/Coffee",
        "Fruit/Egg": "Banana / Boiled Egg",
        Milk: "Milk"
      },
      Lunch: {
        Dry: "Lauki Channa Dry",
        Gravy: "Kadi Pakoda",
        Dal: "Dal Palak",
        "SP Rice": "Corn Rice",
        Roti: "Roti",
        Pickle: "Mix Pickle",
        "Curd/Chaas/Lassi": "Nimbu Pani",
        "Rasam/Sambhar": "Rasam",
        "Papad/Fryums": "Roasted Papad",
        Salad: "Salad",
        "Plain Rice": "Steam Rice"
      },
      Tiffin: {
        Snack: "White Sauce Pasta",
        BBJ: "Bread Butter Mix Jam",
        "Tea/Coffee": "Tea/Coffee",
        Fruits: "Fruits"
      },
      Dinner: {
        Dry: "Beetroot Upcurry",
        Gravy: "Bengal Sukhto",
        Dal: "Dal Tadka",
        Salad: "Corn Salad",
        Roti: "Roti",
        "SP Rice": "Dal Khichdi",
        "Plain Rice": "Steam Rice",
        Chutney: "Tomato Chutney",
        "Rasam/Sambhar": "Sambhar",
        "Sweet/Dessert": "Coconut Barfi"
      }
    },
    Sunday: {
      Breakfast: {
        "Main Dish": "Masala Dosa",
        Chutney: "Coconut Chutney, Sambhar",
        "Egg/Omelette/Bhurji": "Egg Bhurji / Paneer Bhurji",
        Cereals: "Chocos/Bournvita/Cornflakes",
        Sprouts: "Chana Sprouts",
        BBJ: "Bread, Butter, Mix Jam",
        "Tea/Coffee": "Tea/Coffee",
        "Fruit/Egg": "Banana / Boiled Egg",
        Milk: "Milk"
      },
      Lunch: {
        Dry: "Baigan Bharta",
        Gravy: "Chole",
        Dal: "Dal Fry",
        "SP Rice": "Pudina Rice",
        Roti: "Bhature",
        Pickle: "Mix Pickle",
        "Curd/Chaas/Lassi": "Lassi",
        "Rasam/Sambhar": "Sambhar",
        "Papad/Fryums": "Appalam Papad",
        Salad: "Salad + Onion",
        "Plain Rice": "Steam Rice"
      },
      Tiffin: {
        Snack: "Vada Pav",
        BBJ: "Bread Butter Mix Jam",
        "Tea/Coffee": "Tea/Coffee",
        Fruits: "Fruits"
      },
      Dinner: {
        Dry: "Aloo Methi Dry",
        Gravy: "Sambhar Tikka Masala",
        Dal: "Dal Makhani",
        Salad: "Salad",
        Roti: "Roti",
        "SP Rice": "Veg Pulao",
        "Plain Rice": "Steam Rice",
        Chutney: "-",
        "Rasam/Sambhar": "Rasam",
        "Sweet/Dessert": "Ice Cream"
      }
    }
  },
  H18: {
    Monday: {
      Breakfast: {
        "Main Dish": "Karela Poha / Pineapple Sheera",
        Chutney: "Matki Usal",
        "Egg/Omelette/Bhurji": "Boiled Egg / Paneer Bhurji",
        Cereals: "Cornflakes/Bournvita/Chocos/Muesli",
        Sprouts: "Boiled Black Channa",
        BBJ: "Bread, Butter and Mix Jam",
        "Tea/Coffee": "Tea and Coffee",
        "Fruit/Egg": "Banana",
        Milk: "Milk"
      },
      Lunch: {
        Dry: "Cabbage Kolhapuri",
        Gravy: "Black Chana Masala",
        Dal: "Masoor Dal",
        Rice: "Curd Rice",
        "Plain Rice": "Steam Rice",
        Roti: "Roti (with/without butter)",
        Pickle: "Mix Pickle",
        "Curd/Drinks": "Jaljeera Water",
        Papad: "Disco Papad",
        Salad: "Salad",
        "Sambhar/Rasam": "Rasam / Boiled Rice"
      },
      Tiffin: {
        Snack: "White Sauce Pasta",
        BBJ: "Bread, Butter and Mix Jam",
        "Tea/Coffee": "Tea/Coffee"
      },
      Dinner: {
        Dry: "Kaddu Kabul Dry",
        Gravy: "Veg Kofta Curry",
        "Special Rice": "Besebele Bhat",
        "Plain Rice": "Steam Rice",
        Dal: "Dal Tadka",
        Salad: "Salad",
        Roti: "Roti (with/without ghee)",
        Pickle: "Mix Pickle",
        "Rasam/Sambhar": "Rasam",
        "Sweet Dish": "Sev Boondi",
        Fruit: "Fruit"
      }
    },
    Tuesday: {
      Breakfast: {
        "Main Dish": "Besan Chilla",
        Chutney: "Green Chutney / Tomato Sauce",
        "Egg/Omelette/Bhurji": "Boiled Egg (Egg Bhurji) / Paneer Bhurji",
        Cereals: "Cornflakes/Bournvita/Chocos/Muesli",
        Sprouts: "Mix Sprouts",
        BBJ: "Bread, Butter and Mix Jam",
        "Tea/Coffee": "Tea and Coffee",
        "Fruit/Egg": "Banana",
        Milk: "Milk"
      },
      Lunch: {
        Dry: "Long Padwal Chana",
        Gravy: "Matar Paneer",
        Dal: "Yellow Dal",
        Rice: "Jeera Rice",
        "Plain Rice": "Steam Rice",
        Roti: "Roti (with/without ghee)",
        Pickle: "Mix Pickle",
        "Curd/Drinks": "Lemon Water",
        Papad: "Fryums",
        Salad: "Salad",
        "Sambhar/Rasam": "Sambhar"
      },
      Tiffin: {
        Snack: "Carrot Dosa",
        BBJ: "Bread, Peanut Butter and Mix Jam",
        "Tea/Coffee": "Tea/Coffee + Fresh Fruit"
      },
      Dinner: {
        Dry: "Baigan Chokha",
        Gravy: "Veg Jalfrezi",
        "Special Rice": "Tadka Rice",
        "Plain Rice": "Steam Rice",
        Dal: "Dal Panchratna",
        Salad: "Salad",
        Roti: "Roti (with/without ghee)",
        Pickle: "Mix Pickle",
        "Rasam/Sambhar": "Sambhar",
        "Sweet Dish": "Gulab Jamun",
        Fruit: "Fruit"
      }
    },
    Wednesday: {
      Breakfast: {
        "Main Dish": "Veg Upma",
        Chutney: "Coconut Chutney",
        "Egg/Omelette/Bhurji": "Boiled Egg / Paneer Bhurji",
        Cereals: "Cornflakes/Bournvita/Chocos/Muesli",
        Sprouts: "Peanuts",
        BBJ: "Bread, Butter and Mix Jam",
        "Tea/Coffee": "Tea and Coffee",
        "Fruit/Egg": "Banana",
        Milk: "Milk"
      },
      Lunch: {
        Dry: "Aloo Shimla",
        Gravy: "Chole Bhature",
        Dal: "Black Urad Dal Chilka",
        Rice: "Onion Rice",
        "Plain Rice": "Steam Rice",
        Roti: "Roti (with/without butter)",
        Pickle: "Mix Pickle/Thecha",
        "Curd/Drinks": "Lassi",
        Papad: "Fry Papad",
        Salad: "Mix Salad",
        "Sambhar/Rasam": "Sambhar / Boiled Rice"
      },
      Tiffin: {
        Snack: "Masala Sandwich",
        BBJ: "Bread, Butter and Mix Jam",
        "Tea/Coffee": "Tea/Coffee + Fresh Fruit"
      },
      Dinner: {
        Dry: "Tawa Veg",
        Gravy: "Moong Masala",
        "Special Rice": "Tomato Rice",
        "Plain Rice": "Steam Rice",
        Dal: "Dal Fry",
        Salad: "Salad",
        Roti: "Roti (with/without ghee)",
        Pickle: "Mix Pickle",
        "Rasam/Sambhar": "Rasam",
        "Sweet Dish": "Suji Besan Halwa",
        Fruit: "Fruit"
      }
    },
    Thursday: {
      Breakfast: {
        "Main Dish": "Aloo Paratha",
        Chutney: "Tomato Chutney / Curd",
        "Egg/Omelette/Bhurji": "Egg Bhurji / Paneer Bhurji",
        Cereals: "Cornflakes/Bournvita/Chocos/Muesli",
        Sprouts: "Sprouted Chana",
        BBJ: "Bread, Butter and Mix Jam",
        "Tea/Coffee": "Tea and Coffee",
        "Fruit/Egg": "Banana",
        Milk: "Milk"
      },
      Lunch: {
        Dry: "Gajar Matar Dry",
        Gravy: "Kadhi Pakoda",
        Dal: "Dal Palak",
        Rice: "Dal Khichdi",
        "Plain Rice": "Steam Rice",
        Roti: "Roti (with/without butter)",
        Pickle: "Mix Pickle",
        "Curd/Drinks": "Butter Milk",
        Papad: "Disco Papad",
        Salad: "Salad",
        "Sambhar/Rasam": "Rasam"
      },
      Tiffin: {
        Snack: "Pav Bhaji",
        BBJ: "Bread, Butter and Mix Jam",
        "Tea/Coffee": "Tea/Coffee"
      },
      Dinner: {
        Dry: "Aloo Padwal Bhaji",
        Gravy: "Pindi Chole",
        "Special Rice": "Tawa Pulav",
        "Plain Rice": "Steam Rice",
        Dal: "Dal Varan",
        Salad: "Salad",
        Roti: "Roti (with/without ghee)",
        Pickle: "Mix Pickle",
        "Rasam/Sambhar": "Sambhar",
        "Sweet Dish": "Sewai Kheer",
        Fruit: "Fruit"
      }
    },
    Friday: {
      Breakfast: {
        "Main Dish": "Idli Sambhar",
        Chutney: "Coconut Chutney",
        "Egg/Omelette/Bhurji": "Omelette / Boiled Egg / Paneer Bhurji",
        Cereals: "Cornflakes/Bournvita/Chocos/Muesli",
        Sprouts: "Sprouted Moong",
        BBJ: "Bread, Butter and Mix Jam",
        "Tea/Coffee": "Tea and Coffee",
        "Fruit/Egg": "Banana",
        Milk: "Milk"
      },
      Lunch: {
        Dry: "Beetroot Masala",
        Gravy: "White Chawli",
        Dal: "Mix Dal",
        Rice: "Lemon Rice",
        "Plain Rice": "Steam Rice",
        Roti: "Roti (with/without butter)",
        Pickle: "Mix Pickle",
        "Curd/Drinks": "Mint Shikanji",
        Papad: "Roasted Papad",
        Salad: "Mix Salad",
        "Sambhar/Rasam": "Sambhar / Boiled Rice"
      },
      Tiffin: {
        Snack: "Pani Puri",
        BBJ: "Bread, Butter and Mix Jam",
        "Tea/Coffee": "Tea/Coffee + Fresh Juice"
      },
      Dinner: {
        Dry: "Akkha Masoor",
        Gravy: "Dum Aloo Punjabi",
        "Special Rice": "Veg Dum Biryani",
        "Plain Rice": "Steam Rice",
        Dal: "Moong Dal Chilka",
        Salad: "Salad",
        Roti: "Roti (with/without ghee)",
        Pickle: "Mix Pickle",
        "Rasam/Sambhar": "Rasam",
        "Sweet Dish": "Ice Cream"
      }
    },
    Saturday: {
      Breakfast: {
        "Main Dish": "Sattu Paratha",
        Chutney: "Curd / Aloo Baingan Chokha",
        "Egg/Omelette/Bhurji": "Egg Bhurji / Paneer Bhurji",
        Cereals: "Cornflakes/Bournvita/Chocos/Muesli",
        Sprouts: "Peanuts",
        BBJ: "Bread, Butter and Mix Jam",
        "Tea/Coffee": "Tea and Coffee",
        "Fruit/Egg": "Banana",
        Milk: "Milk"
      },
      Lunch: {
        Dry: "Beans Poriyal",
        Gravy: "Methi Matar Masala",
        Dal: "Dal Fry",
        Rice: "Carrot Rice",
        "Plain Rice": "Steam Rice",
        Roti: "Roti (with/without butter)",
        Pickle: "Mix Pickle/Thecha",
        "Curd/Drinks": "Aam Panna",
        Papad: "Fryums",
        Salad: "Mix Sprout Salad",
        "Sambhar/Rasam": "Rasam"
      },
      Tiffin: {
        Snack: "Dabeli",
        BBJ: "Bread, Butter and Mix Jam",
        "Tea/Coffee": "Tea/Coffee"
      },
      Dinner: {
        Dry: "Kathal Dry",
        Gravy: "Aloo Gobhi Matar",
        "Special Rice": "Fried Rice",
        "Plain Rice": "Steam Rice",
        Dal: "Akkha Masoor Dal",
        Salad: "Salad",
        Roti: "Roti (with/without ghee)",
        Pickle: "Mix Pickle",
        "Rasam/Sambhar": "Sambhar",
        "Sweet Dish": "Imarti",
        Fruit: "Fruit"
      }
    },
    Sunday: {
      Breakfast: {
        "Main Dish": "Masala Dosa",
        Chutney: "Sambar & Chutney",
        "Egg/Omelette/Bhurji": "Boiled Egg / Egg Bhurji / Paneer Bhurji",
        Cereals: "Cornflakes/Bournvita/Chocos/Muesli",
        Sprouts: "Mix Sprouts",
        BBJ: "Bread, Butter and Mix Jam",
        "Tea/Coffee": "Tea and Coffee",
        "Fruit/Egg": "Banana",
        Milk: "Milk"
      },
      Lunch: {
        Dry: "Aloo Latpata",
        Gravy: "Rajma Masala",
        Dal: "Arhar Dal Fry",
        Rice: "Green Peas Pulav",
        "Plain Rice": "Steam Rice",
        Roti: "Methi Puri",
        Pickle: "Mix Pickle",
        "Curd/Drinks": "Curd",
        Papad: "Disco Papad",
        Salad: "Salad",
        "Sambhar/Rasam": "Sambhar"
      },
      Tiffin: {
        Snack: "Chhole Tikki",
        BBJ: "Bread, Butter and Mix Jam",
        "Tea/Coffee": "Tea/Coffee"
      },
      Dinner: {
        Dry: "Gawar Singardana",
        Gravy: "Paneer Handi / Egg Masala",
        "Special Rice": "Jeera Rice",
        "Plain Rice": "Steam Rice",
        Dal: "Dal Lasooni",
        Salad: "Salad",
        Roti: "Roti (with/without ghee)",
        Pickle: "Mix Pickle",
        "Rasam/Sambhar": "Rasam",
        "Sweet Dish": "Rasgulla",
        Fruit: "Fruit"
      }
    }
  }
};

const knownExtras = {
  H4: {
    Wednesday: { Dinner: "Chicken Lucknow Biryani" },
    Sunday: { Dinner: "Chicken Qeema Biryani" }
  }
};

Object.entries(menuData).forEach(([hostel, week]) => {
  Object.entries(week).forEach(([day, meals]) => {
    ["Lunch", "Dinner"].forEach((mealName) => {
      if (meals[mealName] && !("Extra" in meals[mealName])) {
        meals[mealName].Extra = "-";
      }
    });
    const dinnerExtra = knownExtras?.[hostel]?.[day]?.Dinner;
    if (dinnerExtra && meals.Dinner) {
      meals.Dinner.Extra = dinnerExtra;
    }
  });
});

const state = {
  hostel: "H4",
  day: "Monday",
  meal: "Breakfast",
  compareDay: "Monday",
  compareMeal: "Lunch"
};

const views = {
  home: document.getElementById("homeView"),
  browser: document.getElementById("browserView"),
  compare: document.getElementById("compareView")
};

const hostelOptions = document.getElementById("hostelOptions");
const dayOptions = document.getElementById("dayOptions");
const mealOptions = document.getElementById("mealOptions");
const menuDetails = document.getElementById("menuDetails");
const selectionSummary = document.getElementById("selectionSummary");
const compareDayOptions = document.getElementById("compareDayOptions");
const compareMealOptions = document.getElementById("compareMealOptions");
const h4Compare = document.getElementById("h4Compare");
const h18Compare = document.getElementById("h18Compare");

function showView(key) {
  Object.values(views).forEach(v => v.classList.remove("active"));
  views[key].classList.add("active");
}

function renderChips(container, items, active, onClick) {
  container.innerHTML = "";
  items.forEach(item => {
    const btn = document.createElement("button");
    btn.className = `chip ${item === active ? "active" : ""}`;
    btn.textContent = item;
    btn.addEventListener("click", () => onClick(item));
    container.appendChild(btn);
  });
}

function renderDetails(target, obj) {
  target.innerHTML = "";
  if (!obj || Object.keys(obj).length === 0) {
    target.innerHTML = '<p class="empty">Menu not found for this selection.</p>';
    return;
  }
  Object.entries(obj).forEach(([k, v]) => {
    const el = document.createElement("article");
    el.className = "detail-item";
    el.innerHTML = `<div class="k">${k}</div><div class="v">${v}</div>`;
    target.appendChild(el);
  });
}

function getSelectionMenu(hostel, day, meal) {
  return menuData?.[hostel]?.[day]?.[meal] || {};
}

function renderBrowser() {
  renderChips(hostelOptions, Object.keys(menuData), state.hostel, (hostel) => {
    state.hostel = hostel;
    refreshBrowserDetails();
    renderBrowser();
  });

  renderChips(dayOptions, days, state.day, (day) => {
    state.day = day;
    refreshBrowserDetails();
    renderBrowser();
  });

  renderChips(mealOptions, mealTypes, state.meal, (meal) => {
    state.meal = meal;
    refreshBrowserDetails();
    renderBrowser();
  });

  refreshBrowserDetails();
}

function refreshBrowserDetails() {
  const data = getSelectionMenu(state.hostel, state.day, state.meal);
  selectionSummary.textContent = `${state.hostel} | ${state.day} | ${state.meal}`;
  renderDetails(menuDetails, data);
}

function renderCompare() {
  renderChips(compareDayOptions, days, state.compareDay, (day) => {
    state.compareDay = day;
    refreshCompareDetails();
    renderCompare();
  });

  renderChips(compareMealOptions, mealTypes, state.compareMeal, (meal) => {
    state.compareMeal = meal;
    refreshCompareDetails();
    renderCompare();
  });

  refreshCompareDetails();
}

function refreshCompareDetails() {
  renderDetails(h4Compare, getSelectionMenu("H4", state.compareDay, state.compareMeal));
  renderDetails(h18Compare, getSelectionMenu("H18", state.compareDay, state.compareMeal));
}

function wireNav() {
  document.getElementById("startBrowseBtn").addEventListener("click", () => {
    showView("browser");
  });

  document.getElementById("openCompareBtn").addEventListener("click", () => {
    showView("compare");
  });

  document.getElementById("backHomeBtn").addEventListener("click", () => {
    showView("home");
  });

  document.getElementById("goCompareBtn").addEventListener("click", () => {
    showView("compare");
  });

  document.getElementById("backHomeFromCompareBtn").addEventListener("click", () => {
    showView("home");
  });

  document.getElementById("browseFromCompareBtn").addEventListener("click", () => {
    showView("browser");
  });
}

renderBrowser();
renderCompare();
wireNav();
