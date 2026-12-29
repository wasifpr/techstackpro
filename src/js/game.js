// Spot the Phish — vanilla JS mini-game. No tracking, no external assets.
// To add a question: copy one object below. phish:true = phishing, false = legit.
// "why" is shown after answering — explain the red flags (or why it is safe).
(function () {
  var QUESTIONS = [
    { from: "IT Support <it-support@company-helpdesk-secure.com>", subject: "URGENT: Your password expires in 2 hours",
      body: "Dear user, your password will expire today. Click here immediately and enter your current password to keep access. Do not delay or your account will be deleted.",
      phish: true, why: "Phish. Look-alike domain (company-helpdesk-secure.com), urgency and a link asking for your current password. Real IT never asks you to type your password from an email link." },
    { from: "HR Team <hr@yourcompany.com>", subject: "Updated leave policy on the intranet",
      body: "Hi team, the updated leave policy is now on the company intranet under HR > Policies. Please read it before applying for leave next quarter. No action needed today.",
      phish: false, why: "Legit. Correct company domain, no link demanding credentials, no urgency, and it points you to a place you navigate to yourself." },
    { from: "Bank Alerts <alerts@secure-bank-verify.in>", subject: "Share the OTP to stop a suspicious transaction",
      body: "We detected a suspicious transaction. Our officer will call you. Please share the OTP you receive so we can cancel it immediately.",
      phish: true, why: "Phish. Banks never ask for OTPs — not by email, not by call. Anyone asking for your OTP is the fraudster." },
    { from: "Microsoft Account Team <account-security-noreply@accountprotection.microsoft.com>", subject: "New sign-in to your account",
      body: "We detected a new sign-in from Dubai, UAE. If this was you, no action is needed. If not, review recent activity in your account security page.",
      phish: false, why: "Legit. Genuine Microsoft domain, informational tone, and it tells you to check your account page yourself instead of entering credentials via a link." },
    { from: "CEO Office <ceo.office@yourcompanny.com>", subject: "Confidential: buy gift cards now",
      body: "I am in a meeting. Buy 5 gift cards urgently and send me the codes. Do not tell anyone, this is a surprise for the team.",
      phish: true, why: "Phish. Misspelled domain (yourcompanny), secrecy, urgency and gift cards — the classic CEO-fraud pattern." },
    { from: "IT Service Desk <servicedesk@yourcompany.com>", subject: "Scheduled maintenance Sunday 2-4 AM",
      body: "Planned maintenance this Sunday 2-4 AM. Email and VPN may be unavailable. No action required. Ticket reference: CHG-4821.",
      phish: false, why: "Legit. Internal domain, advance notice, reference number, and nothing for you to click or approve." },
    { from: "MFA System <no-reply@auth-verify-now.com>", subject: "Approve the sign-in request",
      body: "A sign-in is waiting. Tap Approve on your authenticator app now to avoid account lock. If you did not request this, approve anyway to verify it is you.",
      phish: true, why: "Phish. Never approve an MFA push you did not start — that is exactly how attackers get in. Deny it and report to IT." },
    { from: "Finance <finance@yourcompany.com>", subject: "Your payslip is available",
      body: "Your payslip for this month is available in the HR portal. Log in the usual way from the company homepage to view it.",
      phish: false, why: "Legit. It does not attach the payslip or link to a login page — it sends you to the portal you already know." },
    { from: "Courier Delivery <tracking@fastparcel-delivery-update.com>", subject: "Pay Rs. 49 customs fee to release your parcel",
      body: "Your parcel is held. Pay a small customs fee of Rs. 49 using the link below within 24 hours or it will be returned.",
      phish: true, why: "Phish. Small payment + urgency + unknown domain. Paying enters your card on a fake page. Check tracking only on the courier's real site/app." },
    { from: "Accounts Payable <ap@yourcompany.com>", subject: "Invoice INV-2214 approved for payment",
      body: "Invoice INV-2214 from your approved vendor has been verified against PO-9031 and scheduled for payment on Friday. No action needed from you.",
      phish: false, why: "Legit. Internal sender, specific PO/invoice references matching your process, and no request to change bank details or click anything." }
  ];
  var i = 0, score = 0, streak = 0, best = 0;
  var $ = function (id) { return document.getElementById(id); };
  function show() {
    var q = QUESTIONS[i];
    $("gameRound").textContent = "Round " + (i + 1) + " of " + QUESTIONS.length;
    $("gameScore").textContent = "Score: " + score;
    $("gameStreak").textContent = "Streak: " + streak;
    $("gameBar").style.width = (i / QUESTIONS.length * 100) + "%";
    $("mailFrom").textContent = q.from;
    $("mailSubject").textContent = q.subject;
    $("mailBody").textContent = q.body;
    $("mailCard").hidden = false; $("gameActions").hidden = false;
    $("gameFeedback").hidden = true; $("gameFinal").hidden = true;
    $("btnPhish").focus();
  }
  function answer(saidPhish) {
    var q = QUESTIONS[i], correct = saidPhish === q.phish;
    if (correct) { score++; streak++; best = Math.max(best, streak); } else { streak = 0; }
    $("gameScore").textContent = "Score: " + score;
    $("gameStreak").textContent = "Streak: " + streak;
    $("feedbackText").innerHTML = "<strong>" + (correct ? "Correct. " : "Not quite. ") + "</strong>";
    $("feedbackText").appendChild(document.createTextNode(q.why));
    $("gameActions").hidden = true; $("gameFeedback").hidden = false;
    $("btnNext").textContent = i === QUESTIONS.length - 1 ? "See my rank" : "Next message";
    $("btnNext").focus();
  }
  function finish() {
    $("gameBar").style.width = "100%";
    $("mailCard").hidden = true; $("gameActions").hidden = true; $("gameFeedback").hidden = true;
    var rank = score >= 9 ? "Human Firewall" : score >= 7 ? "Phish Hunter" : score >= 5 ? "Cyber Aware" : "Cyber Rookie";
    $("finalRank").textContent = rank;
    $("finalText").textContent = "You scored " + score + " of " + QUESTIONS.length + " (best streak " + best + "). " +
      (score >= 7 ? "Attackers will have a hard day with you." : "Good start — read the red-flag notes and try again, you will spot them faster.");
    var text = "I scored " + score + "/" + QUESTIONS.length + " on Spot the Phish and earned the rank: " + rank + ". Can you beat me? https://techstackpro.in/game/";
    $("shareWhats").href = "https://wa.me/?text=" + encodeURIComponent(text);
    $("shareX").href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text);
    $("btnCopyScore").onclick = function () {
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { $("btnCopyScore").textContent = "Copied!"; });
    };
    $("gameFinal").hidden = false; $("btnRestart").focus();
  }
  $("btnPhish").addEventListener("click", function () { answer(true); });
  $("btnLegit").addEventListener("click", function () { answer(false); });
  $("btnNext").addEventListener("click", function () { i++; i < QUESTIONS.length ? show() : finish(); });
  $("btnRestart").addEventListener("click", function () { i = 0; score = 0; streak = 0; best = 0; show(); });
  document.addEventListener("keydown", function (e) {
    if (!$("gameActions").hidden && (e.key === "p" || e.key === "P")) answer(true);
    if (!$("gameActions").hidden && (e.key === "l" || e.key === "L")) answer(false);
  });
  show();
})();
