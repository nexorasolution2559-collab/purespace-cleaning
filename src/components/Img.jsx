import { img } from '../data/content'
export default function Img({ id, alt, w = 800, className = '', eager, ...rest }) {
  return <img src={img(id, w)} srcSet={`${img(id, w / 2)} ${w / 2}w, ${img(id, w)} ${w}w`} sizes={w > 900 ? '100vw' : '(max-width: 640px) 100vw, 33vw'}
    alt={alt} loading={eager ? 'eager' : 'lazy'} draggable="false" className={`bg-brand/15 object-cover ${className}`} {...rest} />
}
