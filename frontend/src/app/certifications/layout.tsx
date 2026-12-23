import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certifications - Tushar Ingale",
  description:
    "View Tushar Ingale's certifications, cloud training, workshops, and badges.",
  openGraph: {
    title: "Certifications - Tushar Ingale",
    description:
      "Certifications, AWS training, workshops, and coding achievements by Tushar Ingale.",
    url: "https://iyumtush.runs-on.dev/certifications",
    siteName: "Tushar Ingale",
    images: [
      {
        url: "/images/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Tushar Ingale Certifications",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Certifications - Tushar Ingale",
    description:
      "Certifications, AWS training, workshops, and coding achievements by Tushar Ingale.",
    images: ["/images/thumbnail.png"],
  },
};

export default function CertificationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
