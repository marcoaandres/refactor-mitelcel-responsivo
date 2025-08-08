interface Props {
  title: string
}
export const CtaModal = ({ title, ...props }: Props) => {
  return (
    <button 
    className="PaymentInfo__modal open-modal" 
    {...props}>
      {title}
    </button>
  )
}
