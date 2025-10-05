import "./globals.css";

import type { Metadata } from "next";
import type { PropsWithChildren } from "react";

import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "ChatGPT Tale Maker",
  description: "Make tales with ChatGPT",
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
