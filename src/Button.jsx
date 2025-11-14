export const Button = ({text, click}) => {
    return (
        <button onClick={click  } className="px-3 py-2 bg-teal-400 rounded-lg">{text}</button>
    )
}