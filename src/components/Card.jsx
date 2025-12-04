import useGlobalReducer from "../hooks/useGlobalReducer.jsx";


export const Card = ({imgURL, title, children, onOpen}) => {
      const {store, dispatch} =useGlobalReducer()
    const addFavorite = () => {
        dispatch({type: 'add_favorite', payload: {name: title }})
    }
    return (
        <>
        <div className="card" >
            <img className="card-img-top" src={imgURL} alt="Card image cap"/>
                <div className="card-body">
                    <h5 className="card-title">{title}</h5>
                    {children}
                     <div className="d-flex gap-5">
                    <a onClick={onOpen} className="btn btn-warning learn-more" >Learn more</a>
                    <a onClick={addFavorite} className="btn btn-outline-danger corazon" >♡</a>


          

                </div>
            </div>
        </div>
        </>
    )
}