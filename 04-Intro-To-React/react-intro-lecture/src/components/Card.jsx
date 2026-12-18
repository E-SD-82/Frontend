const Card = ({student:{id, name, address, email, phone }}) => {
    
    return (
      <div className='card w-96 bg-base-100 card-xs shadow-sm'>
        <div className='card-body'>
          <h2 className='card-title'>{name}</h2>
          <p>Address: {address}</p>
          <p>Email: {email}</p>
          <p>Phone: {phone}</p>
        </div>
      </div>
    );
}
export default Card;