// function Card(props) {
function CardItem({title, imgUrl, isVisited, description}) {
  
    return (
      <>
        <div className="rounded-md bg-zinc-950 ">
          
          <img src={imgUrl} className="rounded-t-md" alt={title} />
         
          <div className="flex flex-col p-4">
            <h2 className="text-2xl text-white font-bold">{title}</h2>
            <p className="text-gray-500">{description}</p>
            <p className="text-white">
             
             {isVisited && <span>👍Visitata</span>}
             {!isVisited && <span>👎Non visitata</span>}
          </p>
          </div>
        </div>
      </>
    )
  }
  export default CardItem;