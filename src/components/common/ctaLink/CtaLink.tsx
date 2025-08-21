import Link from "next/link"

interface Props {
  title: string,
  href: string,
}

export const CtaLink = ({ title, href, ...props }: Props) => {
  return (
    <Link 
    href={href}
    className="PaymentInfo__bill__button button button__primary"
    {...props}>
      {title}
    </Link>
  )
}
