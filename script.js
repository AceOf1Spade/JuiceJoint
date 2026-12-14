/* Juice Joint / category explorer by Spade / AceOfEntertainment */
"use strict";

// 02 / Three categories share one large panel.
// Replace these summaries after the owner confirms the final menu.
const categories = {
  juice: {
    number: "01", label: "PRESSED JUICE", title: "Pressed juices",
    copy: "Pressed juices including Hydrate, plus lemon ginger shots"
  },
  smoothie: {
    number: "02", label: "BLENDED SMOOTHIES", title: "Smoothies",
    copy: "Green Alert, X-Press, Tropic and The Flex · See the shop menu for the current lineup"
  },
  bowl: {
    number: "03", label: "AÇAÍ BOWLS", title: "Açaí bowls",
    copy: "Açaí bowls with topping options including granola and honey · Ask the team about available add-ins"
  }
};
const categoryButtons = document.querySelectorAll(".menu-choice");
const menuDetail = document.querySelector("#menu-detail");
const detailTitle = document.querySelector("#detail-title");
const detailLabel = document.querySelector("#detail-label");
const detailCopy = document.querySelector("#detail-copy");
const detailNumber = document.querySelector(".detail-number");

if (menuDetail && detailTitle && detailLabel && detailCopy && detailNumber) {
  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.category;
      const category = categories[key];
      if (!category) return;
      categoryButtons.forEach((choice) => {
        choice.setAttribute("aria-pressed", String(choice === button));
      });
      menuDetail.dataset.current = key;
      detailLabel.textContent = category.label;
      detailTitle.textContent = category.title;
      detailCopy.textContent = category.copy;
      detailNumber.textContent = category.number;
    });
  });
}
