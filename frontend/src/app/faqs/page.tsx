import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import styles from "@/components/PolicyPage.module.css";
import { faqs } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Shreepad Infotech",
  description: "Answers to common questions about Shreepad Infotech services, careers and inquiries.",
};

export default function FaqPage() {
  return (
    <PolicyPage title="Frequently Asked Questions" intro="Find answers to common questions about working with Shreepad Infotech." slug="faqs">
      {faqs.map(({ question, answer }) => (
        <details className={styles.question} key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </PolicyPage>
  );
}
