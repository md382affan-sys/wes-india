import OriginalContentPage from "@/components/public/OriginalContentPage";
import {
  findPageRecord,
  getPagePath,
  getPostRecords,
  renderExtractedHtml,
} from "@/lib/extractedContent";

export const metadata = {
  title: "Our Impact | Wazir Education Society",
};

const specializedImpactCategories = [
  "Impact Stories: Teachers",
  "Impact Stories: Parents",
  "Impact Stories: Volunteers",
  "Impact Stories: Students",
  "Impact Stories: CLAS",
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderStoryCards(posts) {
  return `<div class="articleGrid">${posts
    .map((post) => {
      const href = escapeHtml(getPagePath(post));
      const imageTag = post.html.match(/<img\b[^>]*\/?>/i)?.[0];
      const image = imageTag ? renderExtractedHtml(imageTag) : "";

      return `<article class="articleCard">${
        image
          ? `<a class="articleMedia" href="${href}">${image}</a>`
          : ""
      }<h3><a href="${href}">${escapeHtml(post.title)}</a></h3>${post.excerpt}<a class="articleReadMore" href="${href}">Read More</a></article>`;
    })
    .join("")}</div>`;
}

export default function Page() {
  const record = findPageRecord("/impact");
  const posts = getPostRecords();
  const studentStories = posts
    .filter((post) => post.categories.includes("Impact Stories: Students"))
    .slice(0, 3);
  const communityStories = posts
    .filter(
      (post) =>
        post.categories.includes("Impact Stories") &&
        !post.categories.some((category) =>
          specializedImpactCategories.includes(category)
        ) &&
        /\bcommunity\b/i.test(`${post.title} ${post.excerpt}`)
    )
    .slice(0, 3);
  const storyGroups = [studentStories, communityStories];
  let emptyStoryListIndex = 0;
  const html = record.html.replace(
    /<p class="no-posts-found">No posts found!<\/p>/gi,
    (placeholder) => {
      const stories = storyGroups[emptyStoryListIndex++];
      return stories?.length ? renderStoryCards(stories) : placeholder;
    }
  );

  return <OriginalContentPage record={{ ...record, html }} />;
}
