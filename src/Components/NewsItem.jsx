import image from "../assets/news.png"

const NewsItem = ({title, description, src,url}) => {
  return (
    <div className="card bg-dark text-light mb-3 my-5 mx-3 px-2 py-2 d-flex flex-column" style={{maxWidth:"360px", minHeight: "420px"}}>
      <img src={src ? src: image} style={{height:"200px", width:"340px", objectFit: "cover"}} className="card-img-top" alt="..." />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title}</h5>
        <p className="card-text description-text">{description}</p>
        <a href={url} className="btn btn-primary mt-auto">Read More</a>
      </div>
    </div>
  )
}

export default NewsItem
