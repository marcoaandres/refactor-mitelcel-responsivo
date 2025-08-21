import { Update } from '@/components/icons';

export const Updater = () => {
  const date = new Date();
  const day = date.getDay();
  const dayStr = (day < 10) ? ('0' + day) : `${day}`; 
  const month = date.getMonth() + 1; 
  const monthStr = (month < 10) ? ('0' + month) : `${month}`; 
  const year = date.getFullYear();
  const hour = date.getHours();
  const hourStr = (hour < 10) ? ('0' + hour) : `${hour}`; 
  const minutes = date.getMinutes();
  const minutesStr = (minutes < 10) ? ('0' + minutes) : `${minutes}`; 

  return (
    <section className="UpdateInfo">
          <p className="UpdateInfo__Text">Información al&nbsp; 
            <span className="date">{`${dayStr}/${monthStr}/${year}`}&nbsp;</span>
            <span className="hour">{`${hourStr}:${minutesStr}`} h</span>
          </p>
          <a href="/mitelcel" className="button__link button__link--small">
            Actualizar 
            <div className="iconSVG">
              <Update/>
            </div>
          </a>
      </section>
  )
}
