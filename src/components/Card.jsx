const Card = ({item}) => {
    return (
        <div className="col-md-4">
            <div className="card border-0 mb-3">
                <img src={item.foto} className="card-img-top" alt={item.nombre} />
                <div className="card-body">
                    <h5 className="card-title">{item.nombre}</h5>
                    <p className="card-text text-secondary">{item.detalles}</p>
                    <p className="card-text fw-bold">${item.precio}</p>
                </div>
            </div>
        </div>
    )
}

export default Card