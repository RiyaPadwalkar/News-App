import  { useEffect, useState } from 'react'
import NewsItem from './NewsItem';

const NewsBoard = ({category}) => {

    const [articles, setArticles] = useState([]);

    useEffect(() => {
        let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`;
        fetch(url)
            .then(response => response.json())
            .then(data => {
                setArticles(data.articles);
            })
            // .catch((error) => console.log(error));
        },[category])

  return (
    <div>
        <h2 className="text-center">Latest <span className="badge bg-danger">News</span></h2>
        {/* Filter out articles with empty title or description and limit to 20 */}
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px'}}>
          {articles.filter(article => article.title && article.description).slice(0, 19).map((news, index) => {
              return <NewsItem key={index} title={news.title} description={news.description} src={news.urlToImage} url={news.url} />
          })}
        </div>
    </div>
  )
}

export default NewsBoard
