(() => {
  // Quick bail-out: if the page title doesn't mention a 404, do nothing.
  if (!document.title.includes("404")) return;

  // Look for the Jetty / Stapler 404 signature to avoid false positives.
  const body = document.body?.innerText ?? "";
  const isJenkins404 =
    body.includes("HTTP ERROR 404") ||
    (body.includes("404") && body.includes("Stapler"));

  if (isJenkins404) {
    // Encode the current path so Jenkins redirects back here after login.
    const from = encodeURIComponent(window.location.pathname + window.location.search);
    const loginURL =
      `https://jenkins.it-quickencs.com/securityRealm/commenceLogin?from=${from}`;
    window.location.replace(loginURL);
  }
})();
