import {Link} from 'react-router-dom';
export default function AnimatedBrandLogo({compact=false}:{compact?:boolean}){
 return <Link to="/" className={`brand ${compact?'brand-compact':''}`} aria-label="X Tool PDF By NiyonsPro">
  <span className="brand-x">X</span><span className="brand-copy"><b>Tool PDF</b><small>By NiyonsPro</small></span>
 </Link>
}
