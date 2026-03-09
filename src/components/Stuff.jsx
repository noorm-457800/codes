import './Stuff.css';

const articles = [
  {
        author: "Dan Irascu",
    date: "Dec 19",
    title: "How Important Are Awards and Recognitions for German Web Agencies",

    excerpt:
      "Awards and recognitions are more than decorative symbols; they are benchmarks of trust, competence, and industry relevance. For digital agencies, these acknowledgments confirm their technical expertise and ability to deliver measurable results. Web Agencies usually use awards based on clients’ demand for proof of quality. But let’s take everything step by step, and explain what […]",
    tags: ["Web Design", "Web Development"],
  },
  {
    
    title: "The Evolution of Web Agencies in Germany From ’90s to 2025",
    author: "Dan Irascu",
    date: "Dec 19",
    excerpt:
      "The journey of web agencies in Germany illustrates a story of adaptability, technological advancement, and market insight. Over the past three decades, these agencies have transformed from small businesses focused on basic website design into large digital partners that drive overarching online strategies. Germany’s strong reputation for precision and innovation is obvious in its web […]",
    tags: ["Web Design", "Web Development"],
   
  },
];

function ArticleCard({ article }) {
  return (
    <div className="card">
      <div className="card-header">
        <a href={article.link} target="_blank" rel="noopener noreferrer">
          <img src={article.image} alt={article.title} className="header-img" />
        </a>
        <div className="tags">
          {article.tags.map((tag, idx) => (
            <span key={idx} className="tag">{tag}</span>
          ))}
        </div>
      </div>
      <div className="card-body">
        <h3 className="title">
          <a href={article.link} target="_blank" rel="noopener noreferrer">
            {article.title}
          </a>
        </h3>
        <p className="meta">by {article.author} • {article.date}</p>
        <p className="excerpt">{article.excerpt}</p>
      </div>
    </div>
  );
}

export default function Stuff() {
  return (
    <div className="container">
      <h2 className="section-title">We write Insightful Stuff</h2>
      <div className="grid">
        {articles.map((article, idx) => (
          <ArticleCard key={idx} article={article} />
        ))}
      </div>
      <div className="read-more-wrapper a-center">
        <a href="https://mobiteam.de/en/blog/" className="btn btn-outlined">
          <span className="txt">See all stories</span>
        </a>
      </div>
    </div>
  );
}