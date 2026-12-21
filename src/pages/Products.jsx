import React from 'react'
import { Link } from 'react-router-dom'
import { PageBanner, CallToAction } from '../components/BrandContent'
import useDocumentTitle from '../utils/useDocumentTitle'
export default function Products(){
  useDocumentTitle('Products')
  const items=[
    {to:'/products/cosmetics',tag:'Available now',title:'Eightvo Cosmetics',copy:'Japanese hair care and Korean skin care, delivered across Canada. Shop online with 35% off every product.',cta:'Visit the shop'},
    {to:'/products/mycanjourney',tag:'In development',title:'MyCanJourney',copy:'A more personal, organized way to understand your Canadian immigration journey.',cta:'Learn more'}
  ]
  return <div className="ev-page"><PageBanner image="/images/banner-solutions.jpg" alt="Illustration of people building connected digital products"/><section className="ev-wrap ev-page-intro"><span className="ev-eyebrow">PRODUCTS</span><h1>Made by EightVo.<br/><em>Built for everyday life.</em></h1><p>Explore the products and brands that EightVo Solutions builds and operates.</p></section><section className="ev-wrap ev-section"><div className="ev-cards">{items.map(p=><article className="ev-card" key={p.to}><span className="ev-eyebrow">{p.tag.toUpperCase()}</span><h3>{p.title}</h3><p>{p.copy}</p><Link className="ev-text-link" to={p.to}>{p.cta} →</Link></article>)}</div></section><CallToAction/></div>
}
