import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PolicyPage from "@/components/PolicyPage";
import styles from "@/components/PolicyPage.module.css";
import { policies } from "@/lib/policies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const policy = Object.prototype.hasOwnProperty.call(policies, slug) ? policies[slug] : undefined;
  return policy ? { title: `${policy.title} | Shreepad Infotech`, description: policy.intro } : {};
}

export default async function PolicyRoute({ params }: Props) {
  const { slug } = await params;
  if (!Object.prototype.hasOwnProperty.call(policies, slug)) notFound();
  const policy = policies[slug];
  return (
    <PolicyPage title={policy.title} intro={policy.intro} slug={slug}>
      {policy.sections.map((section) => (
        <article className={styles.section} key={section.title}>
          <h2>{section.title}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </article>
      ))}
    </PolicyPage>
  );
}
