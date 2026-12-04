import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy | Skymirror Home Unawatuna",
  description: "How Skymirror Home handles information sent through stay enquiries.",
};

export default function Privacy() {
  return (
    <main className="privacy section">
      <Link className="text-link" href="/">
        ← Back to Skymirror Home
      </Link>
      <h1>Privacy notice</h1>
      <p>
        This notice explains how Skymirror Home Unawatuna handles information
        you send through this website.
      </p>
      <h2>What we collect</h2>
      <p>
        When you send a stay enquiry, we receive your name, email address,
        preferred dates, number of guests and any message you include. We do
        not take payments on this website.
      </p>
      <h2>How we use it</h2>
      <p>
        Your details are used only to reply to your enquiry, confirm
        availability and arrange your stay. They are delivered to the host by
        email through our email provider (Resend) and are not stored in a
        database on this website or sold to anyone.
      </p>
      <h2>WhatsApp and maps</h2>
      <p>
        If you choose to contact us on WhatsApp or open Google Maps, those
        services handle your information under their own privacy policies.
      </p>
      <h2>CCTV at the property</h2>
      <p>
        CCTV operates 24/7 in designated areas of the property for security.
        Ask the host for camera locations before confirming your stay.
      </p>
      <h2>Your choices</h2>
      <p>
        You can ask the host to see or delete the enquiry details they hold
        about you by replying to any email from us.
      </p>
    </main>
  );
}
