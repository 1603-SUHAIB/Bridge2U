export const msalConfig = {
  auth: {
    clientId: "a97b6d7f-36da-4122-902e-e2c20d0523dc",
    authority: "https://login.microsoftonline.com/bcb7e647-9364-44c8-9543-3e67f39424b3",
    redirectUri: "http://localhost:3000"
  }
};

export const loginRequest = {
  scopes: ["User.Read"]
};
