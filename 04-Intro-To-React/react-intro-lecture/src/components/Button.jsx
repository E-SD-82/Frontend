function Button({content}) {
     const add = () => {
       console.log("add")
     };
     const substract = () => {
       console.log("substract")
     };
    return <button onClick={content === "+"? add : substract} className="btn btn-primary btn-xs m-2">{content}</button>
}

export default Button;