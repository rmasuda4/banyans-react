import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Banyans - Globally Inspired, Locally Sourced",
  description: "Kailua's Craft Kitchen and Lounge",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}