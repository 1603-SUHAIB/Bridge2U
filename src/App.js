import React from "react";
import { useMsal, AuthenticatedTemplate, UnauthenticatedTemplate, useAccount } from "@azure/msal-react";
import { loginRequest } from "./authConfig";

function App() {
  const { instance } = useMsal();
  const accounts = instance.getAllAccounts();
  const account = accounts.length > 0 ? accounts[0] : null;

  const handleLogin = () => {
    instance.loginPopup(loginRequest).catch(e => {
      console.error(e);
    });
  };

  const handleLogout = () => {
    instance.logoutPopup();
  };

  return (
    <div>
      <AuthenticatedTemplate>
        <h2>Welcome, {account && account.username}</h2>
        <button onClick={handleLogout}>Logout</button>
        {/* Add appointment UI here */}
      </AuthenticatedTemplate>

      <UnauthenticatedTemplate>
        <h2>Please sign in</h2>
        <button onClick={handleLogin}>Login</button>
      </UnauthenticatedTemplate>
    </div>
  );
}

export default App;
