export async function generateMetadata() {
  const titles = [
    "Welcome to Next.js",
    "Modern Web Development",
    "React Applications Made Easy",
    "Building the Future",
    "Dynamic Web Solutions"
  ];

  const descriptions = [
    "A powerful React framework for production-ready applications",
    "Experience the next generation of web development with cutting-edge features",
    "Build fast, scalable applications with server-side rendering and static generation",
    "Discover modern web development patterns and best practices",
    "Create amazing user experiences with optimized performance"
  ];

  const keywords = [
    ["nextjs", "react", "javascript", "web development", "frontend"],
    ["server-side rendering", "static generation", "performance", "optimization"],
    ["modern web", "framework", "typescript", "full-stack", "jamstack"],
    ["responsive design", "progressive web app", "seo", "accessibility"],
    ["component-based", "routing", "api routes", "deployment", "vercel"]
  ];

  const randomTitle = titles[Math.floor(Math.random() * titles.length)];
  const randomDescription = descriptions[Math.floor(Math.random() * descriptions.length)];
  const randomKeywords = keywords[Math.floor(Math.random() * keywords.length)];

  return {
    title: randomTitle,
    description: randomDescription,
    keywords: randomKeywords.join(", "),
    authors: [{ name: "Next.js Team" }],
    creator: "Next.js",
    publisher: "Vercel",
    viewport: "width=device-width, initial-scale=1",
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: randomTitle,
      description: randomDescription,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: randomTitle,
      description: randomDescription,
    },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}