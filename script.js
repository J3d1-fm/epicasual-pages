(function () {
  const recipient = "ceo@epicasual.com";

  function encode(value) {
    return encodeURIComponent(value || "");
  }

  function buildInterestMail(form) {
    const email = new FormData(form).get("email");
    return {
      subject: "Epicasual interest registration",
      body: [
        "A visitor registered interest on epicasual.com.",
        "",
        `Email: ${email}`
      ].join("\n")
    };
  }

  function buildContactMail(form) {
    const data = new FormData(form);
    return {
      subject: data.get("topic") || "Epicasual website contact",
      body: [
        "A visitor sent a message from epicasual.com.",
        "",
        `Name: ${data.get("name") || ""}`,
        `Email: ${data.get("email") || ""}`,
        `Topic: ${data.get("topic") || ""}`,
        "",
        "Message:",
        data.get("message") || ""
      ].join("\n")
    };
  }

  document.querySelectorAll(".mail-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.reportValidity()) {
        return;
      }

      const message =
        form.dataset.formType === "interest"
          ? buildInterestMail(form)
          : buildContactMail(form);

      window.location.href = `mailto:${recipient}?subject=${encode(message.subject)}&body=${encode(message.body)}`;
    });
  });
})();
