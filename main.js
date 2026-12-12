import { audiotool } from "@audiotool/nexus";

const app = document.createElement("div");

app.style.cssText = `
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 20px;
  background: #07182c;
  color: #38bdf8;
  border: 1px solid #38bdf8;
  border-radius: 15px;
  z-index: 9999;
`;

document.body.appendChild(app);

app.textContent = "Connecting to Audiotool...";

async function connect() {
  try {
    const at = await audiotool({
      clientId: "28c687c8-3777-4cff-8104-3ee8bbd3f96d",
      redirectUrl: "https://manholeguy.github.io/audiostats-ai/",
      scope: "project:write"
    });

    if (at.status === "authenticated") {
      app.textContent = "Connected: " + at.userName;
    } else {
      app.textContent = "";

      const button = document.createElement("button");
      button.textContent = "Connect to Audiotool";

      button.onclick = () => at.login();

      app.appendChild(button);
    }
  } catch (error) {
    app.textContent = "Connection failed: " + error.message;
    console.error(error);
  }
}

connect();
