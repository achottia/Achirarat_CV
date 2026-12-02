// Blog
// Each post is its own file in lang/blog/<slug>.js.
// To add a post: copy one of those files, then add its <script> line in blogs.html.
// slug must be unique (it becomes the URL), date is YYYY-MM-DD,
// excerpt is the short summary on the card. If the story covers a period, also add e.g.
//   periodStart: "2021-10-10", periodEnd: "2021-10-15",
// status is "published" or "draft". Drafts are hidden on the site but still readable in the public files.
const blogPosts = [];

// ---------- Blog data
const enBlogPageData = {
    title: "Der Lebens-Lauf: More Than a Resume",
    content: `
      <div class="blog-container">
        <p>
          In Germany, when people hear the word <strong>"Lebenslauf,"</strong> they usually picture a PDF full of bullet points, job titles, university degrees, and a professional photo. It's a document for "selling" yourself to a company.
        </p>
  
        <p><em>But I see it differently.</em> If you break the word apart, it reveals a much deeper meaning:</p>

        <ul class="definitions">
          <li><strong>Das Leben:</strong> Life. The messy but beautiful reality of being human.</li>
          <li><strong>Laufen:</strong> To walk, to run, or to move forward.</li>
        </ul>
  
        <p>
          To me, a <strong>Lebens-Lauf</strong> isn't a list of where I worked. It is the story of how I moved through my life. It’s about the "miles" I’ve traveled—not just geographically, but emotionally and mentally.
        </p>
  
        <blockquote>
          "A resume tells you <strong>what</strong> I did. This blog tells you <strong>who</strong> I became while doing it."
        </blockquote>
      </div>
  `
};
