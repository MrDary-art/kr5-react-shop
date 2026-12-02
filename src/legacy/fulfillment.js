export function syncFulfillmentFields(form, fulfillment) {
  const pickup = fulfillment === "pickup";
  ["date", "address", "time", "deliveryOption"].forEach((name) => {
    const field = form.elements[name];
    const group = field?.closest(".field-group");
    if (!group) return;
    group.hidden = pickup;
    field.disabled = pickup;
    if (pickup) {
      const error = group.querySelector(".field-error");
      if (error) error.textContent = "";
      (name === "date" ? group.querySelector("[data-date-trigger]") : field)?.setAttribute("aria-invalid", "false");
    }
  });
}
