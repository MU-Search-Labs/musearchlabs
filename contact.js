let selectedPlan = "";

const choosePlanButtons = document.querySelectorAll(".choose-plan-btn");
const modal = document.getElementById("contactModal");

choosePlanButtons.forEach(button => {
  button.addEventListener("click", function () {
    selectedPlan = this.getAttribute("data-plan");
    modal.style.display = "flex";
  });
});

// Email Option
document.getElementById("emailOption").addEventListener("click", function () {

  const message =
`Hello,

I am interested in: ${selectedPlan}`;

  const emailAddress = "usmanasmat189@gmail.com";

  const mailtoLink =
    `mailto:${emailAddress}?subject=Plan Inquiry - ${selectedPlan}&body=${encodeURIComponent(message)}`;

  window.open(mailtoLink, "_blank");
  modal.style.display = "none";
});

// WhatsApp Option
document.getElementById("whatsappOption").addEventListener("click", function () {

  const message =
`Hello,

I am interested in: ${selectedPlan}`;

  const whatsappNumber = "923036388719";

  const whatsappLink =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappLink, "_blank");
  modal.style.display = "none";
});