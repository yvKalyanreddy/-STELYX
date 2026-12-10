const STELLYX_ACKNOWLEDGEMENT = {
  notificationSubject: "STELLYX | New Client Enquiry",
  acknowledgementSubject: "We've received your enquiry – STELLYX Technologies",
  inboxAddress: "stellyxtechnologies@gmail.com",
  processedKeyPrefix: "STELLYX_ACK_PROCESSED_",
};

function sendStellyxEnquiryAcknowledgements() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) {
    console.log("Another acknowledgement run is already in progress.");
    return;
  }

  try {
    const properties = PropertiesService.getScriptProperties();
    const query =
      'in:inbox newer_than:30d subject:"' +
      STELLYX_ACKNOWLEDGEMENT.notificationSubject +
      '"';
    const pageSize = 100;
    let start = 0;

    while (true) {
      const threads = GmailApp.search(query, start, pageSize);
      if (threads.length === 0) {
        break;
      }

      threads.forEach(function (thread) {
        thread.getMessages().forEach(function (message) {
          if (message.getSubject().trim() !== STELLYX_ACKNOWLEDGEMENT.notificationSubject) {
            return;
          }

          const processedKey =
            STELLYX_ACKNOWLEDGEMENT.processedKeyPrefix + message.getId();
          if (properties.getProperty(processedKey)) {
            return;
          }

          try {
            const body = message.getPlainBody();
            const clientEmail = getStellyxField(body, ["Email", "Email address"]);
            const clientName = getStellyxField(body, ["Name", "Full name"])
              .replace(/[\r\n]+/g, " ")
              .trim()
              .slice(0, 120);

            if (!isValidClientEmail(clientEmail)) {
              properties.setProperty(processedKey, "SKIPPED_INVALID_EMAIL");
              console.warn(
                "Skipped enquiry notification without a valid client email. Message ID: " +
                  message.getId(),
              );
              return;
            }

            if (
              clientEmail.toLowerCase() ===
              STELLYX_ACKNOWLEDGEMENT.inboxAddress.toLowerCase()
            ) {
              properties.setProperty(processedKey, "SKIPPED_OWN_EMAIL");
              console.warn(
                "Skipped acknowledgement to the STELLYX inbox. Message ID: " +
                  message.getId(),
              );
              return;
            }

            const greeting = clientName ? "Hi " + clientName + "," : "Hi there,";
            const acknowledgementBody = [
              greeting,
              "",
              "Thank you for contacting STELLYX Technologies!",
              "",
              "We've successfully received your enquiry. Our team will carefully review your requirements and get back to you shortly.",
              "",
              "We appreciate your interest in STELLYX and look forward to connecting with you!",
              "",
              "Warm regards,",
              "Team STELLYX",
              "STELLYX Technologies",
            ].join("\n");

            GmailApp.sendEmail(
              clientEmail,
              STELLYX_ACKNOWLEDGEMENT.acknowledgementSubject,
              acknowledgementBody,
              { name: "Team STELLYX" },
            );
            properties.setProperty(processedKey, "SENT");
            console.log("Acknowledgement sent for enquiry message " + message.getId());
          } catch (error) {
            console.error(
              "Could not process enquiry message " + message.getId() + ": " + error,
            );
          }
        });
      });

      start += threads.length;
      if (threads.length < pageSize) {
        break;
      }
    }
  } finally {
    lock.releaseLock();
  }
}

function createStellyxAcknowledgementTrigger() {
  GmailApp.getInboxUnreadCount();

  const handlerName = "sendStellyxEnquiryAcknowledgements";
  const existingTrigger = ScriptApp.getProjectTriggers().some(function (trigger) {
    return trigger.getHandlerFunction() === handlerName;
  });

  if (!existingTrigger) {
    ScriptApp.newTrigger(handlerName).timeBased().everyMinutes(5).create();
    console.log("Created the five-minute STELLYX acknowledgement trigger.");
  } else {
    console.log("The STELLYX acknowledgement trigger already exists.");
  }
}

function getStellyxField(body, labels) {
  const escapedLabels = labels.map(function (label) {
    return label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  });
  const fieldPattern = new RegExp(
    "^\\s*(?:" + escapedLabels.join("|") + ")\\s*:\\s*(.*?)\\s*$",
    "im",
  );
  const match = body.match(fieldPattern);
  return match ? match[1].trim() : "";
}

function isValidClientEmail(email) {
  return (
    email.length <= 254 &&
    /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)
  );
}
