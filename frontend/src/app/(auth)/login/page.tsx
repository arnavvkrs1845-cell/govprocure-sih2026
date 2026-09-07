// Login Page — GovProcure
// Shared login for all user roles (startup, department, admin)
// TODO: Implement login form with email/password, role selection, DPIIT login option

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to your GovProcure account",
};

export default function LoginPage() {
  return (
    <div>
      {/* TODO: Login form with role-based redirect */}
      {/* TODO: "Forgot Password" link */}
      {/* TODO: "Register" link for new users */}
      {/* TODO: SSO options (DigiLocker, eSign) */}
    </div>
  );
}
