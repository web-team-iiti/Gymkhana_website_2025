"use client";

import React from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";

// "Portal login" button in the brand bar. Signed-in users get a Dashboard link.
const NavbarAuth = ({ onNavigate }) => {
  const { data: session } = useSession();

  return session ? (
    <Link href="/dashboard" onClick={onNavigate} className="btn btn-primary">
      Dashboard <span aria-hidden="true">→</span>
    </Link>
  ) : (
    <Link href="/login" onClick={onNavigate} className="btn btn-primary">
      Portal login <span aria-hidden="true">→</span>
    </Link>
  );
};

export default NavbarAuth;
