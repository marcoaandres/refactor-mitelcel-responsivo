interface Props {
  title: string;
  onClick?: () => void;
}
export const CtaModal = ({ title, onClick, ...props }: Props) => {
  return (
    <button 
    className="PaymentInfo__modal open-modal" 
    onClick={onClick}
    {...props}>
      {title}
    </button>
  )
}
