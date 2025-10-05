"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SubmittedPage() {
  const router = useRouter();

  const [tale, setTale] = useState<string>("");

  useEffect(() => {
    const submittedTale = localStorage.getItem("submittedTale");

    if (!submittedTale) {
      router.replace("/");
      return;
    }

    setTale(submittedTale);
  }, [router]);

  return (
    <div className="prose mx-auto p-10">
      <h1>Your tale is ready!</h1>
      <p>{tale}</p>
      <Link href="/">
        <button className="btn btn-primary">Create New Tale</button>
      </Link>
    </div>
  );
}
