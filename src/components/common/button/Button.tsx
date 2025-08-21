
interface Props {
  title: string
}
export const Button = ({ title, ...props }: Props) => {
  return (
    <button 
    className="PaymentInfo__bill__button button button__primary"
    {...props}>
      {title}
    </button>
  )
}
