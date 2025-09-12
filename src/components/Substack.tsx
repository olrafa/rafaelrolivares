import Parser from "rss-parser";

type SubstackPost = {
  title?: string;
  content?: string;
  contentSnippet?: string;
  link?: string;
  guid?: string;
  pubDate?: string;
  enclosure?: {
    url: string;
  };
};

type SubstackFeed = {
  items: SubstackPost[];
  feedUrl?: string;
  image?: {
    url: string;
  };
  title?: string;
  description?: string;
};

const parser = new Parser();
const feed: SubstackFeed = await parser.parseURL(
  "https://annanewton.substack.com/feed",
);

const Substack = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-4">
      <h3 className="text-[#FF851B] text-xl font-bold">
        Latest Substack Posts
      </h3>
      {feed.items.map((post) => (
        <a
          key={post.guid}
          href={post.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-[#FF851B] transition-colors duration-200"
        >
          <h4 className="text-lg font-semibold">{post.title}</h4>
          <p className="text-white/80">{post.content}</p>
          {post.enclosure?.url && (
            <img src={post.enclosure.url} alt={post.title} className="w-48" />
          )}
        </a>
      ))}
    </div>
  );
};

export default Substack;
