// This component receives a single 'article' object as a prop
const NewsCard = ({ article }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-colors duration-300 shadow-lg flex flex-col">
      {/* Article Image */}
      <img 
        src={article.image_url} 
        alt={article.title} 
        className="w-full h-48 object-cover"
      />
      
      {/* Card Content Area */}
      <div className="p-6 flex flex-col flex-grow">
        <p className="text-xs text-blue-400 mb-2 font-semibold uppercase tracking-wider">
          {article.news_site}
        </p>
        <h2 className="text-xl font-bold mb-3 text-white line-clamp-2">
          {article.title}
        </h2>
        <p className="text-gray-400 text-sm mb-6 line-clamp-3 flex-grow">
          {article.summary}
        </p>
        
        {/* Read More Button */}
        <a 
          href={article.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm text-center text-white bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg transition-colors mt-auto"
        >
          Read Full Article
        </a>
      </div>
    </div>
  );
};

export default NewsCard;