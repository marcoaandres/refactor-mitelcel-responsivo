import { BackArrowIcon } from '@/components';

export const CtaReturn = () => {
  return (
    <a href="#" className="button button__link section-return">
        <div className="iconSVG">
        <BackArrowIcon width={24} height={24} />
        </div>
        <p>Regresar</p>
    </a>
  )
}
